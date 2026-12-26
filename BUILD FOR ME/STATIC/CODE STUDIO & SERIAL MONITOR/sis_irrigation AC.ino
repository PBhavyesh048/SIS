/*
  Smart Automatic Irrigation System | ESP32-WROOM-32 (38-pin) | MEGATRONICALS
  Cycle: dip -> read -> retract -> decide -> bounded pulse -> soak -> re-dip
  Serial Monitor: 115200 baud, line ending "Newline". Type "help".
  No external libraries. Non-blocking (millis).
*/
#include <Arduino.h>
#include <Preferences.h>
#include <esp_system.h>

// ---------------- PINS ----------------
const uint8_t PIN_SOIL = 34, PIN_VBAT = 35, PIN_SERVO = 18, PIN_RELAY = 26, PIN_BUZ = 27;

// ---------------- SAFETY GATES (set after bench tests) ----------------
const bool PUMP_ENABLED      = false;  // true only after relay + pump bench test
const bool RELAY_ACTIVE_HIGH = true;   // unverified. IN->GND clicks = active-LOW -> false
const bool BUZZER_PASSIVE    = false;  // I/O to GND: one click = passive -> true

// ---------------- TUNING (starting values, tune on the bench) ----------------
const float    MOIST_LOW      = 35.0;   // % : below this, watering starts
const float    MOIST_TARGET   = 55.0;   // % : at or above this, watering stops
const uint32_t PULSE_MS       = 3000;   // "x" seconds of pumping per pulse
const uint32_t SOAK_MS        = 60000;
const uint32_t INTERVAL_MS    = 4UL * 3600UL * 1000UL;
const uint32_t FIRST_CYCLE_MS = 30000;
const uint8_t  MAX_PULSES     = 5;
const uint32_t DAILY_PUMP_CAP_MS = 60000;
const float    MIN_RISE       = 3.0;    // % rise expected after 2 pulses

const int      ANGLE_RETRACT  = 20, ANGLE_DIP = 100;  // calibrate with "jog"
const uint32_t SERVO_STEP_MS  = 20;     // 1 degree per step
const uint32_t SETTLE_MS      = 2000;

const float DIVIDER = (100.0 + 47.0) / 47.0;
const float VBAT_WARN = 6.8, VBAT_LOCK = 6.4, VBAT_RELEASE = 7.0;

// ---------------- TYPES ----------------
enum State { IDLE, DIPPING, SETTLING, RETRACTING, PUMP_PREP, PUMPING, SOAKING, JOGGING };
enum Job   { JOB_CYCLE, JOB_READ, JOB_CAL_DRY, JOB_CAL_WET };
enum Fault : uint8_t { F_NONE, F_DRY_BREACH, F_EMPTY_TANK, F_SENSOR, F_RESET_IN_PULSE };
const char* STATE_NAME[] = {"IDLE","DIPPING","SETTLING","RETRACTING","PUMP_PREP","PUMPING","SOAKING","JOGGING"};
const char* FAULT_NAME[] = {"NONE","DRY_BREACH","EMPTY_TANK","SENSOR_FAULT","RESET_IN_PULSE"};
struct Note { uint16_t hz; uint16_t ms; };   // hz 0 = silence

// ---------------- BUZZER PATTERNS ----------------
const Note P_READ[]   = {{2500,100}};
const Note P_PUMP_T[] = {{2800,150},{0,80},{1400,150}};          // passive: high-low
const Note P_PUMP_A[] = {{1,220},{0,100},{1,70}};                // active: long-short
const Note P_PAUSE[]  = {{2000,500}};
const Note P_DRY[]    = {{2500,100},{0,100},{2500,100}};
const Note P_TANK[]   = {{2500,500},{0,150},{2500,100},{0,100},{2500,100}};
const Note P_SENS[]   = {{2500,100},{0,100},{2500,100},{0,100},{2500,100},{0,100},{2500,100}};
const Note P_BATT[]   = {{2500,100},{0,100},{2500,100},{0,100},{2500,100},{0,100},{2500,100},{0,100},{2500,100}};
#define PLAY(p) buzPlay(p, sizeof(p) / sizeof(p[0]))

// ---------------- GLOBALS ----------------
Preferences prefs;
State state = IDLE;
Job job = JOB_CYCLE;
Fault fault = F_NONE;
int rawDry = 0, rawWet = 0;
int servoAngle = ANGLE_RETRACT, servoTarget = ANGLE_RETRACT;
uint32_t stateSince = 0, lastStep = 0, nextCycleAt = 0, dayStart = 0, pumpedToday = 0;
uint8_t pulses = 0;
float moisture = 0, startMoisture = 0;
bool lowBatt = false, autoRun = true, cycleActive = false;

