// MN / 4Hs | Smart Automatic Irrigation System | Bhavyesh Patel
// Classic ESP32-WROOM, Arduino-ESP32 3.x, ESP32 Dev Module.
// Serial 115200, newline or CR. Commands are lowercase. No external libraries.
//
// Commission with pump unplugged. Verify COM-NO open on reset, power loss and
// GPIO26 LOW, closed on 3.3 V HIGH. Reject a 5 V sourcing relay input.
// Check 3V3 active-low buzzer, soil AO (3V3 module with disconnect bias),
// battery divider and common ground against the AGPT drawing. Avoid USB
// and external power together unless the board's power paths are isolated.
// 1. Use status with probe placed manually in dry and wet reference soil.
//    Record stable raw readings, check unplugged/short readings fail limits.
// 2. Check pack voltage against meter. Set limits above loaded buck dropout.
// 3. Test servo unloaded, then verify travel and settling with linkage.
// 4. Measure flow, wetting delay and noise. Set runtime below safe dose / flow.
//    Verify stop, faults and restart behavior with pump disconnected first.
// 5. Set COMMISSIONED true only after adjusting the example constants.
//    Supervise wet tests with pump submerged. No flow or travel feedback.
// A CPU freeze or welded relay needs independent physical protection.

#include <Arduino.h>
#include <driver/gpio.h>
#include <string.h>

namespace sis {
constexpr bool COMMISSIONED = false;
constexpr bool PULSE_DEFAULT = false;
constexpr bool AUTO_4H = true;
constexpr int DRY = 3200, WET = 1450, TARGET = 60, CRITICAL = 15;
constexpr int MIN_RAW = 100, MAX_RAW = 3980, MAX_SPREAD = 180;
constexpr int HOME_US = 1500, DIP_US = 1100;
constexpr uint32_t SETTLE_MS = 1500, RETURN_MS = 1600;
constexpr uint32_t WINDOW_MS = 5000, MAX_RUN_MS = 15000;
constexpr float MIN_RISE = 1.0f; // percentage points per window
constexpr int CUT_MV = 6400, WARN_MV = 6800, RECOVER_MV = 7000;
constexpr float PACK_GAIN = 147.0f / 47.0f; // 100k upper, 47k lower, 100 nF
constexpr int SOIL = 34, BAT = 35, RELAY = 26, SERVO = 18, BUZZ = 27;
constexpr uint32_t PERIOD = 14400000UL, SAMPLE = 50;
static_assert(DRY >= MIN_RAW && DRY <= MAX_RAW && WET >= MIN_RAW &&
              WET <= MAX_RAW && (DRY-WET >= 300 || WET-DRY >= 300), "Calibration");
static_assert(CRITICAL >= 0 && CRITICAL < TARGET && TARGET <= 100, "Threshold");
static_assert(WINDOW_MS >= SAMPLE && WINDOW_MS < MAX_RUN_MS && MIN_RISE > 0 &&
              MAX_RUN_MS < PERIOD && SETTLE_MS >= 300 && RETURN_MS >= 1500, "Timing");
static_assert(HOME_US >= 1000 && HOME_US <= 2000 && DIP_US >= 1000 &&
              DIP_US <= 2000 && HOME_US != DIP_US, "Check servo limits");
static_assert(CUT_MV < WARN_MV && WARN_MV < RECOVER_MV, "Battery limits");

struct Controller {
  enum Phase { LOCKED, IDLE, DIP, WATER, RETURNING, FAULT };
  Phase phase = LOCKED;
  const char *reason = "none";
  bool attached = false, pulse = PULSE_DEFAULT, valid = false, warned = false;
  int pack = 0, raw = 0, spread = 0;
  float moisture = 0, baseline = 0;
  uint32_t slot = 0, entered = 0, sampled = 0, checked = 0, reported = 0;
  uint32_t window = 0, soundAt = 0, soundMs = 0;
  unsigned bursts = 0;
  char line[24] = {};
  unsigned used = 0;

