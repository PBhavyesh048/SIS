# Smart Automatic Irrigation System | Circuit research

## Circuit and operating principle

**Smart Automatic Irrigation System · MEGATRONICALS NETWORK · Static prototype**

Physical design specification | 20 December 2026 | Prepared for Bhavyesh Patel

Every four hours the SG90 lowers the resistive probe into the soil. The ESP32 reads moisture on GPIO34. Below the start threshold it energizes the 5 V relay. The pump runs while the probe stays in the soil. On the first valid reading at or above the target, the controller releases the relay, stops watering and retracts the probe. Critical dryness, no moisture response, invalid sensing and low battery have separate alarms. Ordinary watering is silent.

### How to trace the circuit

| Function | Complete path |
|---|---|
| Main supply | Pack P+ → master switch → LM2596 IN+. Buck OUT+ feeds ESP32 5V, SG90 red, relay VCC and relay COM. Each load returns to the common star. |
| Pump current | Buck OUT+ → K1 COM → closed NO → pump positive → motor → pump negative → star at OUT−. D1 is reverse-biased during normal operation. |
| Pump command | GPIO26 → K1 IN. The module's onboard circuitry energizes the relay coil. The NO contact opens when the coil releases. |
| Moisture feedback | Probe electrodes → comparator board's two probe inputs → AO → GPIO34. Soil VCC uses ESP32 3V3 under the authorized redesign. |
| User feedback | ESP32 serves the local Wi-Fi dashboard. USB serial carries the same fault codes when connected under the board's verified power arrangement. |

### Build status

The pin and wire schedules specify a complete connection for the proposed active-HIGH relay configuration. Physical pin order, relay interface, pack protection and loaded rail performance require inspection and measurement. The pump stays unplugged until the relay and power gates pass. Pin labels on the actual modules govern assembly.

The nine project assemblies comprise the battery, switch, buck, ESP32 board, soil probe and comparator set, SG90, buzzer module, pump and original Songle relay module. The probe and comparator are separate physical pieces. External additions are limited to the seven passives listed later.

**Drawings.** Open the companion [pictorial wiring](SIS_Pictorial_Wiring.html) and [electrical schematic](SIS_Electrical_Schematic.html). The PDF includes both as vector sheets. In the HTML, choose a net to highlight its entire path. A dot marks a connection and a white break marks a crossing.

## Power and component research

| Assembly | Electrical role | Unit-specific check |
|---|---|---|
| BT1 · 2S1P pack | 7.4 V nominal, 1500 mAh in the brief. Declared pack range 6.0–8.4 V. Only P+ and P− feed the circuit. | Cell identity, actual capacity, internal BMS, per-cell trip limits and overcurrent/short-circuit protection are unverified. Confirm the protected output pair and insulate spare leads. |
| SW1 · Master rocker | Use the two contacts that close in the ON position. Opening the switch removes power from the buck and battery divider. | The research shows an illuminated, three-lug rocker. Identify LINE/LOAD by continuity. Insulate the lamp lug. Printed AC ratings do not establish a DC interruption rating. |
| U2 · LM2596S-ADJ | The sheet gives 4.5–40 V input and approximately 1.23–37 V adjustable output. Adjust to 5.00 V. The buck can only step down. | 3 A is an IC rating. The 1.5–2 A unheatsinked estimate depends on the module and cooling. Verify actual regulation and heating in the enclosure. |
| U1 · ESP32 DevKit | WROOM-32 module, 38 header pins, CH340C USB–UART and AMS1117-3.3 regulator. Supply the board through its verified 5V input. | Use the printed pin names and verify the 5V input path. USB-down orientation in the drawings follows the 38-pin reference layout. CH340 clones can differ. |

### Why the low end of the pack matters

At 6.0 V, ideal input-to-output headroom is only 1.0 V. TI specifies 7–40 V input for its own 5 V / 3 A evaluation board; that board has a different load envelope from this module. Verify the fitted buck with the actual Wi-Fi load, relay, servo holding the probe and pump startup. Start the pump only after servo travel completes. Check both 5 V at the most distant load and 3V3 at U1 during transitions. Leave the ESP32 brownout detector enabled.

