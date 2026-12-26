# Circuit and operating principle

**Smart Automatic Irrigation System · MN · Static prototype**

Physical design specification \| 20 December 2026 \| Prepared for Bhavyesh Patel

Every four hours the SG90 lowers the resistive probe into the soil. The ESP32 reads moisture on GPIO34. Below the start threshold it energizes the 5 V relay. The pump runs while the probe stays in the soil. On the first valid reading at or above the target, the controller releases the relay, stops watering and retracts the probe. Critical dryness, no moisture response, invalid sensing and low battery have separate alarms. Ordinary watering is silent.

### How to trace the circuit

**Function** **Complete path**

Main supply Pack P+ → master switch → LM2596 IN+. Buck OUT+ feeds ESP32 5V,

SG90 red, relay VCC and relay COM. Each load returns to the common

star.

| Pump current | Buck OUT+ → K1 COM → closed NO → pump positive → motor → pumpnegative → star at OUT−. D1 is reverse-biased during normal operation. |
| --- | --- |
| Pump command | GPIO26 → K1 IN. The module's onboard circuitry energizes the relay coil.The NO contact opens when the coil releases. |
| Moisture feedback | Probe electrodes → comparator board's two probe inputs → AO → GPIO34.Soil VCC uses ESP32 3V3 under the authorized redesign. |
| User feedback | ESP32 serves the local Wi-Fi dashboard. USB serial carries the same fault |

codes when connected under the board's verified power arrangement.

### Build status

The pin and wire schedules specify a complete connection for the proposed active-HIGH relay configuration. Physical pin order, relay interface, pack protection and loaded rail performance require inspection and measurement. The pump stays unplugged until the relay and power gates pass. Pin labels on the actual modules govern assembly.

The nine project assemblies comprise the battery, switch, buck, ESP32 board, soil probe and comparator set, SG90, buzzer module, pump and original Songle relay module. The probe and comparator are separate physical pieces. External additions are limited to the seven passives listed later.

**Drawings.** Open the companion pictorial wiring and electrical schematic. The PDF includes both as vector sheets. In the HTML, choose a net to highlight its entire path. A dot marks a connection and a white break marks a crossing.

## MEGATRONICALS NETWORK / MN · 4Hs Smart Automatic Irrigation System

# Pictorial wiring Static prototype / Terminal names govern assembly

### BT1 · 2S1P 18650 SW1 · Master U2 · LM2596S-ADJ POWER CHECK

7.4 V nominal / 1500 mAh brief Test contact pair Measure 5.00 V at OUT+ before attaching loads. Feed the servo directly from the buck. Keep the buzzer on 3V3.

**+** **B+** **I** **B.SW** **IN+** **~~2596~~** **OUT+** **5V / BUCK OUTPUT** **18650**

| **−** | **O** **IN−** **L** | **OUT−** |  |
| --- | --- | --- | --- |
| **18650** | **LAMP** **·** **NC** | **RELAY INPUT GATE** | **BZ1 / 3.3 V TEST** |
|  |  | 3.3 V = ON. 0 V and reset = OFF. | Check MH-FMD versus FC-07. |
|  |  | Actual polarity and input circuit | Tone held low = active. Click = test PWM. |
|  |  | TBD — Not specified in source | Direct 5 V risks GPIO27 backfeed. |
| **PACK + SWITCH** | **R1** |  |  |
| Integral protection and DC rating | **100 kΩ** | **U1 · ESP32-WROOM-32** |  |

Integral protection and DC rating 38 pins / CH340C / USB at bottom

TBD — Not specified in source

### 3V3 SV1 · SG90 micro servo

**3V3** **GND**

|  |  | **EN** | **23** |  |
| ---: | ---: | --- | ---: | --- |
| **R2** | **C1100 nF** | **VP** | **22** | **GND** |
| **47 kΩ** |  | **VN** **ESP32** | **TX0** |  |