  void logEvent(const char *event) {
    const char *names[] = {"LOCKED","IDLE","DIP","PUMPING","RETRACT","FAULT"};
    Serial.printf("%lu ms %s %s relay=%s pack=%dmV raw=%d ",
      (unsigned long)millis(), names[phase], event, phase==WATER?"ON":"OFF", pack, raw);
    if (valid) Serial.printf("soil=%.2f%% ", moisture);
    else Serial.print("soil=NA ");
    Serial.printf("target=%d%% pulse=%d fault=%s\n", TARGET, int(pulse), reason);
  }

  void sound(unsigned count, uint32_t first = 100) {
    bursts = count;
    soundAt = millis();
    soundMs = first;
    digitalWrite(BUZZ, count ? LOW : HIGH);
  }

  void audio(uint32_t now) {
    uint32_t t = now - soundAt;
    if (bursts) {
      if (t < soundMs) return;
      digitalWrite(BUZZ,HIGH);
      if (t >= soundMs + 100) sound(bursts-1);
    } else {
      // Active module has fixed loudness. Limit duty with a 40 ms chirp.
      bool chirp = pulse && phase == WATER && (now-entered)%2500 < 40;
      digitalWrite(BUZZ, chirp ? LOW : HIGH);
    }
  }

  bool move(int us) {
    if (!attached) attached = ledcAttach(SERVO,50,16);
    return attached && ledcWrite(SERVO,(uint32_t(us)*65536UL + 10000)/20000);
  }

  void halt(const char *cause, unsigned count, bool inhibit = false) {
    digitalWrite(RELAY,LOW);
    phase = FAULT;
    reason = cause;
    if (inhibit) {
      if (attached) ledcDetach(SERVO);
      attached = false;
      pinMode(SERVO,OUTPUT);
      digitalWrite(SERVO,LOW);
    } else if (!move(HOME_US)) reason = "SERVO_ERROR";
    sound(count, count==3 ? 500 : 100);
    logEvent(cause);
  }

  void battery() {
    pack = int(analogReadMilliVolts(BAT)*PACK_GAIN + 0.5f);
    if (phase == LOCKED) return;
    if (pack <= CUT_MV || pack > 8500) {
      const char *cause = pack<=CUT_MV ? "BATTERY_LOW" : "DIVIDER_RANGE";
      if (phase!=FAULT || strcmp(reason,cause)) halt(cause,5,true);
    } else if (pack <= WARN_MV && !warned) {
      warned = true;
      logEvent("BATTERY_WARNING");
    } else if (pack > RECOVER_MV) warned = false;
  }

  bool readSoil() {
    int a[5];
    for (int i=0;i<5;i++) {
      int x = analogRead(SOIL), j=i;
      while (j && a[j-1]>x) { a[j]=a[j-1]; --j; }
      a[j]=x;
    }
    raw=a[2];
    spread=a[4]-a[0];
    valid = a[0]>=MIN_RAW && a[4]<=MAX_RAW && spread<=MAX_SPREAD;
    if (valid) moisture=constrain(100.0f*(raw-DRY)/(WET-DRY),0.0f,100.0f);
    return valid;
  }

  void home(bool success) {
    digitalWrite(RELAY,LOW); // release before servo, audio or Serial
    sound(0);
    if (!move(HOME_US)) { halt("SERVO_ERROR",4,true); return; }
    phase=RETURNING;
    entered=millis();
    if (success) sound(1,1500);
    logEvent(success?"TARGET_MET_HOME_COMMANDED":"HOME_COMMANDED");
  }

  void start() {
    if (phase!=IDLE) { logEvent("START_REJECTED"); return; }
    battery();
    if (phase!=IDLE) return;
    valid=false;
    if (!move(DIP_US)) { halt("SERVO_ERROR",4,true); return; }
    phase=DIP;
    entered=slot=millis(); // manual run also resets the interval
    sound(2);
    logEvent("TARGET_MODE");
  }