**Battery operation is conditional.** This circuit has no separate fuse or BMS board. The battery and switch research assumed pack-side fault protection. Release battery use only with documented integral pack protection adequate for both cells and for the smallest exposed power lead, and a suitable DC-rated switch. If these conditions cannot be established, use a current-limited bench supply in place of the pack for commissioning. Its current limit is test equipment, outside the installed circuit. Keep power hardware and exposed terminations above the tank and away from spray.

## Sensing, actuation and interfaces

| Assembly | Connection and behavior | Bench check |
|---|---|---|
| P1 + S1 · HL-69/HW-080 and HW-103/YL-38 | Two electrode leads go only to the probe input. Module VCC goes to 3V3, GND to star, AO to GPIO34. DO stays open. The comparator trimmer changes the digital threshold. Firmware uses AO. | Record dry and watered readings at the same depth, in the intended soil. Confirm direction, usable ADC span and open/short signatures. Keep the electronics and connector dry. |
| SV1 · SG90, 9 g | Red center lead to buck 5 V, brown/black to star, orange/yellow to GPIO18. Use 50 Hz PWM. The nominal travel class is 0–180°. | Find safe dip and retract pulse widths with the actual horn and linkage. Stay clear of end stops. Establish reliable response to 3.3 V PWM. Check reset motion and rail droop. |
| K1 · Songle SRD-05VDC-SL-C | 5 V relay module with an onboard coil driver. VCC powers the coil and driver. IN receives a logic signal. Separate COM and NO contacts switch motor power. | Case marking identifies the relay, not the module input circuit. Test active-HIGH operation, onboard coil suppression, logic thresholds and reset behavior before connecting M1. |
| M1 · Two-wire submersible pump | 3–5 V per brief. Connect positive to K1 NO and negative to star. Operate fully submerged and keep cable joints dry. | Measure startup and running current, verify polarity and determine the motor type. Check delivered flow at the actual tubing lift. Dry-run tolerance, unit peak current and contact life are unknown. |
| BZ1 · MH-FMD | Connect GND, I/O and VCC by marking. The sheet identifies an onboard SOT-23 PNP and 102-marked 1 kΩ base resistor. GPIO27 is active-LOW. | Verify MH-FMD versus FC-07_2.SLDASM identification on the specimen. At 3.3 V, momentarily ground I/O with GPIO disconnected. Continuous tone indicates active operation. A click calls for a passive PWM test. |

### Direct GPIO interfaces

GPIO34 = ADC1_CH6 for soil and GPIO35 = ADC1_CH7 for pack voltage. Both pins are input-only and ADC1 works with Wi-Fi. GPIO18 supplies servo PWM. GPIO26 is a digital output to K1 and GPIO27 is a digital output to BZ1. GPIO34, GPIO18 and GPIO26 are proposed project assignments supported by the component sheets. GPIO35 and GPIO27 are fixed by the hardware brief.