|  |  |  |  | **47 kΩ** |  |  | **VN** | **ESP32** | **TX0** | **5V** |
| ---: | --- | --- | ---: | --- | ---: | --- | ---: | ---: | --- | --- |
| **P1 · Probe** |  |  | **S1 · Soil module** |  |  | **SOIL** **·** **34** | **34** | **WROOM-32** | **RX0** |  |
|  |  |  |  |  |  |  | **35** |  | **21** | **PWM** **SG90** |
|  |  |  |  |  |  | **BAT · 35** |  |  |  |  |
|  |  |  |  | **VCC** |  |  | **32** |  | **GND** |  |
|  | ● | **A** |  |  | **R3** |  | **33** |  | **19** **PWM · 18** | SG90 peak current / usable travel |
| **HL-69** |  |  |  | **GND** | **10 kΩ** | **RELAY · 26** | **25** | **~~CH340C~~** | **18** | TBD — Not specified in source |
|  |  |  | **~~LM393~~** |  |  |  | **26** |  | **5** |  |
|  | ● | **B** |  | **DO** |  |  | **27** |  | **17** | **K1 · 5 V relay module** |
|  |  |  |  |  |  | **ALARM** **·** **27** | **14** |  | **16** |  |
|  |  |  |  | **AO** |  |  |  |  |  | **NC** |
|  |  |  |  |  |  |  | **12** | **~~AMS1117-3.3~~** | **4** | **IN** |

**IN** **GND** **0** **SONGLE**

**COM**

### BZ1 · MH-FMD R5 13 2 VCC SRD-05VDC

**100 kΩ** **-SL-C**

**M+**

**SD2** **EN** **BOOT** **15** **NO**

**GND** **GND**

**~~PNP~~** **SD3** **SD1**

**I/O** **CMD** **SD0**

**102** **5V** **USB** **CLK** **R4** **D1 · K**

### VCC 10 kΩ M1 · 3–5 V water pump

**A**

**+**

**3–5 V DC** **−**

Open rings = unused terminals White break at crossing = insulated wires Filled dots = joined wires

Dashed violet = bench-gated relay input Pump peak / DC contact rating

TBD — Not specified in source **GND**

## GND / ONE PHYSICAL STAR AT BUCK OUT−

### The long black line expands one joint for readability. Give each load its own return. IN− joins OUT− on verified buck copper. SIS / 01

## MEGATRONICALS NETWORK / MN · 4Hs Smart Automatic Irrigation System

# Electrical schematic Static prototype / Terminal names govern assembly

### BT1 · 2S1P 18650 SW1 · Master U2 · LM2596S-ADJ POWER CHECK

7.4 V nominal / 1500 mAh brief Test contact pair Measure 5.00 V at OUT+ before attaching loads. Feed the servo directly from the buck. Keep the buzzer on 3V3.

### + B+ B.SW IN+ DC / DC OUT+ 5V / BUCK OUTPUT

#### 5.00 V output

**−** **IN−** **OUT−** **LAMP** **·** **NC** **RELAY INPUT GATE** **BZ1 / 3.3 V TEST**

3.3 V = ON. 0 V and reset = OFF. Check MH-FMD versus FC-07.

Actual polarity and input circuit Tone held low = active. Click = test PWM.

TBD — Not specified in source Direct 5 V risks GPIO27 backfeed. **PACK + SWITCH** **R1**

### 100 kΩ U1 · ESP32-WROOM-32

Integral protection and DC rating 38 pins / CH340C / USB at bottom

TBD — Not specified in source

|  |  | **3V3** |  |  | **SV1 · SG90 micro servo** |
| --- | --- | ---: | --- | ---: | --- |
|  |  |  | ● | **3V3** |  |
| **R2** | **C1** |  |  |  | **GND** |