const Note* bz = nullptr; uint8_t bzLen = 0, bzIdx = 0; uint32_t bzAt = 0;

// ---------------- PWM (ESP32 core 2.x and 3.x) ----------------
void pwmAttach(uint8_t pin, uint8_t ch, uint32_t hz, uint8_t bits) {
#if ESP_ARDUINO_VERSION_MAJOR >= 3
  ledcAttach(pin, hz, bits);
#else
  ledcSetup(ch, hz, bits); ledcAttachPin(pin, ch);
#endif
}
void pwmWrite(uint8_t pin, uint8_t ch, uint32_t duty) {
#if ESP_ARDUINO_VERSION_MAJOR >= 3
  ledcWrite(pin, duty);
#else
  ledcWrite(ch, duty);
#endif
}
void pwmDetach(uint8_t pin) {
#if ESP_ARDUINO_VERSION_MAJOR >= 3
  ledcDetach(pin);
#else
  ledcDetachPin(pin);
#endif
}

// ---------------- HARDWARE ----------------
void relaySet(bool on) { digitalWrite(PIN_RELAY, (on == RELAY_ACTIVE_HIGH) ? HIGH : LOW); }

void buzOutput(uint16_t hz) {                 // module is active-LOW
  if (BUZZER_PASSIVE) {
    pwmDetach(PIN_BUZ);
    pinMode(PIN_BUZ, OUTPUT); digitalWrite(PIN_BUZ, HIGH);
    if (hz) { pwmAttach(PIN_BUZ, 4, hz, 8); pwmWrite(PIN_BUZ, 4, 128); }
  } else digitalWrite(PIN_BUZ, hz ? LOW : HIGH);
}
void buzPlay(const Note* p, uint8_t n) { bz = p; bzLen = n; bzIdx = 0; bzAt = millis(); buzOutput(p[0].hz); }
bool buzBusy() { return bz != nullptr; }
void buzUpdate() {
  if (!bz || millis() - bzAt < bz[bzIdx].ms) return;
  if (++bzIdx >= bzLen) { bz = nullptr; buzOutput(0); return; }
  bzAt = millis(); buzOutput(bz[bzIdx].hz);
}

void servoWrite(int deg) {
  uint32_t us = map(constrain(deg, 10, 170), 0, 180, 500, 2400);
  pwmWrite(PIN_SERVO, 0, us * 65535UL / 20000UL);
}
void servoMoveTo(int deg) { servoTarget = constrain(deg, 10, 170); servoWrite(servoAngle); lastStep = millis(); }
bool servoUpdate() {                          // true when at target
  if (servoAngle == servoTarget) return true;
  if (millis() - lastStep >= SERVO_STEP_MS) {
    lastStep = millis();
    servoAngle += (servoTarget > servoAngle) ? 1 : -1;
    servoWrite(servoAngle);
  }
  return false;
}
void servoRelax() { pwmWrite(PIN_SERVO, 0, 0); }

float readBattery() {
  uint32_t mv = 0;
  for (int i = 0; i < 16; i++) mv += analogReadMilliVolts(PIN_VBAT);
  return (mv / 16) / 1000.0 * DIVIDER;
}

// Median of 25 samples; spread = 90th minus 10th percentile
int readSoil(int& spread) {
  int s[25];
  for (int i = 0; i < 25; i++) {
    int v = analogRead(PIN_SOIL), j = i - 1;
    while (j >= 0 && s[j] > v) { s[j + 1] = s[j]; j--; }
    s[j + 1] = v;
    delayMicroseconds(400);                   // about 10 ms in total
  }
  spread = s[22] - s[2];
  return s[12];
}

bool calibrated() { return rawDry - rawWet >= 200; }
float toPercent(int raw) { return constrain((rawDry - raw) * 100.0 / (rawDry - rawWet), 0.0, 100.0); }

// ---------------- LOGIC ----------------
void setState(State s) {
  state = s; stateSince = millis();
  Serial.printf("[STATE] t=%lus %s\n", millis() / 1000, STATE_NAME[s]);
}

void soundFault() {
  if (fault == F_DRY_BREACH) PLAY(P_DRY);
  else if (fault == F_EMPTY_TANK) PLAY(P_TANK);
  else if (fault == F_SENSOR) PLAY(P_SENS);
}

void endCycle(const char* why) {
  relaySet(false);
  cycleActive = false;
  nextCycleAt = millis() + INTERVAL_MS;
  Serial.printf("[CYCLE] end reason=%s pulses=%u next_in=%lus\n", why, pulses, INTERVAL_MS / 1000);
  setState(IDLE);
}

void raiseFault(Fault f) {
  relaySet(false);
  fault = f;
  prefs.putUChar("fault", f);
  Serial.printf("[ALERT] t=%lus code=%s latched=1 (type 'reset' after fixing)\n", millis() / 1000, FAULT_NAME[f]);
  soundFault();
}