  void control(uint32_t now) {
    if (phase==WATER && now-entered>=MAX_RUN_MS) {
      halt("TANK_NO_RISE_RUNTIME",3); return;
    }
    if (now-checked>=SAMPLE) { checked=now; battery(); }
    if (phase==RETURNING && now-entered>=RETURN_MS) {
      phase=IDLE;
      valid=false;
      logEvent("STANDBY_TRAVEL_TIME_ELAPSED");
    }
    if (AUTO_4H && phase==IDLE && now-slot>=PERIOD) { start(); return; }
    if (phase==DIP) {
      if (now-entered<SETTLE_MS) return;
    } else if (phase!=WATER || now-sampled<SAMPLE) return;
    sampled=now;
    if (!readSoil()) { halt("SENSOR_FAULT",4); return; }
    if (moisture>=TARGET) { home(true); return; }
    if (phase==DIP) {
      baseline=moisture;
      phase=WATER;
      entered=window=millis();
      digitalWrite(RELAY,HIGH);
      if (moisture<CRITICAL) sound(2);
      logEvent(moisture<CRITICAL?"DRY_CRITICAL":"BELOW_TARGET");
    } else if (now-window>=WINDOW_MS) {
      if (moisture-baseline<MIN_RISE) { halt("TANK_NO_RISE",3); return; }
      baseline=moisture;
      window=now;
    }
  }

  void command() {
    if (!strcmp(line,"stop")) {
      if (phase==WATER || phase==DIP) { home(false); logEvent("ABORTED"); }
      else logEvent("ALREADY_OFF");
    } else if (!strcmp(line,"start")) start();
    else if (!strcmp(line,"clear") && phase==FAULT) {
      battery();
      if (pack<=RECOVER_MV || pack>8500) { logEvent("CHECK_SUPPLY"); return; }
      // Operator must correct cause first. Next dip rechecks soil before relay ON.
      reason="none";
      slot=millis();
      home(false);
    } else if (!strcmp(line,"pulse on")) { pulse=true; logEvent("PULSE_ON"); }
    else if (!strcmp(line,"pulse off")) { pulse=false; logEvent("PULSE_OFF"); }
    else if (!strcmp(line,"status")) {
      if (phase==LOCKED || phase==IDLE) { raw=analogRead(SOIL); valid=false; }
      logEvent("STATUS");
    } else Serial.println("start | stop | status | pulse on | pulse off | clear (fault only)");
  }

  void begin() {
    gpio_set_level(GPIO_NUM_26,0);
    gpio_set_level(GPIO_NUM_27,1);
    pinMode(RELAY,OUTPUT); digitalWrite(RELAY,LOW);
    pinMode(BUZZ,OUTPUT); digitalWrite(BUZZ,HIGH);
    Serial.begin(115200);
    analogReadResolution(12);
    analogSetPinAttenuation(SOIL,ADC_11db);
    analogSetPinAttenuation(BAT,ADC_11db);
    slot=millis();
    if (COMMISSIONED) phase=IDLE;
    battery();
    if (phase==IDLE) home(false);
    if (phase==LOCKED) Serial.println("LOCKED: calibrate and verify before enabling COMMISSIONED");
    Serial.println("115200 NL | start | stop | status | pulse on | pulse off | clear");
  }

  void tick() {
    control(millis());
    audio(millis());
    // Bound input work. Ignore overlong lines, including any command suffix.
    for (int i=0;i<16 && Serial.available();++i) {
      int c=Serial.read();
      if (c=='\r' || c=='\n') {
        if (used && used<sizeof(line)) { line[used]=0; command(); }
        used=0;
        break;
      }
      if (c<32 || c>126) used=sizeof(line);
      else if (used<sizeof(line)) line[used++]=char(c);
    }
    uint32_t now=millis();
    if (phase==WATER && now-reported>=1000) { reported=now; logEvent("LIVE"); }
  }
};
Controller unit;
}
void setup() { sis::unit.begin(); }
void loop() { sis::unit.tick(); }