| **47 kΩ** |  |  |  |  |  | **5V** **SERVO** |
| ---: | ---: | --- | --- | --- | --- | --- |
| **P1 · Probe** **S1 · Soil module** |  | **SOIL** **·** **34** |  | **GPIO34** |  | **50 Hz** |
|  |  |  | ● | **GPIO35** | **ESP32** | **PWM** |
|  |  | **BAT · 35** |  |  | **WROOM-32** |  |
| **VCC** | **VCC** | **VCC** | **VCC** | **VCC** | **VCC** | **VCC** |
| ● **A** **GND** | **R3** |  |  |  | **PWM · 18** | SG90 peak current / usable travel |
| **LM393** | **10 kΩ** | **RELAY · 26** |  |  | **GPIO18** | TBD — Not specified in source |
| **HW-103** |  |  |  | **GPIO26** | **ADC1 + PWM** |  |

- **B** **DO** **GPIO27** **ADC1 + PWM** **K1 · 5 V relay module**

**ALARM** **·** **27** **AO** **NC**

**IN**

- **GND** **COM**

### BZ1 · MH-FMD R5 VCC

**100 kΩ**

**M+**

|  | **GND** |  |  |  |  | **NOGND** |  |
| --- | --- | --- | --- | --- | ---: | --- | --- |
| **BZ1** | **I/O** |  |  | **U1** |  |  |  |
|  |  | ● | **5V** |  | **R4** |  | **D1 · K** |
|  | **VCC** |  |  |  | **10 kΩ** | **M1 · 3–5 V water pump** |  |

**A** **+**

|  |  | **M** | **−** |
| --- | --- | --- | --- |
| Open rings = unused terminals |  |  |  |
| White break at crossing = insulated wires | Filled dots = joined wiresDashed violet = bench-gated relay input | Pump peak / DC contact rating |  |

TBD — Not specified in source **GND**

## GND / ONE PHYSICAL STAR AT BUCK OUT−

### The long black line expands one joint for readability. Give each load its own return. IN− joins OUT− on verified buck copper. SIS / 02

# Power and component research

**Assembly** **Electrical role** **Unit-specific check**

BT1 · 2S1P 7.4 V nominal, 1500 mAh Cell identity, actual capacity, internal BMS, per-cell trip limits pack in the brief. Declared pack and overcurrent/short-circuit protection are unverified.

range 6.0–8.4 V. Only P+ Confirm the protected output pair and insulate spare leads. and P− feed the circuit.

SW1 · Master Use the two contacts that The research shows an illuminated, three-lug rocker. Identify rocker close in the ON position. LINE/LOAD by continuity. Insulate the lamp lug. Printed AC

Opening the switch ratings do not establish a DC interruption rating. removes power from the

buck and battery divider.

U2 · The sheet gives 4.5–40 V 3 A is an IC rating. The 1.5–2 A unheatsinked estimate LM2596S-ADJ input and approximately depends on the module and cooling. Verify actual regulation

1.23–37 V adjustable and heating in the enclosure. output. Adjust to 5.00 V.

The buck can only step down.

U1 · ESP32 WROOM-32 module, 38 Use the printed pin names and verify the 5V input path. DevKit header pins, CH340C USB-down orientation in the drawings follows the 38-pin

USB–UART and reference layout. CH340 clones can differ.

AMS1117-3.3 regulator. Supply the board through

its verified 5V input.

## Why the low end of the pack matters

At 6.0 V, ideal input-to-output headroom is only 1.0 V. TI specifies 7–40 V input for its own 5 V / 3 A evaluation board; that board has a different load envelope from this module. Verify the fitted buck with the actual Wi-Fi load, relay, servo holding the probe and pump startup. Start the pump only after servo travel completes. Check both 5 V at the most distant load and 3V3 at U1 during transitions. Leave the ESP32 brownout detector enabled.

**Battery operation is conditional.** This circuit has no separate fuse or BMS board. The battery and switch research assumed pack-side fault protection. Release battery use only with documented integral pack protection adequate for both cells and for the smallest exposed power lead, and a suitable DC-rated switch. If these conditions cannot be established, use a current-limited bench supply in place of the pack for commissioning. Its current limit is test equipment, outside the installed circuit. Keep power hardware and exposed terminations above the tank and away from spray.