bool batteryOk() {
  float v = readBattery();
  if (v <= VBAT_LOCK) lowBatt = true;
  else if (v >= VBAT_RELEASE) lowBatt = false;
  Serial.printf("[BATT] v=%.2f %s\n", v, lowBatt ? "LOCKOUT" : (v <= VBAT_WARN ? "WARNING" : "OK"));
  if (v <= VBAT_WARN || lowBatt) PLAY(P_BATT);
  return !lowBatt;
}

void startDip(Job j) {
  job = j;
  servoMoveTo(ANGLE_DIP);
  setState(DIPPING);
}

void startCycle() {
  pulses = 0;
  nextCycleAt = millis() + INTERVAL_MS;
  if (fault != F_NONE) { Serial.printf("[CYCLE] skipped, fault=%s\n", FAULT_NAME[fault]); soundFault(); return; }
  if (!calibrated())   { Serial.println("[CYCLE] skipped, run 'cal dry' and 'cal wet'"); return; }
  if (!batteryOk())    { Serial.println("[CYCLE] skipped, low battery"); return; }
  cycleActive = true;
  startDip(JOB_CYCLE);
}

// Called after the probe is safely out of the soil
void decide() {
  if (pulses == 0) startMoisture = moisture;
  if (moisture >= (pulses == 0 ? MOIST_LOW : MOIST_TARGET)) {
    PLAY(P_PAUSE); endCycle(pulses ? "TARGET_REACHED" : "MOIST_ENOUGH"); return;
  }
  if (pulses >= 2 && moisture - startMoisture < MIN_RISE) { raiseFault(F_EMPTY_TANK); endCycle("NO_RESPONSE"); return; }
  if (pulses >= MAX_PULSES) {
    if (moisture < MOIST_LOW) raiseFault(F_DRY_BREACH); else PLAY(P_PAUSE);
    endCycle("MAX_PULSES"); return;
  }
  if (!PUMP_ENABLED) { PLAY(P_PAUSE); endCycle("PUMP_DISABLED (would pump now)"); return; }
  if (pumpedToday + PULSE_MS > DAILY_PUMP_CAP_MS) { PLAY(P_PAUSE); endCycle("DAILY_CAP"); return; }
  if (!batteryOk()) { endCycle("LOW_BATT"); return; }
  if (BUZZER_PASSIVE) PLAY(P_PUMP_T); else PLAY(P_PUMP_A);
  setState(PUMP_PREP);
}

void takeReading() {
  int spread, raw = readSoil(spread);
  PLAY(P_READ);
  bool bad = raw <= 10 || raw >= 4090 || spread > 300;
  Serial.printf("[SOIL] t=%lus raw_med=%d spread=%d", millis() / 1000, raw, spread);
  if (bad) {
    Serial.println(" state=FAULT");
    moisture = -1;
    return;
  }
  if (job == JOB_CAL_DRY) { rawDry = raw; prefs.putInt("dry", raw); }
  if (job == JOB_CAL_WET) { rawWet = raw; prefs.putInt("wet", raw); }
  if (calibrated()) {
    moisture = toPercent(raw);
    Serial.printf(" moist=%.0f%% state=%s\n", moisture,
                  moisture < MOIST_LOW ? "DRY" : (moisture < MOIST_TARGET ? "OK" : "WET"));
  } else Serial.println(" (not calibrated)");
  if (job == JOB_CAL_DRY || job == JOB_CAL_WET)
    Serial.printf("[CAL] dry=%d wet=%d %s\n", rawDry, rawWet, calibrated() ? "VALID" : "INCOMPLETE (need dry - wet >= 200)");
}

void runStateMachine() {
  uint32_t now = millis(), in = now - stateSince;
  switch (state) {
    case IDLE:
      if (autoRun && (int32_t)(now - nextCycleAt) >= 0) startCycle();
      break;
    case DIPPING:
      if (servoUpdate()) setState(SETTLING);
      break;
    case SETTLING:
      if (in >= SETTLE_MS) { takeReading(); servoMoveTo(ANGLE_RETRACT); setState(RETRACTING); }
      break;
    case RETRACTING:
      if (!servoUpdate() || buzBusy() || millis() - stateSince < 500) break;
      servoRelax();
      if (moisture < 0 && calibrated()) {
        raiseFault(F_SENSOR);
        if (job == JOB_CYCLE) endCycle("SENSOR_FAULT"); else setState(IDLE);
      } else if (job == JOB_CYCLE) decide();
      else setState(IDLE);
      break;
    case PUMP_PREP:                              // wait for beep, then stagger
      if (buzBusy()) { stateSince = now; break; }
      if (in >= 300) { prefs.putBool("pumping", true); setState(PUMPING); relaySet(true); }
      break;
    case PUMPING:
      if (in >= PULSE_MS) {
        relaySet(false);
        prefs.putBool("pumping", false);
        pumpedToday += in; pulses++;
        Serial.printf("[PUMP] pulse=%u/%u run_ms=%lu today_ms=%lu\n", pulses, MAX_PULSES, in, pumpedToday);
        PLAY(P_PAUSE);
        setState(SOAKING);
      }
      break;
    case SOAKING:
      if (in >= SOAK_MS) startDip(JOB_CYCLE);
      break;
    case JOGGING:
      if (servoUpdate() && in >= 1000) { servoRelax(); setState(IDLE); }
      break;
  }
}