**Buzzer power.** A 5 V MH-FMD emitter can keep its PNP conducting when a GPIO is HIGH at 3.3 V and inject current into GPIO27 through the base network (order of 1 mA in the sheet's example). The drawing supplies BZ1 and its pull-up only from 3V3. If passive, use a separate LEDC timer/channel for the audio carrier so its frequency changes cannot disturb the 50 Hz servo.

## Passive parts and measurement design

| Part | Value / connection | Reason for inclusion |
|---|---|---|
| R1 + R2 | 100 kΩ upper / 47 kΩ lower, preferably 1%. Switched battery → R1 → BAT → R2 → ground. | Scales the 2S voltage for GPIO35. Placing R1 after SW1 removes steady discharge through the divider when off. |
| C1 | 100 nF ceramic from BAT to local ESP32 ground, close to GPIO35. | The divider's 31.97 kΩ source impedance is high for a sampling ADC. C1 supplies local sampling charge. |
| R3 | 10 kΩ, ALARM to 3V3 near GPIO27. | Holds the buzzer OFF while the GPIO is high impedance. GPIO27 sinks about 0.33 mA through R3 while LOW, plus the module's input current. |
| R4 | 10 kΩ, K1 IN to ground at the relay input. | Establishes relay OFF while GPIO26 is high impedance or disconnected, conditional on the tested active-HIGH input. |
| R5 | 100 kΩ, SOIL to ground at the GPIO34 end of the cable. | Gives an unplugged AO lead a defined low reading. Calibrate with R5 fitted. Its loading and fault discrimination must be tested on S1. |
| D1 | Flyback rectifier at M1's dry-side lead termination. Cathode or band to pump +, anode to pump −. | Clamps inductive turn-off when NO opens. Select for reverse voltage above the rail and pulse current/energy at least equal to measured turn-off stress. Verify compatibility with the actual pump, especially for electronically commutated units. |

**Voltage calculation [CALC].** V_ADC = V_pack × 47/147. Recover V_pack from calibrated ADC voltage × 147/47. The theoretical midpoint is 1.918 V at 6.0 V, 2.366 V at 7.4 V and 2.686 V at 8.4 V. Divider current at full charge is 57.1 µA. R1∥R2 and C1 yield a time constant of about 3.20 ms. Allow several time constants after power-up before accepting battery readings.

**ADC acceptance.** Use calibrated millivolts and a suitable high-attenuation setting for the classic ESP32. Midpoint voltage stays below 3.3 V in normal powered operation, but 2.686 V exceeds Espressif's older suggested 2.45 V accuracy range. Sweep a current-limited source over the pack range against a meter. Verify monotonic readings, useful threshold accuracy and absence of input back-power during shutdown and power sequencing. An out-of-calibration or clipped reading is invalid.

R5 cannot distinguish a disconnected AO from legitimate soil if both yield the same voltage. Reserve an invalid band outside the measured working range. If dry, wet, disconnected or shorted cases overlap, document which faults are observable and hold automatic mode wherever ambiguity can cause watering. Test servo and pump transients before deciding the fitted modules need any further filtering.

## Wire table · supply and return

| Net / wire color | Connected component pins | Type / provenance | Validation status |
|---|---|---|---|
| B+ · red | BT1.P+, SW1.LINE | Power [VAR] | Confirm pack output polarity. |
| B.SW · red | SW1.LOAD, U2.IN+, R1.1 | Power / sense feed [VAR] | Continuity-test the switch pair. |
| 5V · red | U2.OUT+, U1.5V, SV1.RED, K1.VCC, K1.COM | Power [VAR] | Measure before loads and under combined load. |
| 3V3 · orange | U1.3V3, S1.VCC, BZ1.VCC, R3.1 | Power / pull-up [VAR] | Confirm 3.3 V with soil and buzzer fitted. |
| GND · black / brown | BT1.P−, U2.IN−, U2.OUT−, R2.2, C1.2, S1.GND, BZ1.GND, U1.GND, SV1.BRN, K1.GND, M1.−, D1.A, R4.2, R5.2 | Return [VAR] | Verify common copper and each return separately. |

### Ground and supply assembly

Make one low-impedance star joint at the buck output negative. Give the pack, servo, relay, pump, ESP32, soil board and buzzer their own return conductors to that point. R2, C1 and R5 reference the controller ground. R4 references the relay ground. Bring C1 and the ADC bias references to the quiet controller return. The expanded black bar in both drawings represents one physical joint. It is a wiring convention and adds no board.

With the circuit unpowered, confirm continuity from U2 IN− to OUT− on the non-isolated board. The short path drawn inside U2 represents its common copper. Use that bond without adding a long duplicate external loop. Confirm the pack's protected negative is the one connected to the star.

Feed servo power and pump contact power from the regulator output. Keep motor and servo load currents out of U1 headers and sensor wiring. Carry the motor's positive and return together to reduce loop area. Maintain separation between analog leads and the buck inductor or motor cable.

**Drawing convention.** Each row is one electrical net. Every named component terminal in a row is connected. Wire colors are installation labels except the stated servo pigtail variants and the pump's documented two-wire polarity. Assign distinct sleeve labels to the red battery, regulated 5 V and switched motor feeds.

**Unwired terminals.** S1.DO is unused. K1.NC remains unused and insulated. SW1.LAMP denotes the third lug on an illuminated switch, isolated individually. Other ESP32 GPIOs and SPI-flash pins remain free of external wiring. USB is a service port. Avoid simultaneous USB VBUS and buck 5 V unless the exact board's power isolation is documented. Use Wi-Fi for monitoring on battery or a verified serial arrangement with no parallel 5 V feed.

## Wire table · signals and pump

| Net / wire color | Connected component pins | Type / provenance | Validation status |
|---|---|---|---|
| BAT · blue | R1.2, R2.1, C1.1, U1.IO35 | ADC1_CH7 [CALC] | Compare full voltage sweep to a meter. |
| SOIL · cyan | S1.AO, U1.IO34, R5.1 | ADC1_CH6 [VAR] | Confirm polarity, useful range and fault floor. |
| RELAY · violet | U1.IO26, K1.IN, R4.1 | Active-HIGH GPIO [VAR] | Conditional on 3.3 V trigger and safe reset. |
| PWM · yellow / orange | U1.IO18, SV1.SIG | 50 Hz PWM [VAR] | Confirm horn travel with linkage unloaded. |
| ALARM · green | U1.IO27, R3.2, BZ1.I/O | Active-LOW GPIO [VAR] | Verify silence at HIGH and through reset. |
| M+ · red, marked M+ | K1.NO, M1.+, D1.K | Motor supply [VAR] | Check contact continuity and diode polarity. |
| P1 · slate | P1.A, S1.PA | Probe pair [VAR] | Trace to first electrode. |
| P2 · gray-brown | P1.B, S1.PB | Probe pair [VAR] | Trace to second electrode. |

### Relay compatibility gate

With the ESP32 and pump disconnected, supply K1 from regulated 5 V. Identify COM/NC by continuity when released, then COM/NO when operated. Characterize IN at rest and with 0 V and current-limited 3.3 V logic from a common ground. Check for any source of 5 V or excessive current into a HIGH, high-impedance or unpowered GPIO. Check input current against the ESP32 limits and confirm release with the fitted 10 kΩ pull-down.

The design requires **LOW or disconnected = released**, **3.3 V HIGH = energized** and **reset or loss of controller power = released**. Verify on power-up, reset and power-down with the pump unplugged. An active-LOW specimen, an input that cannot release, or a 5 V-sourcing IN fails this direct-wire design. Keep that unit's IN isolated from GPIO26 and the pump unplugged. A software polarity change alone cannot establish safe hardware behavior during reset.

**Provenance.** [DS] designates a manufacturer value, [VAR] a module-dependent property or installed connection, [CALC] a derived value. [CAD] is reserved for geometry supported by inspected CAD. The drawings use representative bodies and verified functional pin names; CAD geometry does not establish pin order. “TBD — Not specified in source” identifies the remaining unit-specific gates.

## Four-hour cycle and fault behavior

### Non-blocking state machine

| State | Action and transition |
|---|---|
| Boot / wait | Preload GPIO26 LOW, then set OUTPUT. Preload GPIO27 HIGH, then set OUTPUT. Establish retracted position if supply is healthy. Begin with pump OFF. A new due time occurs every 14,400,000 ms. |
| Dip / settle | Check battery and interlocks. Advance the SG90 toward the measured dip angle on timed steps. Hold at depth in soil and wait for settling. Ignore out-of-soil moisture readings. |
| Read / decide | Filter ADC1 soil samples, normalize between measured dry and wet references, and validate. If moisture is below START, energize K1. If adequately moist, leave K1 released and retract. |
| Water / monitor | Leave the probe down. Poll on bounded deadlines while the pump runs. On the first valid filtered sample at or above TARGET, release K1 immediately, before any retract motion or network work. |
| Stop / retract | Keep pump OFF. Retract once it is mechanically safe and power is adequate. Retain the four-hour schedule. Skip missed slots after a long fault or reboot. A cold boot starts a fresh timer. |
| Fault hold | Release K1 on invalid sensing, no response, hard runtime limit or battery lockout. Preserve the fault reason. Require operator acknowledgement and healthy evidence before rearming a latched fault. |

Use unsigned elapsed-time subtraction with millis() so timer rollover preserves intervals. No delay() calls, blocking servo sweeps, network reconnect loops or waits for the buzzer. Give sampling, actuation, safety evaluation, Serial and Wi-Fi separate tick functions. On a priority stop, release the relay first and queue the log afterwards. A Wi-Fi outage has no effect on local shutdown. One due slot starts at most one cycle.

### Four alarm signatures

| Fault | Detection and action | Sound |
|---|---|---|
| DRY_CRITICAL | Valid in-soil moisture below CRITICAL. Water if otherwise safe. A routine dry start above CRITICAL stays silent. | 2 short |
| TANK_NO_RISE | During commanded watering, no calibrated moisture increase within the response window, or hard runtime reached before target. Stop and latch. Record the specific reason. | 1 long + 2 short |
| SENSOR_FAULT | Invalid, out-of-range, implausibly noisy or diagnostically ambiguous reading. Stop and inhibit. A failed rail or stuck contact may not be independently observable. | 4 short |
| BATTERY_LOW | Warn on verified low pack voltage. At lockout, stop the pump, inhibit servo motion and retain telemetry as power permits. | 5 short |

Use 100 ms short and 500 ms long bursts as proposed envelopes. Generate the pattern without blocking. Log all simultaneous faults and play the highest priority first: battery lockout, circuit/sensor, no-rise, critical dryness. Use the same fault code, pattern, timestamp, cause, battery, moisture and pump **command** in Serial and local Wi-Fi. Mark stale values. No installed sensor measures tank level, actual contact state or pump current. A blocked hose or failed pump can also cause the no-rise alarm.

## Commissioning and acceptance

1. **Identify the hardware unpowered.** Check the actual 38-pin header labels, master contact pair, protected pack output, IN−/OUT− bond, relay contact labels and BZ1 silk. Confirm no low-resistance short between supply rails and ground. Obtain the pack and master-switch ratings before battery operation.
2. **Set up power.** With downstream loads disconnected, use a current-limited bench source and a multimeter to adjust U2 OUT+ to 5.00 V. Disconnect power before wiring each branch. Add U1 alone and confirm 3V3. Then add sensing and the buzzer. Test safe reset states first.
3. **Qualify sensing.** Fit the 100 kΩ / 47 kΩ divider and C1. Check against the meter at the low, nominal and full pack equivalents. Calibrate moisture with R5 installed. For dry reference D, wet W and sample A, use 100 × (A−D)/(W−D). Reject invalid or clipped readings before constraining valid display values to 0–100%. Verify detached AO, detached probe and probe short with pump disconnected.
4. **Qualify motion.** Confirm 3.3 V servo-command recognition, safe dip/retract endpoints, no binding and tolerable reset behavior. Fix the probe to the servo horn with slack at the connector. Only the electrodes enter soil. A hobby servo has no position feedback to the ESP32.
5. **Qualify the relay and motor.** Pass the separate relay input test with M1 unplugged. Confirm D1 band to M1+. Test the identified pump submerged using a current-limited 5 V supply first. Measure startup/normal current, actual flow and turn-off behavior. Check the relay's DC motor-load rating, D1 capability and harness against measured values.
6. **Establish control limits.** Set CRITICAL < START ≤ TARGET in calibrated moisture units. Choose minimum significant rise above measurement noise and a response window long enough for water to reach the probe. Measure actual watering time to an acceptable dose and set an independent hard maximum. Test a no-rise condition by keeping the pump submerged and diverting the discharge safely into a container.
7. **Test shutdowns and alarms.** Exercise already-moist skip, dry start, target stop, four distinct patterns, ADC failure, reset during watering and Wi-Fi loss. Check COM–NO opens on stop. A welded contact can leave the pump live without feedback. The master power switch cuts system power.
8. **Test worst simultaneous load.** Record minimum 5 V at U1, K1 and SV1 during pump startup with servo holding and Wi-Fi transmitting. If regulation or logic fails, inhibit automatic operation at that battery voltage and raise the operating threshold above measured dropout. Do not rely on the pack's nominal 6.0 V endpoint to sustain 5 V.

**Battery threshold candidates from the pack sheet [CALC/design].** At rest, warn at or below 6.8 V and inhibit both actuators at or below 6.4 V. Release only after the pack recovers above approximately 7.0 V and the fault is cleared. Use higher limits if bench results require more headroom. Monitor harmful loaded sag promptly as well as using filtered resting measurements. The actual BMS trip and loss-of-regulation voltages are TBD — Not specified in source.

**Other open values.** Final moisture limits, response window, runtime cap, relay input current/polarity, loaded ADC accuracy, motor peak/duty, buck thermal margin, wire ampacity, switch DC rating and fitted pack protection remain unit-specific. No physical bench results are claimed.

## Research basis and traceability

The SIS project overview defines the decision to start below threshold and stop at or above target. Its subject is a digital prototype. The hardware brief adds the physical four-hour cycle, direct buzzer circuit, pack divider and star ground. The final component decision permits the original 5 V relay as the sole additional module. The drawings and wire tables use that configuration throughout.

### Project component sheets

| Source | Design evidence used |
|---|---|
| understand.md · SIS project overview | Static prototype, automation rule, adjustable threshold and dashboard status. |
| 1 · ESP32-WROOM CH340, 38-pin | Board supply, ADC1 inputs, GPIO18, GPIO26, GPIO27 and board variant checks. |
| 2 · Soil moisture sensor | Two electrodes, AO/DO functions, 3V3 supply, GPIO34 and disconnect bias. |
| 3 · 1-channel relay module | Songle contact set, active-HIGH/LOW variants, logic current, reset behavior and coil drive. |
| 4 · Submersible pump | Polarity, submerged operation, unknown motor type, peak current and flow testing. |
| 5 · SG90 micro servo | Three lead colors, 50 Hz, operating rail, motion limits and brownout checks. |
| 6 · Buzzer module | MH-FMD/FC-07 conflict, PNP stage, 3V3 direct control, 10 kΩ pull-up and alert patterns. |
| 7 · 2S battery pack | Pack protection uncertainties, 6.8/6.4 V candidate limits and recovery hysteresis. |
| 8 · LM2596 buck converter | Regulator envelope, thermal uncertainty, low-input headroom and physical star routing. |
| 10 · Master power switch | Three-lug illuminated rocker, continuity tests and missing DC rating. |

### Manufacturer references

- Espressif, [ESP32-DevKitC V4 reference header layout and power options](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html). Reference geometry for the board family. The CH340 clone must be checked against its labeling.
- Espressif, [ESP32 hardware design guidelines](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html) and [classic ESP32 ADC recommended measurement ranges](https://docs.espressif.com/projects/esp-idf/en/v4.3/esp32/api-reference/peripherals/adc.html). Used for ADC filtering, range and calibration checks.
- Texas Instruments, [LM2596S-ADJEVM evaluation module](https://www.ti.com/tool/LM2596S-ADJEVM). Reference operating conditions at a regulated 5 V. The actual converter requires a lower-input load test.

**Resolved design differences.** This revision uses the original 100 kΩ / 47 kΩ divider, powers the soil module from 3V3 and keeps the probe in soil during continuous monitored watering. The component sheets also discuss pulse/soak testing. The continuous feedback cycle above follows the requested physical operation. No additional interface board, tank sensor or external transistor is installed.