# Sensing, actuation and interfaces

| **Assembly** | **Connection and** | **Bench check** |
| ---: | --- | --- |
|  | **behavior** |  |

P1 + S1 · Two electrode leads go Record dry and watered readings at the same depth, in the HL-69/HW-080 only to the probe input. intended soil. Confirm direction, usable ADC span and and Module VCC goes to 3V3, open/short signatures. Keep the electronics and connector

| HW-103/YL-38 | GND to star, AO to GPIO34. | dry. |
| ---: | --- | --- |

DO stays open. The comparator trimmer

changes the digital threshold. Firmware uses

AO.

SV1 · SG90, 9 Red center lead to buck 5 Find safe dip and retract pulse widths with the actual horn g V, brown/black to star, and linkage. Stay clear of end stops. Establish reliable

orange/yellow to GPIO18. response to 3.3 V PWM. Check reset motion and rail droop. Use 50 Hz PWM. The

nominal travel class is 0–180°.

K1 · Songle SR 5 V relay module with an Case marking identifies the relay, not the module input D-05VDC-SL-C onboard coil driver. VCC circuit. Test active-HIGH operation, onboard coil suppression,

powers the coil and driver. logic thresholds and reset behavior before connecting M1. IN receives a logic signal.

Separate COM and NO contacts switch motor

power.

M1 · Two-wire 3–5 V per brief. Connect Measure startup and running current, verify polarity and submersible positive to K1 NO and determine the motor type. Check delivered flow at the actual pump negative to star. Operate tubing lift. Dry-run tolerance, unit peak current and contact

| fully submerged and keep | life are unknown. |
| --- | --- |
| cable joints dry. |  |

BZ1 · MH-FMD Connect GND, I/O and VCC Verify MH-FMD versus FC-07\_2.SLDASM identification on the by marking. The sheet specimen. At 3.3 V, momentarily ground I/O with GPIO identifies an onboard disconnected. Continuous tone indicates active operation. A

| SOT-23 PNP and | click calls for a passive PWM test. |
| --- | --- |

102-marked 1 kΩ base resistor. GPIO27 is

active-LOW.

## Direct GPIO interfaces

GPIO34 = ADC1\_CH6 for soil and GPIO35 = ADC1\_CH7 for pack voltage. Both pins are input-only and ADC1 works with Wi-Fi. GPIO18 supplies servo PWM. GPIO26 is a digital output to K1 and GPIO27 is a digital output to BZ1. GPIO34, GPIO18 and GPIO26 are proposed project assignments supported by the component sheets. GPIO35 and GPIO27 are fixed by the hardware brief.

