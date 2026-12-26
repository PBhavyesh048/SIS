# Smart Automatic Irrigation System: 2D Circuit and Wiring Specification

MEGATRONICALS NETWORK | Rev A | 2026-12-20
Companion file: `smart_irrigation_iot_wiring.svg` (pictorial wiring diagram, same nets and colors as below).

## 0. Source of truth and how conflicts were handled

- `understand.md` was **not attached**. The locked rules were taken from the prompt text (9-component inventory, buzzer rules, star-ground rule, GPIO35 divider, TBD rules) and cross-checked against the 10 component research files.
- **Provenance tags:** `[DS]` datasheet or printed marking | `[VAR]` clone/variant typical, verify on your unit | `[CALC]` calculated or design choice | `[CAD]` geometry/pin order read from the 3D reference data | `[SPEC]` value locked by your project spec (not a datasheet) | `Not specified in source`.
- **Rule applied everywhere:** any pin or rating that is not specified is shown as `TBD`, never invented.

| # | Conflict or finding | Decision in this spec |
| :-- | :--- | :--- |
| C1 | Prompt: soil AO GPIO and relay IN GPIO + polarity are `Not specified in source`. Component research files propose `GPIO34` (soil AO) and `GPIO26` (relay IN). | Both are **TBD verification gates** in the netlist and SVG (amber dashed). The research proposals are listed only as *candidates*, not locked. Say the word and I flip them to solid. |
| C2 | SG90 PWM GPIO: the ESP32 and SG90 research files both name `GPIO18`; the prompt says flag only if not in the attached source. | Drawn **solid yellow on GPIO18**, tagged `[research files 1 and 5]`. Still a bench-verify item (G10). |
| C3 | Divider: prompt locks 100 kΩ / 47 kΩ (1.92 V at 6.0 V, 2.69 V at 8.4 V). Battery research proposed 47 kΩ / 18 kΩ (2.33 V max). | Prompt value kept `[SPEC]`. **Gate G7:** 2.69 V sits above the ~2.45 V usable ADC range quoted in the soil and ESP32 notes at 11 dB. Low-battery detection (6.0 to 6.8 V, 1.92 to 2.17 V) is inside the usable range. Only the full-charge top end may saturate. |
| C4 | Pack capacity: prompt says 1500 mAh; battery research says capacity `Not specified in source` (nothing printed). | 1500 mAh kept `[SPEC]`, flagged unverified. |
| C5 | Prompt says 6.0 V pack cutoff. Buck research shows rail sag can begin at a resting pack voltage of about 5.7 to 6.3 V under surge. | 6.0 V is a **hardware floor, not an operating floor**. Firmware lockout thresholds from the battery file are `[CALC]` proposals (Section 5). |
| C6 | "Pump stops as soon as moisture rises above target" vs the servo/pump stagger rule. | Interpreted as: stop at the **first re-measurement** after each bounded pump pulse (pulse, relay OFF, dip, read, retract, decide). The servo never moves while the relay is ON. |

## 1. Nets and colors

| Net | Meaning | Wire color | Notes |
| :--- | :--- | :--- | :--- |
| `VBAT_P` | Pack positive, before fuse | Red | 20 to 22 AWG, never jumper wires `[DS research]` |
| `VBAT_F` | After fuse, to switch lug A | Red | |
| `VSW` | Switch lug B to LM2596 `IN+` and divider top | Red | Divider tapped **after** the switch |
| `V5` | LM2596 `OUT+` regulated rail | Red | Target 5.00 to 5.05 V unloaded `[DS research]` |
| `PUMP_P` | Relay `NO` to pump (+) | Red | Switched 5 V |
| `V3V3` | ESP32 `3V3` pin via one junction | Orange | Buzzer VCC, buzzer pull-up, soil VCC only |
| `GND_STAR` | Single star-ground node | Black | Every ground returns here |
| `SIG_VSENSE` | Divider midpoint to `GPIO35` | Teal | ADC1_CH7 |
| `SIG_BUZ_IO` | `GPIO27` to buzzer `I/O` | Green | Active-LOW |
| `SIG_SERVO_PWM` | `GPIO18` to SG90 signal | Yellow | 50 Hz LEDC |
| `SIG_SOIL_AO` | Soil `AO` to ESP32 ADC1 pin **TBD** | Amber dashed | Unverified |
| `SIG_RELAY_IN` | ESP32 GPIO **TBD** to relay `IN` | Amber dashed | Unverified, polarity TBD |