// ---------------- SERIAL ----------------
void printStatus() {
  Serial.printf("[STATUS] state=%s fault=%s auto=%d pump_enabled=%d\n",
                STATE_NAME[state], FAULT_NAME[fault], autoRun, PUMP_ENABLED);
  Serial.printf("[STATUS] dry=%d wet=%d batt=%.2fV pumped_today_ms=%lu next_in=%lds\n",
                rawDry, rawWet, readBattery(), pumpedToday,
                max(0L, (long)(int32_t)(nextCycleAt - millis()) / 1000));
}

void stopAll() {
  relaySet(false); prefs.putBool("pumping", false);
  autoRun = false; cycleActive = false;
  servoMoveTo(ANGLE_RETRACT);
  setState(JOGGING);
  Serial.println("[CMD] stopped. Type 'auto' to resume.");
}

void handleCommand(String c) {
  c.trim(); c.toLowerCase();
  if (!c.length()) return;
  if (c == "help") { Serial.println("status | start | read | cal dry | cal wet | jog <10-170> | stop | auto | reset"); return; }
  if (c == "status") { printStatus(); return; }
  if (c == "stop") { stopAll(); return; }
  if (c == "auto") { autoRun = true; nextCycleAt = millis() + FIRST_CYCLE_MS; Serial.println("[CMD] auto on"); return; }
  if (state != IDLE) { Serial.println("[CMD] busy, only status / stop"); return; }
  if (c == "start") startCycle();
  else if (c == "read") startDip(JOB_READ);
  else if (c == "cal dry") startDip(JOB_CAL_DRY);
  else if (c == "cal wet") startDip(JOB_CAL_WET);
  else if (c.startsWith("jog ")) {
    servoMoveTo(c.substring(4).toInt());
    Serial.printf("[SERVO] target=%d\n", servoTarget);
    setState(JOGGING);
  } else if (c == "reset") {
    fault = F_NONE; prefs.putUChar("fault", 0); Serial.println("[CMD] fault cleared");
  } else Serial.println("[CMD] unknown, type help");
}

void serialUpdate() {
  static String line;
  while (Serial.available()) {
    char ch = Serial.read();
    if (ch == '\n') { handleCommand(line); line = ""; }
    else if (line.length() < 32) line += ch;
  }
}

// ---------------- SETUP / LOOP ----------------
void setup() {
  digitalWrite(PIN_RELAY, RELAY_ACTIVE_HIGH ? LOW : HIGH);   // OFF before OUTPUT
  pinMode(PIN_RELAY, OUTPUT); relaySet(false);
  digitalWrite(PIN_BUZ, HIGH); pinMode(PIN_BUZ, OUTPUT);
  Serial.begin(115200);
  analogReadResolution(12);

  pwmAttach(PIN_SERVO, 0, 50, 16);
  servoWrite(ANGLE_RETRACT);                                 // probe out of the soil

  prefs.begin("sis", false);
  rawDry = prefs.getInt("dry", 0);
  rawWet = prefs.getInt("wet", 0);
  fault = (Fault)prefs.getUChar("fault", 0);
  if (fault > F_RESET_IN_PULSE) fault = F_NONE;

  esp_reset_reason_t why = esp_reset_reason();
  Serial.printf("\n[BOOT] SIS firmware, reset_reason=%d%s\n", (int)why, why == ESP_RST_BROWNOUT ? " (BROWNOUT)" : "");
  if (prefs.getBool("pumping", false)) {                     // reset while pump was on
    prefs.putBool("pumping", false);
    raiseFault(F_RESET_IN_PULSE);
  }
  nextCycleAt = millis() + FIRST_CYCLE_MS;
  dayStart = millis();
  stateSince = millis();
  enableLoopWDT();                                           // reboot if loop hangs
  printStatus();
}

void loop() {
  if (millis() - dayStart >= 86400000UL) { dayStart = millis(); pumpedToday = 0; }
  serialUpdate();
  buzUpdate();
  runStateMachine();
}