**Buzzer power.** A 5 V MH-FMD emitter can keep its PNP conducting when a GPIO is HIGH at 3.3 V and inject current into GPIO27 through the base network (order of 1 mA in the sheet's example). The drawing supplies BZ1 and its pull-up only from 3V3. If passive, use a separate LEDC timer/channel for the audio carrier so its frequency changes cannot disturb the 50 Hz servo.

# Passive parts and measurement design

**Part** **Value / connection** **Reason for inclusion**

R1 + R2 100 kΩ upper / 47 kΩ Scales the 2S voltage for GPIO35. Placing R1 after SW1 lower, preferably 1%. removes steady discharge through the divider when off. Switched battery → R1 →

BAT → R2 → ground.

C1 100 nF ceramic from BAT The divider's 31.97 kΩ source impedance is high for a to local ESP32 ground, sampling ADC. C1 supplies local sampling charge. close to GPIO35.

R3 10 kΩ, ALARM to 3V3 near Holds the buzzer OFF while the GPIO is high impedance. GPIO27. GPIO27 sinks about 0.33 mA through R3 while LOW, plus the

module's input current.

R4 10 kΩ, K1 IN to ground at Establishes relay OFF while GPIO26 is high impedance or the relay input. disconnected, conditional on the tested active-HIGH input.

R5 100 kΩ, SOIL to ground at Gives an unplugged AO lead a defined low reading. Calibrate the GPIO34 end of the with R5 fitted. Its loading and fault discrimination must be cable. tested on S1.

D1 Flyback rectifier at M1's Clamps inductive turn-off when NO opens. Select for reverse dry-side lead termination. voltage above the rail and pulse current/energy at least Cathode or band to pump equal to measured turn-off stress. Verify compatibility with +, anode to pump −. the actual pump, especially for electronically commutated

units.

**Voltage calculation \[CALC\].** V\_ADC = V\_pack × 47/147. Recover V\_pack from calibrated ADC voltage × 147/47. The theoretical midpoint is 1.918 V at 6.0 V, 2.366 V at 7.4 V and 2.686 V at 8.4 V. Divider current at full charge is 57.1 µA. R1∥R2 and C1 yield a time constant of about 3.20 ms. Allow several time constants after power-up before accepting battery readings.

**ADC acceptance.** Use calibrated millivolts and a suitable high-attenuation setting for the classic ESP32. Midpoint voltage stays below 3.3 V in normal powered operation, but 2.686 V exceeds Espressif's older suggested 2.45 V accuracy range. Sweep a current-limited source over the pack range against a meter. Verify monotonic readings, useful threshold accuracy and absence of input back-power during shutdown and power sequencing. An out-of-calibration or clipped reading is invalid.

R5 cannot distinguish a disconnected AO from legitimate soil if both yield the same voltage. Reserve an invalid band outside the measured working range. If dry, wet, disconnected or shorted cases overlap, document which faults are observable and hold automatic mode wherever ambiguity can cause watering. Test servo and pump transients before deciding the fitted modules need any further filtering.

# Wire table · supply and return

**Net / wire color** **Connected component pins** **Type /** **Validation status** **provenance**

B+ · red BT1.P+, SW1.LINE Power \[VAR\] Confirm pack output polarity.

B.SW · red SW1.LOAD, U2.IN+, R1.1 Power / sense Continuity-test the switch pair. feed \[VAR\]

5V · red U2.OUT+, U1.5V, SV1.RED, Power \[VAR\] Measure before loads and K1.VCC, K1.COM under combined load.

3V3 · orange U1.3V3, S1.VCC, BZ1.VCC, Power / pull-up Confirm 3.3 V with soil and

|  | R3.1 | \[VAR\] | buzzer fitted. |
| --- | --- | --- | --- |
| GND · black / brown | BT1.P−, U2.IN−, U2.OUT−, | Return \[VAR\] | Verify common copper and |
|  | R2.2, C1.2, S1.GND, BZ1.GND, |  | each return separately. |

U1.GND, SV1.BRN, K1.GND, M1.−, D1.A, R4.2, R5.2

### Ground and supply assembly

Make one low-impedance star joint at the buck output negative. Give the pack, servo, relay, pump, ESP32, soil board and buzzer their own return conductors to that point. R2, C1 and R5 reference the controller ground. R4 references the relay ground. Bring C1 and the ADC bias references to the quiet controller return. The expanded black bar in both drawings represents one physical joint. It is a wiring convention and adds no board.

With the circuit unpowered, confirm continuity from U2 IN− to OUT− on the non-isolated board. The short path drawn inside U2 represents its common copper. Use that bond without adding a long duplicate external loop. Confirm the pack's protected negative is the one connected to the star.

Feed servo power and pump contact power from the regulator output. Keep motor and servo load currents out of U1 headers and sensor wiring. Carry the motor's positive and return together to reduce loop area. Maintain separation between analog leads and the buck inductor or motor cable.

**Drawing convention.** Each row is one electrical net. Every named component terminal in a row is connected. Wire colors are installation labels except the stated servo pigtail variants and the pump's documented two-wire polarity. Assign distinct sleeve labels to the red battery, regulated 5 V and switched motor feeds.

**Unwired terminals.** S1.DO is unused. K1.NC remains unused and insulated. SW1.LAMP denotes the third lug on an illuminated switch, isolated individually. Other ESP32 GPIOs and SPI-flash pins remain free of external wiring. USB is a service port. Avoid simultaneous USB VBUS and buck 5 V unless the exact board's power isolation is documented. Use Wi-Fi for monitoring on battery or a verified serial arrangement with no parallel 5 V feed.

# Wire table · signals and pump

| **Net / wire color** | **Connected component pins** | **Type /provenance** | **Validation status** |
| --- | --- | --- | --- |
| BAT · blue | R1.2, R2.1, C1.1, U1.IO35 | ADC1\_CH7\[CALC\] | Compare full voltage sweep toa meter. |
| SOIL · cyan | S1.AO, U1.IO34, R5.1 | ADC1\_CH6 \[VAR\] | Confirm polarity, useful rangeand fault floor. |
| RELAY · violet | U1.IO26, K1.IN, R4.1 | Active-HIGHGPIO \[VAR\] | Conditional on 3.3 V triggerand safe reset. |
| PWM · yellow / orange | U1.IO18, SV1.SIG | 50 Hz PWM \[VAR\] | Confirm horn travel withlinkage unloaded. |
| ALARM · green | U1.IO27, R3.2, BZ1.I/O | Active-LOW GPIO\[VAR\] | Verify silence at HIGH andthrough reset. |
| M+ · red, marked M+ | K1.NO, M1.+, D1.K | Motor supply\[VAR\] | Check contact continuity anddiode polarity. |
| P1 · slate | P1.A, S1.PA | Probe pair \[VAR\] | Trace to first electrode. |
| P2 · gray-brown | P1.B, S1.PB | Probe pair \[VAR\] | Trace to second electrode. |

### Relay compatibility gate

With the ESP32 and pump disconnected, supply K1 from regulated 5 V. Identify COM/NC by continuity when released, then COM/NO when operated. Characterize IN at rest and with 0 V and current-limited

3.3 V logic from a common ground. Check for any source of 5 V or excessive current into a HIGH, high-impedance or unpowered GPIO. Check input current against the ESP32 limits and confirm release with the fitted 10 kΩ pull-down.

The design requires **LOW or disconnected = released**, **3.3 V HIGH = energized** and **reset or loss** **of controller power = released**. Verify on power-up, reset and power-down with the pump unplugged. An active-LOW specimen, an input that cannot release, or a 5 V-sourcing IN fails this direct-wire design. Keep that unit's IN isolated from GPIO26 and the pump unplugged. A software polarity change alone cannot establish safe hardware behavior during reset.

**Provenance.** \[DS\] designates a manufacturer value, \[VAR\] a module-dependent property or installed connection, \[CALC\] a derived value. \[CAD\] is reserved for geometry supported by inspected CAD. The drawings use representative bodies and verified functional pin names; CAD geometry does not establish pin order. “TBD — Not specified in source” identifies the remaining unit-specific gates.

# Four-hour cycle and fault behavior

## Non-blocking state machine

**State** **Action and transition**

Boot / wait Preload GPIO26 LOW, then set OUTPUT. Preload GPIO27 HIGH, then set

OUTPUT. Establish retracted position if supply is healthy. Begin with pump

OFF. A new due time occurs every 14,400,000 ms.

Dip / settle Check battery and interlocks. Advance the SG90 toward the measured dip angle on timed steps. Hold at depth in soil and wait for settling. Ignore out-of-soil moisture readings.

Read / decide Filter ADC1 soil samples, normalize between measured dry and wet references, and validate. If moisture is below START, energize K1. If adequately moist, leave K1 released and retract.

Water / monitor Leave the probe down. Poll on bounded deadlines while the pump runs. On the first valid filtered sample at or above TARGET, release K1 immediately, before any retract motion or network work.

Stop / retract Keep pump OFF. Retract once it is mechanically safe and power is adequate. Retain the four-hour schedule. Skip missed slots after a long fault or reboot. A cold boot starts a fresh timer.

Fault hold Release K1 on invalid sensing, no response, hard runtime limit or battery lockout. Preserve the fault reason. Require operator acknowledgement and healthy evidence before rearming a latched fault.

Use unsigned elapsed-time subtraction with millis() so timer rollover preserves intervals. No delay() calls, blocking servo sweeps, network reconnect loops or waits for the buzzer. Give sampling, actuation, safety evaluation, Serial and Wi-Fi separate tick functions. On a priority stop, release the relay first and queue the log afterwards. A Wi-Fi outage has no effect on local shutdown. One due slot starts at most one cycle.

## Four alarm signatures

**Fault** **Detection and action** **Sound**

DRY\_CRITICAL Valid in-soil moisture below 2 short CRITICAL. Water if

otherwise safe. A routine dry start above CRITICAL

stays silent.

TANK\_NO\_RISE During commanded 1 long + 2 short

watering, no calibrated moisture increase within the response window, or

hard runtime reached

before target. Stop and latch. Record the specific

reason.

SENSOR\_FAUL Invalid, out-of-range, 4 short T implausibly noisy or

diagnostically ambiguous reading. Stop and inhibit. A failed rail or stuck contact may not be independently

observable.

BATTERY\_LOW Warn on verified low pack 5 short

voltage. At lockout, stop the pump, inhibit servo

motion and retain telemetry as power

permits.

Use 100 ms short and 500 ms long bursts as proposed envelopes. Generate the pattern without blocking. Log all simultaneous faults and play the highest priority first: battery lockout, circuit/sensor, no-rise, critical dryness. Use the same fault code, pattern, timestamp, cause, battery, moisture and pump **command** in Serial and local Wi-Fi. Mark stale values. No installed sensor measures tank level, actual contact state or pump current. A blocked hose or failed pump can also cause the no-rise alarm.

# Commissioning and acceptance

1. **Identify the hardware unpowered.** Check the actual 38-pin header labels, master contact pair, protected pack output, IN−/OUT− bond, relay contact labels and BZ1 silk. Confirm no low-resistance short between supply rails and ground. Obtain the pack and master-switch ratings before battery operation.
2. **Set up power.** With downstream loads disconnected, use a current-limited bench source and a multimeter to adjust U2 OUT+ to 5.00 V. Disconnect power before wiring each branch. Add U1 alone and confirm 3V3. Then add sensing and the buzzer. Test safe reset states first.
3. **Qualify sensing.** Fit the 100 kΩ / 47 kΩ divider and C1. Check against the meter at the low, nominal and full pack equivalents. Calibrate moisture with R5 installed. For dry reference D, wet W and sample A, use 100 × (A−D)/(W−D). Reject invalid or clipped readings before constraining valid display values to 0–100%. Verify detached AO, detached probe and probe short with pump disconnected.
4. **Qualify motion.** Confirm 3.3 V servo-command recognition, safe dip/retract endpoints, no binding and tolerable reset behavior. Fix the probe to the servo horn with slack at the connector. Only the electrodes enter soil. A hobby servo has no position feedback to the ESP32.
5. **Qualify the relay and motor.** Pass the separate relay input test with M1 unplugged. Confirm D1 band to M1+. Test the identified pump submerged using a current-limited 5 V supply first. Measure startup/normal current, actual flow and turn-off behavior. Check the relay's DC motor-load rating, D1 capability and harness against measured values.
6. **Establish control limits.** Set CRITICAL \< START ≤ TARGET in calibrated moisture units. Choose minimum significant rise above measurement noise and a response window long enough for water to reach the probe. Measure actual watering time to an acceptable dose and set an independent hard maximum. Test a no-rise condition by keeping the pump submerged and diverting the discharge safely into a container.
7. **Test shutdowns and alarms.** Exercise already-moist skip, dry start, target stop, four distinct patterns, ADC failure, reset during watering and Wi-Fi loss. Check COM–NO opens on stop. A welded contact can leave the pump live without feedback. The master power switch cuts system power.
8. **Test worst simultaneous load.** Record minimum 5 V at U1, K1 and SV1 during pump startup with servo holding and Wi-Fi transmitting. If regulation or logic fails, inhibit automatic operation at that battery voltage and raise the operating threshold above measured dropout. Do not rely on the pack's nominal 6.0 V endpoint to sustain 5 V.

**Battery threshold candidates from the pack sheet \[CALC/design\].** At rest, warn at or below 6.8 V and inhibit both actuators at or below 6.4 V. Release only after the pack recovers above approximately 7.0 V and the fault is cleared. Use higher limits if bench results require more headroom. Monitor harmful loaded sag promptly as well as using filtered resting measurements. The actual BMS trip and loss-of-regulation voltages are TBD — Not specified in source.

**Other open values.** Final moisture limits, response window, runtime cap, relay input current/polarity, loaded ADC accuracy, motor peak/duty, buck thermal margin, wire ampacity, switch DC rating and fitted pack protection remain unit-specific. No physical bench results are claimed.

# Research basis and traceability

The SIS project overview defines the decision to start below threshold and stop at or above target. Its subject is a digital prototype. The hardware brief adds the physical four-hour cycle, direct buzzer circuit, pack divider and star ground. The final component decision permits the original 5 V relay as the sole additional module. The drawings and wire tables use that configuration throughout.

### Project component sheets

**Source** **Design evidence used**

understand.md · SIS project Static prototype, automation rule, adjustable threshold and dashboard overview status.

1 · ESP32-WROOM CH340, Board supply, ADC1 inputs, GPIO18, GPIO26, GPIO27 and board variant 38-pin checks.

2 · Soil moisture sensor Two electrodes, AO/DO functions, 3V3 supply, GPIO34 and disconnect bias.

3 · 1-channel relay module Songle contact set, active-HIGH/LOW variants, logic current, reset behavior and coil drive.

4 · Submersible pump Polarity, submerged operation, unknown motor type, peak current and flow testing.

5 · SG90 micro servo Three lead colors, 50 Hz, operating rail, motion limits and brownout checks.

6 · Buzzer module MH-FMD/FC-07 conflict, PNP stage, 3V3 direct control, 10 kΩ pull-up and alert patterns.

7 · 2S battery pack Pack protection uncertainties, 6.8/6.4 V candidate limits and recovery hysteresis.

8 · LM2596 buck converter Regulator envelope, thermal uncertainty, low-input headroom and physical star routing.

10 · Master power switch Three-lug illuminated rocker, continuity tests and missing DC rating.

### Manufacturer references

- Espressif, [ESP32-DevKitC V4 reference header layout and power options](https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html). Reference geometry for the board family. The CH340 clone must be checked against its labeling.
- Espressif, [ESP32 hardware design guidelines](https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html) and [classic ESP32 ADC recommended measurement](https://docs.espressif.com/projects/esp-idf/en/v4.3/esp32/api-reference/peripherals/adc.html) [ranges](https://docs.espressif.com/projects/esp-idf/en/v4.3/esp32/api-reference/peripherals/adc.html). Used for ADC filtering, range and calibration checks.
- Texas Instruments, [LM2596S-ADJEVM evaluation module](https://www.ti.com/tool/LM2596S-ADJEVM). Reference operating conditions at a regulated 5 V. The actual converter requires a lower-input load test.

**Resolved design differences.** This revision uses the original 100 kΩ / 47 kΩ divider, powers the soil module from 3V3 and keeps the probe in soil during continuous monitored watering. The component sheets also discuss pulse/soak testing. The continuous feedback cycle above follows the requested physical operation. No additional interface board, tank sensor or external transistor is installed.