## 2. Complete netlist and wire table

Status key: **OK** = consistent with sources | **BENCH** = verify on the real part | **OPEN** = TBD gate, do not wire until resolved.

### 2.1 Power input and regulation

| Component | Pin | Net | Wire | Rail / signal | Provenance | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 18650 2S1P pack (#pack-lab) | Red lead (+) | `VBAT_P` | Red | 6.0 to 8.4 V DC, 7.4 V nominal | `[DS]` 7.4 / 8.4 V Li-ion; `[SPEC]` 6.0 V cutoff, 1500 mAh | BENCH (G1) |
| 18650 2S1P pack | Black lead (-) | `GND_STAR` | Black | 0 V | `[DS]` | BENCH (G1) |
| Inline fuse | Pin 1 | `VBAT_P` | Red | Series protection | Rating: `Not specified in source` | OPEN (G2) |
| Inline fuse | Pin 2 | `VBAT_F` | Red | | | OPEN (G2) |
| Pack protection / BMS | n/a | n/a | n/a | | `Not specified in source` | OPEN (G3) |
| Master switch (KCD1-5 SPST) | Lug A (line in) | `VBAT_F` | Red | Live even when OFF | Lug role `[VAR]` (identify by meter) | BENCH (G4) |
| Master switch | Lug B (load out) | `VSW` | Red | 6.0 to 8.4 V when ON | `[VAR]` | BENCH (G4) |
| Master switch | Lug L (lamp) | none | none | Insulate with heat-shrink | `[VAR]` | OK |
| Master switch | DC current rating | n/a | n/a | 6 A 250 V AC printed (AC only) | DC rating: `Not specified in source` | OPEN (G4) |
| LM2596S-ADJ (#lm2596-lab) | `IN+` | `VSW` | Red | 4.5 to 40 V in | `[DS]` | OK |
| LM2596S-ADJ | `IN-` | `GND_STAR` | Black | 0 V | `[DS]` (confirm `IN-`/`OUT-` common) | BENCH (G5) |
| LM2596S-ADJ | `OUT+` | `V5` | Red | 5.00 to 5.05 V after trim | `[CALC]` target | BENCH (G5) |
| LM2596S-ADJ | `OUT-` | `GND_STAR` | Black | 0 V | `[DS]` | BENCH (G5) |
| Divider R1 100 kΩ | Top | `VSW` | Red | | `[SPEC]` | OK |
| Divider R1 / R2 | Midpoint | `SIG_VSENSE` | Teal | 1.92 V (6.0 V) to 2.69 V (8.4 V) | `[SPEC]`, `[CALC]` voltages | BENCH (G7) |
| Divider R2 47 kΩ | Bottom | `GND_STAR` | Black | | `[SPEC]` | OK |

### 2.2 Logic core (ESP32-WROOM-32, 38-pin, CH340C, AMS1117-3.3)

| Pin | Net | Wire | Rail / signal | Provenance | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `5V` (left header, bottom) | `V5` | Red | 4.5 V or more under load | `[DS]` (3.3 V + about 1.1 V LDO dropout) | OK; never with USB (G14) |
| `3V3` (left header, top) | `V3V3` via junction | Orange | 3.0 to 3.6 V | `[DS]` | OK |
| `GND` (right header, 7th pin) | `GND_STAR` via GND bus | Black | 0 V | `[CAD]` | OK |
| `GPIO35` (ADC1_CH7) | `SIG_VSENSE` | Teal | Analog in, input-only | `[SPEC]` | BENCH (G7) |
| `GPIO27` | `SIG_BUZ_IO` | Green | 3.3 V digital out (ADC2 pin, digital use only) | `[SPEC]` | OK |
| `GPIO18` | `SIG_SERVO_PWM` | Yellow | 3.3 V PWM, 50 Hz LEDC | research files 1 and 5 | BENCH (G10) |
| ADC1 pin for soil `AO` | `SIG_SOIL_AO` | Amber dashed | Analog in, 3.3 V max | `Not specified in source` | OPEN (G8) |
| GPIO for relay `IN` | `SIG_RELAY_IN` | Amber dashed | 3.3 V digital out | `Not specified in source` | OPEN (G9) |
| `GPIO1` / `GPIO3` | none | none | UART0 to CH340C | `[DS]` | Keep free |

Candidates only (not locked): soil AO `GPIO34` (ADC1_CH6, input-only) and relay IN `GPIO26` appear in the component research. Avoid ADC2 for the soil input (Wi-Fi breaks ADC2 reads) and avoid strapping pins 0, 2, 5, 12, 15.

### 2.3 Sensing (soil probe HL-69 / HW-080 + HW-103 / YL-38 module)

| Component | Pin | Net | Wire | Rail / signal | Provenance | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| HW-103 module | `VCC` | `V3V3` | Orange | 3.3 V so AO stays at or below 3.3 V | `[DS]`, `[VAR]` | OK |
| HW-103 module | `GND` | `GND_STAR` | Black | | | OK |
| HW-103 module | `AO` | `SIG_SOIL_AO` | Amber dashed | Higher = drier | `[VAR]` | OPEN (G8) |
| HW-103 module | `DO` | none | none | Optional, not used | `[VAR]` | OK |
| Probe to module | 2-wire cable (red + tan) | internal | Red / tan | Electrode drive | `[CAD]` | OK |

Header order `VCC, GND, DO, AO` is typical `[VAR]`; confirm the printed labels on your board.

### 2.4 Actuators and switching

| Component | Pin | Net | Wire | Rail / signal | Provenance | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| SG90 (#sg90-lab) | Brown / black (GND) | `GND_STAR` | Brown or black | 0 V | `[VAR]` | OK |
| SG90 | Red (VCC) | `V5` | Red | 4.8 to 6.0 V; **never** ESP32 3V3 or USB | `[DS]` | OK |
| SG90 | Orange / yellow (PWM) | `SIG_SERVO_PWM` | Yellow | 50 Hz, 3.3 V LEDC | `[DS]` | BENCH (G10) |
| Relay module (#relay) | `VCC` | `V5` | Red | Coil 5 V, 71.4 mA | `[DS]` | OK |
| Relay module | `GND` | `GND_STAR` | Black | | `[DS]` | OK |
| Relay module | `IN` | `SIG_RELAY_IN` | Amber dashed | Polarity TBD | `Not specified in source` (likely active-HIGH `[VAR]`) | OPEN (G9) |
| Relay (Songle SRD-05VDC-SL-C) | `COM` | `V5` via PTC/fuse | Red | Switched supply | `[DS]` | OK (PTC value OPEN) |
| Relay | `NO` | `PUMP_P` | Red | Closes when ON | `[DS]` | OK |
| Relay | `NC` | none | none | Leave open | `[DS]` | OK |
| Pump PTC / fuse | In COM branch | n/a | n/a | | Rating: `Not specified in source` | OPEN (G11) |
| DC submersible pump (#pump-lab) | Red (+) | `PUMP_P` | Red | 3 to 5 V class, 130 to 220 mA typical | `[VAR]` | BENCH (G11) |
| DC submersible pump | Black (-) | `GND_STAR` | Black | Direct return, not via ESP32 | `[DS research]` | OK |
| Flyback diode (1N5819 / 1N4007) | Cathode to pump (+), anode to (-) | n/a | n/a | Across pump terminals | `[DS research]`, required | BENCH (G11) |

### 2.5 Buzzer (MH-FMD, 3-pin active-LOW)

| Pin | Net | Wire | Rail / signal | Provenance | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GND` | `GND_STAR` | Black | 0 V | `[CAD]` header order GND, I/O, VCC | OK |
| `I/O` | `SIG_BUZ_IO` | Green | LOW = ON, about 2.6 mA base current | `[CALC]` | BENCH (G12) |
| `VCC` | `V3V3` | Orange | **3.3 V only** | `[CALC]` | OK |
| 10 kΩ pull-up | `GPIO27` net to `V3V3` | Green / orange | Holds buzzer OFF during boot and reset | `[SPEC]` | OK |
| Optional 2N3904 branch | See Section 4 | Dashed grey | OPTIONAL, not fitted | `[CALC]` | OPTIONAL |

Firmware: set `digitalWrite(27, HIGH)` before or at `pinMode(27, OUTPUT)`. With direct 3V3 wiring, `GPIO27 = LOW` means buzzer ON.

### 2.6 Recommended passives (not part of the locked 9; shown only as notes)

| Part | Where | Purpose | Provenance |
| :--- | :--- | :--- | :--- |
| 330 μF to 470 μF, 16 to 25 V low-ESR | Across LM2596 `IN+` / `IN-` | Input stiffening | `[CALC]` |
| 470 to 1000 μF + 100 nF | Star block on `V5`, and at the servo | Servo and Wi-Fi bursts | `[CALC]` |
| About 10 kΩ pull-down | `GPIO18` | No servo twitch at boot | design practice |
| About 10 kΩ fail-safe | Relay `IN` to the OFF level | Pump OFF on reset; value and direction depend on G9 | design practice, polarity TBD |
| 100 nF | `GPIO35` to GND; soil VCC to GND | ADC and supply noise | `[CALC]` |
| 100 nF | Across pump terminals | Brushed-motor EMI | `[DS research]` |

## 3. 2D schematic block layout

```
 [A] POWER INPUT AND REGULATION
  Pack 2S1P (+) --fuse(TBD)--> Switch A..B --VSW--> LM2596 IN+      OUT+ --V5--> [D] and ESP32 5V
  Pack (-) ----------------------------------------> LM2596 IN-      OUT- ---------> [B]
  VSW --R1 100k--+--R2 47k--> GND_STAR
                 +--> ESP32 GPIO35 (SIG_VSENSE)

 [B] STAR-GROUND NODE (single common point)
  LM2596 IN-, OUT- | pack (-) | divider R2 | ESP32 GND | soil GND | buzzer GND
  SG90 GND | relay GND | pump (-)

 [C] LOGIC CORE
  ESP32 3V3 --J1--+--> buzzer VCC
                  +--> 10k pull-up --> GPIO27 ---> buzzer I/O
                  +--> soil VCC
  ESP32 5V <-- V5          ESP32 GPIO18 --> SG90 PWM
  ESP32 [ADC1 pin TBD] <-- soil AO          ESP32 [GPIO TBD] --> relay IN

 [D] ACTUATORS AND SWITCHING
  V5 --> SG90 VCC (own branch)
  V5 --> relay VCC;   V5 --PTC(TBD)--> relay COM --NO--> pump (+);   pump (-) --> GND_STAR
  Flyback diode across pump

 [E] SENSING
  Soil probe (HL-69 / HW-080) --2-wire--> HW-103 / YL-38 module (VCC 3V3, GND, AO to TBD pin)
```

Wiring rules carried into the diagram: servo and pump return currents never pass through ESP32 header GND pins; power wiring is soldered or on screw terminals, not DuPont; the 5V trunk is 22 AWG or thicker and as short as practical.

## 4. Mapping to the non-blocking firmware state machine

No `delay()` anywhere. One `millis()` scheduler; the buzzer is a separate non-blocking sub-machine that can run during any state.

| State | Hardware touched | Nets | Exit condition |
| :--- | :--- | :--- | :--- |
| `IDLE_WAIT` | none (Wi-Fi dashboard keeps serving) | none | 4 h timer elapsed |
| `BATT_CHECK` | ESP32 reads divider | `SIG_VSENSE` | Battery OK, else `FAULT_LOWBATT` |
| `SERVO_DIP` | SG90 ramped, small angle steps | `SIG_SERVO_PWM`, `V5` | Probe in soil (soil, **not** water) |
| `SETTLE_READ` | Median of N ADC1 samples | `SIG_SOIL_AO` | Valid reading, else `FAULT_SENSOR` |
| `SERVO_RETRACT` | SG90 ramp back, then detach | `SIG_SERVO_PWM` | Retracted |
| `DECIDE` | none | none | Moisture below threshold, go `PUMP_ON`; at or above target, back to `IDLE_WAIT` |
| `PUMP_ON` | Relay ON, bounded pulse | `SIG_RELAY_IN`, `PUMP_P` | Pulse ended or max runtime |
| `PUMP_SOAK` | Relay OFF, wait | none | Soak elapsed, then re-dip (back to `SERVO_DIP`) |
| `FAULT_*` | Buzzer pattern, Serial + dashboard log | `SIG_BUZ_IO` | Pattern ends on its own; fault stays latched in log |

Staggering: never move the servo while the relay is ON; offset relay, servo and buzzer events by a few hundred ms.
Thresholds, pulse length, soak time, runtime cap, dip angles: `Not specified in source`. Keep them as named constants.

### Buzzer fault patterns (buzzer silent during normal watering)

Active buzzer, fixed pitch, so faults differ by beep count and length. All timings are proposed `[CALC]` design choices to tune on the bench, and each pattern self-limits (no acknowledge button in the BOM).

| # | Fault | Trigger | Pattern (proposed) |
| :-- | :--- | :--- | :--- |
| 1 | Critical low soil moisture | Moisture still below the critical level after the retry limit | 2 short beeps |
| 2 | Empty water tank (dry-run / timeout) | Max pump runtime hit, or moisture fails to rise after N pulses (no level sensor, so inferred) | 1 long + 2 short |
| 3 | Circuit / sensor fault | Reading pinned at 0 or 4095, high sample spread, open or shorted probe | 4 short |
| 4 | Low battery | `GPIO35` pack voltage at or below the warning level | 5 short |

Every fault is mirrored to the Serial Monitor and the Wi-Fi dashboard, for example `[ALERT] t=<s> code=<DRY_BREACH|EMPTY_TANK|SENSOR_FAULT|LOW_BATT> latched=<0|1>`.

Low-battery levels from the battery research (design choices, tune to your cell datasheet): warning at or below 6.8 V (3.4 V per cell), lockout at or below 6.4 V, release above about 7.0 V; hard floor 6.0 V enforced by a protection board, not firmware.

## 5. Safety callouts and verification gates

| Gate | Item | What to do | Status |
| :--- | :--- | :--- | :--- |
| **G0** | **Buzzer 5 V backfeed** | VCC on `3V3` only. On 5 V, the on-board PNP stays on (buzzer cannot turn off) and about 1 mA flows into `GPIO27`, which is not 5 V tolerant. Before connecting `GPIO27`: power the module from 3.3 V, measure `I/O` to GND (never above 3.3 V), confirm no low-value path from `I/O` to `VCC` with power off. | Hard rule |
| **G0b** | **Servo brownout rule** | SG90 from the external 5 V rail only, never ESP32 3V3 or USB (stall about 650 mA `[VAR]`). Star-wire it, add bulk capacitance, rate the buck at 2 A or more, never move it while the pump runs. Do not disable the ESP32 brownout detector; log `esp_reset_reason()`. | Hard rule |
| **G0c** | **Multimeter pre-load check** | Connect only the LM2596 and a multimeter to the pack (through fuse and switch). Trim `OUT+` to 5.00 to 5.05 V unloaded, check at 6.4, 7.4, 8.4 V input, then add loads one at a time (ESP32 first, not together with USB). Seal the trimmer afterwards. | Do first |
| G1 | Pack | Measure open-circuit voltage: 7.2 to 8.4 V = 2S; about 3.6 to 4.2 V = cells in parallel. Verify polarity at every connector; do not use the barrel connectors. Capacity (1500 mAh) unconfirmed. | BENCH |
| G2 | Fuse | Rating, DC voltage rating and interrupt rating all `Not specified in source`. | OPEN |
| G3 | BMS / protection | `Not specified in source`. Pack looks unprotected, so a hardware low-voltage cutoff is mandatory before unattended use. | OPEN |
| G4 | Switch | Identify lugs by continuity (rocker `I` = contacts closed). DC rating `Not specified in source` (printed rating is AC). Insulate every rear lug; fuse stays ahead of it. | OPEN / BENCH |
| G5 | LM2596 | Check `IN-` / `OUT-` continuity, trimmer seated, no reverse-polarity protection (use a polarized latching connector). Rail sag can start around 5.7 to 6.3 V pack voltage under surge `[CALC]`; bench-test the knee. | BENCH |
| G6 | Rail headroom | Do not treat 6.0 V as safe operating voltage; lockout earlier (Section 4). | Design |
| G7 | GPIO35 divider | 2.69 V at 8.4 V exceeds the about 2.45 V usable ADC range at 11 dB. Calibrate with a multimeter, add 100 nF at the pin, tap after the switch, and consider 47 kΩ / 18 kΩ if the top end saturates. | BENCH |
| G8 | Soil AO pin | **GPIO not specified.** Pick a free ADC1 pin, then measure AO with only VCC (3V3) and GND connected: must be 3.3 V or lower. Test an unplugged probe (can read like dry soil), and DO polarity if ever used. | OPEN |
| G9 | Relay IN pin and polarity | **GPIO and polarity not specified.** Bench test at 5 V: IN to GND clicks = active-LOW; else IN to 5 V through about 1 kΩ clicks = active-HIGH. With `IN` disconnected, measure `IN` to GND: about 0 V is safe to wire to a GPIO; 3.3 V or more means do not wire directly (use a 2N3904 inverter). Choose the fail-safe resistor direction from this result. | OPEN |
| G10 | SG90 PWM pin and angles | Confirm `GPIO18`, add a pull-down, calibrate retract and dip angles and keep a margin inside the end-stops. Probe may stay in soil if power is cut mid-dip. | BENCH |
| G11 | Pump | Bench run at 5 V in water and read the current; stall current and PTC/fuse rating `Not specified in source`. Check diode orientation (cathode to red). Never run dry; prevent siphoning. | OPEN / BENCH |
| G12 | Buzzer model + type | **MH-FMD vs `Buzzer Module - FC-07_2.SLDASM` discrepancy:** confirm which part you actually hold. **Active vs passive bench test:** power at 3.3 V, touch `I/O` to GND: continuous tone = active (`digitalWrite`), single click = passive (`ledc` PWM). | OPEN |
| G13 | Star ground | Continuity-check that all grounds meet at the one node; no servo, pump or relay return through ESP32 header pins. | BENCH |
| G14 | USB vs 5V pin | Do not power USB and the buck at the same time unless a series Schottky is fitted. | Hard rule |

### Optional 2N3904 5 V buzzer branch (drawn dashed, OPTIONAL, not fitted)

Module VCC on 5 V; `GPIO27` to about 1 kΩ to NPN base with a base pull-down; emitter to GND; collector to module `I/O`; `I/O` pulled up to the same 5 V. Firmware logic inverts (`GPIO27` HIGH = buzzer ON). `GPIO27` never sees 5 V. Component values are `[CALC]` design choices.

## 6. Open items checklist (everything marked TBD)

1. Soil AO ESP32 ADC1 GPIO (G8)
2. Relay IN ESP32 GPIO and trigger polarity (G9)
3. Fuse rating (G2) and pump PTC/fuse rating (G11)
4. BMS / protection board spec (G3)
5. Switch DC current rating (G4)
6. Moisture thresholds, pulse length, soak time, runtime cap, servo angles (firmware constants)
7. MH-FMD vs FC-07 and active vs passive (G12)
