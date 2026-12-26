# Smart Automatic Irrigation System (SIS)

## Circuit and wiring research pack: diagram, netlist, safety gates, component research

MEGATRONICALS NETWORK \| Rev A \| 2026-12-20 \| ESP32-WROOM-32 prototype, 9 locked components

# Contents

**Part A** **Circuit design** Pictorial wiring diagram, overview page (vector, zoomable) 2 Diagram zoom pages (4): power and buzzer, ESP32 and sensing, relay and pump, star node and legend 3 Circuit specification: conflicts resolved, nets, full netlist and wire table, block layout, state machine, 17 verification gates 7

**Part B** **Component research (10 files, full text)**

1. ESP32-WROOM CH340 38-pin 13
2. Soil moisture sensor (HL-69 / HW-080 + HW-103) 18
3. Relay module (Songle SRD-05VDC-SL-C) 23
4. DC submersible pump 28
5. SG90 servo 32
6. Buzzer module (MH-FMD) 36
7. 18650 2S battery pack 41
8. LM2596 buck converter 47
9. Jumper wires 52
10. Master power switch 57

**How to read this pack** Tags: \[DS\] datasheet \| \[VAR\] clone-dependent, verify on your unit \| \[CALC\] calculated or design choice \| \[CAD\] from 3D reference data \| \[SPEC\] locked by project spec. Anything not specified in the sources is shown as TBD / "Not specified in source". No GPIO number, fuse, BMS or rating has been invented.

Open TBD gates: soil AO pin, relay IN pin + polarity, fuse, BMS, switch DC rating, pump PTC, MH-FMD vs FC-07 and active vs passive buzzer.

Bookmarks panel lists every section. Diagram pages are vector: zoom in to read pin labels.

# Smart Automatic Irrigation System \| IoT Wiring Diagram (pictorial)

### MEGATRONICALS NETWORK \| 9 locked components \| all grounds to ONE star node 3V3 rail (orange) 3V3 to soil VCC

### 18650 Li-ion PACK, 2S1P I O

**INLINE** **FUSE** **MASTER** **POWER** **SWITCH** **SOIL** **MOISTURE** **MODULE** **(HW-103** **/** **YL-38)**

**V\_BAT+** KCD1-5 SPST round rocker **DC** **rating** **TBD** **-** **Not** **specified** **in** **source**

**18650** **CELL** **1** **L** **A** **B** **3V3** **dashed** **amber** **~~=~~** **UNVERIFIED** **connection** VCC PWR **HL-69** **/** **HW-080**

(6 A / 250 V AC printed ~~=~~ AC only) **rating** **TBD** A / B ~~=~~ contacts, L ~~=~~ lamp lug (insulate, leave open) junction GND resistive probe

Not specified in source identify lugs by meter before wiring DO

**18650** **CELL** **2** **3V3** GND **ESP32** **ADC1** **GPIO** **(soil** **AO)** AO LM393 OUT **TBD** **-** **Not** **specified** **in** **source** HW-103 / YL-38

- EN IO23

### ESP32-WROOM-32 DO: not used

**V\_BAT-** IO36 2.4 GHz Wi-Fi + BT IO22

Header order VCC-GND-DO-AO is typical; confirm silkscreen.

7.4 V nominal \| 6.0 V cutoff \| 8.4 V max IO39 TX Power from 3V3 so AO stays \<~~=~~ 3.3 V. probe cable (red + tan) 1500 mAh **V\_SW** **(after** **switch)**

IO34 RX **Protection** **/** **BMS:** **TBD**

**Not** **specified** **in** **source** **R1** **100** **kOhm** **IO35** IO21 **ESP32** **GND**

**Set** **OUT** **~~=~~** **5** **V,** **verify** **with** **multimeter** **GPIO35** **(ADC1\_CH7)** **sense** IO32 **GND** **BEFORE** **connecting** **any** **load**

IO33 IO19

**IN+** **OUT+** 1.92 V (6.0 V) - 2.69 V (8.4 V) **GPIO18** **PWM** **(SG90** **signal)** **R2** **47** **kOhm** IO25 **IO18**

**LM2596S**

- IO26 IO5

### 470 GPIO27 ▪ IO27 ESP32 DevKit, 38-pin IO17 arm carries probe,SOIL (not water)

**10** **kOhm** CH340C USB-UART + AMS1117-3.3 **TOWER** **PRO** dips into SOIL **IN-** **OUT-** IO14 IO16 Micro Servo 9g SG90 **LM2596S-ADJ** **buck,** **4.5-40** **V** **in** **logic** **is** **3.3** **V,** **NOT** **5** **V** **tolerant**

- IO12 IO4 **brown/black** **~~=~~** **GND** 102 **red** **~~=~~** **external** **5** **V** GND GND IO0 **orange/yellow** **~~=~~** **PWM**

### + I/O SG90 9 g MICRO SERVO (4 h dip)

VCC IO13 IO2

MH-FMD 50 Hz PWM, 0-180 deg. 5 V ONLY from LM2596 rail

**+5**

- SD2 IO15 **BUZZER** **MODULE** **MH-FMD** **(active-LOW)** **bus** **Vbus**

SD3 SD1 VCC on 3V3 ONLY \| I/O pulled up 10 kOhm to 3V3

**GND** **NO** **switched** **+5** **V**

**FC-07** **model** **flag:** **bench** **test** **before** **wiring** CMD SD0

CH340C 1117 VCC **SONGLE**

- **5V** CLK GND **COM** **ESP32** **GPIO** **(relay** **IN)** **SRD-05VDC-SL-C**

**+5** **V** **to** **ESP32** **5V** **pin**

**+5** **V** **TBD** **-** **Not** **specified** **in** **source** IN 10A 250VAC / 30VDC **NC**

trigger polarity: TBD (bench test) **OPTIONAL** **-** **not** **fitted** **(louder** **5** **V** **branch)**

2N3904 NPN level inverter **1-CH** **5** **V** **RELAY** **MODULE**

collector: module I/O EN BOOT coil 5 V / 71.4 mA \| non-isolated \| NC unused

out 1 kOhm

**Relay** **COM** **fed** **from** **+5** **V** **rail** GPIO27

**Micro-USB** **(do** **NOT** **power** **USB** **+** **5V** **pin** **together)** + module VCC on 5 V, I/O 10 kOhm to 5 V

firmware polarity invertsemitter:(HIGHGND~~=~~ ON) **PTC** **/** **fuse** **(pump** **branch)**

GPIO27 never sees 5 V **rating** **TBD** **-** **Not** **specified** **in** **source**

flyback diode, cathode to +

### STAR-GROUND NODE: one common point for LM2596 IN- / OUT-, ESP32, soil module, buzzer, SG90, relay, pump, divider DC SUBMERSIBLE PUMP 3-5 V

**pump** **return** (drawn as a busbar for routing clarity: one physical terminal block / solder junction. No ground returns through ESP32 header pins.) polarity-sensitive: never reverse

keep dry-run / siphon safeguards

### +5 V trunk (22 AWG or thicker, soldered / terminals) LEGEND AND SAFETY CALLOUTS

Red: regulated +5 V rail / battery positive (V\_BAT+, V\_SW)

Orange: 3.3 V logic rail (ESP32 3V3 only: buzzer VCC, 10k pull-up, soil VCC)

Black: ground, all returns converge on ONE star-ground node

Green: GPIO27 (buzzer I/O) Teal: GPIO35 (battery divider)

Yellow: SG90 PWM (GPIO18)

Amber dashed: UNVERIFIED (soil AO pin, relay IN pin + polarity)

Dot = junction. Arc hop = crossing, NOT connected. Every TBD stays TBD until verified.

**1** Buzzer VCC strictly on 3V3, NO direct 5 V: prevents ~1 mA backfeed into GPIO27 and turn-off failure.

**2** SG90 powered ONLY from the external 5 V LM2596S-ADJ rail, never ESP32 3V3 / USB. Never move the servo while the pump runs (brownout).

**3** Multimeter: set and check LM2596S-ADJ V\_OUT BEFORE connecting any downstream load.

**4** MH-FMD vs FC-07 model flag. Bench test at 3.3 V: touch I/O to GND: continuous tone = active (digitalWrite), single click = passive (LEDC PWM).

**5** TBD gates: soil AO pin, relay IN pin + polarity, fuse, BMS, switch DC rating, pump PTC. GPIO35 reads ~2.69 V at 8.4 V: check ADC range.

Rev A \| 2026-12-20 \| built from the 10 verified component research files

## Zoom 1 of 4: power input, regulation, divider and buzzer

## 18650 Li-ion PACK, 2S1P I O

### INLINE FUSE MASTER POWER SWITCH V\_BAT+ KCD1-5 SPST round rocker

### DC rating TBD - Not specified in source 18650 CELL 1 L A B 3V3

(6 A / 250 V AC printed ~~=~~ AC only) **rating** **TBD** A / B ~~=~~ contacts, L ~~=~~ lamp lug (insulate, leave open) junction

### Not specified in source identify lugs by meter before wiring 18650 CELL 2 3V

EN

### V\_BAT- IO

### 7.4 V nominal \| 6.0 V cutoff \| 8.4 V max IO 1500 mAh V\_SW (after switch)

IO

### Protection / BMS: TBD Not specified in source R1 100 kOhm IO

**Set** **OUT** **~~=~~** **5** **V,** **verify** **with** **multimeter** **GPIO35** **(ADC1\_CH7)** **sense** IO

**BEFORE** **connecting** **any** **load**

IO

1.92 V (6.0 V) - 2.69 V (8.4 V)

**IN+** **OUT+** **R2** **47** **kOhm** IO

**LM2596S**

| 470 |  | **GPIO27** |  | IO |
| ---: | ---: | ---: | --- | --- |
|  |  |  |  | **IO** |
|  |  | **10** | **kOhm** |  |
| **IN-LM2596S-ADJ** **buck,** **4.5-40** **VOUT-in** |  |  |  | IO |
|  |  |  |  | IO |
|  | GND102 |  |  | GN |

GN

## + I/O

VCC IO

MH-FMD

SD

### BUZZER MODULE MH-FMD (active-LOW)

SD

VCC on 3V3 ONLY \| I/O pulled up 10 kOhm to 3V3

**FC-07** **model** **flag:** **bench** **test** **before** **wiring** CM

**5V**

### +5 V to ESP32 5V pin +5 V

### OPTIONAL - not fitted (louder 5 V branch) 2N3904 NPN level inverter

collector: module I/O

1 kOhm GPIO27

| + module VCC on 5 | V, I/O 10 kOhm | to 5 V |
| --- | --- | --- |
| firmware polarity inverts | (HIGH ~~=~~ ON) |  |
|  | emitter: GND |  |
| GPIO27 never sees 5 | V |  |

**Mic**

## Zoom 2 of 4: ESP32, soil sensor and SG90 servo

|  | **3V3** **rail** **(orange)** |  |  |  |  |  |  |  |  |  | **3V3** | **to** **soil** **VCC** |  |  |  |  |  |  |  |  |  |
| --- | --- | --- | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | ---: | --- | --- | --- | --- | --- | --- | --- |
|  |  |  |  |  |  |  |  |  |  |  |  | **SOIL** **MOISTURE** |  |  |  |  | **MODULE** **(HW-103** **/** **YL-38)** |  |  |  |  |
| **3V3** |  | **dashed** |  | **amber** |  | **~~=~~** |  |  |  | **UNVERIFIED** | **connection** | VCC |  |  |  |  | PWR |  |  |  | **HL-69** **/** **HW-080** |
| junction | ▪ **3V3** GND▪ EN IO23**ESP32-WROOM-32**▪ IO36 2.4 GHz Wi-Fi + BT IO22▪ IO39 TX▪ IO34 RX |  | **TBD** | **ESP32-** | **Not** |  | **ADC1** |  | **specified** | **GPIO** | **(soil** **AO)in** **source** | GNDDOAODO: not usedHeader order VCC-GND-DO-AOPower from |  | HW-1033V3 | LM393 | so | OUT/ YL-38is typical; confirm silkscreen.AO stays \<~~=~~ 3.3 V. probe | cable | (red | + | resistive probetan) |
| **PIO27** | ▪ **IO35** IO21▪ IO32 **GND**▪ IO33 IO19▪ IO25 **IO18**▪ IO26 IO5▪ **IO27** **ESP32** **DevKit,** **38-pin** IO17 |  |  |  | **GPIO18** |  |  | **ESP32** | **PWM** |  | **GND(SG90** **signal)** |  |  |  |  |  |  | arm | carries |  | **SOIL** **(not** **water)**probe, |
| **0** **kOhm** | CH340C USB-UART + AMS1117-3.3▪ IO14 IO16**logic** **is** **3.3** **V,** **NOT** **5** **V** **tolerant**▪ IO12 IO4▪ GND IO0▪ IO13 IO2▪ SD2 IO15 |  |  |  |  |  |  |  |  |  |  | **brown/black** **~~=~~** **GNDred** **~~=~~** **external** **5** **Vorange/yellow** **~~=~~** **PWMSG90**50 Hz**+5V** |  | PWM, | **9** |  | **TOWER** **PRO**Micro Servo 9g SG90**g** **MICRO** **SERVO** **(4** **h** **dip)**0-180 deg. 5 V ONLY from LM2596 | dipsrail | into |  | SOIL |
| **ranch)** | ▪ SD3 SD1▪ CMD SD0CH340C 1117▪ **5V** CLK |  | **TBD** | **-**trigger | **ESP32Not** |  | polarity: | **GPIO** | **specified**TBD |  | **(relay** **IN)in** **source**(bench test) | **bus** **busGND** VCCGNDIN |  |  |  |  | **SONGLESRD-05VDC-SL-C**10A 250VAC / 30VDC | **NOCOMNC** |  |  | **switched** **+5** **V** |
|  |  |  |  |  |  |  |  |  |  |  |  | **1-CH** |  |  | **5** |  | **V** **RELAY** **MODULE** |  |  |  |  |
|  | EN BOOT |  |  |  |  |  |  |  |  |  |  | coil 5 V / |  | 71.4 |  |  | mA \| non-isolated \| NC unused |  |  |  |  |

out

**Relay** **COM** **fed** **from** **+5** **V** **rail**

**Micro-USB** **(do** **NOT** **power** **USB** **+** **5V** **pin** **together)**

**PTC** **/** **fuse** **(pump** **branch)** **rating** **TBD** **-** **Not** **specified** **in** **source**

flyback diode, cathode to +

## Zoom 3 of 4: relay, pump and the 5 V trunk g ( p)

50 Hz PWM, 0-180 deg. 5 V ONLY from LM2596 rail **+5**

**bus** **V** **bus**

**GND** **NO** **switched** **+5** **V**

VCC **SONGLE**

**COM** **(relay** **IN)** GND **SRD-05VDC-SL-C**

**fied** **in** **source** IN 10A 250VAC / 30VDC **NC** BD (bench test)

### 1-CH 5 V RELAY MODULE

coil 5 V / 71.4 mA \| non-isolated \| NC unused out

**V** **rail**

**PTC** **/** **fuse** **(pump** **branch)** **rating** **TBD** **-** **Not** **specified** **in** **source**

flyback diode, cathode to +

### DC SUBMERSIBLE PUMP 3-5 V

**pump** **return** polarity~~-~~sensitive: never reverse keep dry-run / siphon safeguards

## Zoom 4 of 4: star-ground node, legend and safety callouts

2N3904 NPN level inverter

collector: module I/O EN BOOT 1 kOhm

GPIO27 **Micro-USB** **(do** **NOT** **power** **USB** **+** **5V** **pin** **together)**

\+ module VCC on 5 V, I/O 10 kOhm to 5 V

firmware polarity inverts (HIGH ~~=~~ ON) emitter: GND

GPIO27 never sees 5 V

**STAR-GROUND** **NODE:** **one** **common** **point** **for** **LM2596** **IN-** **/** **OUT-,** **ESP32,** **soil** **module,** **buzzer,** **SG90,** **relay,** **pump,** **divider**

(drawn as a busbar for routing clarity: one physical terminal block / solder junction. No ground returns through ESP32 header pins.)

### +5 V trunk (22 AWG or thicker, soldere LEGEND AND SAFETY CALLOUTS

Red: regulated +5 V rail / battery positive (V\_BAT+, V\_SW) Orange: 3.3 V logic rail (ESP32 3V3 only: buzzer VCC, 10k pull-up, soil VCC)

Black: ground, all returns converge on ONE star-ground node Green: GPIO27 (buzzer I/O) Teal: GPIO35 (battery divider)

Yellow: SG90 PWM (GPIO18) Amber dashed: UNVERIFIED (soil AO pin, relay IN pin + polarity)

Dot = junction. Arc hop = crossing, NOT connected. Every TBD stays TBD until verified. **1** Buzzer VCC strictly on 3V3, NO direct 5 V: prevents ~1 mA backfeed into GPIO27

and turn-off failure.

**2** SG90 powered ONLY from the external 5 V LM2596S-ADJ rail, never ESP32 3V3 / USB. Never move the servo while the pump runs (brownout).

**3** Multimeter: set and check LM2596S-ADJ V\_OUT BEFORE connecting any downstream load.

**4** MH-FMD vs FC-07 model flag. Bench test at 3.3 V: touch I/O to GND: continuous tone = active (digitalWrite), single click = passive (LEDC PWM).

**5** TBD gates: soil AO pin, relay IN pin + polarity, fuse, BMS, switch DC rating, pump PTC. GPIO35 reads ~2.69 V at 8.4 V: check ADC range.

# Smart Automatic Irrigation System: 2D Circuit and Wiring Specification

MEGATRONICALS NETWORK \| Rev A \| 2026-12-20 Companion file: `smart_irrigation_iot_wiring.svg` (pictorial wiring diagram, same nets and colors as below).

0. **Source of truth and how conflicts were handled**

- `understand.md` was **not attached**. The locked rules were taken from the prompt text (9-component inventory, buzzer rules, star-ground rule, GPIO35 divider, TBD rules) and

cross-checked against the 10 component research files.

- **Provenance tags:** `[DS]` datasheet or printed marking \| `[VAR]` clone/variant typical, verify on your unit \| `[CALC]` calculated or design choice \| `[CAD]` geometry/pin order read

from the 3D reference data \| `[SPEC]` value locked by your project spec (not a datasheet) \| `Not specified in source`.

- **Rule applied everywhere:** any pin or rating that is not specified is shown as `TBD`, never invented.

| **#** | **Conflict or finding** | **Decision in this spec** |
| --- | --- | --- |
| C1 | Prompt: soil AO GPIO and relay IN GPIO + polarity are `Not specified in source`. Componentresearch files propose `GPIO34` (soil AO) and `GPIO26` (relay IN). | Both are **TBD verification gates** in the netlist and SVG (amber dashed). The research proposalsare listed only as _candidates_, not locked. Say the word and I flip them to solid. |
| C2 | SG90 PWM GPIO: the ESP32 and SG90 research files both name `GPIO18`; the prompt says flag only ifnot in the attached source. | Drawn **solid yellow on GPIO18**, tagged `[research files 1 and 5]`. Still a bench-verify item(G10). |
| C3 | Divider: prompt locks 100 kΩ / 47 kΩ (1.92 V at 6.0 V, 2.69 V at 8.4 V). Battery research proposed47 kΩ / 18 kΩ (2.33 V max). | Prompt value kept `[SPEC]`. **Gate G7:** 2.69 V sits above the ~2.45 V usable ADC range quoted in thesoil and ESP32 notes at 11 dB. Low-battery detection (6.0 to 6.8 V, 1.92 to 2.17 V) is inside theusable range. Only the full-charge top end may saturate. |
| C4 | Pack capacity: prompt says 1500 mAh; battery research says capacity `Not specified in source`(nothing printed). | 1500 mAh kept `[SPEC]`, flagged unverified. |
| C5 | Prompt says 6.0 V pack cutoff. Buck research shows rail sag can begin at a resting pack voltage ofabout 5.7 to 6.3 V under surge. | 6.0 V is a **hardware floor, not an operating floor**. Firmware lockout thresholds from the batteryfile are `[CALC]` proposals (Section 5). |
| C6 | "Pump stops as soon as moisture rises above target" vs the servo/pump stagger rule. | Interpreted as: stop at the **first re-measurement** after each bounded pump pulse (pulse, relayOFF, dip, read, retract, decide). The servo never moves while the relay is ON. |

1. **Nets and colors**

| **Net** | **Meaning** | **Wire color** | **Notes** |
| --- | --- | --- | --- |
| `VBAT_P` | Pack positive, before fuse | Red | 20 to 22 AWG, never jumper wires `[DS research]` |
| `VBAT_F` | After fuse, to switch lug A | Red |  |
| `VSW` | Switch lug B to LM2596 `IN+` and divider top | Red | Divider tapped **after** the switch |
| `V5` | LM2596 `OUT+` regulated rail | Red | Target 5.00 to 5.05 V unloaded `[DS research]` |
| `PUMP_P` | Relay `NO` to pump (+) | Red | Switched 5 V |
| `V3V3` | ESP32 `3V3` pin via one junction | Orange | Buzzer VCC, buzzer pull-up, soil VCC only |
| `GND_STAR` | Single star-ground node | Black | Every ground returns here |
| `SIG_VSENSE` | Divider midpoint to `GPIO35` | Teal | ADC1\_CH7 |
| `SIG_BUZ_IO` | `GPIO27` to buzzer `I/O` | Green | Active-LOW |
| `SIG_SERVO_PWM` | `GPIO18` to SG90 signal | Yellow | 50 Hz LEDC |
| `SIG_SOIL_AO` | Soil `AO` to ESP32 ADC1 pin **TBD** | Amber dashed | Unverified |
| `SIG_RELAY_IN` | ESP32 GPIO **TBD** to relay `IN` | Amber dashed | Unverified, polarity TBD |

2. **Complete netlist and wire table**

Status key: **OK** = consistent with sources \| **BENCH** = verify on the real part \| **OPEN** = TBD gate, do not wire until resolved.

### 2.1 Power input and regulation

| **Component** | **Pin** | **Net** | **Wire** | **Rail / signal** | **Provenance** | **Status** |
| --- | --- | --- | --- | --- | --- | --- |
| 18650 2S1P pack (#pack-lab) | Red lead (+) | `VBAT_P` | Red | 6.0 to 8.4 V DC, 7.4 V nominal | `[DS]` 7.4 / 8.4 V Li-ion; `[SPEC]` 6.0 V cutoff, 1500 mAh | BENCH (G1) |
| 18650 2S1P pack | Black lead (-) | `GND_STAR` | Black | 0 V | `[DS]` | BENCH (G1) |
| Inline fuse | Pin 1 | `VBAT_P` | Red | Series protection | Rating: `Not specified in source` | OPEN (G2) |
| Inline fuse | Pin 2 | `VBAT_F` | Red |  |  | OPEN (G2) |
| Pack protection / BMS | n/a | n/a | n/a |  | `Not specified in source` | OPEN (G3) |
| Master switch (KCD1-5 SPST) | Lug A (line in) | `VBAT_F` | Red | Live even when OFF | Lug role `[VAR]` (identify by meter) | BENCH (G4) |
| Master switch | Lug B (load out) | `VSW` | Red | 6.0 to 8.4 V when ON | `[VAR]` | BENCH (G4) |
| Master switch | Lug L (lamp) | none | none | Insulate with heat-shrink | `[VAR]` | OK |
| Master switch | DC current rating | n/a | n/a | 6 A 250 V AC printed (AC only) | DC rating: `Not specified in source` | OPEN (G4) |
| LM2596S-ADJ (#lm2596-lab) | `IN+` | `VSW` | Red | 4.5 to 40 V in | `[DS]` | OK |
| LM2596S-ADJ | `IN-` | `GND_STAR` | Black | 0 V | `[DS]` (confirm `IN-`/`OUT-` common) | BENCH (G5) |
| LM2596S-ADJ | `OUT+` | `V5` | Red | 5.00 to 5.05 V after trim | `[CALC]` target | BENCH (G5) |
| LM2596S-ADJ | `OUT-` | `GND_STAR` | Black | 0 V | `[DS]` | BENCH (G5) |
| Divider R1 100 kΩ | Top | `VSW` | Red |  | `[SPEC]` | OK |
| Divider R1 / R2 | Midpoint | `SIG_VSENSE` | Teal | 1.92 V (6.0 V) to 2.69 V (8.4 V) | `[SPEC]`, `[CALC]` voltages | BENCH (G7) |
| Divider R2 47 kΩ | Bottom | `GND_STAR` | Black |  | `[SPEC]` | OK |

### 2.2 Logic core (ESP32-WROOM-32, 38-pin, CH340C, AMS1117-3.3)

| **Pin** | **Net** | **Wire** | **Rail / signal** | **Provenance** | **Status** |
| --- | --- | --- | --- | --- | --- |
| `5V` (left header, bottom) | `V5` | Red | 4.5 V or more under load | `[DS]` (3.3 V + about 1.1 V LDO dropout) | OK; never with USB (G14) |
| `3V3` (left header, top) | `V3V3` via junction | Orange | 3.0 to 3.6 V | `[DS]` | OK |
| `GND` (right header, 7th pin) | `GND_STAR` via GND bus | Black | 0 V | `[CAD]` | OK |
| `GPIO35` (ADC1\_CH7) | `SIG_VSENSE` | Teal | Analog in, input-only | `[SPEC]` | BENCH (G7) |
| `GPIO27` | `SIG_BUZ_IO` | Green | 3.3 V digital out (ADC2 pin, digital use only) | `[SPEC]` | OK |
| `GPIO18` | `SIG_SERVO_PWM` | Yellow | 3.3 V PWM, 50 Hz LEDC | research files 1 and 5 | BENCH (G10) |
| ADC1 pin for soil `AO` | `SIG_SOIL_AO` | Amber dashed | Analog in, 3.3 V max | `Not specified in source` | OPEN (G8) |
| GPIO for relay `IN` | `SIG_RELAY_IN` | Amber dashed | 3.3 V digital out | `Not specified in source` | OPEN (G9) |
| `GPIO1` / `GPIO3` | none | none | UART0 to CH340C | `[DS]` | Keep free |

Candidates only (not locked): soil AO `GPIO34` (ADC1\_CH6, input-only) and relay IN `GPIO26` appear in the component research. Avoid ADC2 for the soil input (Wi-Fi breaks ADC2 reads) and avoid strapping pins 0, 2, 5, 12, 15.

### 2.3 Sensing (soil probe HL-69 / HW-080 + HW-103 / YL-38 module)

| **Component** | **Pin** | **Net** | **Wire** | **Rail / signal** | **Provenance** | **Status** |
| --- | --- | --- | --- | --- | --- | --- |
| HW-103 module | `VCC` | `V3V3` | Orange | 3.3 V so AO stays at or below 3.3 V | `[DS]`, `[VAR]` | OK |
| HW-103 module | `GND` | `GND_STAR` | Black |  |  | OK |
| HW-103 module | `AO` | `SIG_SOIL_AO` | Amber dashed | Higher = drier | `[VAR]` | OPEN (G8) |
| HW-103 module | `DO` | none | none | Optional, not used | `[VAR]` | OK |
| Probe to module | 2-wire cable (red + tan) | internal | Red / tan | Electrode drive | `[CAD]` | OK |

Header order `VCC, GND, DO, AO` is typical `[VAR]`; confirm the printed labels on your board.

### 2.4 Actuators and switching

| **Component** | **Pin** | **Net** | **Wire** | **Rail / signal** | **Provenance** | **Status** |
| --- | --- | --- | --- | --- | --- | --- |
| SG90 (#sg90-lab) | Brown / black (GND) | `GND_STAR` | Brown orblack | 0 V | `[VAR]` | OK |
| SG90 | Red (VCC) | `V5` | Red | 4.8 to 6.0 V; **never** ESP32 3V3 or USB | `[DS]` | OK |
| SG90 | Orange / yellow (PWM) | `SIG_SERVO_PWM` | Yellow | 50 Hz, 3.3 V LEDC | `[DS]` | BENCH (G10) |
| Relay module (#relay) | `VCC` | `V5` | Red | Coil 5 V, 71.4 mA | `[DS]` | OK |
| Relay module | `GND` | `GND_STAR` | Black |  | `[DS]` | OK |
| Relay module | `IN` | `SIG_RELAY_IN` | Amber dashed | Polarity TBD | `Not specified in source` (likelyactive-HIGH `[VAR]`) | OPEN (G9) |
| Relay (Songle SRD-05VDC-SL-C) | `COM` | `V5` via PTC/fuse | Red | Switched supply | `[DS]` | OK (PTC valueOPEN) |
| Relay | `NO` | `PUMP_P` | Red | Closes when ON | `[DS]` | OK |
| Relay | `NC` | none | none | Leave open | `[DS]` | OK |
| Pump PTC / fuse | In COM branch | n/a | n/a |  | Rating: `Not specified in source` | OPEN (G11) |
| DC submersible pump(#pump-lab) | Red (+) | `PUMP_P` | Red | 3 to 5 V class, 130 to 220 mA typical | `[VAR]` | BENCH (G11) |
| DC submersible pump | Black (-) | `GND_STAR` | Black | Direct return, not via ESP32 | `[DS research]` | OK |
| Flyback diode (1N5819 / 1N4007) | Cathode to pump (+), anode to(-) | n/a | n/a | Across pump terminals | `[DS research]`, required | BENCH (G11) |

### 2.5 Buzzer (MH-FMD, 3-pin active-LOW)

| **Pin** | **Net** | **Wire** | **Rail / signal** | **Provenance** | **Status** |
| --- | --- | --- | --- | --- | --- |
| `GND` | `GND_STAR` | Black | 0 V | `[CAD]` header order GND, I/O, VCC | OK |
| `I/O` | `SIG_BUZ_IO` | Green | LOW = ON, about 2.6 mA base current | `[CALC]` | BENCH (G12) |
| `VCC` | `V3V3` | Orange | **3.3 V only** | `[CALC]` | OK |
| 10 kΩ pull-up | `GPIO27` net to `V3V3` | Green / orange | Holds buzzer OFF during boot and reset | `[SPEC]` | OK |
| Optional 2N3904 branch | See Section 4 | Dashed grey | OPTIONAL, not fitted | `[CALC]` | OPTIONAL |

Firmware: set `digitalWrite(27, HIGH)` before or at `pinMode(27, OUTPUT)`. With direct 3V3 wiring, `GPIO27 = LOW` means buzzer ON.

### 2.6 Recommended passives (not part of the locked 9; shown only as notes)

| **Part** | **Where** | **Purpose** | **Provenance** |
| --- | --- | --- | --- |
| 330 μF to 470 μF, 16 to 25 V low-ESR | Across LM2596 `IN+` / `IN-` | Input stiffening | `[CALC]` |
| 470 to 1000 μF + 100 nF | Star block on `V5`, and at the servo | Servo and Wi-Fi bursts | `[CALC]` |
| About 10 kΩ pull-down | `GPIO18` | No servo twitch at boot | design practice |
| About 10 kΩ fail-safe | Relay `IN` to the OFF level | Pump OFF on reset; value and direction depend on G9 | design practice, polarity TBD |
| 100 nF | `GPIO35` to GND; soil VCC to GND | ADC and supply noise | `[CALC]` |
| 100 nF | Across pump terminals | Brushed-motor EMI | `[DS research]` |

3. **2D schematic block layout**

```
 [A] POWER INPUT AND REGULATION
  Pack 2S1P (+) --fuse(TBD)--> Switch A..B --VSW--> LM2596 IN+      OUT+ --V5--> [D] and ESP32 5V  Pack (-) ----------------------------------------> LM2596 IN-      OUT- ---------> [B]
  VSW --R1 100k--+--R2 47k--> GND_STAR
                 +--> ESP32 GPIO35 (SIG_VSENSE)
 [B] STAR-GROUND NODE (single common point)
  LM2596 IN-, OUT- | pack (-) | divider R2 | ESP32 GND | soil GND | buzzer GND  SG90 GND | relay GND | pump (-)
 [C] LOGIC CORE
  ESP32 3V3 --J1--+--> buzzer VCC
                  +--> 10k pull-up --> GPIO27 ---> buzzer I/O                  +--> soil VCC
  ESP32 5V <-- V5          ESP32 GPIO18 --> SG90 PWM
  ESP32 [ADC1 pin TBD] <-- soil AO          ESP32 [GPIO TBD] --> relay IN
 [D] ACTUATORS AND SWITCHING
  V5 --> SG90 VCC (own branch)
  V5 --> relay VCC;   V5 --PTC(TBD)--> relay COM --NO--> pump (+);   pump (-) --> GND_STAR  Flyback diode across pump
 [E] SENSING
  Soil probe (HL-69 / HW-080) --2-wire--> HW-103 / YL-38 module (VCC 3V3, GND, AO to TBD pin)
```

Wiring rules carried into the diagram: servo and pump return currents never pass through ESP32 header GND pins; power wiring is soldered or on screw terminals, not DuPont; the 5V trunk is 22 AWG or thicker and as short as practical.

4. **Mapping to the non-blocking firmware state machine**

No `delay()` anywhere. One `millis()` scheduler; the buzzer is a separate non-blocking sub-machine that can run during any state.

| **State** | **Hardware touched** | **Nets** | **Exit condition** |
| --- | --- | --- | --- |
| `IDLE_WAIT` | none (Wi-Fi dashboard keeps serving) | none | 4 h timer elapsed |
| `BATT_CHECK` | ESP32 reads divider | `SIG_VSENSE` | Battery OK, else `FAULT_LOWBATT` |
| `SERVO_DIP` | SG90 ramped, small angle steps | `SIG_SERVO_PWM`, `V5` | Probe in soil (soil, **not** water) |
| `SETTLE_READ` | Median of N ADC1 samples | `SIG_SOIL_AO` | Valid reading, else `FAULT_SENSOR` |
| `SERVO_RETRACT` | SG90 ramp back, then detach | `SIG_SERVO_PWM` | Retracted |
| `DECIDE` | none | none | Moisture below threshold, go `PUMP_ON`; at or above target, back to `IDLE_WAIT` |
| `PUMP_ON` | Relay ON, bounded pulse | `SIG_RELAY_IN`, `PUMP_P` | Pulse ended or max runtime |
| `PUMP_SOAK` | Relay OFF, wait | none | Soak elapsed, then re-dip (back to `SERVO_DIP`) |
| `FAULT_*` | Buzzer pattern, Serial + dashboard log | `SIG_BUZ_IO` | Pattern ends on its own; fault stays latched in log |

Staggering: never move the servo while the relay is ON; offset relay, servo and buzzer events by a few hundred ms. Thresholds, pulse length, soak time, runtime cap, dip angles: `Not specified in source`. Keep them as named constants.

### Buzzer fault patterns (buzzer silent during normal watering)

Active buzzer, fixed pitch, so faults differ by beep count and length. All timings are proposed `[CALC]` design choices to tune on the bench, and each pattern self-limits (no acknowledge button in the BOM).

| **#** | **Fault** | **Trigger** | **Pattern (proposed)** |
| ---: | --- | --- | --- |
| 1 | Critical low soil moisture | Moisture still below the critical level after the retry limit | 2 short beeps |
| 2 | Empty water tank (dry-run / timeout) | Max pump runtime hit, or moisture fails to rise after N pulses (no level sensor, so inferred) | 1 long + 2 short |
| 3 | Circuit / sensor fault | Reading pinned at 0 or 4095, high sample spread, open or shorted probe | 4 short |
| 4 | Low battery | `GPIO35` pack voltage at or below the warning level | 5 short |

Every fault is mirrored to the Serial Monitor and the Wi-Fi dashboard, for example `[ALERT] t=<s> code=<DRY_BREACH|EMPTY_TANK|SENSOR_FAULT|LOW_BATT> latched=<0|1>`.

Low-battery levels from the battery research (design choices, tune to your cell datasheet): warning at or below 6.8 V (3.4 V per cell), lockout at or below 6.4 V, release above about

7.0 V; hard floor 6.0 V enforced by a protection board, not firmware.

5. **Safety callouts and verification gates**

| **Gate** | **Item** | **What to do** | **Status** |
| --- | --- | --- | --- |
| **G0** | **Buzzer 5 V backfeed** | VCC on `3V3` only. On 5 V, the on-board PNP stays on (buzzer cannot turn off) and about 1 mA flows into `GPIO27`, which is not 5 Vtolerant. Before connecting `GPIO27`: power the module from 3.3 V, measure `I/O` to GND (never above 3.3 V), confirm nolow-value path from `I/O` to `VCC` with power off. | Hard rule |
| **G0b** | **Servo brownout rule** | SG90 from the external 5 V rail only, never ESP32 3V3 or USB (stall about 650 mA `[VAR]`). Star-wire it, add bulk capacitance, ratethe buck at 2 A or more, never move it while the pump runs. Do not disable the ESP32 brownout detector; log`esp_reset_reason()`. | Hard rule |
| **G0c** | **Multimeter pre-load check** | Connect only the LM2596 and a multimeter to the pack (through fuse and switch). Trim `OUT+` to 5.00 to 5.05 V unloaded, check at6.4, 7.4, 8.4 V input, then add loads one at a time (ESP32 first, not together with USB). Seal the trimmer afterwards. | Do first |
| G1 | Pack | Measure open-circuit voltage: 7.2 to 8.4 V = 2S; about 3.6 to 4.2 V = cells in parallel. Verify polarity at every connector; do notuse the barrel connectors. Capacity (1500 mAh) unconfirmed. | BENCH |
| G2 | Fuse | Rating, DC voltage rating and interrupt rating all `Not specified in source`. | OPEN |
| G3 | BMS / protection | `Not specified in source`. Pack looks unprotected, so a hardware low-voltage cutoff is mandatory before unattended use. | OPEN |
| G4 | Switch | Identify lugs by continuity (rocker `I` = contacts closed). DC rating `Not specified in source` (printed rating is AC). Insulateevery rear lug; fuse stays ahead of it. | OPEN / BENCH |
| G5 | LM2596 | Check `IN-` / `OUT-` continuity, trimmer seated, no reverse-polarity protection (use a polarized latching connector). Rail sag canstart around 5.7 to 6.3 V pack voltage under surge `[CALC]`; bench-test the knee. | BENCH |
| G6 | Rail headroom | Do not treat 6.0 V as safe operating voltage; lockout earlier (Section 4). | Design |
| G7 | GPIO35 divider | 2.69 V at 8.4 V exceeds the about 2.45 V usable ADC range at 11 dB. Calibrate with a multimeter, add 100 nF at the pin, tap afterthe switch, and consider 47 kΩ / 18 kΩ if the top end saturates. | BENCH |
| G8 | Soil AO pin | **GPIO not specified.** Pick a free ADC1 pin, then measure AO with only VCC (3V3) and GND connected: must be 3.3 V or lower.Test an unplugged probe (can read like dry soil), and DO polarity if ever used. | OPEN |
| G9 | Relay IN pin and polarity | **GPIO and polarity not specified.** Bench test at 5 V: IN to GND clicks = active-LOW; else IN to 5 V through about 1 kΩ clicks =active-HIGH. With `IN` disconnected, measure `IN` to GND: about 0 V is safe to wire to a GPIO; 3.3 V or more means do not wiredirectly (use a 2N3904 inverter). Choose the fail-safe resistor direction from this result. | OPEN |
| G10 | SG90 PWM pin and angles | Confirm `GPIO18`, add a pull-down, calibrate retract and dip angles and keep a margin inside the end-stops. Probe may stay in soilif power is cut mid-dip. | BENCH |
| G11 | Pump | Bench run at 5 V in water and read the current; stall current and PTC/fuse rating `Not specified in source`. Check diodeorientation (cathode to red). Never run dry; prevent siphoning. | OPEN / BENCH |
| G12 | Buzzer model + type | **MH-FMD vs** `Buzzer Module - FC-07_2.SLDASM` **discrepancy:** confirm which part you actually hold. **Active vs passive benchtest:** power at 3.3 V, touch `I/O` to GND: continuous tone = active (`digitalWrite`), single click = passive (`ledc` PWM). | OPEN |
| G13 | Star ground | Continuity-check that all grounds meet at the one node; no servo, pump or relay return through ESP32 header pins. | BENCH |
| G14 | USB vs 5V pin | Do not power USB and the buck at the same time unless a series Schottky is fitted. | Hard rule |

### Optional 2N3904 5 V buzzer branch (drawn dashed, OPTIONAL, not fitted)

Module VCC on 5 V; `GPIO27` to about 1 kΩ to NPN base with a base pull-down; emitter to GND; collector to module `I/O`; `I/O` pulled up to the same 5 V. Firmware logic inverts (`GPIO27` HIGH = buzzer ON). `GPIO27` never sees 5 V. Component values are `[CALC]` design choices.

6. **Open items checklist (everything marked TBD)**

<div></div>

1. Soil AO ESP32 ADC1 GPIO (G8)
2. Relay IN ESP32 GPIO and trigger polarity (G9)
3. Fuse rating (G2) and pump PTC/fuse rating (G11)
4. BMS / protection board spec (G3)
5. Switch DC current rating (G4)
6. Moisture thresholds, pulse length, soak time, runtime cap, servo angles (firmware constants)
7. MH-FMD vs FC-07 and active vs passive (G12)

# ESP32-WROOM CH340 (38-Pin DevKit)

Source: component research completed earlier in this project. Confidence tags carried over from the source: **\[DS\]** = datasheet value, **\[VAR\]** = varies between clone boards (verify on your unit), **\[CALC\]** = derived from datasheet values. Anything absent from the source is marked `Not specified in source`.

## Technical Specifications

**Operating voltage range**

- ESP32-WROOM-32 module supply: 3.0–3.6 V **\[DS\]**; supply should be able to deliver ≥ 500 mA **\[DS\]**.
- Board input: Micro-USB (5 V) or the 5V/VIN pin, both feeding the on-board AMS1117-3.3 LDO.
- Project feed: buck converter 5 V into the 5V pin. Keep the input ≥ ~4.5 V under load (3.3 V + ~1.1 V LDO dropout).
- AMS1117-3.3 (SOT-223): ~1.1 V typical dropout at 800 mA, ~800 mA–1 A output, ~5 mA typical ground-pin current **\[DS\]**.
- Feeding the pack (7.4–8.4 V) directly to the 5V pin is not recommended. LDO dissipation = (Vin − 3.3 V) × I **\[CALC\]**:

| **Feed** | **~120 mA average** | **~240 mA Wi-Fi TX peak** |
| --- | --- | --- |
| 5 V (project design) | ~0.2 W | ~0.4 W |
| 7.4 V (battery direct) | ~0.5 W | ~1.0 W |
| 8.4 V (battery full) | ~0.6 W | ~1.2 W |

- USB / 5V-pin conflict **\[VAR\]**: on some boards the 5V pin ties to USB VBUS with no isolating diode. Use USB or the buck, not both, or add a series Schottky diode on the buck

output (check the board schematic). **Logic level**

- GPIO logic is **3.3 V** and is **not 5 V tolerant**. Datasheet limit is roughly VDD + 0.3 V **\[DS\]**.
- A 5 V signal on a pin makes the internal clamp diodes conduct into the 3.3 V rail, which can cause latch-up, permanent pad damage or chip damage. The board may keep

working for a while with a degraded pad.

- Exposure points in this project: the soil-sensor AO output (power the sensor from the 3V3 pin so AO stays ≤ 3.3 V) and any later module outputs such as a comparator DO pin.
- GPIO load: absolute maximum ~40 mA per pin; practical design ≤ ~10 mA. Never drive coils, motors or the buzzer directly from a pin.

**Current draw (chip level at 3.3 V) \[DS\]**

| **Mode** | **Current** |
| --- | --- |
| Wi-Fi TX (802.11b ~19.5 dBm / g 54 Mbps / n MCS7) | ~240 / ~190 / ~180 mA |
| Wi-Fi RX | ~95–100 mA |
| Modem-sleep (CPU 80 / 160 / 240 MHz, radio idle between beacons) | ~20–31 / 27–44 / 30–68 mA |
| Light-sleep | ~0.8 mA |
| Deep-sleep (RTC timer + RTC memory) | ~10 µA |
| Peak (supply capability to provision) | ≥ 500 mA |
| Idle (no radio, CPU running, no sleep) | Not specified in source |
| Stall current | Not applicable / Not specified in source |

- Board-level deep-sleep is not µA-class: the AMS1117 ground current (~5 mA typical), power LED and CH340 dominate **\[DS\]\[VAR\]**. Real board-level deep-sleep sits in the

multi-mA range unless the board is modified.

- A Wi-Fi-hosted dashboard is incompatible with deep sleep (server unreachable while asleep). Modem-sleep is the practical compromise: a few tens of mA average, slower

response.

**Key performance parameters**

- Servo PWM via LEDC at 50 Hz on any output-capable GPIO.
- ADC1 (GPIO 32, 33, 34, 35, 36, 39) works with Wi-Fi active. The ADC is non-linear near its range ends, so use multi-sample averaging and per-sensor calibration.
- CPU frequency options in the source: 80 / 160 / 240 MHz (as modem-sleep table columns). Flash size, SRAM size, operating temperature range: Not specified in source.

**Physical dimensions and weight**

| **Item** | **Value** |
| --- | --- |
| ESP32-WROOM-32 module | 25.5 × 18.0 × 3.1 mm **\[DS\]** |
| Board (38-pin CH340 class) | ~55 × 28 mm, 1.6 mm PCB; typical range ~51–55 × 27.5–28.5 mm **\[VAR\]** |
| Header | 2 rows × 19 pins, 2.54 mm pitch; row spacing commonly ~25.4 mm **\[VAR\]** |
| Overall height | Module top ~3.1 mm above PCB; pins ~8–10 mm below board with standard headers **\[VAR\]** |
| Weight | ~9–10 g typical **\[VAR\]** |

## Pinout & Wiring

Typical layout with USB at the bottom (silkscreen differs between clones, so confirm on your board):

- **Left:** 3V3, EN, 36, 39, 34, 35, 32, 33, 25, 26, 27, 14, 12, GND, 13, SD2, SD3, CMD, 5V
- **Right:** GND, 23, 22, TX(1), RX(3), 21, GND, 19, 18, 5, 17, 16, 4, 0, 2, 15, SD1, SD0, CLK

| **Pin Name** | **Function** | **Voltage / Signal Type** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** |
| --- | --- | --- | --- |
| 5V (VIN) | Board power input | 5 V from buck | Buck converter 5 V output (star-branch); not together with USB unless a series diode ispresent |
| 3V3 | LDO output | 3.3 V | Soil-sensor VCC (keeps AO ≤ 3.3 V) |
| GND | Ground | 0 V | Common ground with buck, servo, relay, pump supply, sensor |
| GPIO34 (ADC1\_CH6) | Soil sensor AO | Analog input, ≤ 3.3 V; input-only, no internal pull | Soil sensor AO |
| GPIO18 | SG90 signal | 3.3 V PWM, 50 Hz (LEDC) | Servo signal; servo power from 5 V rail, never from an ESP32 pin |
| GPIO26 | Relay IN | 3.3 V digital output (ADC2 pin, used digitally only) | Relay module IN, with ~10 kΩ pull resistor to the relay's OFF level |
| GPIO27 | Buzzer | 3.3 V digital output (ADC2 pin, used digitally only) | Buzzer module signal |
| GPIO35 (optional) | Battery-sense input | Analog input, keep divider output ≤ ~2.4 V; ADC1 | Optional divider from pack; resistor values: Not specified in source |
| GPIO32, 33 | Spare | ADC1 | Free |
| GPIO19, 21, 22, 23, 16, 17 | Spare | Digital | Free (16/17 reserved only on PSRAM/WROVER modules) |
| GPIO1 / GPIO3 | UART0 TX/RX | Wired to CH340 | Keep free for USB serial |
| EN | Reset |  | Do not load; optional ~10 µF EN→GND for CH340 auto-reset workaround **\[VAR\]** |

**Pins to avoid or handle with care**

| **Pin(s)** | **Issue** |
| ---: | --- |
| 6, 7, 8, 9, 10, 11 | Internal SPI flash. Never use (labeled SD0–3, CMD, CLK). |
| 0 | Strapping: LOW at reset enters download mode; used by CH340 auto-reset. |
| 2 | Strapping: must be LOW/floating for download; on-board LED on many boards. |
| 5 | Strapping (SDIO timing, internal pull-up); community-observed PWM activity at boot. |
| 12 (MTDI) | Strapping for flash voltage; HIGH at boot on a 3.3 V flash module causes boot failure. |
| 15 (MTDO) | Strapping: LOW silences boot log; internal pull-up. |
| 1, 3 | UART0 to CH340; GPIO1 noisy at boot. |
| 13, 14, 12, 15 | JTAG pins; avoid for critical loads. |
| 34, 35, 36, 39 | Input-only, no output driver, no internal pull-up/pull-down. |
| 37, 38 | Not broken out on this board. |
| ADC2 pins (0, 2, 4, 12, 13, 14, 15, 25, 26, 27) | Wi-Fi driver uses ADC2; analog reads fail once Wi-Fi starts. Digital use is fine. |

**Required external components**

- ~10 kΩ resistor on the relay input holding it at the relay's OFF level (pull-up to 3V3 for active-low modules, pull-down for active-high); also makes the pump fail safe OFF after a

watchdog reset.

- Bulk capacitor ~470–1000 µF low-ESR electrolytic near the ESP32 5V/GND; 100 nF ceramic at each module.
- Series Schottky diode on the buck output if USB and buck may both be connected **\[VAR\]**.
- Flyback diode across the DC pump, ideally 100 nF across the motor terminals; confirm the relay module's own coil diode.
- Buck converter rated for worst-case simultaneous load (servo stall + ESP32 peak + relay + buzzer ~1.5–2 A **\[CALC\]**): ≥ 2–3 A. Pump current: Not specified in source (pump

datasheet pending).

- Optional ~10 µF EN→GND capacitor for unreliable CH340 auto-reset **\[VAR\]**.
- 2S protection/BMS with per-cell cutoff taken from the cell datasheet.

## Irrigation Cycle Logic

| **Step** | **ESP32 action** | **Constraint** |
| --- | --- | --- |
| 1. Timer | Software interval trigger (`millis()` scheduler, not deep sleep, because the server must stay up) | Control loop must not depend on Wi-Fi |
| 2. Servo dip | Attach, ramp angle in small steps, wait for travel plus sensor settle | Do not run the pump in this window; angles and settle times: Not specified in source |
| 3. Moisture read | N-sample ADC1 read, median or trimmed mean | Sensor-specific dry/wet calibration required |
| 4. Servo retract | Return, then detach to cut idle current and jitter |  |
| 5. Decision | Compare to threshold with hysteresis | Threshold and hysteresis values: Not specified in source |
| 6. Pump pulse | Relay ON for a bounded pulse, OFF, soak wait, re-measure | Hard maximum run time enforced in software; value: Not specified in source |
| 7. Alerts | Buzzer on pump timeout, no-response, or dry-soil breach |  |
| 8. Logging | Serial line, update shared snapshot and ring buffer |  |

**States and thresholds**

- Normal cycle states: idle/wait, dip, read, retract, decide, pump pulse, soak, log.
- Empty tank: the BOM has no water-level sensor, so empty tank can only be **inferred** (moisture fails to rise after N pump pulses). Dry-running a submersible pump can damage it,

so this inference plus the hard timeout is the only protection. A float switch on a spare GPIO would solve it properly.

- Sample Serial Monitor log outputs: Not specified in source. The only log strings in the source are the brownout message `Brownout detector was triggered` and the

requirement to log `esp_reset_reason()` at boot and expose it on the dashboard. **Web server alongside the control loop**

- Keep control logic as a non-blocking state machine (`millis()`, no long `delay()`).
- On Arduino-ESP32, Wi-Fi/lwIP runs on core 0 and `loop()` on core 1. Handlers read only a snapshot struct guarded by a mutex or critical section.

<div></div>

- Prefer an async server (or call `handleClient()` every iteration of a fast loop); never block inside a handler.
- Serve a small embedded page plus a JSON endpoint the page polls; no CDN scripts (an isolated SoftAP has no internet).
- Keep history in a RAM ring buffer; persist to flash (LittleFS/NVS) infrequently.
- Expose read-only GET endpoints only; the server is unauthenticated on the LAN, so add no control endpoints and never port-forward.
- Use a DHCP reservation or static IP; mDNS is convenient but Android support is inconsistent.
- No battery-backed RTC: offline timestamps reset with the board, so use uptime-based times unless a source is added.

## Safety Constraints

**Brownout**

- Default brownout detector trips around 2.43 V on the 3.3 V rail **\[DS/IDF default\]**.
- Triggers: Wi-Fi TX bursts (up to ~500 mA peak), SG90 start/stall (commonly quoted ~650 mA), relay coil inrush, pump startup, combined with weak AMS1117 transient response.
- Fixes: bulk plus ceramic capacitance; star-branch rails with short, thick wires and common ground; adequately rated buck; stagger servo and pump events by a few hundred ms;

ramp the servo; pump flyback suppression.

- Do not disable the brownout detector; it hides the fault.

**Overvoltage / thermal**

- Never feed the battery pack directly to the 5V pin (LDO overheating, see table above).
- 3.3 V GPIO limit: no 5 V on any pin (power the soil sensor from 3V3).

**Watchdogs and resets**

- Interrupt WDT (~300 ms default) fires if interrupts stay disabled too long; Task WDT (~5 s default) fires if idle tasks are starved (for example a busy loop on core 0).
- Subscribe the control task to the Task WDT with a sensible timeout so a hung pump-ON state ends in a reset; the relay pull resistor returns it to OFF.
- Log `esp_reset_reason()` at boot so brownouts, WDT resets and power-on are distinguishable.

**Software safeguards**

- Hard pump timeout, bounded pulses, soak wait, hysteresis, buzzer alerts.
- Avoid ADC2 and strapping pins for peripherals while Wi-Fi is active (see Pinout & Wiring).
- Irrigation loop must run independently of Wi-Fi state.

**CH340 and flashing stability \[VAR\]**

- Install the vendor driver (CH341SER). If upload stalls at "Connecting…", hold BOOT during upload.
- ~10 µF EN→GND capacitor is a widely used auto-reset workaround.
- Lower upload baud (e.g. 921600 to 115200–460800) on timeouts.
- UART0 (GPIO1/3) is shared with the CH340; keep clear of peripherals.

**Wi-Fi reconnection**

- Handle disconnect events and retry with exponential backoff; optional SoftAP fallback.
- Monitor `ESP.getFreeHeap()` and limit concurrent client connections.
- Modem-sleep lowers average current but adds dashboard latency.

**Battery**

- 2S protection/BMS with per-cell cutoff from the cell datasheet. Cutoff value: Not specified in source.

## 3D Modeling Reference Data

Coordinates are Three.js-style, Y-up, mm. Origin at board center; +X right; +Z toward the USB end (viewer side); −Z toward the antenna; Y = 0 at the PCB top surface. Values other than the datasheet module size are **\[VAR\]** (nominal); calibrate to your unit.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center)** | **Color hint** |
| --- | --- | --- | --- | --- |
| PCB | Box | 28 × 1.6 × 55 | (0, −0.8, 0) | Black or dark blue |
| Module PCB (antenna end) | Box | 18 × ~0.9 × 25.5 | (0, ~0.45, −14.75), flush to the −Z edge **\[CALC\]** | Dark green/black |
| Shield can | Box | 18 × ~2.2 × ~18 | (0, ~2.0, −11) **\[CALC\]**; top at Y ≈ 3.1 | Brushed silver |
| Antenna zone | Flat trace pattern | 18 × ~0.9 × ~7.5 | −Z end of module **\[CALC\]** (25.5 − 18) | Gold/copper |
| Micro-USB shell | Box | ~7.5 × ~2.6 × ~5.5 | X = 0, front face ≈ 1 mm beyond +Z edge | Silver |
| EN / BOOT buttons | Box + small cylinder | ~6 × ~4 × ~6 | X ≈ ±9, Z ≈ +23 (flanking USB); EN usually on the left | Black body, white/grey cap |
| CH340 | Box (SOP-16) | ~10 × 1.75 × 4 | X ≈ −2, Z ≈ +14 | Black |
| AMS1117 | Box (SOT-223) | 6.5 × 1.8 × 3.5 | X ≈ +6, Z ≈ +10 | Black, small tab |
| LEDs | Small boxes | ~2 × 0.6 × 1.2 | Near CH340 | Red (power), blue (GPIO2) |
| Headers (×2) | Box row | 2.54 × 2.5 × (19 × 2.54) | X = ±12.7; plastic body below the PCB, Y −1.6 → −4.1 | Black |
| Header pins | 0.64 mm square posts | ~3 mm above PCB, ~6 mm below the plastic body | 19 per row, 2.54 pitch | Gold |

- **Pin positions:** pin _i_ (1–19), antenna end first, at Z = −22.86 + (i − 1) × 2.54 if the header is centered. Real offsets vary by ≤ ~3 mm **\[VAR\]**. Pin 1 on the left row is 3V3; pin 1 on

the right row is GND.

- **Proportions:** board length ≈ 1.96 × width; module ≈ 46% of board length; header span ≈ 83% of board length.
- **Mounting holes:** most 38-pin CH340 boards have no mounting holes **\[VAR\]**; model a socket/standoff arrangement or enclosure support instead, unless your unit has corner

holes (verify with calipers).

- **Connector orientation:** micro-USB at the +Z edge, centered on X; EN/BOOT buttons flank the USB connector.
- **Color/finish notes:** beyond the color hints in the table: Not specified in source.
- **Verification checklist:** measure board length/width, header row spacing, USB end position and button positions with calipers and compare against the table before finalizing

the model.

# Soil Moisture Sensor

Tags: **\[DS\]** = datasheet value, **\[VAR\]** = clone/variant-dependent (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos). Anything that cannot be confirmed from the images or standard datasheets is marked `Not specified in source`.

## Technical Specifications

### Exact module identification (from the 4 attached photos)

| **Photo** | **What it shows** |
| --- | --- |
| Image 1 | Comparator module only. Blue PCB, legend reads **HW-103 V0.1**. Blue trimmer potentiometer, SOIC-8 black IC (marking not legible), 2 small SMD LEDs, one mounting hole, 2-pin maleheader on one end (probe input), 4-pin male header on the other end (VCC legend visible at one end). Chinese legend " " ("switch indication") near the output LED. |
| Image 2 | Probe + comparator module + 2-wire cable (red and tan wires, female Dupont ends). Probe legend " " ("soil humidity detection"). |
| Image 3 | Probe only, legend **HW-080**, with " " ("soil temperature and humidity monitoring"). Two prongs, two mounting holes, 2-pin male header at the top. |
| Image 4 | Probe (legend **HL-69**, " ") + comparator module (LEDs labeled **PWR** and **OUT**; "+" marking beside the 2-pin header) + 4-wire female Dupont ribbon. The 2-wire probe cable isnot shown in this photo. |

**Identification:** a **resistive (bare-electrode) soil moisture sensor of the YL-69 / HL-69 / FC-28 family, supplied as a separate probe plus a separate LM393-class** **comparator board (HW-103 / YL-38 type)**. It is **not** a capacitive v1.2/v2.0 sensor: the probe has exposed plated copper traces on two flat prongs and no onboard regulator or 555-type oscillator IC.

| **Identification item** | **Result** |
| --- | --- |
| Probe type | Resistive, two exposed-electrode prongs. Probe legends differ between photos (HL-69, HW-080). |
| Separate probe + PCB module | **Yes.** Probe connects to the module's 2-pin header through a 2-wire cable. |
| Comparator IC | 8-pin SOIC dual comparator, consistent with **LM393** **\[VAR\]**. The marking is not legible in the photos, so LM393 is not confirmable from the images. |
| Trimmer potentiometer | Blue trimmer, sets the DO threshold. Resistance value (typically 10 kΩ) **\[VAR\]**, not legible: `Not specified in source`. |
| LEDs | Two SMD LEDs: power (PWR) and output (OUT). Colors and series-resistor values: `Not specified in source`. |
| Probe connector | 2-pin 2.54 mm male right-angle header on the probe; 2-pin male header on the module; female Dupont cable between them. |
| Module output connector | 4-pin 2.54 mm male right-angle header. Only the "VCC" legend is visible in the photos. Typical silkscreen order is VCC, GND, DO, AO **\[VAR\]**, soconfirm the printed labels on your board. |
| Mislabeled marketing text | Image 3 says "soil _temperature and_ humidity monitoring", but no temperature sensing element is visible. Treat it as moisture-only. |

### Operating voltage and logic level compatibility

- LM393 supply range: 2–36 V **\[DS\]**. Module supply range commonly quoted as 3.3–5 V **\[VAR\]**.
- **Mandatory 3.3 V supply from the ESP32** `3V3` **pin.** Reasons:

    1. **AO is a resistive-divider output referenced to the module's VCC \[VAR\].** It cannot exceed VCC, so VCC = 3.3 V bounds AO to ≤ 3.3 V **\[CALC\]**. At VCC = 5 V, AO can

swing up to ~5 V in dry conditions.

2. **DO is an LM393 open-collector output pulled up to VCC on the module \[VAR\].** Its HIGH level equals VCC, so a 5 V supply puts 5 V on DO.
3. **ESP32 GPIOs are not 5 V tolerant**: the limit is roughly VDD + 0.3 V **\[DS\]**. A 5 V signal makes the pad clamp diodes conduct into the 3.3 V rail, with risk of latch-up and

permanent pad damage (the pad may keep working for a while in a degraded state).

- **LM393 input common-mode limit \[DS\]:** the input range is about 0 to VCC − 1.5 V typical (VCC − 2 V over temperature). At 3.3 V supply, that is about 1.8 V typical / 1.3 V

worst case **\[CALC\]**. The DO comparison may therefore be unreliable near the dry (high-voltage) end of the AO range. **Use AO through the ADC with a software threshold as** **the primary signal and treat DO as optional.** Test DO behavior on your unit before relying on it.

- **Verify before wiring:** with only VCC and GND connected, probe in air, measure AO and DO with a multimeter. Both must be ≤ 3.3 V.

### Current draw

| **Item** | **Value** |
| --- | --- |
| Total module + probe current | **\< 20 mA** at the quoted supply **\[VAR\]** (typical seller specification) |
| LM393 supply current | ~0.4 mA typical **\[DS\]** |
| LED current | Set by on-board resistors: `Not specified in source` |
| Probe path current | Depends on soil resistance and on-board divider values: `Not specified in source` |
| Idle (powered, probe in air) | `Not specified in source` (measure with a multimeter) |
| Peak draw | Bounded by the \< 20 mA total **\[VAR\]**; no inrush figure: `Not specified in source` |

3V3 budget impact: ≤ 20 mA is small against the AMS1117 capability (~800 mA–1 A **\[DS\]**) but it shares the rail with ESP32 Wi-Fi bursts (see Safety Constraints).

### Key performance parameters

| **Parameter** | **Value** |
| --- | --- |
| Output type | AO (analog) and DO (digital threshold) |
| AO voltage range | 0 to VCC **\[CALC\]**; at 3.3 V supply, ≤ 3.3 V |
| Dry-air vs submerged-water AO values | `Not specified in source` as exact voltages. Sensing direction is inverse for this sensor type **\[VAR\]**: **drier soil = higher AO, wetter soil =lower AO**. Calibrate each unit (see Irrigation Cycle Logic). |
| Sensitivity adjustment | Trimmer sets the **DO** comparator threshold only; AO is unaffected **\[VAR\]**. Rotation direction vs sensitivity: verify by test (`Not specified insource`). |
| DO polarity | Typically LOW (OUT LED on) when moisture is above the threshold, HIGH when below **\[VAR\]**; verify by test. |
| DO hysteresis | Commonly none on these boards **\[VAR\]**, so DO can chatter near the threshold. Unconfirmed on your unit. |
| ADC behavior (ESP32) | 12-bit, 0–4095. With 11 dB attenuation the usable range is roughly 150–2450 mV **\[DS/ESP-IDF docs\]**; higher AO voltages saturate orcompress near full scale. The ADC is non-linear near its ends, so use multi-sample averaging. |
| Supply sensitivity | AO scales with the sensor's VCC, but the ESP32 ADC does not track VCC. 3V3 droop during Wi-Fi TX bursts therefore shifts readings. Samplemany times and avoid sampling during bursts. |
| Measurement accuracy | Reading depends on soil type, salinity (fertilizer), temperature and electrode wear. It is a relative index, not volumetric water content.Calibrate per pot. |
| Corrosion / wear | Exposed copper electrodes with DC bias corrode (anode oxidizes); lifespan under continuous power: `Not specified in source`. Mitigated bydip-and-retract plus a short read window (see Safety Constraints). |
| Operating temperature | `Not specified in source` |

### Physical dimensions and weight

| **Item** | **Value** |
| --- | --- |
| Probe | ~60 × 20 mm, 1.6 mm thick **\[VAR\]**. Scaled from Image 3: prongs ~45 mm long and ~7 mm wide each, ~6 mm gap, black head ~13 mm tall **\[CALC\]**. |
| Comparator PCB | ~30 × 16 mm, 1.6 mm thick **\[VAR\]** (typical for HW-103/YL-38 listings) |
| Mounting holes | Probe: two ~3 mm holes. Module: one hole ~3 mm **\[CALC from photos\]**. |
| Cable (probe to module) | ~20–21 cm commonly supplied **\[VAR\]**; this kit's exact length: `Not specified in source` |
| Weight | `Not specified in source` (weigh your unit) |

## Pinout & Wiring

| **Pin Name** | **Function** | **Voltage / Signal Type** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** |
| --- | --- | --- | --- |
| VCC | Sensor power supply | 3.3 V DC | ESP32 `3V3` pin (keeps AO/DO ≤ 3.3 V) |
| GND | Ground | 0 V | Common GND rail with ESP32 |
| AO | Analog moisture output | 0–3.3 V analog | ESP32 `GPIO34` (`ADC1_CH6`, Wi-Fi-safe, input-only, no internal pull) |
| DO | Digital threshold output (open-collector, pulled to VCC onmodule) | 0 / 3.3 V digital | Optional spare digital GPIO (e.g. `GPIO32`/`GPIO33`); avoid strapping pins 0, 2, 5, 12,15. May be left unconnected. |
| Probe header "+" (moduleside) | Probe electrode drive | Module-internal | Probe cable; the "+" legend is visible on the module in Image 4. The probe itself iselectrically symmetric, but the "+" electrode is the one that corrodes faster **\[VAR\]**. |
| Probe header "−" (moduleside) | Probe electrode return | Module-internal | Probe cable |

- Silkscreen order of the 4-pin header is typically VCC, GND, DO, AO **\[VAR\]**; confirm against the printed labels (only "VCC" is legible in Image 1).
- **Recommended external components:**

    - 100 nF ceramic across VCC–GND near the module header (supply noise from Wi-Fi bursts).
    - At `GPIO34`: optional 1 kΩ series resistor + 100 nF to GND (RC corner ≈ 1.6 kHz **\[CALC\]**) for noise and ESD. AO source impedance is `Not specified in source`; measure the

effect on calibration.

- **Optional ~100 kΩ pull-down on** `GPIO34` (value must be much larger than the AO source impedance; verify against calibration). `GPIO34` has no internal pull, so a

disconnected AO wire would otherwise float to random readings; the pull-down biases it to the "wet" (pump-safe) end.

- Voltage divider only if 5 V is ever used for VCC: AO must then be divided to ≤ 3.3 V and DO level-shifted or divided. Staying at 3.3 V avoids this.
- Optional high-side switch (e.g. P-FET or PNP, controlled by a spare GPIO) to power the module only during the measurement window. Do **not** power the module directly from a

GPIO unless its measured current is ≲ 10 mA (practical GPIO limit from the ESP32 research; absolute maximum ~40 mA **\[DS\]**).

- Heat-shrink or conformal coating/epoxy on the module's exposed header, solder joints and Dupont connectors; keep the module above the soil line.

## Irrigation Cycle Logic

1. **Wake/timer trigger** (`millis()` scheduler; not deep sleep, since the Wi-Fi analytics server must stay up).
2. **SG90 servo dip** lowers the probe into the soil. Power the module (or enable its switch) just before or at contact.
3. **Settling wait + multi-sample ADC1 read.** Wait for the reading to stabilize (duration: tune empirically; `Not specified in source`). Take N samples (e.g. 16–32 **\[CALC /**

**design choice\]**) and use a median or trimmed mean.

4. **SG90 servo retract** pulls the probe out immediately; remove sensor power if gated.
5. **Calibration and decision.** Convert raw 12-bit values (0–4095) to moisture %, then compare against hysteresis thresholds:

    - Record `raw_dry` (dry soil) and `raw_wet` (water-saturated soil) for **your** probe and soil; store them in NVS.
    - `moisture_% = clamp( (raw_dry − raw) / (raw_dry − raw_wet) × 100, 0, 100 )` (inverse sensor: higher raw = drier).
    - Pump ON when `moisture_% < T_low`; OFF when `moisture_% ≥ T_high` (`T_low < T_high` gives hysteresis). Threshold values: `Not specified in source`.
    - Use bounded pump pulses with a soak wait and re-measure, as in the ESP32 research.
    - Calibrate the dry point in dry soil, not in air: air AO may exceed the ESP32's usable ADC range at 3.3 V supply and saturate.

6. **Logging:** write readings and dry-soil / sensor-fault alerts to the Serial Monitor and update the local Wi-Fi analytics snapshot.

**Expected raw ADC behavior:** higher raw ADC = drier, lower = wetter for this resistive sensor **\[VAR\]**. Exact counts for dry and wet: `Not specified in source`; measure them. **Serial Monitor log format (placeholders, not measured values):**

```
[SOIL] t=<uptime_s> samples=<N> raw_med=<0-4095> sd=<counts> moist=<0-100>% state=<DRY|OK|WET>[SOIL] FAULT reason=<OPEN_PROBE|SHORT|FLOATING|STUCK|OUT_OF_RANGE> raw=<0-4095> action=PUMP_LOCKOUT
[PUMP] pulse=<n>/<max> moist_before=<%> moist_after=<%> result=<RISING|NO_RESPONSE>
```

## Safety Constraints

### Electrochemical corrosion and sensor lifespan

- Continuous DC bias across electrodes in wet soil causes electrolysis: the anode oxidizes, sensitivity drifts and the plating wears. Lifespan under continuous power: `Not`

`specified in source`.

- The **servo dip-and-retract** limits electrode time in wet soil to the measurement window. Residual film on a freshly retracted probe can still pass a small current, so power the

module only during the measurement (optional high-side switch above) and keep the dwell short.

- Re-run calibration periodically; readings drift as the electrodes degrade.
- If wear becomes an issue, inspect the exposed copper traces and replace the probe (inexpensive part).

### Overvoltage and ESD

- Keep sensor VCC on the ESP32 `3V3` pin so AO/DO can never exceed 3.3 V. The ESP32 pads are not 5 V tolerant.
- Optional ESD/overvoltage belt-and-braces at `GPIO34`: series resistor + 100 nF, plus a Schottky clamp to 3V3 if the cable is long or exposed.
- Waterproof and coat the exposed header, solder joints and connectors above the soil line. Do not submerge the probe past the start of its black head region (the prong region is

the only part meant for contact with soil).

- Use ADC1 only (`GPIO34`). ADC2 pins (0, 2, 4, 12, 13, 14, 15, 25, 26, 27) fail when Wi-Fi is active. Avoid strapping pins 0, 2, 5, 12, 15 for DO.

### Noise and false-reading safeguards

- **Open probe (disconnected cable) can read like dry soil \[VAR\].** In the common divider topology, an open probe has infinite resistance and AO rises toward VCC, which looks

identical to very dry soil and would command the pump. **Verify on your unit by unplugging the probe.** Safeguards: the pump hard timeout, bounded pulses, and a "no response after N pulses" fault that stops pumping and sounds the buzzer. There is no water-level sensor in the BOM, so this check also protects the pump from running dry.

- **Shorted probe** reads as very wet (low AO): the pump stays off (safe), but flag it as a fault.
- **Floating AO wire (module to ESP32):** `GPIO34` has no internal pull, so readings become random. Detect via high sample standard deviation; an external pull-down biases it

toward "wet" (safe).

- **Stuck or implausible values:** flag readings pinned at 0 or 4095, identical values over many cycles, or rate-of-change faster than soil physically allows. Also flag a reading taken

when the servo state is not "dipped".

- **Supply noise:** Wi-Fi TX bursts disturb the 3V3 rail and the ADC reading; use many samples and sample between bursts.
- **Pump safeguards:** limit pulses per cycle, add a cooldown and a daily cap, and never act on a single suspect reading.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. Two parts, each with its own origin. Positions are **\[CALC from photos\]** with ±2 mm tolerance; verify with calipers.

### Probe (HL-69 / HW-080 type), modeled upright with tips down

Origin: center of the probe's bounding box (20 × 60 × 1.6 mm); width along X, length along Y, thickness along Z.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| Head | Box | 20 × ~13.9 × 1.6 | (0, +23.0, 0) (spans Y +30 to +16.1) | Black solder mask, white silkscreentext |
| U-notch | Cutout (rounded top, ~3 mm radius) | ~6 wide, apex at Y ≈ +18.4 | X = 0 | Shape only |
| Left prong | Box with pointed tip (taper over last ~7mm) | ~7 × ~46 × 1.6 | (−6.5, −7.0, 0), tip at Y ≈ −30 | Pale yellow-green substrate (≈#CFD98C) |
| Right prong | Same | ~7 × ~46 × 1.6 | (+6.5, −7.0, 0) | Same |
| Plated trace (×2) | Thin box on each prong | ~3 × ~40 × 0.05 | Centered on each prong, from Y ≈ +16 down to ≈ −24 | Silver/tin (metallic, ≈ #C0C0C0) |
| Pads (×7 per prong) | Flat ovals with small holes | ~5 × 2.7 mm, ~1 mm hole, ~5 mm pitch | Along each trace | Same silver |
| Mounting holes (×2) | Cylinders (cut through) | Ø ≈ 3 | (±7.5, +27.2, 0) | Show as holes |
| 2-pin right-angleheader | Box + 2 posts | Body 5.08 × 2.5 × 2.5; pins 0.64 sq., 2.54pitch | Body near (0, +27, +2.1); pins extend ~5–8 mm beyond thetop edge (Y ≈ +30 to +36–38) | Black body, gold pins |

### Comparator module (HW-103 / YL-38 type), modeled flat

Origin: center of the board; length along X, thickness along Y, width along Z. Probe-header end at −X, 4-pin output header end at +X.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| PCB | Box | 30 × 1.6 × 16 | (0, 0, 0) | Blue solder mask (≈ #0A4F8F) |
| Trimmer pot | Box + short cylinderdial | ~6–7 sq. footprint, ~5–6 tall (estimate from photo) | (−3, +3.5, −4) | Bright blue body (≈ #1565C0), silver/brassdial slot |
| Comparator IC | Box (SOIC-8) | 4.9 × 1.75 × 3.9 **\[DS\]** package body | (−3, +1.2, +4) | Black |
| PWR LED | Small box (about 0805) | ~2 × 0.6 × 1.2 | (+8, +1.0, −5.5) | Color `Not specified in source` |
| OUT LED | Small box | ~2 × 0.6 × 1.2 | (+4, +1.0, +5) | Color `Not specified in source` |
| Mounting hole | Cylinder (cut through) | Ø ≈ 3 | (+4.5, 0, 0) | Show as hole |
| 2-pin right-angle header (probeinput) | Box + 2 posts | Body 5.08 × 2.5 × 2.5; pins 0.64 sq., 2.54 pitch | Body near (−13, +2.1, 0); pins extend ~6–8mm toward −X | Black body, gold pins |
| 4-pin right-angle header(outputs) | Box + 4 posts | Body 10.16 × 2.5 × 2.5; pins 0.64 sq., 2.54 pitch | Body near (+13, +2.1, 0); pins extend ~6–8mm toward +X | Black body, gold pins |
| SMD resistors/caps | Tiny boxes | ~2 × 0.5 × 1.2 | Scattered near IC and pot | Dark grey/tan (decorative) |
| Cables | Thin tubes (curved) | 2-wire probe cable (red + tan), ~210 mm; 4-wireDupont ribbon | From the headers, curved | Female Dupont housings black |

- **Connector orientation:** both module headers are right-angle (pins horizontal, parallel to the board plane), pointing outward along ±X. The probe's 2-pin header points up along

+Y in the probe's plane.

- **Overall assembly:** probe and module are separate parts joined by the 2-wire cable; place the module beside the pot, not on the probe.
- **Relative proportions:** probe length ≈ 3 × its width; module length ≈ 1.9 × its width; prong width ≈ gap width.
- **Verification checklist:** measure probe length/width, head height, prong width and gap, mounting hole positions, module dimensions and trimmer footprint with calipers before

finalizing the model.

# Relay Module

Tags: **\[DS\]** = datasheet value (Songle SRD series relay), **\[VAR\]** = clone/variant-dependent (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos). Anything that cannot be confirmed from the images or standard datasheets is marked `Not specified in source`.

## Technical Specifications

### Exact module identification (from the 2 attached photos)

| **Item** | **Finding** |
| --- | --- |
| Channel count | **1 channel** |
| Relay | **Songle SRD-05VDC-SL-C** (Image 2 reads "SRD-05VDC-SL-C"; Image 1 reads "SRD-5VDC-SL-C"), with CQC and UL marks. Contact form "C" =SPDT (COM / NO / NC) **\[DS\]**. |
| Contact ratings printed on the relay | 10 A 250 VAC, 10 A 125 VAC, 10 A 30 VDC, 10 A 28 VDC |
| Optocoupler | **None visible.** No 4-pin optocoupler IC (e.g. PC817) in either photo. |
| Driver circuit | One small 3-lead SMD transistor (SOT-23 style), one glass-bodied diode (coil flyback diode; type not legible, commonly 1N4148 **\[VAR\]**), and acolumn of three SMD resistors beside the header. Part numbers: `Not specified in source`. |
| Isolation type | **Non-isolated, transistor-driven** (inferred from the absence of an optocoupler, JD-VCC jumper and isolation slots). The control side and therelay-coil side share the 5 V / GND rail. |
| Trigger polarity | **Not determinable from the photos.** This layout (3 pins, NPN-style SMD transistor, no optocoupler) is commonly **active-HIGH** **\[VAR\]**, butthere is no jumper or legend that confirms it. **Run the bench test below before wiring to the ESP32.** |
| High/low trigger jumper | **None** (no jumper pins visible). |
| JD-VCC | **Not present** (coil power comes from the same VCC pin). |
| Control header | 3-pin 2.54 mm male header, silkscreen **IN, GND, VCC** (Image 2 annotates IN = Signal, GND = Ground (DC−), VCC = Vcc (DC+)). Pin order fromtop: IN, GND, VCC. |
| Screw terminal | 3-position, 5.08 mm-pitch **blue** screw terminal block. Image 2 annotates the layout (top to bottom): **NC, COM, NO**. The block is blue in thesephotos, not green. |
| LEDs | Two round (about 3 mm) LEDs, one **red** (beside IN) and one **green** (beside VCC). Small Chinese legends are only partly legible. Typically one is apower indicator and the other a relay-energized indicator **\[VAR\]**; which is which: verify by test. |
| Mounting holes | **Not visible** in either photo: `Not specified in source`. |

**Bench test for trigger polarity (before connecting the ESP32):** power the module with VCC = 5 V and GND only. Then (a) touch IN to GND: if the relay clicks, the board is **active-LOW**. (b) Otherwise, connect IN to 5 V through a ~1 kΩ resistor (safe for the module; never connect this to an ESP32 pin): if the relay clicks, the board is **active-HIGH**. Record the result in the project notes.

### Operating voltage and trigger logic compatibility

- **Coil supply:** 5 VDC nominal, fed from the buck-converter 5 V rail. Pick-up voltage ≤ 75% of rated = **3.75 V**, drop-out voltage ≥ 10% of rated = **0.5 V** **\[DS\]**. A 3.3 V supply is

below pick-up, so the module cannot be powered from the ESP32 `3V3` pin.

- **Between 0.5 V and 3.75 V the relay state is undefined**, so a rail sag into that range (brownout) can cause chatter or unintended release.
- **3.3 V trigger compatibility, active-HIGH NPN topology (the likely case):**

    - `IN` drives a base resistor into the NPN; the coil current flows from the 5 V rail through the transistor, not through the GPIO.
    - Base current = (V\_IN − V\_BE) / R\_base **\[CALC\]**. R\_base is not legible: `Not specified in source`. If it is 1–2 kΩ **\[VAR\]**, a 3.3 V pin supplies ≈ 1.3–2.6 mA.

<div></div>

- The coil needs 71.4 mA **\[DS\]**. For a transistor with a minimum gain of ~100, the base needs ≈ 0.7–0.8 mA to saturate **\[CALC\]**. So a 3.3 V ESP32 GPIO can reliably switch this

module, with margin, **if** R\_base is in the 1–2 kΩ range (measure the input current to confirm).

- No resistor path from 5 V to `IN` is expected in this topology, so there should be **no 5 V backfeed** into the GPIO. Verify with the multimeter check in Safety Constraints.

- **If your unit turns out to be active-LOW** (PNP or optocoupler front end with `IN` referenced to 5 V): a 3.3 V "HIGH" leaves ~1.7 V across the input network, so the relay may **not**

**turn fully OFF**. A floating pin can also rise toward 5 V and exceed the ESP32's ~3.3 V pin limit **\[DS\]**. See Safety Constraints for the mitigation.

### Current draw

| **Item** | **Value** |
| --- | --- |
| Coil rated current at 5 V | **71.4 mA** **\[DS\]** (= 5 V / 70 Ω **\[CALC\]**) |
| Coil resistance | 70 Ω ±10% **\[DS\]** |
| Coil power | ~0.36 W **\[DS\]**; 0.357 W **\[CALC\]** |
| Idle / standby (relay OFF) | `Not specified in source`. Dominated by the power LED, whose resistor value is not legible; measure with a multimeter. |
| Active (relay ON) | ≈ 71 mA coil plus LED and base-drive currents (`Not specified in source`; measure) |
| Trigger input (`IN`) current | Low-mA range for an NPN base drive **\[CALC if R\_base is 1–2 kΩ\]**; exact value `Not specified in source` |
| Peak / inrush | Coil turn-on current is limited to V / R ≈ 71 mA (DC coil) **\[CALC\]**. Turn-off inductive spike is clamped by the on-board diode. |

### Key performance parameters

| **Parameter** | **Value** |
| --- | --- |
| Contact form | 1 Form C (SPDT) **\[DS\]** |
| Contact rating (resistive) | 10 A at 250 VAC / 125 VAC / 30 VDC / 28 VDC (printed on the relay) |
| Max switching voltage / power | 250 VAC, 110 VDC / 2500 VA, 300 W **\[DS\]** |
| Contact resistance | ≤ 100 mΩ **\[DS\]** |
| Operate / release time | ≤ 10 ms / ≤ 5 ms **\[DS\]** |
| Mechanical life | ~10,000,000 operations **\[DS\]** |
| Electrical life | ~100,000 operations at rated load **\[DS\]**. Lighter loads last longer. Illustrative budget (assumed schedule): at 72 relay cycles per day, 100,000operations ≈ 3.8 years **\[CALC\]**. |
| Isolation (relay) | Dielectric strength 1500 VAC / 1 min coil-to-contacts; insulation resistance ≥ 100 MΩ at 500 VDC **\[DS\]** |
| Isolation (module) | **None** between the ESP32 control side and the coil supply (non-isolated board) |
| Operating temperature | −25 to +70 °C **\[DS\]** (confirm on your relay's datasheet) |
| Rating applies to | Resistive loads. A DC pump motor is inductive, so derate and suppress (see Safety Constraints). Pump rating: `Not specified in source` (pumpdatasheet pending). |

### Physical dimensions and weight

| **Item** | **Value** |
| --- | --- |
| Relay cube (SRD) | 19.0 × 15.5 × 15.0 mm (L × W × H) **\[DS\]** |
| PCB | ~41 × 17.5 mm, 1.6 mm thick **\[CALC from photo proportions, ±3 mm\]**; typical retail range 39–43 × 17–18 mm **\[VAR\]** |
| Overall height | ≈ 16.6 mm (1.6 mm PCB + 15.0 mm relay) **\[CALC\]** |
| Terminal block | ~15.2 mm wide (3 × 5.08 mm pitch) × ~10 mm deep × ~10 mm tall **\[VAR\]** |
| LEDs | ~3 mm round, ~5–6 mm tall above the PCB **\[CALC from photo\]** |
| Mounting holes | Not visible: `Not specified in source` |
| Weight | Relay ≈ 10 g **\[DS\]**; complete module `Not specified in source` (weigh your unit) |

## Pinout & Wiring

| **Pin /Terminal** | **Function** | **Voltage / Signal Type** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** |
| --- | --- | --- | --- |
| VCC | Relay coil and board supply | 5 V DC | Buck-converter regulated 5 V rail (own star branch) |
| GND | Ground | 0 V | Common GND rail with buck and ESP32 |
| IN | Control trigger input | 3.3 V logic; polarity to confirm by bench test (likely active-HIGH**\[VAR\]**) | ESP32 `GPIO26` (non-strapping), with ~10 kΩ fail-safe pull resistor to the OFF level(pull-down to GND if active-HIGH) |
| JD-VCC | Isolated coil power | Not present on this module | Not applicable |
| COM | Relay common contact | Power switched | DC pump supply (+) (pump rail choice: `Not specified in source`) |
| NO | Normally open contact | Power switched | DC submersible pump (+) terminal |
| NC | Normally closed contact | Power switched | Leave unconnected |

Terminal order on the block (Image 2): **NC, COM, NO** from top to bottom. The pump return (−) goes straight to the supply GND, not through the relay. **Required external components**

- **~10 kΩ fail-safe resistor on** `IN` holding it at the OFF level, so the pump stays OFF during ESP32 power-up, flashing, and watchdog resets (pins float as inputs). For an

active-HIGH module use a pull-down to GND. For an active-LOW module a plain pull-up to 3.3 V is **not** enough to turn it fully OFF (see Safety Constraints).

- **Flyback diode across the DC pump:** cathode to the pump (+) terminal, anode to pump (−); rated above the pump's stall current (value `Not specified in source`; pump

datasheet pending). The module's own diode protects only the relay coil.

- **100 nF ceramic capacitor** across the pump motor terminals, mounted close to the motor.
- **Bulk capacitor** (~470–1000 µF low-ESR) near the ESP32 5 V/GND, plus 100 nF ceramic at the relay module VCC/GND, to ride through coil and pump switching.
- Optional RC snubber or TVS across the relay contacts if arcing noise persists.
- Wire gauge for the contact circuit: choose from the pump's current (`Not specified in source`).
- Do not use this module for mains voltage in this project: a non-isolated 5 V board is not a mains-safe design.

## Irrigation Cycle Logic

1. ESP32 decides watering is needed from the calibrated `GPIO34` moisture reading (after the SG90 servo dip and retract).
2. Assert `GPIO26` so the relay switches ON (`NO` closes to `COM`) for a **bounded pump pulse**.
3. De-assert `GPIO26` so the relay switches OFF, then run a **soak wait** before re-measuring.
4. Enforce a **hard maximum pump runtime** and a dry-run / no-response lockout. Values for pulse length, soak time and runtime cap: `Not specified in source`.
5. Log relay ON/OFF transitions, pulse counts and timeout faults to the Serial Monitor and the local Wi-Fi analytics snapshot.

**Do not move the servo and switch the pump at the same moment.** Stagger relay events by a few hundred ms relative to servo motion (brownout avoidance, per the ESP32 research).

**Expected GPIO state vs relay and pump state**

| **Condition** | **Active-HIGH module (likely \[VAR\])** | **Active-LOW module (if bench test says so)** |
| --- | --- | --- |
| Pump OFF (idle) | `GPIO26` LOW; relay OFF; `COM–NC` closed; pump off | `GPIO26` HIGH (3.3 V); relay OFF (may not fully release, see Safety); pump off |
| Pump ON | `GPIO26` HIGH; relay ON; `COM–NO` closed; pump running | `GPIO26` LOW; relay ON; pump running |
| Boot / reset (pin floating) | Pull-down holds `IN` LOW: relay OFF | Pull-up alone may not hold it OFF: use the transistor inverter described below |

Keep the relay's ON level as one configuration constant in firmware, so a polarity correction is a one-line change. **Serial Monitor log format (placeholders, not measured values):**

```
[RELAY] t=<uptime_s> gpio26=<0|1> relay=<ON|OFF> pulse=<n>/<max> run_ms=<ms>[RELAY] OFF reason=<DONE|MAX_RUNTIME|NO_RESPONSE|FAULT> total_run_s=<s>
[PUMP]  LOCKOUT reason=<MAX_RUNTIME|NO_RESPONSE|DRY_RUN_SUSPECT|WELD_SUSPECT> cooldown_s=<s>
```

## Safety Constraints

### Backfeed and 3.3 V GPIO protection

- **Risk:** an active-LOW optocoupler or PNP front end referenced to 5 V can pull `IN` toward 5 V (or leave a 3.3 V "HIGH" unable to turn it off). ESP32 GPIOs are not 5 V tolerant **\[DS\]**.
- **Multimeter verification (module powered at 5 V,** `IN` **disconnected from the ESP32):**

    1. Measure `IN` to GND. **≈ 0 V** means a base-resistor input with no pull-up to 5 V: no backfeed, safe to wire to `GPIO26`.
    2. **≳ 3.3 V** means `IN` is pulled up to the module's 5 V: do not connect it directly to a GPIO.
    3. With the ESP32 driving `IN` from 3.3 V (relay ON), measure the current in series with `IN`; it should be in the low-mA range. Much more means the front end is not a simple base

resistor.

- **Mitigation if the board is active-LOW:** insert a small NPN (e.g. a 2N3904-class part) as a low-side driver: `GPIO26` → ~1 kΩ → base, emitter to GND, collector to the module's

`IN`. This inverts the logic (HIGH = relay ON, in firmware), isolates the pin from any 5 V pull-up, and lets a pull-down give a fail-safe OFF. A level shifter or a 3.3 V-trigger-rated module is an alternative. Do **not** release the pin to high-Z as the "OFF" state on an active-LOW opto board: the node can float up to ~5 V.

### Boot and reset fail-safe behavior

- `GPIO26` is not a strapping pin (strapping pins: 0, 2, 5, 12, 15) and is free of CH340 auto-reset activity (DTR/RTS toggle EN and `GPIO0` only). During power-up, flashing and

watchdog resets, the pin reverts to a high-impedance input, so the external **~10 kΩ resistor must hold** `IN` **at the OFF level**.

- Set the output level to OFF **before** switching the pin to output mode, so there is no brief pulse.
- A watchdog reset with the pump ON therefore ends with the pump OFF, provided the resistor is fitted and the polarity matches (see the table above).

### Inductive load, flyback and brownout risks

- A DC pump is inductive. Opening the contacts produces a voltage spike and a DC arc that does not self-extinguish. The printed 28/30 VDC rating is for resistive loads. Fit the

diode (and 100 nF capacitor) across the pump terminals, mounted close to the motor.

- **Coil and pump startup draw** adds to Wi-Fi bursts (up to ~500 mA **\[DS\]**) and the servo (~650 mA stall, commonly quoted). Mitigation: star-wire the buck output to ESP32,

servo, relay and pump; bulk plus ceramic capacitors; rate the buck ≥ 2–3 A; stagger events by a few hundred ms. The pump's supply rail choice and current: `Not specified in` `source` (pump datasheet pending). If the pump runs from the 5 V rail, its startup surge also lands on that rail.

- Keep the coil above the 3.75 V pick-up threshold under all load conditions.
- Do not disable the ESP32 brownout detector; it hides the fault.

### Pump dry-run and flooding safeguards (no water-level sensor in the BOM)

- **Software:** bounded pulses, a hard maximum runtime per pulse and per day, a cooldown between pulses, and a "no response after N pulses" lockout (moisture fails to rise) with

a buzzer alert. This also serves as the only inferred empty-tank detection.

- **Welded-contact check:** if moisture keeps rising (or current continues) after the relay is commanded OFF, treat it as a welded contact: lock out, alert, and rely on the master

power switch.

- **Recommended hardware (not in the BOM):** a float switch in series with the pump supply (a hardware interlock against dry-running), and a drip tray or overflow path to limit

flood damage.

- **Failure behavior:** a stuck-closed relay contact cannot be opened by firmware, so keep the master switch reachable.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. Origin at the center of the PCB (mid-thickness). +X toward the **header/LED end**, −X toward the **screw-terminal end**; −Z is the "top" side in Image 2 (NC / IN / red LED side), +Z the opposite side. Positions are **\[CALC from photos\]**, ±2–3 mm; verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| PCB slab | Box | 41 × 1.6 × 17.5 | (0, 0, 0) | Blue solder mask (≈ #0B4F9C), matte |
| Relay cube (SRD) | Box | 19.0 × 15.0 × 15.5 **\[DS\]** | (+0.5, +8.3, 0) | Blue plastic (≈ #1E5BC6); white/silver text (SONGLElogo, ratings), small round mold dimple near one topcorner |
| Terminal block | Box | ~10 × ~10 × 15.2 | (−15.5, +5.8, 0), wire entries face −X | Blue |
| Terminal screws(×3) | Cylinders, slotted/Phillipstop | Ø ~4 × ~1.5 above block | Z = −5.08 (**NC**), 0 (**COM**), +5.08 (**NO**) on top of block | Silver, metallic |
| 3-pin header | Box + 3 posts | Housing 2.54 × 2.5 × 7.62; pins 0.64 sq.,2.54 pitch | Housing near (+17.5, +2.05, 0); pins at Z = −2.54 (**IN**), 0(**GND**), +2.54 (**VCC**), tips ~6 mm above the housing(straight header) | Black housing, gold pins |
| Red LED | Cylinder + dome | Ø ~3, ~5–6 tall | (+17.5, +3.5, −5.8) | Red, translucent |
| Green LED | Cylinder + dome | Ø ~3, ~5–6 tall | (+17.5, +3.5, +5.8) | Green, translucent |
| Transistor | Box (SOT-23 style) | ~3.0 × 1.1 × 1.4 | (+11.5, +1.35, +3.2) | Black |
| Diode | Cylinder, glass body | Ø ~1.5 × ~3.5 | (+12.0, +1.55, +6.2) | Orange/red glass, dark band |
| SMD resistors (×3) | Boxes | ~2 × 0.5 × 1.25 | (+13.5, +1.05, −3 / 0 / +3) | Black with light end caps |
| Mounting holes | None identified |  |  | `Not specified in source` |

- **Connector orientations:** screw terminals open toward the −X board edge (wires enter from the left); the header pins point straight up (+Y); all three header pins and both

LEDs sit along the +X end of the board.

- **Silkscreen text** (decorative): "IN", "GND", "VCC" beside the header; small Chinese legends near the LEDs and terminals.
- **Relative proportions:** board length ≈ 2.3 × its width; the relay cube occupies roughly 46% of the board length and 85–90% of its width; the terminal block spans nearly the full

board width.

- **Verification checklist:** measure PCB length and width, terminal block size, relay position along the board, LED and header positions, and check for mounting holes with calipers

before finalizing the model.

# DC Submersible Water Pump Motor

Tags: **\[DS\]** = datasheet value, **\[VAR\]** = clone/variant-dependent or typical vendor-listing value for this form factor (the attached unit has no visible label, so verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos). Anything that cannot be confirmed from the images or standard specifications is marked `Not specified` `in source`.

## Technical Specifications

### Exact module identification (from the 3 attached photos)

| **Item** | **Finding** |
| --- | --- |
| Type | **Mini centrifugal submersible pump**, horizontal cylindrical body (the common "DC 3–6 V mini micro submersible pump" class). Brand and model number: `Notspecified in source` (no label or marking is visible). |
| Materials / color | Plastic (type `Not specified in source`). The **pump head** is ivory/cream; the **motor housing** is frosted, semi-translucent white-grey. |
| Body layout | Cylinder along one axis: wider pump head at one end (impeller chamber), motor housing behind it, a flat **base foot (skid)** under the body with a small end lip. |
| Inlet | **One axial nozzle** at the front face of the head (short round stub, smooth, no barb ridge visible). **No intake grille or slots** are visible. |
| Outlet | **One side nozzle on top of the head**, pointing up (+Y), same size as the inlet stub. Inlet/outlet roles are inferred from the centrifugal volute geometry **\[CALC\]**: confirmwith a short water test. |
| Joints / sealing | Head-to-body joint and rear cable seal appear closed; no screws are visible. Whether the cable exit is potted with epoxy: `Not specified in source`. |
| Cable | Thin **black 2-core cable** exiting the rear face, slightly above the axis, ending in stripped, tinned **red** and **black** conductors (Image 1). Cable length: `Not specified insource` (measure). |
| Motor type | **Brushed vs brushless: Not specified in source.** Small pumps of this class commonly use a brushed DC motor, but some contain a small brushless driver IC **\[VAR\]**.Design for the worst case (brushed, inductive, polarity-sensitive). |

### Operating voltage and power rail compatibility

- **Rated voltage (typical vendor listings for this form factor):** DC 2.5 or 3 V to 6 V **\[VAR\]**. The attached unit's own rating: `Not specified in source`.
- **Can it run from the 5 V buck rail? Yes**, through the relay's `COM–NO` contacts, if the unit matches the typical 3–6 V rating **\[VAR\]**. 5 V sits inside both common listing ranges.
- **It must not run directly from the 2-cell pack:** 7.4 V nominal and 8.4 V fully charged exceed the typical 6 V maximum **\[CALC\]**. This settles the "pump rail" question left open

in the relay research: use the **5 V rail**.

- **Bench check before first use (recommended):** run the pump from a current-limited 5 V supply, in water, and read the current. If it is far above the typical 130–220 mA

range, the unit may be rated for a lower voltage; do not assume.

- **Converter loading \[CALC\]:**

| **Load (worst case, servo idle)** | **Current** |
| --- | --- |
| ESP32 Wi-Fi peak | ~0.5 A **\[DS\]** |
| Relay coil | 71.4 mA **\[DS\]** |
| Pump running | 0.13–0.22 A **\[VAR\]** |
| Pump startup / stall | `Not specified in source` (measure) |

Total ≈ 0.7–0.8 A plus pump startup surge. The ≥ 2–3 A buck rating already recommended for the project covers this, and the pump is never run during servo motion.

### Current draw

| **Item** | **Value** |
| --- | --- |
| No-load current | `Not specified in source` |
| Normal pumping current | 130–220 mA **\[VAR\]** (typical listing range) |
| Startup / inrush | `Not specified in source`. Brushed motors typically draw several times their running current for a moment at start **\[general behavior\]**; measureon your unit. |
| Locked-rotor (stall) current | `Not specified in source`. Estimate: measure the winding resistance with a multimeter (at several rotor positions, rotor stationary), then I\_stall ≈V / R **\[CALC\]**. |
| Power draw while pumping | ≈ 0.65–1.1 W at 5 V **\[CALC\]** (5 V × 130–220 mA) |

### Key performance parameters (typical vendor listings, \[VAR\]; treat as upper bounds)

| **Parameter** | **Typical listing value** | **This unit** |
| --- | --- | --- |
| Max flow | 80–120 L/h | `Not specified in source` |
| Max lift (head) | 40–110 cm | `Not specified in source` |
| Noise | ≲ 40 dB | `Not specified in source` |
| Duty cycle / service life | Not given consistently | `Not specified in source` |
| Dry-run tolerance | Not given | `Not specified in source`; assume **none** |

- 80–120 L/h corresponds to ≈ 22–33 mL/s **\[CALC\]**. Real delivery at 5 V, through your tubing and lift, will be lower. **Do a bucket test:** run the pump into a measuring cup for a

fixed time through the actual tubing, then compute mL per second and derive pulse lengths from the water volume you want per pulse. Pulse length and target volume: `Not` `specified in source`.

- Flow falls as lift and tubing resistance increase, and as voltage drops.
- Brushed vs brushless affects polarity tolerance and electrical noise (see Safety Constraints).
- The pump is designed to operate **fully submerged**; lowest usable water depth is therefore about the pump body height (≈ 24–33 mm) **\[CALC\]**. The tank may look "not empty"

while the pump is already starved.

### Physical dimensions and weight

| **Item** | **Value** |
| --- | --- |
| Overall body | ~45 × Ø24 × 33 mm (length × diameter × height to nozzle top) **\[VAR\]**. Photo-scaled estimate: body length ~45 mm, Ø ~24 mm, plus ~5 mm inlet stub, nozzletop ~9 mm above the cylinder, foot ~4–5 mm below the cylinder, so ~37 mm total height **\[CALC ±3 mm\]** |
| Outlet / inlet nozzle | ~7.5 mm outer diameter, ~5 mm inner diameter **\[VAR\]**; photo-scaled ~7–7.5 mm OD **\[CALC\]** |
| Silicone tubing | ~6 mm ID (slightly under the 7.5 mm nozzle OD for a friction fit; the nozzles have no barb ridge, so a small clip or tie is advisable) **\[CALC\]**. Verify with the actualtubing. |
| Cable length | `Not specified in source` |
| Weight | `Not specified in source` (weigh your unit) |

## Pinout & Wiring

| **Wire / Terminal** | **Function** | **Voltage / Signal Type** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail / Relay)** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail / Relay)** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail / Relay)** |
| --- | --- | --- | --- | --- | --- |
| Red Wire (+) | Motor positive supply | 5 V DC (switched) | Relay module `NO` terminal (`COM` connected to the buck converter 5 V rail through a fuse, see below) | Relay module `NO` terminal (`COM` connected to the buck converter 5 V rail through a fuse, see below) | Relay module `NO` terminal (`COM` connected to the buck converter 5 V rail through a fuse, see below) |
| Black Wire (−) | Motor negative return | 0 V (GND) | Common GND rail, direct star-return to the buck converter GND (not through ESP32 GND) | Common GND rail, direct star-return to the buck converter GND (not through ESP32 GND) | Common GND rail, direct star-return to the buck converter GND (not through ESP32 GND) |

- Colors are as seen in Image 1; confirm polarity by continuity if the cable colors are ambiguous.
- **Required external components:**

    - **Flyback diode** (e.g. 1N5819 or 1N4007) across the pump terminals: **cathode to** + **(red), anode to** − **(black)**; mount close to the motor, above the water line. It must

tolerate the pump's brief stall/startup current (stall value `Not specified in source`).

- **100 nF ceramic capacitor** across the motor terminals (brushed-motor EMI), plus bulk decoupling (~470–1000 µF low-ESR) on the 5 V rail near the ESP32 and the relay/pump

branch.

- **Fuse or resettable PTC in the pump branch** (hold current just above the running current and below the buck's limit). Exact value: `Not specified in source`, since stall

current is not measured. This guards against a jammed impeller, a diode installed backwards, or reversed wiring.

- Silicone tubing sized as above, plus routing that prevents siphoning (see Safety Constraints).

- **Wire gauge:** short leads of ~22–24 AWG are ample for sub-1 A currents **\[CALC\]**; keep pump leads away from signal wires.
- **Wiring warning:** a diode across the pump is a **short circuit if the supply polarity is reversed or the diode is fitted backwards.** Check orientation before powering from

the buck.

## Irrigation Cycle Logic

1. Triggered only after the `GPIO34` moisture reading (following the SG90 servo dip and retract) confirms soil moisture is below the dry threshold.
2. The relay (`GPIO26`) closes `COM–NO` for a **bounded pump pulse**, staggered from servo movement to avoid brownout. Pulse length: derive from the bucket test (`Not specified`

`in source`).

3. The relay opens (OFF), followed by a **soak wait** so water diffuses before the next measurement.
4. **Hard maximum runtime** and a **no-response lockout**: with no water-level sensor in the BOM, a failed moisture rise after N pulses is treated as empty-tank / dry-run, and the

buzzer alerts. Thresholds: `Not specified in source`.

5. Log pulse count, run duration, estimated water delivered (assumed flow × run time, flagged as an estimate) and fault lockouts to the Serial Monitor and the local Wi-Fi analytics

snapshot. **Optional software "virtual tank gauge" (not a BOM item):** accumulate delivered-volume estimates and compare against the tank capacity to warn before the tank runs low. It needs a refill-reset input (e.g. a button on a spare GPIO, since the dashboard is read-only) and is only an estimate: flow varies with voltage, tubing and lift. **Serial Monitor log format (placeholders, not measured values):**

```
[PUMP] t=<uptime_s> relay=<ON|OFF> pulse=<n>/<max> run_ms=<ms> est_ml=<mL>
[PUMP] OFF reason=<DONE|MAX_RUNTIME|NO_RESPONSE|FAULT> total_run_s=<s> est_total_ml=<mL>
[PUMP] LOCKOUT reason=<MAX_RUNTIME|NO_RESPONSE|DRY_RUN_SUSPECT|WELD_SUSPECT> cooldown_s=<s>
```

## Safety Constraints

### Dry-run and submersion hazards

- This is a **submersible** pump: the surrounding water cools it and lubricates its rotating parts. Running it dry risks overheating and bearing/shaft damage. Time-to-damage: `Not`

`specified in source`.

- Because there is no float switch or level sensor in the BOM, the primary mitigations are software: hard pulse limit, daily runtime cap, cooldown, and the no-response lockout. A

**float switch in series with the pump supply** is strongly recommended as a hardware interlock (not in the BOM).

- Keep the water level above the pump body so it stays submerged; clean water only. Sediment, algae or fertilizer particles can jam the impeller and cause stall current (a fuse and

the runtime cap limit the damage).

- Optional upgrade: an I²C current monitor in the pump branch could detect the low-current signature of dry running and the high-current signature of a jam (not in the BOM; no

thresholds are specified in source).

### Inductive spikes, arcing and brownout resets

- A brushed motor is inductive. The flyback diode across the pump protects the relay contacts from DC arcing, and the 100 nF capacitor suppresses brush noise.

<div></div>

- **Startup inrush** can pull down the 5 V rail. The rail must stay ≥ ~4.5 V at the ESP32's 5V pin to keep the AMS1117 regulating (3.3 V + ~1.1 V dropout **\[DS\]**), and above the relay

coil's 3.75 V pick-up **\[DS\]**. Below that, the ESP32 brownout detector (~2.43 V on the 3.3 V rail) can reset the board.

- **Mitigation:** star-wire the buck output to ESP32, relay and pump (short, thick leads), bulk capacitors, a ≥ 2–3 A buck, and never switch the pump while the servo moves; stagger

relay events by a few hundred ms.

- **Acceptance test:** record the minimum 5 V reading at the ESP32 pin during pump startup (multimeter min-hold or a scope).

### Waterproofing and electrical safety

- Keep the wire splices, flyback diode, capacitor, relay and all connectors **above the splash and water line**, protected with adhesive-lined heat shrink or epoxy.
- Water can wick along stranded conductors into a splice: add a drip loop in the cable.
- The pump's maximum submersion depth and IP rating: `Not specified in source`.
- **Siphoning when OFF:** a centrifugal pump does not seal. If the tank sits above the pot (or the outlet tube end is below the tank water level), water can siphon through it and

flood the pot. Keep the highest point of the tube above the tank's maximum water level with an air break, use an inline check valve, or place the reservoir below the pot.

### Polarity and motor-type warning

- Reverse polarity on a **brushed** motor reverses rotation and sharply cuts flow; on a pump with an internal **brushless driver IC** it can destroy the driver. Because the motor type

is not confirmable, never apply reverse polarity.

- The flyback diode doubles as a short-circuit path on reverse polarity (see Pinout & Wiring), hence the fuse.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. Origin at the center of the pump body envelope (midpoint of its ~45 mm length, on the cylinder axis). Axis along X: **−X =** **inlet/head end, +X = cable end**; +Y = up (outlet nozzle); Z = depth. Dimensions other than datasheet-style values are **\[CALC from photos\]**, ±2–3 mm; verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| Pump head | Cylinder, axis X | length 16.6, Ø 24 | (−14.2, 0, 0) (spans x −22.5 to −5.9) | Ivory/cream (≈ #F0E8C4), matte plastic |
| Head-to-housingjoint | Thin ring/flange | Ø ~24, ~1 thick | x ≈ −5.9 | Cream |
| Motor housing | Cylinder, axis X | length 28.4, Ø ~23 | (+8.3, 0, 0) (spans x −5.9 to +22.5) | Frosted white-grey, slightly translucent(≈ #E3E6E1) |
| Inlet nozzle | Hollow cylinder, axis −X | Ø 7.5 outer, Ø 5 bore, ~5 long | (−25, 0, 0), from x −22.5 to −27.5 | Cream |
| Outlet nozzle | Hollow cylinder, axis +Y | Ø 7.5 outer, Ø 5 bore, ~9 above thecylinder top | (−17.3, +16.5, 0); spans y +12 to +21 (small tangential offsetin Z not determinable from photos) | Cream |
| Base foot (skid) | Box | ~25 × ~5 × ~12 | (+8.5, −13.2, 0), with a small end lip at +X | Cream |
| Cable exit /grommet | Short cylinder, axis +X | Ø ~3, ~2 long | (+23.5, +4, 0) (slightly above the axis) | Black |
| Cable | Tube, ~Ø 2 (curved; length `Notspecified in source`) |  | From the grommet, curving away | Black |
| Wire ends (×2) | Thin cylinders, stripped/tinned | Ø ~0.8 × ~6 | At the cable end: one red insulation, one black | Red / black insulation, copper-tinnedtips |

- **Hollow bores:** both nozzle openings should show a visible bore (Ø 5 mm) so they read as ports. No intake grille is present.
- **Markings:** none visible, so no decals needed.
- **Recommended mounting orientation for the viewer:** horizontal, foot down, outlet nozzle up, inlet facing a clear water volume; show the cable curving off the +X end.
- **Relative proportions:** body length ≈ 1.9 × its diameter; head ≈ 37% of body length; overall height with foot ≈ 1.5 × body diameter.
- **Verification checklist:** measure body length and diameter, head length, nozzle OD/ID and height, foot size and cable thickness with calipers before finalizing the model.

# SG90 Servo Motor

Tags: **\[DS\]** = datasheet value (TowerPro SG90 listing), **\[VAR\]** = clone/variant-dependent or typical vendor-listing value (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos). Anything that cannot be confirmed from the images or standard datasheets is marked `Not specified in source`.

## Technical Specifications

### Exact module identification (from the 3 attached photos)

| **Item** | **Finding** |
| --- | --- |
| Type | **TowerPro-labeled SG90 9 g micro servo** (analog, not digital). The label reads "TOWER PRO™ / Micro Servo / 9g / SG90" in gold on a black rectangle on the longface. Authenticity cannot be verified from a photo, and many clones carry the TowerPro label **\[VAR\]**. |
| Body | Translucent royal-blue plastic case, rectangular, with two flat mounting ears (one at each end) and a raised gear boss with a white output shaft near one end. |
| Gear train | Not visible in the photos. The SG90 label implies a **plastic (nylon-type) gear train** **\[DS\]**. The metal-gear variant is the MG90S, which is **not** what is labeled here.Gear material of this exact unit: verify if it matters (a clone could differ **\[VAR\]**). |
| Accessories (Image 1) | Three white plastic horns (a single-arm horn and two longer double-arm / bar-style horns) plus 2–3 tiny self-tapping screws. Horn dimensions: `Not specified insource`. |
| Cable / connector | Flat 3-wire ribbon, **orange (sometimes yellow), red, brown**, ending in a black 3-pin **female** servo-style housing (2.54 mm pitch). Image 3 shows the threesocket openings. |
| Cable length | `Not specified in source`; typically about 25 cm **\[VAR\]**. Measure yours. |

### Operating voltage and logic level compatibility

- **Supply:** 4.8–6.0 V DC **\[DS\]**. Power it from the **5 V buck rail** (its own star branch). **Never** from the ESP32 `3V3` pin or a GPIO: the LDO and pins cannot supply it, and 3.3 V is below

the 4.8 V minimum.

- **Never from the 2-cell pack directly:** 7.4–8.4 V exceeds the 6 V maximum **\[CALC\]**.
- **PWM signal:** 50 Hz, 20 ms period **\[DS\]**. A 3.3 V LEDC output from the ESP32 is widely used with SG90 servos and normally works **\[VAR\]**, but the servo's exact input threshold is

`Not specified in source`. If you see jitter, try a 74HCT-family buffer or a level shifter.

- **Use hardware PWM (LEDC)** rather than software timing, so Wi-Fi activity cannot jitter the pulse train.
- **Signal direction:** the signal pin is an input on the servo (the servo does not drive it) **\[VAR\]**, so there is no 5 V backfeed into `GPIO18`.
- **Resolution \[CALC\]:** at 50 Hz with 16-bit LEDC resolution, one count = 20 ms / 65536 ≈ 0.31 µs.

### Current draw

| **Item** | **Value** |
| --- | --- |
| Idle / standby (powered, no pulses or detached) | ~10 mA **\[VAR\]** |
| Moving, unloaded | ~100–250 mA **\[VAR\]** |
| Loaded operating current | `Not specified in source` (depends on load; measure) |
| Stall current | ~650 mA (±80 mA) **\[VAR\]** (commonly quoted at 4.8 V) |

- **Rail sizing \[CALC\]:** ESP32 peak ~0.5 A **\[DS\]** + servo stall ~0.65 A + relay 71 mA **\[DS\]** ≈ 1.2 A. A ≥ 2–3 A buck (already recommended for the project) covers this with margin.

The pump never runs during servo motion.

- **Standby drain \[CALC\]:** at ~10 mA from the 5 V rail, the idle servo costs ~0.05 W (≈ 1.2 Wh/day at the rail, ≈ 1.3 Wh/day from the pack assuming ~90% buck efficiency). That

is roughly 10% on top of the ESP32's Wi-Fi-hosting average from the earlier research. Pack capacity: `Not specified in source`, so no runtime is computed. A high-side switch (not in the BOM) between moves would remove it.

### Key performance parameters

| **Parameter** | **Value** |
| --- | --- |
| Stall torque | **1.8 kg·cm at 4.8 V** **\[DS\]**. At 6 V: `Not specified in source` (not needed; the rail is 5 V, so use the 4.8 V figure as the nearest rated point). |
| Speed | **0.1 s per 60°** at 4.8 V, no load **\[DS\]** (≈ 600°/s **\[CALC\]**). Loaded speed is lower. |
| Rotation range | Nominally ~180° **\[DS\]**; real mechanical end-stops vary by unit **\[VAR\]**: calibrate and keep a margin. |
| PWM frequency | 50 Hz / 20 ms **\[DS\]** |
| Pulse width | Datasheet convention: **~1.0 ms ≈ −90°, ~1.5 ms ≈ 0° (center), ~2.0 ms ≈ +90°** **\[DS\]**. Many units physically travel further (≈ 0.5–2.4/2.5 ms)**\[VAR\]**. Exact µs for your 0°/90°/180°: `Not specified in source`; calibrate each unit and stay inside its end-stops. |
| Dead band | 10 µs **\[DS\]**, which is roughly 1–2° **\[CALC\]** (depends on the µs-per-degree you use). Steps smaller than this may produce no motion. |
| Operating temperature | 0–55 °C **\[DS\]** |
| Probe lifting / dipping limits | See Safety Constraints. The relevant limit is the 1.8 kg·cm stall torque and the fragile plastic gears, not the probe's weight. |

**Torque budget \[CALC\]:** force at the probe = torque / arm radius. At the 1.8 kg·cm stall rating, an arm of radius _r_ cm can push with about 1.8 / _r_ kgf (example: _r_ = 4 cm gives 0.45 kgf at stall). Design for a fraction of stall (about a third to a half is a common heuristic, not a datasheet value). Soil insertion force for your probe: `Not specified in source`.

### Physical dimensions and weight

| **Item** | **Value** |
| --- | --- |
| Listing size | ~22.2 × 11.8 × 31 mm **\[DS\]** (L × W × H). Heights in listings differ depending on whether the shaft or horn is included, so treat 31 mm as to the topof the output shaft and confirm with calipers **\[CALC\]**. |
| Across mounting ears | ~31 mm **\[CALC from Image 2\]** (ears extend ~4–5 mm beyond each end of the case); typical drawings show ~32 mm **\[VAR\]** |
| Mounting hole spacing / diameter | `Not specified in source`. Photo-scaled estimate ≈ 26–28 mm spacing, ~2 mm holes **\[CALC ±1.5 mm\]**; measure. |
| Cable length | `Not specified in source` (typically ~25 cm **\[VAR\]**) |
| Weight | ~9 g **\[DS\]** (servo body; the horn and screws are extra) |

## Pinout & Wiring

| **Wire Color** | **Function** | **Voltage / Signal Type** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** |
| --- | --- | --- | --- | --- | --- |
| Orange / Yellow | PWM control signal | 3.3 V PWM, 50 Hz (LEDC) | ESP32 `GPIO18` (non-strapping, output-capable) | ESP32 `GPIO18` (non-strapping, output-capable) | ESP32 `GPIO18` (non-strapping, output-capable) |
| Red | Power supply (+) | 5 V DC (4.8–6.0 V **\[DS\]**) | Buck converter regulated 5 V rail (star branch; **not** ESP32 `3V3`) | Buck converter regulated 5 V rail (star branch; **not** ESP32 `3V3`) | Buck converter regulated 5 V rail (star branch; **not** ESP32 `3V3`) |
| Brown | Ground (−) | 0 V (GND) | Common GND rail, direct star-return to the buck converter GND | Common GND rail, direct star-return to the buck converter GND | Common GND rail, direct star-return to the buck converter GND |

- The red (power) wire is the **center** wire of the connector **\[DS\]**; brown and orange are on the outer pins. Check orientation before plugging in.
- **Required external components:**

    - **470–1000 µF** low-ESR electrolytic plus **100 nF** ceramic across the servo's 5 V/GND, close to the servo, to absorb start and stall spikes.
    - **~10 kΩ pull-down** on the signal line at `GPIO18`: the pin floats during boot and watchdog resets, and a floating line can make the servo twitch **\[design practice\]**.
    - Optional **~330 Ω–1 kΩ series resistor** on the signal line for protection.

- **Why not power the servo through the ESP32 board's** `5V/VIN` **pin or share the sensor ground return:**

    - The board's 5V pin, header and any series diode are sized for the board, not for a ~0.65 A servo stall. On a weak USB supply it would also sag.
    - Sharing a ground return with the soil-sensor ADC reference (`GPIO34`) injects servo current spikes into the analog ground and corrupts readings. Keep servo returns on their

own star branch to the buck GND.

## Irrigation Cycle Logic

1. **Wake/timer trigger** (`millis()` scheduler).
2. **Homing / first command:** the servo has no position feedback to the ESP32, so after power-up the shaft position is unknown. Command the **retracted** angle first (travel away

from the soil is free), at a quiet moment, not during a pump pulse.

3. Attach the servo on `GPIO18` and **ramp** in small angle increments from retracted to **dipped** so the probe enters the soil smoothly. Example \[CALC, design choice\]: 1° steps every

20 ms (one PWM period) ≈ 50°/s, so a 90° move takes ≈ 1.8 s and stays well below the servo's unloaded speed (~600°/s).

4. **Hold briefly** (the settling wait, then the `GPIO34` ADC1 multi-sample read). Dwell: `Not specified in source`; keep it as short as the sensor allows.
5. **Ramp back to retracted** immediately after the read to prevent continuous probe corrosion.
6. **Detach / disable PWM** after retraction (LEDC duty 0 and pin held LOW by the pull-down) to remove idle jitter, buzzing and wasted battery energy. A detached servo gives **no**

**holding torque**, so the retracted position must be held by a mechanical stop or the arm's geometry.

7. **Staggering rule:** never move the servo while the relay/pump is switching ON, and keep servo moves out of Wi-Fi-heavy moments where possible.
8. Log dip/retract events and timing to the Serial Monitor and the local Wi-Fi analytics snapshot.

**Angles to calibrate (values** `Not specified in source`**):** `retract_angle`, `dip_angle`, end-stop margin (keep a few degrees inside each stop), ramp step and interval. **Serial Monitor log format (placeholders, not measured values):**

```
[SERVO] t=<uptime_s> action=<HOME|DIP|HOLD|RETRACT|DETACH> from=<deg> to=<deg> step=<deg> dt_ms=<ms>[SERVO] DIP_DONE t_ms=<ms> hold_ms=<ms> -> reading follows
[SERVO] FAULT reason=<OUT_OF_RANGE|TIMEOUT|BROWNOUT_SUSPECT> action=ABORT_TO_RETRACT
```

## Safety Constraints

### Stall current and brownout risks

- If the probe hits compacted soil, a pebble or a mechanical end-stop, the servo can pull stall current (~650 mA **\[VAR\]**), sagging the 5 V rail. The rail must stay ≥ ~4.5 V at the

ESP32's 5V pin to keep the on-board LDO regulating **\[CALC from earlier research\]**, or the ESP32 brownout detector (~2.43 V on 3.3 V **\[DS\]**) can reset the board.

- **Prevention:** clamp commanded angles inside the calibrated end-stops, ramp slowly, pre-loosen the soil under the probe, fit the bulk and ceramic capacitors above, star-wire the

servo's 5 V/GND to the buck, and rate the buck ≥ 2–3 A.

- The servo has no feedback to the MCU, so stall cannot be detected in software. A current monitor in the servo branch (not in the BOM) could detect it; stall threshold: `Not`

`specified in source`.

### Gear stripping and mechanical torque limits

- The gears are plastic **\[DS\]**. Forcing the probe into dense soil, or moving the horn by hand (especially while powered), can strip teeth.
- **Probe geometry matters:** the probe is a 1.6 mm FR4 blade; it can snap under side load. An arc-swing entry hits the soil at an angle, so choose a pivot or lever geometry that

makes the probe enter nearly perpendicular, keep the insertion depth conservative, and never exceed a conservative fraction of the stall torque.

### Heat, idle jitter and battery drain

- Holding against soil resistance with PWM running keeps the motor in near-stall, overheating it (temperature limit 0–55 °C **\[DS\]**) and draining the pack. Hold only for the

measurement dwell, then retract and detach.

- A detached servo still draws its idle current (~10 mA **\[VAR\]**) while powered; remove power with a high-side switch if the standby drain matters (not in the BOM).
- A servo cooked in a closed, sun-warmed enclosure can exceed 55 °C; allow ventilation.

### Moisture and splash protection

- The SG90 case is **not waterproof**: the shaft hole, cable exit and seams admit moisture. Mount the servo, its shaft and the 3-pin connector **above the soil and water line**,

away from irrigation spray, and add a drip loop in the cable.

- Water dripping off a freshly retracted probe can run down the arm onto the servo, so shield or offset the servo.

<div></div>

- Do not submerge the servo; no ingress rating is specified (`Not specified in source`).

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. Origin at the center of the main servo case. X along the long axis (**+X toward the output-shaft end**), Y up, Z across the 11.8 mm width. Values are **\[CALC from photos and the 22.2 × 11.8 × 31 mm listing\]** with ±2–3 mm tolerance and lower confidence than the other components: measure with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| Case | Box | 22.2 × ~22.5 × 11.8 | (0, 0, 0) | Translucent royal blue (≈ #1F4FD8,~80% opaque), glossy |
| Label | Thin rectangle on the longface (+Z) | ~15 × ~8 × 0.1 | (−1, +1, +5.95) | Black with gold border and text |
| Gear boss | Cylinder, axis Y | Ø 11.8 × ~4 | (+5.0, +13.25, 0) (spans y +11.25 to +15.25) | Same blue |
| Output shaft(spline) | Cylinder, axis Y | Ø ~4.8 × ~4.5 | (+5.0, +17.5, 0) (top at about +19.75, so total height ≈ 31 mm**\[CALC\]**) | White nylon |
| Mounting ears(×2) | Plates | ~4.4 (X) × ~2.5 (Y) × 11.8 (Z) each | (±13.3, +4.25, 0), about 70% up the case; span ±11.1 to ±15.5 | Same blue |
| Ear holes (×2) | Cylinder cutouts, axis Y | Ø ~2 | (±13.3, +4.25, 0), about 2.2 mm from each ear tip | Show as holes |
| Shaft offset |  |  | The shaft center sits ~5 mm from the case center toward +X,about 6 mm from that end face **\[CALC ±1.5 mm\]** |  |
| Case seam | Thin line | — | Around the case at mid-height (decorative) | Slightly darker |
| Cable exit | Short strain-relief | ~3 × 1.5 × 3 | (−11.1, −3, 0), on the end face opposite the shaft, lower half**\[CALC; verify\]** | Blue/orange wires |
| Ribbon cable | Three adjacent thin tubes,curved | Each Ø ~1; ribbon ~3 wide | From the exit, curving away (length `Not specified in source`) | **Orange (signal), red (+5 V), brown(GND)** |
| Connector | Box, 3 sockets on the face | ~8 × ~3 × ~11 **\[CALC ±2\]** | At the cable end | Black plastic |
| Horn hub | Cylinder, axis Y | Ø ~7–8 × ~3 | On the shaft at y ≈ +20.5 (top of the shaft) | White nylon |
| Horn arm(s) | Tapered plate | Single: ~15–20 long; double-arm: ~25–35tip-to-tip **\[CALC rough, ±5 mm\]** | Extending from the hub in the XZ plane | White nylon |
| Screws | Tiny cylinders | ~Ø 2 × 5–6 | Loose beside the servo (decorative) | Dark grey |

- **Recommended orientation for the viewer:** servo standing on its base, label facing the viewer, horn on the shaft in a mid-travel position, ribbon curving off the end opposite

the shaft.

- **Relative proportions:** case length ≈ 1.9 × its width; overall height (to the shaft top) ≈ 1.4 × case length; ear span ≈ 1.4 × case length.
- **Verification checklist:** measure case length/width/height, boss and shaft height, ear thickness, ear height and hole spacing, shaft offset, cable exit position, connector size and

horn lengths with calipers before finalizing the model.

# Buzzer Module

Tags: **\[DS\]** = datasheet / silkscreen / standard-package value, **\[VAR\]** = clone/variant-dependent or typical vendor-listing value for this form factor (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos). Anything that cannot be confirmed from the images or standard datasheets is written `Not specified in source`.

## Technical Specifications

### Exact Module Identification

| **Item** | **Finding** |
| --- | --- |
| Module type | **3-pin buzzer module on a small blue PCB** with an on-board driver, not a bare 2-pin buzzer. Silkscreen marking `MH-FMD` (Image 2, Image 3). |
| Trigger polarity | **Active-LOW (low-level trigger).** Printed on the PCB back as "Buzzer module / Low level trigger" (Image 1) and on the front in Chinese as , whichtranslates to "low-level trigger" **\[DS: silkscreen\]**. |
| Pin labels (silkscreen) | `GND`, `I/O`, `VCC` **\[DS: silkscreen\]**. Top to bottom in Image 3 (header at right): GND, I/O, VCC. |
| Buzzer body | Black cylindrical plastic housing with a white sealing sticker on top, printed `REMOVE SEAL AFTER WASHING` and a blue + polarity mark. No rating, frequency ormodel text is visible on the housing: `Not specified in source`. |
| Driver transistor | One **3-lead SMD transistor in a SOT-23-style package** **\[VAR: package from appearance\]**. Marking not legible: `Not specified in source`. For anactive-LOW module this is a **PNP high-side switch** (emitter to `VCC`, collector to the buzzer +, base driven from `I/O`) **\[CALC: inferred from "low leveltrigger"\]**. A PNP such as S8550 is commonly used **\[VAR\]**; not confirmable here. |
| Resistor | One SMD resistor printed `102`. By the 3-digit EIA code this is 10 × 10² = **1 kΩ** **\[CALC\]**. Its role is most likely the transistor base resistor **\[VAR: inferred,traces not fully visible\]**. |
| Other parts | No visible flyback diode, LED or capacitor in the photos **\[photo\]**. |
| Header | 3-pin male **right-angle** header: the pins run parallel to the PCB and project past the board edge **\[photo\]**. |
| Mounting | One round mounting hole between the buzzer and the transistor (Image 2, Image 3). |
| **Active vs Passive** | **Cannot be confirmed from the photos.** The underside of the buzzer is hidden by the PCB, so the "sealed epoxy base vs exposed green PCB" cue is notvisible. The upload filename says "ActiveBuzzerModule", and this low-level-trigger module type is commonly sold with an **active** buzzer (built-in oscillator)**\[VAR\]**. Treat it as active until the bench test below says otherwise. |

**Bench test to confirm Active vs Passive (do before wiring the ESP32):** power the module with `VCC` = 3.3 V and `GND` only, then touch `I/O` to `GND`.

- A **continuous steady tone** means an **active** buzzer.
- Only a **click** at the start and end means a **passive** buzzer, which needs a tone signal (LEDC PWM).
- No sound at all: recheck the pin order and that the sticker was removed (see Safety Constraints).

### Operating Voltage & Logic Level Compatibility

| **Parameter** | **Value** |
| --- | --- |
| Module supply range | **3.3–5 V DC** **\[VAR: typical vendor listing\]**. The attached unit's own rating: `Not specified in source`. |
| Buzzer element rating | `Not specified in source` (no label). Typical for this class: 5 V rated **\[VAR\]**. |
| Logic input (`I/O`) | Base of an on-board PNP through ~1 kΩ **\[CALC / VAR\]**. Draws base current when pulled LOW; does not source current from the GPIO. |

**Key finding: power this module from the ESP32** `3V3` **pin, not from the 5 V buck rail.** The reasoning is below. Everything uses **\[CALC\]** unless tagged.

1. A PNP high-side switch turns ON when its base is about 0.6–0.7 V **below** its emitter. The emitter sits at `VCC`.
2. **With** `VCC` **= 5 V:** a 3.3 V "HIGH" from the ESP32 leaves the base 1.7 V below the emitter. The transistor is **ON even when the GPIO is HIGH**. The buzzer would sound

continuously and could never be turned off from the pin.

3. In that state about (5 − 0.7 − 3.3) / 1 kΩ ≈ **1 mA flows from the 5 V rail into the GPIO pin**. This is the **active-LOW 5 V backfeed** risk. The pin is not 5 V tolerant (about

VDD + 0.3 V maximum **\[DS\]**).

4. **With** `VCC` **= 3.3 V (ESP32** `3V3` **pin):** GPIO HIGH (≈3.3 V) gives Veb ≈ 0 V, so the module is OFF. GPIO LOW gives the module ON. No backfeed path exists above 3.3 V.
5. **Datasheet margin check:** the ESP32 minimum output-high level is 0.8 × VDD ≈ 2.64 V **\[DS\]**. At that worst case Veb = 3.3 − 2.64 ≈ 0.66 V, which is borderline. At the

near-zero load current seen here, VOH is close to 3.3 V, and the external pull-up in Pinout & Wiring removes the margin concern.

6. Trade-off: the buzzer runs at 3.3 V, so it is quieter than at its 5 V rating **\[VAR\]**. Its SPL at 3.3 V: `Not specified in source`. Measure it, or use the 5 V option below.

**Option for 5 V buzzer volume (only if 3.3 V is too quiet):** drive the module's `I/O` through an external NPN level inverter and power the module from 5 V. See Pinout & Wiring. This keeps all 5 V signals away from the ESP32.

**Why not drive a bare buzzer straight from a GPIO:** a bare 2-pin buzzer (the same cylinder, without this PCB) draws about 30 mA **\[VAR\]**, above the ~10 mA practical GPIO limit (absolute maximum 40 mA per pin, about 12 mA recommended **\[DS\]**). A magnetic coil type also produces inductive spikes. This module solves both: its transistor carries the buzzer current, and the pin only supplies base current.

### Current Draw

| **Condition** | **Value** |
| --- | --- |
| Idle / OFF | `Not specified in source`. Expected in the µA range (transistor leakage) **\[VAR\]**; measure. |
| Sounding at 5 V | Typically **≤ 30 mA** for a 12 mm-class active buzzer **\[VAR\]**. This unit: `Not specified in source`. |
| Sounding at 3.3 V | `Not specified in source` (measure). Expected lower than the 5 V figure **\[CALC: lower voltage across the same element\]**. |
| Peak / inrush | `Not specified in source`. Active buzzers have no significant inrush **\[VAR\]**; measure with a meter in series. |
| GPIO base current (`I/O` LOW, `VCC` = 3.3 V) | ≈ (3.3 − 0.7) / 1 kΩ ≈ **2.6 mA** **\[CALC\]**, within the ~10 mA practical GPIO limit. Assumes the 1 kΩ base resistor and about 0.7 V Veb. |
| Load on ESP32 LDO (from `3V3` pin) | ≈ 30 mA worst case **\[CALC / VAR\]**. Total with soil sensor (\< 20 mA **\[VAR\]**) and ESP32 peak (~500 mA **\[DS\]**) stays under the AMS1117's~800 mA **\[DS\]**. |

### Key Performance Parameters

| **Parameter** | **Value** |
| --- | --- |
| Output frequency | About **2.3–2.7 kHz** for a 12 mm active buzzer **\[VAR\]**. This unit: `Not specified in source`. Fixed by the internal oscillator. |
| Sound pressure level | **≥ 85 dB at 10 cm** typical **\[VAR\]**. This unit at 3.3 V: `Not specified in source`. |
| Drive method | **Active:** digital ON/OFF only. Changing PWM frequency does **not** change the pitch. **Passive** (if the bench test says so): needs an LEDC PWM tone at about itsresonant frequency (resonant frequency: `Not specified in source`). |
| Operating temperature | About −20 to +70 °C for this buzzer class **\[VAR\]**. This unit: `Not specified in source`. |

### Physical Dimensions & Weight

Values scaled from the photos use the 2.54 mm header pitch as the scale reference. Tolerance **±2 mm** **\[CALC\]**. Confirm with calipers.

| **Parameter** | **Value** |
| --- | --- |
| PCB (L × W × H) | ≈ **31 × 12.5 × 1.6 mm** **\[CALC from photos; thickness VAR\]** |
| Buzzer cylinder (diameter × height) | ≈ **12 mm × 9.5 mm** **\[CALC for diameter; height VAR typical\]**. Height: `Not specified in source`. |
| Total height above PCB top | ≈ 9.5–10 mm (buzzer plus sticker) **\[CALC\]** |
| Header pitch | 2.54 mm; pins ≈ 0.64 mm square **\[DS: standard header\]** |
| Pin projection past PCB edge | ≈ 4–5.5 mm **\[CALC ±1.5 mm\]** |
| Mounting hole | One hole, ≈ 3 mm diameter, ≈ at the board center **\[CALC ±1 mm\]** |
| Weight | `Not specified in source` (weigh your unit) |

**Verification before wiring:** with only `VCC` (3.3 V) and `GND` connected and `I/O` open, measure the voltage on `I/O`; then pull `I/O` to GND and confirm the buzzer sounds. Also confirm no pull-up resistor exists from `VCC` to `I/O` (measure `I/O` to `VCC` with power off: it should read open or very high resistance, not a few kΩ).

## Pinout & Wiring

| **Pin Name** | **Function** | **Voltage / Signal Type** | **Recommended Connection (ESP32-WROOM 38-Pin / Power Rail)** |
| --- | --- | --- | --- |
| GND | Ground | 0 V | Common GND rail with the ESP32 |
| I/O | Control input, **active-LOW** (LOW = buzzer ON) | 3.3 V digital (ON/OFF) | ESP32 `GPIO27` (non-strapping, locked in project), plus a ~10 kΩ pull-up to **3V3** |
| VCC | Module power | **3.3 V** (recommended) | ESP32 `3V3` pin. **Not** the 5 V buck rail unless the NPN inverter option is used. |

Notes:

- `GPIO27` is an ADC2 pin, used here **digitally only**, so Wi-Fi does not affect it.
- **Pull-up on** `GPIO27` **(≈ 10 kΩ to 3V3 \[CALC / design choice\]):** the pin floats during reset, flashing and watchdog resets, and the module's OFF level is HIGH. The pull-up holds

the buzzer silent. It must go to **3V3**, never 5 V. The pull-up costs about 3.3 V / 10 kΩ ≈ 0.33 mA only while `GPIO27` is LOW **\[CALC\]**.

- **No external transistor or flyback diode is needed** for this module. The on-board PNP carries the buzzer current, and an active buzzer's oscillator and coil are internal. A bare

2-pin magnetic buzzer would need an NPN with a ~1 kΩ base resistor and a 1N4148 or 1N4007 flyback diode across it; that does **not** apply to this module.

- Keep the buzzer leads short and share the ground with the ESP32. Add a 100 nF ceramic from `VCC` to `GND` at the module for noise **\[design choice\]**.

**5 V option (NPN level inverter), if more volume is needed:**

- Power the module `VCC` from the 5 V rail.
- Add a small NPN (e.g. a 2N3904-class part): `GPIO27` → ~1 kΩ → base, emitter to GND, a ~10 kΩ pull-down from base to GND, collector to the module `I/O`.
- Pull `I/O` up to the **same 5 V** with ~10 kΩ.
- The logic is inverted in firmware: `GPIO27` **HIGH = buzzer ON**.
- The GPIO only drives the NPN base (≈ (3.3 − 0.7) / 1 kΩ ≈ 2.6 mA **\[CALC\]**) and never sees 5 V. The base pull-down keeps the buzzer OFF during boot and reset.
- Component values here are design choices **\[CALC\]**; verify with the multimeter checks in Safety Constraints.

## Irrigation Cycle Logic

**Role in our irrigation cycle (buzzer is OFF in normal operation):**

1. **Silent** during the normal timer wake → SG90 servo dip → `GPIO34` moisture read → servo retract → pump-pulse cycles.
2. **Activated through** `GPIO27` with non-blocking beep patterns. A `millis()` state machine toggles the pin; never use a blocking `delay()`. The irrigation control loop must keep

running while the buzzer sounds.

3. **Triggered alert states:**

    - Dry-soil threshold breach.
    - Pump timeout or maximum runtime exceeded.
    - No-response / empty-tank lockout. The BOM has no water-level sensor, so this is **inferred** when moisture does not rise after N pump pulses.
    - Sensor fault (open probe, floating `GPIO34`, high sample spread).

4. **Logging:** each alert event and fault code goes to the Serial Monitor and the local Wi-Fi analytics snapshot.

**Design notes:**

- The BOM has **no acknowledge button**, so alerts cannot be dismissed. Alert patterns must **end on their own** (limited repeats, then a rest interval) to protect the battery and

hearing. The fault stays latched and visible in the log and dashboard after the sound stops.

- **Stagger the buzzer** from the pump start and servo motion by a few hundred ms. The buzzer load is small (~30 mA **\[VAR\]**), but this keeps rail dips and brownout risk from

stacking.

- The pitch is fixed (active buzzer), so alerts are told apart by **beep count and duration**, not frequency.

**Alert Pattern Table.** All timings and repeat counts are **proposed design choices \[CALC / design choice\]** to be tuned by ear and on the bench, not measured values.

| **Fault type** | **Pattern (proposed)** | **Pitch** | **Repeat / rest** |
| --- | --- | --- | --- |
| Boot / self-test (optional) | 1 short beep, 100 ms | Fixed by buzzer | Once at power-up |
| Dry-soil threshold breach (lowest priority) | 2 short beeps, 100 ms on / 100 ms off | Fixed by buzzer | Few repeats, then long rest; rest interval: `Not specified in source` |
| Sensor fault | 4 short beeps | Fixed by buzzer | Limited repeats, then rest |
| Pump timeout / max runtime exceeded | 3 long beeps, 500 ms on / 500 ms off | Fixed by buzzer | Limited repeats, then rest |
| No-response / empty-tank lockout | 1 long + 2 short beeps | Fixed by buzzer | Limited repeats, then rest; stays latched until reset |
| Low battery (only if the optional `GPIO35` divider is fitted) | 5 short beeps | Fixed by buzzer | Limited repeats, then rest; cutoff value: `Not specified in source` |

**Serial Monitor log format (placeholders, not measured values):**

```
[BUZZER] t=<uptime_s> gpio27=<0|1> buzzer=<ON|OFF> pattern=<name> beep=<n>/<N>
[ALERT]  t=<uptime_s> code=<DRY_BREACH|PUMP_TIMEOUT|EMPTY_TANK_LOCKOUT|SENSOR_FAULT> latched=<0|1>
```

Polarity note: with the direct 3V3 wiring, `gpio27=0` means the buzzer is ON. With the NPN inverter option, `gpio27=1` means ON.

## Safety Constraints

### GPIO Overcurrent & Inductive Flyback Risks

- The ESP32 pin only supplies base current: ≈ **2.6 mA** **\[CALC\]** with `VCC` = 3.3 V. Never connect the buzzer or its + lead to a GPIO. Practical limit ~10 mA per pin, absolute

maximum ~40 mA **\[DS\]**.

- If a **bare** 2-pin magnetic buzzer is ever substituted, add a flyback diode across it, because the coil produces voltage spikes when switched. This module's on-board parts show no

diode, and an active buzzer's coil is driven internally **\[photo / VAR\]**, so spikes stay small.

- Keep the module ground common with the ESP32 so the base current has a return path.

### Active-LOW Backfeed & Boot Glitches

- **5 V backfeed (main risk):** if `VCC` is on 5 V while the GPIO is 3.3 V, the PNP stays on, the buzzer cannot be turned off, and ~1 mA enters the pin **\[CALC\]**. This is why `VCC` goes to

**3V3**.

- **Multimeter verification before connecting** `GPIO27` (ESP32 disconnected from the module):

    1. Power the module from 3.3 V. Measure `I/O` to GND: it should read open/floating or near 3.3 V and **never above 3.3 V**.
    2. Pull `I/O` to GND: the buzzer sounds.
    3. Measure `I/O` to `VCC` resistance with power off: no low-value (few kΩ) path should exist. A low path would mean the front end is not a simple base resistor.

- **Boot, flashing and watchdog resets:** `GPIO27` reverts to a high-impedance input. Without the pull-up, a floating `I/O` could chirp the buzzer. The ~10 kΩ pull-up to 3V3 holds it

OFF. `GPIO27` is not a strapping pin (0, 2, 5, 12, 15) and is not touched by the CH340 auto-reset circuit.

- **Brownout interaction:** the module on the 3V3 pin adds ~30 mA to the LDO **\[VAR\]**. Do not start alert beeps at the same instant as the pump relay or servo motion.

### Moisture, Dust & Hearing Safety

- **Remove the sealing sticker after assembly or washing.** It reads "REMOVE SEAL AFTER WASHING" and blocks the sound hole. Removing it **exposes the sound aperture**:

keep that hole clear of dust and **protect it from irrigation splash, spray and condensation**, because water inside can kill the buzzer. Do not re-seal it permanently with tape.

- The PCB and header are bare. Mount the module above the water line, with the aperture facing away from the pump and tubing, and add a drip shield or enclosure vent that does

not trap moisture. A conformal coating over the PCB must **not** cover the aperture.

- **Hearing:** about 85 dB at 10 cm **\[VAR\]** is loud at close range. During bench testing keep the buzzer at arm's length or farther, use short bursts, and never hold it against the ear.

In the final build, alert patterns must self-limit as described in Irrigation Cycle Logic.

- Operating temperature: about −20 to +70 °C for this class **\[VAR\]**; this unit `Not specified in source`. Keep it away from heat near the buck converter and battery.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. **Origin at the PCB center, mid-thickness.** +X points toward the **header end**, −X toward the buzzer end. Y = 0 at mid-PCB (PCB top at Y = +0.8, bottom at Y = −0.8). +Z points toward the viewer in the top-down view with the header on the right. **GND is on the −Z side, VCC on the +Z side.** Positions are **\[CALC from photos\]**, **±2 mm tolerance**. Verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center X, Y, Z)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| PCB | Box | 31 × 1.6 × 12.5 | (0, 0, 0) | Blue solder mask (dark navy on front, brighter blueon back), white silkscreen |
| Buzzer housing | Cylinder (Y axis), dia 12, height 9.5 **\[VARheight\]** | 12 × 9.5 × 12 | (−9.3, +5.55, 0), flush with the −X board end | Black plastic, matte |
| Sealing sticker | Thin cylinder, dia 11.5 | 11.5 × 0.2 × 11.5 | (−9.3, +10.4, 0) | White with blue printed text and + mark |
| Sticker tab | Thin box (removable) | ~5 × 0.2 × 5 | (−13, +10.4, +5.5), low confidence | White with blue + circle |
| Sound aperture (aftersticker removal) | Shallow hole in the top face | `Not specified in source`(hidden by sticker) | Top-face center of the buzzer | Black |
| Mounting hole | Through hole, dia ≈ 3, silkscreen ring dia≈ 5 | 3 × 1.6 × 3 (void) | (+0.3, 0, 0) | White ring around the hole |
| Transistor | SOT-23-style box **\[VAR\]** | 1.3 × 1.1 × 2.9 | (+5.7, +1.35, +0.2) | Black |
| Resistor `102` | SMD box (0805-like **\[CALC\]**) | 2.0 × 0.5 × 1.25 | (+5.3, +1.05, −4.7) | Black body, silver ends, white `102` text |
| Header plastic body | Box (right-angle, 3 positions) | ~3 × 2.5 × 7.62 | (+14.0, +2.05, +0.7) | Black |
| Header pins (3) | Square 0.64 × 0.64 mm, run along X | length ≈ 6.5 (from X ≈ +13 to ≈+19.5) | Z = **−1.84 (GND), +0.70 (I/O), +3.24 (VCC)**,Y = +2.05 | Gold or silver |
| Back-side buzzer pads | Two flat pads | ~1.5 mm | Square pad (−9.4, −0.8, −3.4); round pad(−9.4, −0.8, +3.5) | Silver / tinned. Which pad is +: `Not specified insource`. |

**Orientation notes for the Component Lab viewer:**

- The header pins are **right-angle** and point toward +X, parallel to the PCB, not downward.
- The buzzer sits at the −X end, with its edge flush with the board end and its center on the board's long axis.
- Silkscreen text on the front: `GND`, `I/O`, `VCC` beside the header (reading GND → VCC from −Z to +Z), `MH-FMD` near the top-right corner, and Chinese below the

buzzer-to-header strip. The back reads "Buzzer module / Low level trigger".

- Weight and color finish beyond the above: `Not specified in source`.

**Verification checklist (before finalizing the 3D model):** measure with calipers the PCB length, width and thickness, buzzer diameter and height, mounting-hole diameter and position, header body size, pin pitch and pin projection past the board edge, and the transistor and resistor footprints. Compare them against the table above.

# 18650 2-Cell Li-ion Rechargeable Battery Pack

Tags: **\[DS\]** = datasheet / standard-industry value, **\[VAR\]** = clone/variant-dependent or typical vendor-listing value (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos and design-choice thresholds). Anything that cannot be confirmed from the images or standard datasheets is written `Not specified in` `source`.

## Technical Specifications

### Exact Module Identification

| **Item** | **Finding** |
| --- | --- |
| Pack construction | **Two cylindrical cells side by side under one glossy blue PVC shrink wrap** (Image 1, Image 2). The top outline shows two joined lobes, so thereare two cells. |
| Configuration | Assumed **2S1P** (two cells in series) to match the project BOM. **Series vs parallel cannot be confirmed from the photos.** A 2P pack would read~3.7 V, not ~7.4 V. Verify by measuring the open-circuit voltage (see below). |
| Cell form factor | **18650**. Image 3 is a seller's size-reference graphic for a single cell: **Ø 18 mm × 65 mm** **\[VAR: vendor figure\]**. It is a generic reference, not proofthese are the pack's cells. It gives no capacity, voltage or chemistry. |
| Cell chemistry | Not printed anywhere. Assumed Li-ion (3.6/3.7 V nominal, 4.2 V full) per the project BOM. `Not specified in source` as a marking. LFP cells wouldread 6.4 V nominal / ≈ 7.3 V full and would break this design's thresholds. |
| Markings / brand / capacity | **None legible.** The pack wrap has no visible text. Image 3 shows a tiny round logo near the bottom of the cell, illegible. Brand, model and mAh: `Notspecified in source`. |
| BMS / protection board | **Not visible.** The wrap is slightly thicker at the top, which could hide a small board, but nothing confirms it. Treat the pack as **unprotected untilproven otherwise** (see Safety Constraints). |
| Output leads | A bundle of red/black wire pairs (roughly six pairs, count approximate) exits from the side of the wrap, low on the body **\[photo\]**. |
| Connectors on the bundle | (1) **female DC barrel jack** (black boot), (2) **male DC barrel plug** with a yellow tip, (3) **one or two small white 2-pin connectors** (Image 1 showstwo; Image 2 clearly shows one), (4) **two black 2-pin latching housings**, a male/female pair of the JST-SM style **\[VAR: appearance\]**. Barrel size,white-connector pitch (PH 2.0 mm vs XH 2.5 mm) and polarity: `Not specified in source`. |
| Extra lead | A separate thin red/black pair exits near the top-left of the wrap and loops down the side. Only two wires, so it is **not a 3-wire balance lead**. Itspurpose: `Not specified in source`. |
| Wire gauge / length | Gauge: `Not specified in source` (looks thin, about 22–24 AWG **\[CALC from photo, low confidence\]**). Visible length ≥ ~90 mm, cropped at theimage edge. Total length: `Not specified in source`. |

**Verify before use:**

1. Measure the open-circuit voltage across red/black at each connector with a multimeter. Expect **7.2–8.4 V** for a charged 2S pack. About 3.6–4.2 V means the cells are in parallel

(2P), not series. Below ~6.0 V means over-discharged; do not charge or use it, and inspect it.

2. Confirm every connector carries the **same** voltage and polarity. Do not assume center-positive on the barrel connectors **\[VAR\]**.

### Operating Voltage & Power Rail Compatibility

| **Parameter** | **Value** |
| --- | --- |
| Nominal voltage | **≈ 7.4 V** (2 × 3.7 V) **\[DS: Li-ion convention\]** |
| Fully charged | **8.4 V** (2 × 4.2 V ±0.05 V per cell) **\[DS\]** |
| Working range for this design | ≈ 6.4–8.4 V under load **\[CALC / design choice\]** |
| Pack cutoff | **~6.0–6.4 V** (about 3.0–3.2 V per cell). Cell datasheet floor: `Not specified in source` (commonly 2.5–3.0 V per cell **\[VAR\]**). BMS trip points: `Notspecified in source`. |
| Charge / discharge temperature | About 0–45 °C charge and −20 to +60 °C discharge for generic Li-ion **\[VAR\]**. This pack: `Not specified in source`. |

**The pack must never connect directly to any load. Everything goes through the master switch into the 5 V buck converter.**

| **Load** | **Why direct connection fails** |
| --- | --- |
| ESP32 `5V/VIN` | The on-board AMS1117 LDO would drop (8.4 − 3.3) V × I. At ~150 mA that is ≈ 0.77 W **\[CALC\]**, and ≈ 1.2 W at a Wi-Fi peak, in a SOT-223 package. Overheatingand early failure risk. |
| ESP32 `3V3` | The module is rated 3.0–3.6 V **\[DS\]**. 7.4–8.4 V destroys it instantly. |
| SG90 servo | Rated about 4.8–6 V **\[DS\]**. Above that, risk of motor and electronics damage. |
| Songle relay module | The coil is rated 5 V **\[DS\]**. 8.4 V overdrives the coil (≈ 71 mA at 5 V **\[DS\]**) and the driver transistor. |
| DC pump | Typical rating 3–6 V **\[VAR\]**, so 8.4 V overvoltages it. |
| Buzzer module | 3.3–5 V **\[VAR\]**. |

Buck-converter specifics (minimum input, dropout, efficiency, undervoltage lockout) are **pending its own research file**. A buck module needs about 1 V or more of headroom above 5 V, so confirm the pack cutoff of 6.0–6.4 V against the actual buck's minimum input **\[CALC\]**. Its figures here are assumptions.

### Capacity, Energy & Runtime Calculation

| **Item** | **Value** |
| --- | --- |
| Rated capacity (mAh) | `Not specified in source` (nothing printed on the wrap). For 2S1P, the pack capacity equals one cell's capacity, while voltage doubles **\[CALC\]**. |
| Clone-rating warning | The best genuine 18650 cells reach about **3,500 mAh** **\[VAR / industry norm\]**. Any listing claiming more than ~3,600 mAh per 18650 cell is not credible.Budget "blue" cells are often rated well below the figure printed in the listing. |
| Energy | **E = V\_nom × Ah** **\[CALC\]**: 2.0 Ah → 14.8 Wh; 2.5 Ah → 18.5 Wh; 3.0 Ah → 22.2 Wh |

**Average system draw at the 5 V rail** (always-on Wi-Fi hosting; deep sleep is not compatible with the local web server **\[from ESP32 research\]**):

| **Contribution** | **Current at 5 V rail** |
| --- | --- |
| ESP32 board, Wi-Fi hosting average | **100–180 mA** (project range) |
| SG90 idle | ≈ 10 mA **\[VAR, from servo research\]**; lower if detached |
| Soil sensor, powered from 3V3 | 0–20 mA **\[VAR\]** (about 0 if gated off between reads) |
| Relay module standby, buzzer idle | `Not specified in source` (not included; add when measured) |
| Pump ON (only while pumping) | ≈ 130–220 mA pump **\[VAR\]** + 71.4 mA relay coil **\[DS\]** ≈ 200–290 mA, adding only (duty × current) on average |
| **Baseline total** | **≈ 110 mA (low) to ≈ 210 mA (high)** **\[CALC\]** |

**Pack-side power and current \[CALC\]:** `P_batt = (5 V × I_5V) / η` and `I_batt = P_batt / V_pack`.

| **Scenario** | **I\_5V** | **Buck η (assumed)** | **P\_batt** | **I\_batt at 7.4 V** |
| --- | --- | ---: | --- | --- |
| Low | 110 mA | 0.90 | ≈ 0.61 W | ≈ 83 mA |
| High | 210 mA | 0.85 | ≈ 1.24 W | ≈ 167 mA |

Pump duty adds only `duty × (200–290 mA)` at 5 V. At an example 2% duty, that is about +4 to +6 mA. The real duty cycle (pulse length, interval): `Not specified in source`.

**Estimated runtime on one charge** (usable energy assumed to be **80% of nominal**, a design assumption; excludes aging, cold and low-load buck inefficiency, so real runtime will be lower):

| **Pack capacity (illustrative, not this pack's rating)** | **Energy** | **Usable (80%)** | **Runtime, low draw** | **Runtime, high draw** |
| --- | --- | --- | --- | --- |
| 2.0 Ah | 14.8 Wh | 11.8 Wh | ≈ 19 h | ≈ 9.6 h |
| 2.5 Ah | 18.5 Wh | 14.8 Wh | ≈ 24 h | ≈ 12 h |
| 3.0 Ah | 22.2 Wh | 17.8 Wh | ≈ 29 h | ≈ 14 h |

**Finding:** with the Wi-Fi server always on, a single 2S1P pack lasts **well under two days** even in the best case. Longer life needs more capacity (for example 2S2P), a lower average draw, or an external supply. These are outside the current BOM. Measure the real runtime to confirm: log the time from full charge to the low-battery lockout.

### Current Draw & Discharge Ratings

| **Parameter** | **Value** |
| --- | --- |
| Continuous max discharge (cell) | `Not specified in source`. Typical energy-type 18650 datasheets allow roughly 1–2C continuous **\[VAR\]**. |
| Peak / pulse capability | `Not specified in source` |
| BMS overcurrent trip (if present) | `Not specified in source` |
| Pack internal resistance | `Not specified in source` |

**Worst-case simultaneous surge at the pack \[CALC\]:** 1.2–1.5 A at 5 V gives 6–7.5 W, which is about 7.1–8.8 W at η = 0.85. At the pack:

| **Pack voltage** | **I\_batt for 1.2 A at 5 V** | **I\_batt for 1.5 A at 5 V** |
| --- | --- | --- |
| 8.4 V | ≈ 0.84 A | ≈ 1.05 A |
| 7.4 V | ≈ 0.95 A | ≈ 1.19 A |
| 6.4 V | ≈ 1.10 A | ≈ 1.38 A |

So the pack must deliver about **0.84–1.4 A** at the worst moment, which is about 0.3–0.7C for a 2–3 Ah cell. That is comfortable for a genuine cell, but a cheap clone with high internal resistance can sag. Illustration only, since pack resistance is unknown: at 1.4 A, a 200 mΩ pack drops 0.28 V. If a BMS is fitted, confirm its overcurrent trip is well above ~1.5 A, because cheap boards can trip on startup inrush from the buck input capacitors and the pump.

### Physical Dimensions & Weight

Scaled from the photos at about ±3 mm **\[CALC\]**. Confirm with calipers.

| **Parameter** | **Value** |
| --- | --- |
| Single cell | **Ø ≈ 18 mm × 65 mm** **\[DS: 18650 class; Image 3 vendor figure\]** |
| Pack (X width × Y length × Z depth) | ≈ **38 × 66.5 × 19 mm** (two cells side by side, with wrap and shrink-wrap seams) **\[CALC\]** |
| Lead exit | Low on the long side face, about 14 mm below mid-height **\[CALC\]** |
| Lead length | `Not specified in source` (visible ≥ ~90 mm) |
| Weight | `Not specified in source` (weigh your unit). Estimate ≈ 90–105 g, from 2 genuine cells at about 44–48 g each **\[VAR\]** plus wrap and wires**\[CALC\]**. |

## Pinout & Wiring

| **Wire / Terminal** | **Function** | **Voltage / Signal Type** | **Recommended Connection (Master Switch / Buck Converter /BMS)** |
| --- | --- | --- | --- |
| Red wire (+) | Pack positive (`B+` / `P+`) | 6.0–8.4 V DC (7.4 V nom) | Inline fuse → master power switch → buck converter `IN+` |
| Black wire (−) | Pack negative (`B−` / `P−`) | 0 V | Buck converter `IN−` (common ground reference). Verify that the buck's`IN−` and `OUT−` are common. |
| Center tap `BM` (balance lead) | Cell 1 / Cell 2 midpoint | ≈ 3.0–4.2 V | **Not present.** No 3-wire balance lead is visible. |
| Female DC barrel jack | Output or charge socket (roleunknown) | Voltage / polarity: `Not specified in source` | **Do not use until its role and polarity are measured.** |
| Male DC barrel plug (yellow tip) | Output plug | Voltage / polarity: `Not specified in source` | Do not use. The metal tip is live and exposed. |
| White 2-pin connector(s) | Output lead | Pitch and rating: `Not specified in source` | Possible use if rated adequately. PH is 2 A and XH is 3 A **\[DS\]**. |
| Black 2-pin SM-style pair | Output lead | Rating: `Not specified in source` (typically about 3 A class**\[VAR\]**) | Preferred for a removable connection to the switch and buck |

- **Use exactly one lead** for the system. **Insulate every unused connector individually** with heat-shrink or caps. Because the bundle is permanently live, do not cut leads side

by side on the live pack. Cut one conductor at a time with insulated tools and cover each end immediately, or leave the leads intact and insulated.

- **Do not plug any lead from this bundle into a wall adapter or any other device.** A wall adapter is typically higher in voltage than 8.4 V, and a lead meant for output could

be tied straight to the cells.

- **Inline fuse at the pack positive**, close to the pack: 2–3 A **\[CALC: above the 0.84–1.4 A worst case, below wire limits\]**. It needs a **DC voltage rating ≥ 8.4 V** and an

interrupt rating above the prospective short-circuit current (`Not specified in source`; tens of amps are possible, see Safety Constraints). A resettable PTC is acceptable for overload, but it reacts slowly to a hard short.

- **2S BMS:** required if the pack has none. See Safety Constraints for the catch with a sealed pack.
- **Optional battery-voltage sense (ESP32** `GPIO35`**, ADC1\_CH7, Wi-Fi-safe):**

    - Divider **47 kΩ (top) / 18 kΩ (bottom)** **\[CALC / design choice\]** gives 8.4 V × 18 / 65 ≈ **2.33 V** at full charge, which is below the 2.4 V limit. At 6.4 V it gives ≈ 1.77 V.

Divider current ≈ 129 µA at 8.4 V.

- Add a **100 nF** ceramic from `GPIO35` to GND for ADC stability. Source impedance is about 13 kΩ.
- **Tap the divider after the master switch.** Tapped before the switch, it would feed the unpowered ESP32 through its internal protection diodes when the switch is OFF.
- Optional protection: a 3.3 V clamp at the pin, in case the top resistor fails short and puts pack voltage on the pin.
- Calibrate against a multimeter, since the ESP32 ADC is non-linear. Read the pin only while the servo and pump are idle, because the pack sags under load.

## Irrigation Cycle Logic

**Role in our Automated Irrigation Cycle:**

1. **Continuous source.** The pack supplies raw 6.0–8.4 V through the fuse and master switch to the buck converter. The buck holds the 5 V rail while the ESP32 hosts the local

Wi-Fi analytics server.

2. **Surge absorption.** The pack, through the buck and bulk capacitors, covers the SG90 dip and retract, relay coil energization, pump starts and Wi-Fi transmit bursts. The system

rule remains: **never switch the pump and move the servo at the same time.**

3. **Low-battery protection (if the** `GPIO35` **divider is fitted).** The thresholds below are **design choices \[CALC\]** for pack voltage measured at rest, with the servo and pump

idle. Tune them against your cell datasheet (`Not specified in source`).

| **Level** | **Pack voltage (per cell)** | **Action** |
| --- | --- | --- |
| Normal | above 6.8 V (3.4 V) | Normal cycle |
| Low-battery warning | ≤ 6.8 V (3.4 V) | Log it; buzzer pattern "low battery" (5 short beeps, from the buzzer file) |
| Lockout | ≤ 6.4 V (3.2 V) | Inhibit servo and pump. Keep the ESP32 and Wi-Fi alive only to report. Release only above ≈ 7.0 V **\[CALC\]** (hysteresis). |
| Hardware floor | ≥ 6.0 V (3.0 V) | The pack or BMS must cut off here or higher. Not set in firmware. Actual trip value: `Not specified in source`. |

Percentage estimates from voltage alone are rough, because the curve depends on the cell and on load: `Not specified in source`. Average ADC samples and ignore any reading taken while the servo or pump is active.

**Serial Monitor log format (placeholders, not measured values):**

```
[BATT] t=<uptime_s> v_pack=<volts> v_cell_est=<volts> pct_est=<0-100> state=<NORMAL|LOW|LOCKOUT>[BATT] t=<uptime_s> LOCKOUT enter v_pack=<volts> actuators=INHIBITED
[BATT] t=<uptime_s> LOCKOUT exit  v_pack=<volts>
```

## Safety Constraints

### Over-Discharge, Overcharge & Fire / Thermal Risks

- **Unprotected-pack risk:** the system draws 0.6–1.2 W continuously **\[CALC\]**, so an unprotected pack can be drained below 3.0 V per cell in about 10–30 hours. A firmware cutoff

does not protect a pack when the ESP32 hangs or resets, so a **hardware cutoff is mandatory**.

- **A sealed pack hides the midpoint.** A 2S BMS with balancing needs access to the cell midpoint, which is under the wrap on this 2-wire pack. Opening the wrap is dangerous.

The safer fix is to buy a **protected 2S pack**, or use a 2-slot holder fitted with a protection board.

- **Charging:** charge only with a proper **2S CC/CV Li-ion charger, 8.4 V (±1%)**. Charge current: from the cell datasheet, commonly ≤ 0.5C (`Not specified in source`). **Never**

**charge through a USB 5 V adapter** or a barrel adapter of unknown voltage. Do not charge below 0 °C **\[VAR\]**. Charge unattended never; charge outside the enclosure on a non-flammable surface.

- Do not use or charge a pack that is swollen, hot, dented, leaking or below ~6.0 V (about 3.0 V per cell).

### Short-Circuit & Thermal Runaway Prevention

- 18650 cells can deliver very high short-circuit currents. Illustration only, since pack resistance is unknown: if the pack resistance were 100–300 mΩ, a short would draw about

**28–84 A** (8.4 V / R) **\[CALC\]**. That melts thin wire and starts fires.

- **The bundle is permanently live with exposed contacts**, notably the male barrel plug's metal tip. Insulate every unused connector. Keep loose metal and tools clear.
- Use the inline fuse near the pack positive, insulated wire, strain relief at the lead exit, and a ventilated enclosure. Keep the pack away from the buck and its heat.

### Unbalanced Cells & Clone Capacity Risks

- In 2S, both cells carry the same current, but the **weaker cell empties first**. If the cells differ, one can fall below 3.0 V while the pack still reads 6.4 V. Pack voltage alone cannot

reveal this. A BMS with per-cell cutoff can.

- Cells in a pack must be the same model, age and state of charge. **Never mix** old and new, or different brands.
- Inflated ratings mean shorter runtime, higher internal resistance and more voltage sag under load. That raises the risk of **buck undervoltage, brownouts and relay chatter**

on the 5 V rail. Test it: log runtime from a full charge and compare with the table above.

### Water & Moisture Isolation

- Keep the pack, any BMS, the fuse, the switch and every connector **sealed and well above the pot and reservoir splash zone**, in a separate dry compartment.
- Water on the leads or connectors can short the cells. Use insulated connectors and drip loops, with the leads exiting downward.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. **Origin at the center of the pack bounding box.** The cells stand upright with their axes along **Y**. The two cells sit side by side along **X**. **+Z toward the viewer.** Wire bundle exits toward +X. Positions are **\[CALC from photos\]**, **±3 mm** or worse for wires. Verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center X, Y, Z)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| Cell 1 (left) | Cylinder (Y axis), Ø 18.4, length 66.0 **\[CALC: 18 mm +wrap\]** | 18.4 × 66.0 × 18.4 | (−9.2, 0, 0) | Glossy blue PVC |
| Cell 2 (right) | Same | 18.4 × 66.0 × 18.4 | (+9.2, 0, 0) | Glossy blue PVC |
| Shrink-wrap envelope | Box with rounded vertical edges over both cells | 38 × 66.5 × 19 | (0, 0, 0) | Glossy cobalt/royal blue, slightwrinkles |
| Top neck / seam | Small extra bulge across the top, where the wrap isgathered | ~38 × 3 × 19 | (0, +33, 0) | Same blue |
| Lead exit (main bundle) | Wire cluster of ~6 red/black pairs, Ø ≈ 2 mm each | emerges from the **+X face** | (+19, −14, 0), heading +X | Red / black |
| Extra thin red/black pair | Two thin wires, low confidence | exits near the top of the **−X face**, loopsdownward | (−19, +13, 0) | Red / black |
| Female DC jack | Cylinder, Ø ≈ 11 × ~25 | ≈ 25 × 11 × 11 | ~ (+19 + 70, −14, −6) | Black boot |
| Male DC plug | Cylinder, Ø ≈ 8 × ~20 | ≈ 20 × 8 × 8 | ~ (+19 + 76, −14, +2) | Black body with yellow tip |
| White 2-pin connector(s) | Small box | ~ 8 × 5 × 6 | ~ (+19 + 80, −14 to −20, +8) | White |
| Black 2-pin SM-style pair | Small latching boxes | ~ 12 × 6 × 8 | ~ (+19 + 85, −14 to −22, +10) | Black |

**Orientation notes for the Component Lab viewer:**

- The connectors sit at the ends of leads fanning out in +X, **roughly 70–90 mm** from the pack. Positions are loose, because the real leads can be bent or coiled. A shortened or

curved-lead model is fine.

- The wrap has no printed text, so a plain blue material is accurate.
- Only the 18650 size (Ø 18 × 65 mm) comes from a vendor figure. All other dimensions are photo-scaled.

**Verification checklist (before finalizing the 3D model):** measure with calipers the pack width, depth and length, cell diameter under the wrap, the position and diameter of the lead exit, the lead lengths, and each connector's body size. Weigh the pack. Compare them with the table above.

# LM2596 Buck Converter

Tags: **\[DS\]** = datasheet value (TI LM2596 family), **\[VAR\]** = clone/variant-dependent or typical vendor-listing value (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos and stated modelling assumptions). Anything that cannot be confirmed from the images or standard datasheets is written `Not specified in` `source`.

## Technical Specifications

### Exact Module Identification

The three photos show **slightly different units**, so use your own unit as the reference.

| **Item** | **Finding** |
| --- | --- |
| Module type | Standard blue **LM2596S-ADJ adjustable step-down (buck-only) module**. No LED voltmeter display, no on-board indicator LED visible **\[photo\]**. |
| IC | Black **5-lead TO-263 (D2PAK)** package, marked `LM2596S-ADJ`. The lot/date line is only partly legible (reads like `JM34RP` / `JM431R8`): `Not specified in source`.The marking `P+` follows the type code. **Genuine vs clone cannot be confirmed from photos** (no readable maker logo). |
| IC pin map | 5 leads: VIN, OUTPUT (switch node), GND, FEEDBACK, ON/OFF **\[DS\]**. The metal tab is ground **\[DS\]**. How pin 5 (ON/OFF) is wired on this board: `Not specified insource`. Modules normally tie it to ground, which keeps the converter always on **\[VAR\]**. |
| Inductor | Shielded SMD power inductor marked `470` (Images 1–2) and `330` with `M902` (Image 3). By the 3-digit code: 470 = **47 µH**, 330 = **33 µH** **\[CALC\]**. Saturation currentand DC resistance: `Not specified in source`. |
| Input capacitor | Aluminum electrolytic, **100 µF / 50 V** (Images 1–3). Brand prints differ (`RVT`, `CS`, partial `...K`), so the units differ. |
| Output capacitor | Aluminum electrolytic, **220 µF / 35 V** (Images 1–3). |
| Catch diode | Black SMD diode with a silver cathode band, near the IC leads. Marking not legible: `Not specified in source`. SMA-sized from Image 2 scaling **\[CALC\]**. A 3 A /40 V Schottky (SS34 class) is the usual part **\[VAR\]**, but not confirmable. |
| Adjustment | **Blue multi-turn trimmer** with a brass screw, top-adjust **\[photo\]**. Image 2 shows its footprint **unpopulated** (three bare holes), so that unit has no trimmer.Resistance: `Not specified in source` (a partly legible "…103" in Image 3 would suggest 10 kΩ, but this is not reliable). |
| PCB markings | `IN+`, `IN−`, `OUT+`, `OUT−` silkscreen. |
| Mounting | Four small corner pads (the terminals) plus **two larger holes**, diagonally at the `IN+` and `OUT−` corners **\[photo\]**. |
| Vendor graphic claims | Image 1 states "Input 3–40 V" and "Output 1.5–35 V" **\[VAR\]**. It also says "clockwise boost, counterclockwise buck". This is a **buck-only** module and cannot outputmore than its input. The rotation direction vs output voltage is `Not specified in source`: find out by test. |

**Pre-checks before use:** read your inductor code and capacitor markings under magnification, and confirm the trimmer is populated.

### Operating Voltage, Dropout & Headroom

| **Parameter** | **Value** |
| --- | --- |
| IC input range | **4.5–40 V** operating **\[DS\]**. The vendor "3–40 V" is not supported by the IC datasheet **\[VAR\]**. |
| Absolute max input | 45 V **\[DS\]**. Input cap rated 50 V. |
| Output range | **≈ 1.23–37 V** adjustable **\[DS\]** (reference ≈ 1.23 V). Vendor "1.5–35 V" **\[VAR\]**. Output cap rated 35 V. |
| Dropout | **Not a fixed number.** Vendor-style quote: **≈ 1.5–2.0 V** at rated load **\[VAR\]** (so 6.5–7.0 V in for 5 V out at heavy load). The datasheet gives a switch saturationvoltage of about 1.2 V typical at 3 A **\[DS, confirm in the electrical-characteristics table\]**, plus diode and inductor drops. |

**Headroom model \[CALC\].** A buck needs a duty cycle `D = (Vout + Vf) / (Vin − Vsat + Vf)`, and D is capped by the IC's maximum duty cycle. Assumptions: Vout = 5.0 V; catch-diode Vf = 0.5 V; Vsat = I × 0.39 Ω (from 1.16 V ÷ 3 A); inductor resistance neglected (add I × DCR; DCR `Not specified in source`); maximum duty cycle assumed **90–95%** (the exact limit is in the datasheet; not read here).

| **Output current** | **Minimum pack voltage at buck input (D\_max 95%)** | **(D\_max 90%)** |
| --- | --- | --- |
| 0.2 A (idle Wi-Fi) | ≈ 5.37 V | ≈ 5.69 V |
| 0.6 A (typical actuation) | ≈ 5.52 V | ≈ 5.84 V |
| 1.0 A | ≈ 5.68 V | ≈ 6.00 V |
| 1.4 A (fault-level surge) | ≈ 5.83 V | ≈ 6.15 V |
| 3.0 A (rated maximum) | ≈ 6.45 V | ≈ 6.77 V |

**Does a 2S pack at cutoff still hold 5.0 V?** The pack voltage reaching the buck is lower than the resting voltage by `I_pack × R_pack`. Pack resistance is `Not specified in` `source`, so this uses an illustrative 0.2 Ω. Pack current is `5 V × I_out / η` ÷ pack voltage with η = 0.85.

| **Load** | **Pack current at 6.4 V rest** | **Voltage at buck input** | **Margin over minimum (D\_max 95% / 90%)** |
| --- | --- | --- | --- |
| 0.6 A | ≈ 0.55 A | ≈ 6.29 V | ≈ +0.77 / +0.45 V |
| 1.0 A | ≈ 0.92 A | ≈ 6.22 V | ≈ +0.54 / +0.22 V |
| 1.27 A (worst rule-compliant) | ≈ 1.17 A | ≈ 6.17 V | ≈ +0.39 / +0.07 V |

**Conclusion:** at the proposed 6.4 V lockout the rail should hold during normal events, but **the margin is thin at worst-case surges**. Rail sag could start at a resting pack voltage of roughly **5.7–6.0 V for typical actuation (≤ 0.6 A)** and **6.0–6.3 V for a worst-case surge** **\[CALC\]**. If the rail drops below about 4.5 V, the ESP32's AMS1117 loses regulation and the brownout detector can fire. Confirm the knee on the bench (see Safety Constraints). The 6.0 V pack cutoff is **not** a safe operating floor for this converter.

### Current Draw, Efficiency & Thermal Limits

| **Parameter** | **Value** |
| --- | --- |
| Output current rating | **3 A** max for the IC with proper heat sinking **\[DS\]**. Heatsink-free module: about **1.5–2 A** continuous **\[VAR\]**. This unit: `Not specified in source`. |
| Quiescent (no-load) current | IC about 5 mA typical **\[DS, confirm\]**. Module no-load current: `Not specified in source` (measure). |
| Efficiency | Datasheet efficiencies are at 12 V input, for example about 80% for the 5 V fixed version at 3 A **\[DS\]**. This unit at 7.4 V → 5 V: `Not specified insource`. Assumed **80–90%** **\[CALC\]**. Efficiency is lower at light load: the ~5 mA quiescent current alone costs ≈ 37 mW at 7.4 V **\[CALC\]**. |
| Thermal | Junction limit 125 °C operating **\[DS\]**. Loss = `P_out × (1/η − 1)`. At 7 W out (1.4 A) and η = 0.85 that is ≈ 1.2 W **\[CALC\]**. At average load (~1 W out) itis ≈ 0.2 W **\[CALC\]**. |

**Cross-file correction:** the battery pack file's low-draw scenario used η = 0.90 at 110 mA. At that light load a more realistic value is about 0.75–0.85. With η = 0.80 the low-draw runtime shrinks by about 11% **\[CALC\]**: roughly 17 h / 22 h / 26 h for 2.0 / 2.5 / 3.0 Ah, instead of 19 / 24 / 29 h.

**Worst-case load vs the converter \[CALC\]:**

| **Combination (at 5 V)** | **Current** |
| --- | --- |
| ESP32 Wi-Fi peak 0.5 A + SG90 stall 0.65 A + buzzer ≈ 0.03 A + sensor ≈ 0.02 A (rule-compliant: pump never runsduring servo motion) | ≈ **1.20 A** |
| Same plus relay coil 71.4 mA | ≈ **1.27 A** |
| Theoretical total including pump 0.13–0.22 A, ignoring sequencing | ≈ 1.49 A |
| Pump startup surge | `Not specified in source` (brushed motors draw several times run current briefly **\[generalbehavior\]**; measure) |

All of these sit below the 2 A heatsink-free module rating, so current is not the limiting factor. Dropout and sag are.

### Key Performance Parameters

| **Parameter** | **Value** |
| --- | --- |
| Switching frequency | **150 kHz** typical **\[DS\]**. Clone variants may differ **\[VAR\]**. Not verifiable from photos; check with an oscilloscope. |
| Output ripple / noise | `Not specified in source` (measure at the star point with a scope). |
| Line / load regulation | `Not specified in source` for this unit (datasheet gives typical percentages; not read here). |
| Built-in protection | Cycle-by-cycle current limit and thermal shutdown **\[DS\]**. |
| Reverse-polarity protection | **None visible** on the module **\[photo\]**. Treat as unprotected. |
| Soft start | The IC has a soft-start function **\[DS\]**. |

### Physical Dimensions & Weight

| **Parameter** | **Value** |
| --- | --- |
| PCB (L × W) | **≈ 43 × 21 mm** **\[VAR: common listing; consistent with photo aspect ratio ≈ 2.1\]** |
| PCB thickness | ≈ 1.6 mm **\[VAR\]** |
| Overall height | Vendor listing ≈ **14 mm** **\[VAR\]**. From the photos the tallest parts (electrolytic caps, trimmer) are about 10 mm above the PCB, so ≈ 11–12 mm total **\[CALC\]**. Measureit. |
| Component sizes | Electrolytic caps Ø ≈ 8 mm **\[CALC\]**; inductor footprint ≈ 12.5 × 12.5 mm **\[CALC\]**; TO-263 body ≈ 10.2 mm wide **\[DS package\]** |
| Mounting holes | Two ≈ 3.2–3.5 mm holes **\[CALC ±1 mm\]**. The four terminals are small corner pads, ≈ 1.5–2 mm holes **\[CALC\]**. |
| Weight | `Not specified in source` (weigh your unit) |

## Pinout & Wiring

| **Pad / Terminal** | **Function** | **Voltage / Signal Type** | **Recommended Connection (2S Pack / ESP32 / Actuators)** |
| --- | --- | --- | --- |
| IN+ | Unregulated DC input (+) | 6.0–8.4 V DC (7.4 V nominal); see headroom limits | Pack (+) → **inline fuse** → **master power switch** → `IN+` |
| IN− | Input ground return | 0 V | Pack (−) |
| OUT+ | Regulated output (+) | **5.00–5.05 V DC** after calibration | Star point (see below) |
| OUT− | Output ground return | 0 V (common GND) | **Star-ground point**. Check that `IN−` and `OUT−` are common on this board **\[VAR\]** (normal forthese modules, but confirm with a continuity test). |

**Fuse position:** the battery pack file placed the fuse at the pack positive, before the switch, so that the pack-to-switch wiring is protected. Keep it there. If the chain is wired as switch → fuse, keep the unfused pack-to-switch wire extremely short and insulated.

**Star distribution from** `OUT+` **/** `OUT−`**:**

- **Branch A:** ESP32 `5V` and GND (and the soil sensor and buzzer, which run from the ESP32 `3V3` pin, not from this rail).
- **Branch B:** SG90 servo (+) and (−).
- **Branch C:** Relay module `VCC`/GND, and the pump supply taken to relay `COM` (the pump returns to `OUT−` through its own wire, not through the ESP32).
- At the star point: **470–1000 µF low-ESR electrolytic plus 100 nF ceramic** **\[design choice\]**. Keep each branch short.
- **Do not route servo or pump return currents through the ESP32 DevKit GND pins.** Those traces are thin, shared with the CH340/USB ground, and a surge-current return

creates ground bounce that corrupts the `GPIO34` ADC reading and logic levels.

- Do not use Dupont jumper wires for servo or pump power. Their pins are usually good for only about 0.5–1 A **\[VAR\]** and loosen with vibration. Solder the power wiring or use

proper terminals.

- Wire: **22 AWG or thicker** for the trunk and branches (about 53 mΩ/m **\[standard wire table\]**, so 0.6 m of round-trip wire at 1.3 A drops ≈ 0.04 V **\[CALC\]**). Keep the output

trunk ≤ ~15 cm.

- **Input side:** add **330–470 µF, 16–25 V** low-ESR electrolytic across `IN+`/`IN−`, close to the module **\[design choice\]**. The module's 100 µF input cap is small next to long battery

leads. Use a polarized, latching connector at the pack input to guard against reversal. **Pre-adjustment rule (mandatory).** The factory output setting is `Not specified in source`, and it may sit near the input voltage:

1. Connect **only the converter and a multimeter** to the pack (through the fuse and switch). No ESP32, servo, relay or pump yet.
2. Turn the trimmer (multi-turn, so it takes many turns; a clutch click can mark the end of travel) until **OUT+ to OUT− reads 5.00–5.05 V** unloaded.
3. Check the output at 6.4 V, 7.4 V and 8.4 V input on a bench supply. It should stay close to 5.0 V.
4. Optionally apply a dummy load (for example about 0.5 A and then 1 A) and record the droop.
5. Then connect the loads **one at a time**: ESP32 first (not at the same time as USB), then the others.
6. Do not turn the trimmer afterward. A dab of nail polish stops drift from vibration.

## Irrigation Cycle Logic

**Role in our Automated Irrigation Cycle:**

1. **Continuous conversion.** The converter turns the 6.0–8.4 V pack voltage into a steady **5 V rail** while the ESP32 hosts the local Wi-Fi analytics server.
2. **Pulsed high-current events.** It carries the SG90 dip and retract, relay pickup, pump start and Wi-Fi TX bursts. Firmware staggers these so peaks do not overlap: never move

the servo and run the pump together, and offset events by a few hundred ms.

3. **Voltage sag and dropout.** As the pack falls toward 6.0–6.4 V, converter headroom shrinks (see the headroom tables). Under a heavy event the rail can sag toward 4.5 V and

trigger an ESP32 brownout reset. The `GPIO35` low-battery lockout (warn ≈ 6.8 V, lockout ≈ 6.4 V, from the battery file) reduces the risk but does not remove it. The ESP32 cannot read the 5 V rail directly, so the reset reason is the evidence.

**5 V Power Budget Table \[CALC\].** Pack current uses η = 0.85.

| **State** | **5 V rail current** | **Pack current at 6.4 V / 8.4 V** |
| --- | --- | --- |
| Idle, Wi-Fi hosting (low – high) | 0.11–0.21 A | ≈ 0.10–0.19 A / 0.08–0.15 A |
| Wi-Fi TX burst | ≈ 0.53 A | ≈ 0.49 A / 0.37 A |
| Servo move (upper bound, at stall) | ≈ 0.85 A | ≈ 0.78 A / 0.60 A |
| Servo + TX burst | ≈ 1.17 A | ≈ 1.08 A / 0.82 A |
| Pump pulse (relay + pump + baseline) | ≈ 0.33–0.50 A (+ startup surge: `Not specified in source`) | ≈ 0.30–0.46 A / 0.23–0.35 A |
| Buzzer alert | +≈ 0.03 A (from 3V3, through the ESP32 LDO) | +≈ 0.03 A |
| **Worst rule-compliant peak** | **≈ 1.27 A** | **≈ 1.17 A / 0.89 A** |
| Theoretical all-on (ignores sequencing) | ≈ 1.49 A | ≈ 1.37 A / 1.04 A |

**Serial Monitor log format for a low-input / brownout reset (placeholders, not measured values):**

```
[BOOT] t=0 reset_reason=<POWERON|BROWNOUT|TASK_WDT|...> v_pack=<volts>
[PWR]  t=<uptime_s> v_pack=<volts> state=<NORMAL|LOW|LOCKOUT> brownout_count=<n>
```

The ESP-IDF brownout message `Brownout detector was triggered` also appears on the UART when it fires.

## Safety Constraints

- **Mandatory pre-connection calibration.** A module set near the input voltage (up to ≈ 8 V) would overvolt the SG90 (rated about 4.8–6 V), the relay coil (5 V), the pump

(typically 3–6 V) and the buzzer. Never connect a load before measuring `OUT+`. Keep the rail at or below about 5.1 V.

- **Feedback-path failure.** If the feedback network opens (a worn trimmer wiper or a cracked joint), an adjustable LM2596 can drive its output toward the input voltage. That

would put roughly 7–8 V on the rail. The only protection is a seated, sealed trimmer, vibration relief, and the pre-adjustment check each time the unit is serviced. An optional crowbar or clamp circuit on the 5 V rail is a design option, outside the BOM.

- **Clone IC, inductor saturation and heat.** A clone can differ in frequency, current limit and efficiency. Sustained draw above about 1.5 A heats the `LM2596S` tab, the catch diode

and the inductor. In a closed enclosure, add a stick-on heatsink and ventilation if the IC exceeds the comfortable-touch range. Inductor saturation current is `Not specified in` `source`, so avoid continuous draw near the module's limit.

- **Dropout and brownout.** Keep `Vin − 5 V` above the headroom in the tables. **Do not disable the ESP32 brownout detector.** It exposes the sag instead of hiding it. Test the

knee on the bench: set a supply to 6.4 V, put the converter under a 0.5 A and a 1 A load, then lower the input until the output falls to about 4.9 V. That is the real dropout for this unit.

- **No reverse-polarity protection.** Reversing `IN+`/`IN−` can destroy the IC instantly and vent the electrolytic capacitors. A series diode costs 0.4–0.5 V of headroom that this

design cannot spare. Use a polarized latching connector and, if needed, an ideal-diode P-channel MOSFET stage.

- **Moisture isolation.** The PCB, trimmer and bare terminals must stay dry and sealed, well above the pot and reservoir splash zone. Water on the module is a short-circuit and

corrosion risk.

- **USB and buck together.** Do not power the ESP32 from USB and the 5 V pin at the same time, because the supplies can back-feed (from the ESP32 file).

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. **Origin at the PCB center, mid-thickness** (PCB occupies Y −0.8 to +0.8). **+X toward the output (**`OUT`**) end**, −X toward the input (`IN`) end. +Z toward the viewer in the top-down view, so `IN+` / `OUT+` are on the −Z side and `IN−` / `OUT−` on the +Z side. Positions are **\[CALC from photos\]**, **±2 mm**. Overall PCB size is **\[VAR\]** from a common listing. Verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center X, Y, Z)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| PCB | Box | 43 × 1.6 × 21 | (0, 0, 0) | Blue solder mask, white silkscreen |
| Corner terminal pads (4) | Small flat discs with holes (≈ 1.5–2mm) | Ø ≈ 3.5 | `IN+` (−19.5, 0, −8.5); `IN−` (−19.5, 0, +8.5); `OUT+` (+19.5, 0,−8.5); `OUT−` (+19.5, 0, +8.5) | Silver |
| Mounting holes (2, diagonal) | Through holes | Ø ≈ 3.3 | (−14, 0, −7) near `IN+`; (+14, 0, +7) near `OUT−` | White silkscreen ring |
| Input capacitor 100 µF / 50 V | Cylinder (Y axis) on a square base | Ø 8 × 10 **\[VAR height\]** | (−16, +5.8, 0) | Aluminum can with printed rating |
| IC (TO-263-5) | Box body plus 5 gull-wing leads | ≈ 10.2 (X) × 4.5 (Y) × 15.4 (Z overall) | (−6, +3.05, −1); tab toward −Z, leads toward +Z | Black plastic, silver tab and leads |
| Inductor (470 or 330) | Rounded square box, shielded | ≈ 12.5 × 6 × 12.5 **\[height lowconfidence\]** | (+6, +3.8, +1) | Black, printed code on top |
| Trimmer (3296-style, top-adjust) | Box plus brass screw | ≈ 9.5 × 10 × 4.8 **\[VAR\]** | (+7.5, +5.8, −6.5) | Blue body, brass screw |
| Catch diode | SMA-style box | ≈ 4.6 × 2.3 × 2.7 | (−8, +1.9, +8.3) | Black body, silver band |
| Output capacitor 220 µF / 35 V | Cylinder (Y axis) | Ø 8 × 10 **\[VAR height\]** | (+18.3, +5.8, +1) | Aluminum can |
| Small SMD resistors and diodes | Small boxes | ≈ 2.0 × 0.5 × 1.25 | Near the trimmer and output end (illegible) | Black body |

**Orientation notes for the Component Lab viewer:**

- Seen top-down with the input on the left: `IN+` top-left, `IN−` bottom-left, `OUT+` top-right, `OUT−` bottom-right.
- The IC tab faces −Z (toward the `IN+/OUT+` edge) and its five leads point toward +Z. The inductor sits between the IC and the output capacitor, and the trimmer is beside it on the

−Z edge.

- Image 2 shows a variant with no trimmer. Model the trimmer only if your unit has one.
- Weight and finish beyond the above: `Not specified in source`.

**Verification checklist (before finalizing the 3D model):** measure with calipers the PCB length, width and thickness, the overall height, capacitor diameter and height, inductor footprint and height, trimmer size, hole diameters and positions, and IC position. Read your inductor code. Compare them with the table above.

# Jumper Wires (M-M, M-F, F-F)

Tags: **\[DS\]** = datasheet / standard-table value, **\[VAR\]** = clone/variant-dependent or typical vendor-listing value (verify on your unit), **\[CALC\]** = calculated or estimated (including illustrative assumptions that are stated). Anything that cannot be confirmed from the images or standard datasheets is written `Not specified in source`.

## Technical Specifications

### Exact Module Identification

| **Item** | **Finding** |
| --- | --- |
| Product type | **DuPont-style 2.54 mm pitch jumper wires in a peelable rainbow ribbon.** The wires are bonded side by side and can be peeled apart. The top cablein Image 1 is peeled apart at one end **\[photo\]**. Each conductor has its own single-pin black plastic housing. |
| Wire count and colors | **10 colors repeat along the ribbon**: black, white, grey, purple, blue, green, yellow, orange, red, brown **\[photo\]**. Image 1 shows three 10-wire strips.Image 2 shows three larger bundles that look like multiples of 10 wires. Exact count per bundle: `Not specified in source` (a 40-wire bundle per type is acommon listing **\[VAR\]**). |
| Connector types (Image 1) | **Top cable: Female–Female (F-F). Middle cable: Male–Male (M-M). Bottom cable: Male–Female (M-F).** |
| Connector types (Image 2) | Labeled by the seller: top bundle **Female ↔ Male**, middle **Male ↔ Male**, bottom **Female ↔ Female**. All three types are present. |
| Length | Image 2 is labeled **"20 cm"** **\[VAR: seller label\]**. Image 1 has no label: `Not specified in source`. The seller label does not say whether the lengthincludes the connectors. |
| Housing | Black plastic, single-position, nominal **2.54 mm (0.1 in) pitch** **\[photo / VAR\]**. In Image 1 the housings are **staggered** at the ribbon ends, whichsuggests the wire pitch is narrower than the 2.54 mm housing width **\[CALC inference\]**. Housing material and exact size: `Not specified in source`. |
| Male pins | Exposed square metal pins, silver/tin looking **\[photo\]**. Pin cross-section and length for this unit: `Not specified in source`. |
| Insulation markings | **None legible.** No brand, gauge or rating printing is visible: `Not specified in source`. |

### Conductor, Gauge & Clone Caveats

| **Parameter** | **Value** |
| --- | --- |
| Conductor gauge | `Not specified in source`. Typical for this product type: **26–28 AWG** **\[VAR\]**. |
| Conductor material | `Not specified in source`. Cheap sets sometimes use copper-clad aluminum (CCA) or copper-clad steel (CCS) **\[VAR\]**. |
| Resistance (pure copper, 20 °C) | 28 AWG ≈ 0.213 Ω/m; 26 AWG ≈ 0.134 Ω/m; 24 AWG ≈ 0.084 Ω/m; 22 AWG ≈ 0.053 Ω/m **\[DS: standard wire table\]** |
| CCA / CCS penalty | CCA is roughly 1.3–1.6× the resistance of copper at the same gauge; CCS is several times higher **\[VAR: general\]**. It is also brittle and breaksafter repeated bending. |
| Insulation | Soft PVC **\[VAR\]**; voltage and temperature rating: `Not specified in source`. Irrelevant at the project's maximum of 8.4 V. |
| Typical outer diameter | ≈ 1.2–1.4 mm per insulated wire **\[VAR\]** |

**How to spot a CCA/CCS set (before using it on power lines):**

- Cut a spare end and look at the cross-section. A silvery core inside a copper-colored skin is CCA.
- A magnet that attracts the strand means steel (CCS).
- Bend a spare strand back and forth: CCA snaps early.
- Measure the drop across a 20 cm length at 1 A from a bench supply. Pure 26–28 AWG copper gives about 0.03–0.04 V per wire **\[CALC\]**. A clearly higher drop means a poor

conductor.

### Electrical Ratings

| **Parameter** | **Value** |
| --- | --- |
| Rated current per wire | **Not specified in source** for this unit. Genuine 2.54 mm contacts are quoted around **1–3 A** **\[VAR\]**. For cheap clone jumpers use **≤ 0.5–1.0 A continuous\[CALC / design derating\]**. |
| Project rule | **One jumper wire carries ≤ 0.5 A continuous** (brief peaks higher) **\[design choice\]**. Signals and low-current power only. |
| Contact resistance | `Not specified in source`. Illustrative assumption: **30 mΩ per contact**, rising with wear **\[CALC assumption\]**. |
| Maximum voltage | `Not specified in source`. Irrelevant at ≤ 8.4 V. |

**Voltage drop,** `ΔV = I × R_loop`**, 20 cm out and 20 cm back \[CALC\].** Loop resistance includes 4 contacts at the assumed 30 mΩ. Soldered 22 AWG has no jumper contacts.

| **Conductor** | **Loop R** | **0.1 A (relay coil)** | **0.53 A (ESP32 peak)** | **0.65 A (servo stall)** | **1.27 A (worst combined)** | **1.4 A (pack side worst)** |
| --- | --- | --- | --- | --- | --- | --- |
| 28 AWG copper jumper | ≈ 0.205 Ω | 0.02 V | 0.11 V | 0.13 V | 0.26 V | 0.29 V |
| 26 AWG copper jumper | ≈ 0.17 Ω | 0.02 V | 0.09 V | 0.11 V | 0.22 V | 0.24 V |
| 28 AWG CCA jumper (×1.5) | ≈ 0.25 Ω | 0.02 V | 0.13 V | 0.16 V | 0.32 V | 0.35 V |
| 22 AWG copper, soldered | ≈ 0.021 Ω | 0.00 V | 0.01 V | 0.01 V | 0.03 V | 0.03 V |

**What this means:**

- A drop of 0.24–0.35 V on the **battery path** would use up the entire worst-case margin computed in the buck converter file (about +0.07 to +0.39 V at 1.27 A and a 6.4 V pack).

Never put the battery path through jumpers.

- A **worn contact** at 0.2 Ω carrying 1.27 A dissipates about **0.3 W** in a tiny plastic socket **\[CALC, illustrative\]**. That heats the housing and loosens the grip.
- Never feed combined servo, pump and ESP32 current through one jumper.

### Signal Integrity & Breadboard Compatibility

| **Use** | **Suitability** |
| --- | --- |
| 3.3 V digital and PWM (`GPIO18`, `GPIO26`, `GPIO27`) | **Suitable.** Signals are DC or 50 Hz (servo). Wire inductance and capacitance are negligible at these frequencies**\[CALC\]**. Only contact quality matters. |
| Analog moisture (`GPIO34`) | **Suitable if short** (≤ ~10–15 cm **\[design choice\]**), twisted with its ground, and routed away from pump, relay andservo wires. The jumper's resistance is negligible next to the sensor's AO source impedance (`Not specified insource`). |
| High-current power and ground (servo, pump, buck, battery) | **Not suitable.** Thin wire, variable contact resistance and a low-retention socket. See the drop table. |
| Breadboard | 0.64 mm square pins fit standard 2.54 mm breadboard holes **\[DS: header-pin standard\]**. Breadboards suit signalprototyping only. Power rails on cheap breadboards carry about 1 A at best **\[VAR\]**. |

### Physical Dimensions & Weight

These sizes are typical for this product type. Measure your unit.

| **Parameter** | **Value** |
| --- | --- |
| Housing cross-section | ≈ 2.54 × 2.54 mm **\[VAR\]** (some clone housings are slightly wider and may not sit on adjacent header pins; test fit) |
| Housing length | ≈ 14 mm **\[VAR\]** |
| Male pin | 0.64 mm square **\[DS: standard header pin\]**; protrusion ≈ 6 mm **\[VAR\]** |
| Female socket opening | `Not specified in source` |
| Overall length | 20 cm label on Image 2 **\[VAR\]**. Other lengths (10 / 30 cm) may exist: `Not specified in source`. |
| Weight | `Not specified in source` (weigh one ribbon) |

## Pinout & Wiring

| **Wire Type** | **End 1** | **End 2** | **Typical Use in Our Smart Automated Irrigation System** |
| --- | --- | --- | --- |
| **Male-to-Male (M-M)** | Male pin (0.64 mm sq) | Male pin (0.64 mm sq) | **Breadboard prototyping only.** With no breadboard in the final build, M-M is mostly unused. A cut M-Mcan serve as a solderable pigtail. |
| **Male-to-Female (M-F)** | Male pin | Female socket | **ESP32** `GPIO18` **→ SG90 signal plug.** The ESP32 header is male, so the ESP32 end is the female socket.The servo lead ends in a female plug, so the servo end is the male pin **\[VAR: servo connector fromservo file\]**. |
| **Female-to-Female (F-F)** | Female socket | Female socket | **Module-to-module links** between male headers: ESP32 → relay `IN`; ESP32 → buzzer `I/O`, `VCC` (3V3) and`GND`; ESP32 → soil sensor `AO`, `VCC` (3V3) and `GND`; star junction → relay `VCC`/`GND`. |

**Estimated jumper count for this build \[CALC from the netlist\]:** about **10 F-F**, about **1 M-F**, **0 M-M**, plus 20–30% spares. Because one header pin accepts only one female housing, the ESP32 `3V3` pin needs a small junction (terminal block or protoboard) to feed both the buzzer and the sensor. **Project connection plan:**

| **Net** | **Peak current** | **Recommended conductor** |
| --- | --- | --- |
| Pack → fuse → switch → buck `IN+/IN−` | 0.84–1.4 A **\[CALC, battery file\]** | **20–22 AWG**, soldered or in a proper connector. **Not a jumper.** |
| Buck `OUT+/OUT−` → star trunk | ≤ 1.27 A | **20–22 AWG**, soldered or screw terminals, ≤ ~15 cm |
| Star → ESP32 `5V` and GND | 0.11–0.53 A | **22 AWG, soldered or crimped.** A bad 5 V contact resets the controller, so avoid aribbon jumper here. |
| Star → servo (+) and (−) | up to ≈ 0.65 A at stall | **22 AWG** to a 3-pin header placed close to the servo. Plug the servo lead directlyinto that header. |
| Star → relay `VCC`/GND | ≈ 0.07 A coil **\[DS\]** + LED (`Not specified in source`) | One F-F jumper per line is acceptable |
| Pump: star → relay `COM`, relay `NO` → pump (+), pump (−) → star | 0.13–0.22 A + startup surge (`Not specified insource`) | **Screw terminals with 22 AWG.** Not DuPont. |
| ESP32 `3V3` → buzzer `VCC`, soil `VCC` | ≈ 0.03 A, ≤ 0.02 A **\[VAR\]** | F-F jumper from a junction |
| ESP32 `GPIO18` → servo signal | µA | M-F jumper |
| ESP32 `GPIO26` → relay `IN` | ≈ 2–3 mA | F-F jumper |
| ESP32 `GPIO27` → buzzer `I/O` | ≈ 2.6 mA **\[CALC, buzzer file\]** | F-F jumper |
| `GPIO34` ← soil `AO` | µA | F-F jumper, short, twisted with GND |
| `GPIO35` ← battery divider (optional) | µA | Short wire from the divider |
| Buzzer and sensor GND | ≈ 0.05 A total | F-F jumpers to ESP32 GND pins (low current only) |

**Proposed color convention** (it differs from the suggested "Red = 5 V / 3.3 V" so that 5 V and 3.3 V can never be mistaken):

| **Color** | **Net** |
| --- | --- |
| Red | **5 V** rail only |
| Orange | **3V3** only |
| Black | GND (all grounds) |
| Yellow | `GPIO18` servo PWM |
| Blue | `GPIO26` relay `IN` |
| Green | `GPIO27` buzzer `I/O` |
| Purple | `GPIO34` soil `AO` |
| Grey | `GPIO35` battery sense (optional) |
| White, brown | Spare |

Mixing up 5 V and 3.3 V is the costliest wiring mistake here. A buzzer module on 5 V stays on and pushes about 1 mA into `GPIO27` (from the buzzer file), and 5 V on the soil sensor sends up to 5 V into `GPIO34`.

**When to upgrade to thicker wire (20–22 AWG):** the entire battery → fuse → switch → buck input path, the buck output trunk, the ESP32 5 V feed, the servo power branch, and the pump circuit. These carry up to 1.4 A or have the thin margins from the buck file.

## Irrigation Cycle Logic

**Role in our Automated Irrigation Cycle:**

1. **Carries the low-current logic and power signals** through the sequence: timer wake → SG90 dip (`GPIO18` PWM) → soil read (`GPIO34` analog) → servo retract → relay trigger

(`GPIO26`) → buzzer alerts (`GPIO27`). The jumpers do not carry the pump or servo power.

2. **Noise and voltage-drop control.** Keep the `GPIO34` analog wire short, twisted with its GND, and away from the relay coil, pump and servo leads. Cross them at 90° if they

must meet. This prevents false moisture readings and ground-bounce resets. A 100 nF capacitor at the ADC pin helps (from the soil sensor file).

3. **Intermittent-contact symptoms.** A loose female crimp is a common cause of odd behavior. Use the table below.

| **Symptom** | **Likely connection fault** |
| --- | --- |
| `GPIO34` readings jump or show high sample spread | Loose `AO` or GND jumper. `GPIO34` has no internal pull, so an open wire floats. |
| Servo jitter or twitching | Loose signal, 5 V or GND contact, or voltage drop in a thin power wire |
| Relay chatter or clicking | Weak relay `VCC` or GND contact, so the coil drops out |
| Random ESP32 resets, `reset_reason=BROWNOUT` | High-resistance 5 V or GND path, or battery mains through thin wire |
| Buzzer sounds continuously or chirps at boot | Buzzer `VCC` on the 5 V wire by mistake, or floating `I/O` |
| Sensor reading stuck at an extreme | Missing `VCC` or GND contact |

**Serial Monitor log format (placeholders, not measured values):**

```
[ADC]  t=<uptime_s> gpio34_raw=<n> stddev=<x> flag=<OK|NOISY|FLOATING>[WARN] t=<uptime_s> contact_suspect=<net> symptom=<text>
[BOOT] t=0 reset_reason=<POWERON|BROWNOUT|TASK_WDT|...>
```

## Safety Constraints

- **Overcurrent and heating.** Never daisy-chain multiple actuators (pump + servo + ESP32) through one thin jumper. Use dedicated, thicker branches from the buck `OUT+/OUT−`

star point. A worn contact carrying \> 1 A heats its housing (about 0.3 W in the illustrative case above).

- **Loose crimp, short-circuit and vibration risks.**

    - Check the grip of each female socket before assembly. If a jumper falls off a pin under a light shake, discard it.
    - Add strain relief with heat-shrink, zip-ties or hot glue, so servo movement cannot pull a live 5 V wire onto a 3.3 V ESP32 pin.
    - DuPont housings are not polarized, so a 3-wire group can be inserted reversed. Label each group, and continuity-check every jumper with a multimeter **before first**

**power-up**.

- Keep exposed pin ends of unused jumpers capped or taped.

- **Wrong-rail risk.** Follow the color code. Measure each module's supply pin (3.3 V vs 5 V) before connecting its signal wires.
- **Analog and PWM separation.** Do not bundle `GPIO34` alongside pump or relay-coil leads. Pickup from inductive switching can corrupt readings or reset the ESP32.
- **Clone wire.** Test a spare for CCA/CCS before using any of the set on power lines. Do not use unverified jumpers for anything above about 0.5 A.

<div></div>

- **Water and moisture isolation.** Keep connectors dry and above the irrigation splash zone. Unsealed crimps corrode quickly in damp air, and corroded contacts raise resistance

and cause intermittent faults. Check them periodically.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. **Origin at the midpoint of a single M-F jumper**, lying along **X**, with the female end at −X and the male end at +X. Dimensions are **\[VAR\]** typical values with the unit's own sizes `Not specified in source`. The overall length of **200 mm** assumes the seller's 20 cm label includes the housings but not the male pin tips: `Not specified in source`. Verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center X, Y, Z)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| Wire insulation | Cylinder or curved tube along X, Ø ≈ 1.3 **\[VAR\]** | 172 × 1.3 × 1.3 | (0, 0, 0) | Colored PVC, matte |
| Female housing | Box | 14 × 2.54 × 2.54 | (−93, 0, 0) | Matte black |
| Female socket opening | Square recess in the −X end face | ≈ 0.9 × 0.9 (depth `Not specified in source`) | (−100, 0, 0) | Dark |
| Male housing | Box | 14 × 2.54 × 2.54 | (+93, 0, 0) | Matte black |
| Male pin | Square prism | 6 × 0.64 × 0.64 | (+103, 0, 0) | Silver / tin, metallic |

**Variants for the viewer:**

- **M-M:** two male ends (pins at ±103).
- **F-F:** two female ends (recesses at ±100).
- **Ribbon option \[CALC, low confidence\]:** 10 parallel tubes touching side by side (lateral pitch ≈ wire diameter), colors in this order: black, white, grey, purple, blue, green,

yellow, orange, red, brown. The housings stagger in two rows at each end because they are wider (2.54 mm) than the wire pitch. Neighboring housings sit at **2.54 mm** center spacing when plugged onto a header.

- Free end behavior: in the peelable ribbon the wires separate by tearing, so the viewer can show a splayed end of about 20–30 mm.

**Verification checklist (before finalizing the 3D model):** measure with calipers the housing cross-section and length, the male pin length and cross-section, the wire outer diameter and the overall length. Confirm the ribbon wire pitch and count. Compare them with the table above.

# Master Power Switch

Tags: **\[DS\]** = datasheet / printed body marking / vendor-graphic value for this exact part, **\[VAR\]** = clone/variant-dependent or typical value for this form factor (verify on your unit), **\[CALC\]** = calculated or estimated (including measurements scaled from the attached photos and stated assumptions). Anything that cannot be confirmed from the images or standard datasheets is written `Not specified in source`.

## Technical Specifications

### Exact Module Identification

| **Item** | **Finding** |
| --- | --- |
| Mechanism | **Round rocker switch**, snap-in panel mount, with a translucent **red** rocker cap and a black round bezel (Images 1 to 3). |
| Pole / throw | **SPST** (single pole, single throw, ON-OFF) **\[DS: vendor graphic, Image 2\]**. The graphic also says "Needle number: 3", meaning 3 terminals. |
| Terminals | **3 flat blade lugs (quick-connect / spade style)**, each with a small round hole near the tip so it can also be soldered **\[photo\]**. One lug has a **gold-colored**finish and two have a **silver (nickel) finish** **\[photo\]**. Plating and base metal: `Not specified in source`. |
| Illumination | **Illuminated.** The rocker is translucent red, and a small red glow spot shows through the housing side just under the bezel (Images 1, 2, 3) **\[photo\]**. The vendorfile name reads "12V DC illuminated", so the lamp is most likely a **12 V-class LED with series resistor** **\[VAR: inferred from listing name, not confirmablefrom photos\]**. Lamp type, current and polarity: `Not specified in source`. |
| Printed markings | Rocker: white `I` (ON) and `O` (OFF) **\[DS: IEC power symbols\]**. Body side (Image 3, partly legible): a code that reads like `KCD1-5`, `6A 250V AC`, `10A 125V AC`, CEmark and a certification logo **\[DS: printed marking\]**. The first characters of the model code are not fully legible. |
| Body | Black plastic round body with **two spring snap tabs** on opposite sides, ribbed on the outer face (Image 1, Image 2) **\[photo\]**. Housing material and flame rating:`Not specified in source`. |
| Position in the photos | Which rocker side is "down" in each photo cannot be reliably read, so the ON/OFF contact state in the photos is **not used**. Test it with a meter (see Pinout &Wiring). |
| Sealing | No gasket or boot is visible. IP rating: `Not specified in source`. Treat as **not splash-proof** **\[photo\]**. |

### AC vs DC Contact Rating Caveats

- **Printed rating:** `6 A / 250 V AC` and `10 A / 125 V AC` **\[DS: body marking and vendor graphic\]**. These are **AC** ratings. The listing name says "12 V DC", but **no DC current**

**rating is given anywhere**: `Not specified in source`.

- **Why an AC rating is not a DC rating \[general physics\]:** AC current passes through zero 100 or 120 times per second, which extinguishes the arc between opening contacts.

DC never crosses zero, so an arc that forms can persist and erode or weld the contacts. For the same switch, the DC rating is therefore always lower than the AC rating, by a factor that depends on voltage and load type. **Do not convert 6 A AC into 6 A DC.**

- **Why this application is still acceptable \[CALC / general\]:**

    - Pack voltage is only **6.0–8.4 V DC**. A sustained DC arc across silver-type contacts generally needs a voltage in roughly the **10–15 V** range or more, and some current **\[VAR:**

**general contact-physics figure, not specified for this unit\]**. At 8.4 V the arc risk is low, though not zero.

- Worst-case pack current is about **0.84–1.4 A** (battery file). Against the lowest printed rating of 6 A this is about **23 %** of the number **\[CALC: ratio only, not an**

**equivalence\]**.

- The load seen by the switch is the LM2596 input: a capacitor with small wiring inductance, not a motor or relay coil. The switch carries the average input current, because the

100 µF input capacitor supplies the switching ripple. Inductive turn-off spikes are small **\[CALC / design reasoning\]**.

- **Conclusion:** electrically adequate for this system with margin, **provided** the inline fuse stays ahead of it and the switch is never reused for the pump or servo branches. The

switch's true DC breaking capacity must be treated as unknown until measured.

### Contact Resistance, Voltage Drop & Current Limits

| **Parameter** | **Value** |
| --- | --- |
| Contact resistance | This unit: `Not specified in source`. Typical for this form factor: **≈ 20–50 mΩ new** **\[VAR\]**, rising with wear and oxidation. Measurewith a 4-wire meter, or by voltage drop at 1 A. |
| Continuous DC current capacity | `Not specified in source`. Design limit used here: **≤ the 2–3 A fuse** **\[CALC / design choice\]**. |
| Voltage drop at 1.4 A worst case | New contacts: ΔV = 1.4 A × (0.020–0.050 Ω) = **28–70 mV** **\[CALC\]**. Aged contacts, illustrative 100 mΩ: **140 mV** **\[CALC assumption\]**.Add the lug crimps or solder joints on top. |
| Contact heating | P = I²R = 1.4² × 0.05 ≈ **0.10 W** **\[CALC\]**, negligible. |
| Effect on the buck | The drop subtracts directly from the pack voltage reaching the LM2596. The buck file found only a thin headroom margin at the 6.4 Vlockout under the 1.27 A surge, so keep this path short, use 20–22 AWG wire and avoid a worn switch. |
| Turn-on inrush (LM2596 input capacitor) | Input capacitor is 100 µF **\[from buck file\]**. Assumed loop resistance (pack 0.2 Ω illustrative, wiring + fuse + switch 0.1 Ω) = 0.3 Ω. Peak≈ 8.4 V / 0.3 Ω ≈ **28 A**, time constant ≈ 0.3 Ω × 100 µF ≈ **30 µs**, charge Q = C·V ≈ **0.84 mC** **\[CALC, assumptions stated\]**. A veryshort pulse, repeated by **contact bounce** during closing. Adding 330–470 µF would not raise the peak but would lengthen the pulse. |
| Fuse interaction | Such a short pulse does not blow a 2–3 A fuse. The fuse's I²t rating: `Not specified in source`. |

### Electrical Life & Mechanical Endurance

| **Parameter** | **Value** |
| --- | --- |
| Mechanical life | Typically around **10,000 cycles** quoted for this class of rocker **\[VAR\]**. This unit: `Not specified in source`. |
| Electrical life | `Not specified in source`. The rated figure is at the **AC** rating, so DC life at 8.4 V and about 1 A should be longer than that figuresuggests, but this is **not confirmed**. |
| Actuation force | `Not specified in source`. |
| Operating temperature | `Not specified in source`. Typical for this class: about −25 to +85 °C **\[VAR\]**. |
| Insulation resistance / dielectric strength | `Not specified in source`. Not relevant at ≤ 8.4 V. |

### Physical Dimensions & Weight

Vendor graphic labels (Image 2) are converted from inches. The photo-scaled values use those labels as the scale reference, **tolerance ±1.5 mm** **\[CALC\]**. Confirm with calipers.

| **Parameter** | **Value** |
| --- | --- |
| Overall height, bezel top to lug tips | **1.03 in = 26.2 mm** **\[DS: vendor label\]**. The label's top tick lines up with the top of the bezel, so it does **not** include the rocker's riseabove the bezel **\[CALC from graphic\]**. |
| Terminal projection below body | **0.37 in = 9.4 mm** **\[DS: vendor label\]** (the photo scales to about 8 mm, so take the label as nominal). |
| Body width | **0.7 in = 17.8 mm** **\[DS: vendor label\]**. By scaling, this matches the **body barrel diameter**, not the bezel **\[CALC\]**. |
| Bezel (flange) outside diameter | ≈ **23 mm** **\[CALC from graphic scale, low confidence\]** |
| Bezel thickness | ≈ **2 mm** **\[CALC, low confidence\]** |
| Rocker rise above bezel | ≈ **3–3.5 mm** on the high side **\[CALC\]** |
| Body depth below bezel | ≈ **14.8 mm** **\[CALC: 26.2 − 9.4 − 2\]** |
| Panel cutout | `Not specified in source`. Round snap-in rockers of this body size commonly use a **20 mm round hole** **\[VAR\]**. Measure the bodyacross the snap tabs and test-fit a scrap panel before drilling the enclosure. |
| Panel thickness range | `Not specified in source` |
| Terminal blade width | ≈ **3 mm** face-on **\[CALC from photo, low confidence\]**. That is closer to a 2.8 mm (0.110 in) quick-connect class than a 4.8 mm (0.187in) one **\[VAR\]**. **Caliper the lug before buying female crimp terminals.** |
| Terminal thickness / hole | Thickness: ≈ 0.5 mm **\[VAR\]**. Hole: ≈ 1.5 mm **\[CALC\]**. |
| Terminal spacing (centre to centre) | ≈ **6.3 mm** between neighbouring lugs, in a straight row **\[CALC from photo, ±1.5 mm, low confidence\]** |
| Weight | `Not specified in source` (weigh your unit) |

## Pinout & Wiring

The lug functions **cannot be confirmed from the photos**. In a 3-terminal illuminated SPST rocker, two lugs are the switch contacts (line in, load out) and the third is normally the lamp return, wired so the lamp lights only when the switch is ON **\[VAR: common arrangement, not confirmed for this unit\]**. The gold-colored lug being a different finish from the other two may hint that it is the odd lug, but this is only a hint. **Identify the lugs by meter before wiring.**

**Lug identification test (no power, multimeter):**

1. Set the rocker to `I`. Find the pair of lugs with a near-zero reading (continuity). That pair is the **switch contacts**.
2. Set the rocker to `O`. That same pair must read open. If it does not, the switch contacts are shorted or welded: reject the part.
3. The remaining lug is the **lamp lug**. Measure it to each contact lug. A diode drop in one direction only suggests an LED with series resistor; open in both directions suggests the

lamp is not tied to that lug. Results: `Not specified in source`, measure.

4. Mark the contact lugs with a permanent marker on the bezel side before assembly.

| **Terminal (labelled by meter test)** | **Function** | **Voltage / Signal Type** | **Recommended Connection (2S Pack / Fuse / LM2596)** |
| --- | --- | --- | --- |
| Contact lug A (line in) | Switched positive, input side | 6.0–8.4 V DC (7.4 V nom), **live even when OFF** | **2S pack positive → inline fuse (2–3 A) → lug A** |
| Contact lug B (load out) | Switched positive, output side | 6.0–8.4 V DC when ON, 0 V when OFF | Lug B → **LM2596** `IN+` (and the `GPIO35` divider tap, if fitted) |
| Lamp lug (likely lamp return) | Indicator lamp return | Lamp type and current: `Not specified in source` | **Step 1: leave it unconnected and insulate it with heat-shrink.** Theswitch works fully and the lamp stays dark with no drain. **Step 2(optional):** after the bench test below, tie it to the common GND/negativerail to enable the ON indicator. |

**Lamp bench test before enabling the indicator:** with the switch wired between a bench supply and a dummy load, connect the lamp lug to supply negative. Run the supply from 6.0 V to 8.4 V and note: lamp brightness, polarity (an LED will stay dark if reversed, so swap only the lamp lug side, never the switch contacts), and lamp current. A 12 V-class lamp on 6–8.4 V will likely be **dim** **\[VAR / CALC\]**. If the lamp draws more than a few mA, the parasitic drain is not worth the indicator on a battery-powered unit. Lamp current at 7.4 V: `Not specified in source`.

**Notes on wiring and wire gauge:**

- Use **20–22 AWG** stranded copper on the whole battery → fuse → switch → buck path **\[from jumper and buck files\]**. Never use DuPont jumpers on this path.
- Use **insulated female quick-connect terminals** that match the lug width (measure first), crimped and, ideally, also pulled-tested. Alternatively, solder the wire to the lug hole

and cover it with **heat-shrink**.

- **Switch the positive rail only.** Keep the negative/GND path continuous from the pack to the buck `IN−` so the `GPIO35` divider and any test equipment share a true ground when

the switch is OFF.

- **Fuse placement:** the fuse sits **between the pack positive and the switch lug A**, close to the pack. A short anywhere on the pack-to-switch lead, or inside the switch, is then

still cleared by the fuse. A fuse placed after the switch would leave that lead unprotected. This matches the buck file's correction.

- **Pack charging leads:** the pack has several extra live leads and connectors (battery file). The switch does **not** isolate those leads from the pack.

## Irrigation Cycle Logic

**Role in the automated irrigation cycle (the switch is a passive, manual device):**

1. **OFF state:** the switch opens the pack positive to the buck. The LM2596, ESP32, soil sensor, relay, buzzer, servo and the `GPIO35` divider (tapped **after** the switch) all lose power.

Standby drain from the system is zero apart from the unconnected-lamp case above. This is the state for storage, maintenance, refilling the tank and wiring changes.

2. **Power-ON transition:** the rocker closes. Contacts bounce for a short time **\[VAR: duration** `Not specified in source`**\]**, charging the buck input capacitor in repeated short

pulses (see inrush above). The buck brings up the 5 V rail and the ESP32 boots with `reset_reason=POWERON`. During boot, relay `GPIO26`, servo `GPIO18` and buzzer `GPIO27` are held in their safe OFF states by the pull resistors specified in the earlier files. Firmware should wait **about 100–300 ms** after boot before enabling any actuator **\[CALC / design** **choice\]**.

3. **Emergency manual cutoff:** if firmware hangs, the pump keeps running, or the servo jams, flipping the rocker to `O` removes all power. With power gone, the relay coil

de-energizes and the `COM–NO` contact opens, so the **pump stops** (it is wired on `NO`).

4. **Power-cycle caution:** wait at least **about 5 s** between OFF and ON so the 5 V rail and the ESP32 reset circuit fully discharge **\[CALC / design choice\]**. A quick flick can leave

the ESP32 in an undefined state.

| **Switch state** | **Effect on the system** |
| --- | --- |
| `O` (OFF) | No power to the buck, ESP32 and actuators. Pump off. Servo unpowered and holding its last mechanical position. |
| `I` (ON) | 6.0–8.4 V reaches the buck, minus the small contact drop. Normal operation. |
| Rocker moved mid-cycle | Hard power loss. No graceful shutdown. The ESP32 cannot detect it in advance. |

**Servo caveat:** if the switch is turned OFF while the servo has the probe dipped, the servo loses power and the probe **may stay in the soil**, which continues to corrode it. The probe arm design must account for this (for example a gravity or manual retract); the choice is not specified in the source files.

**Software awareness:** the switch is a plain series contact, so the ESP32 gets no signal before power is lost. Logs held in RAM are lost. Anything important must be flushed to storage periodically or streamed. The first boot line after the switch is ON shows the cause.

**Serial Monitor log format (placeholders, not measured values):**

```
[BOOT]  t=0 reset_reason=<POWERON|BROWNOUT|TASK_WDT|...> boot_ms=<n>
[PWR]   t=<uptime_s> vbat=<x.xx>V state=<ON|LOW_WARN|LOCKOUT>   (only if GPIO35 divider is fitted)
[NOTE]  t=<uptime_s> note=<"actuators enabled after settle delay">
```

## Safety Constraints

- **DC arcing, contact welding and inrush.**

    - A cheap clone switch can have thin or poor-quality contacts. Repeated bounce pulses of tens of amps for tens of µs (see inrush) can pit them over time.
    - If the contacts weld closed, the switch can no longer isolate the system. The fallback is to unplug the pack lead at a connector.
    - Do not add a large extra input capacitor at the buck without re-checking this.
    - Replace the switch if the voltage drop across it exceeds about 100 mV at 1 A **\[CALC / design choice\]**, or if it feels hot.

- **Live terminals even when OFF.** Lug A is permanently at pack voltage. Cover **every** rear lug with **heat-shrink or an insulating boot** inside the enclosure. A stray wire or

screwdriver across lug A and the negative rail is a direct short. Keep the fuse as the only protection against that.

- **Short-circuit capability.** The switch is **downstream** of the fuse. It does not need to break a short, but the **fuse** must: 2–3 A, DC rated for at least 8.4 V, with an interrupt rating

suited to the pack **\[from battery file\]**.

- **Charging safety rule.** Turn the switch **OFF** before charging the pack, and never charge while the system is running. The switch does not isolate the pack's charge leads.
- **Wrong-polarity / lamp.** The switch contacts are not polarity sensitive, but the **lamp is** (if it is an LED). The buck has no visible reverse-polarity protection (buck file), so verify

pack polarity with a meter at the first connection.

- **Moisture, dust and panel mount protection.**

    - No gasket is visible, so there is no splash protection.
    - Mount the switch on the **dry upper wall** of the enclosure, well above the reservoir and the pot, with the lugs facing inward and under a lid.
    - A silicone splash cap over the rocker is recommended if hands or watering spray can reach it.
    - Condensation on the lugs corrodes crimps and raises contact resistance. Use heat-shrink with glue lining if humidity is high.

- **Accidental actuation.** Mount it recessed or behind a guard so a knock does not cut power during a cycle. If the rocker is bumped to OFF while the probe is dipped, see the servo

caveat above.

## 3D Modeling Reference Data

**Coordinate convention:** Three.js Y-up, millimeters. **Origin at the center of the bezel's underside** (the panel-contact plane). **+Y** points toward the user (rocker side), **−Y** goes behind the panel (body and terminals). **X** runs along the terminal row and the `I`–`O` direction: viewed from the front with the text upright, `I` **is at −X and** `O` **at +X**. **Z** points toward the viewer. Positions are **\[CALC from photos and vendor labels\]**, **±1.5 mm**, low confidence for lug orientation and the lamp window. Verify with calipers.

| **Part** | **Geometry** | **Size (X × Y × Z mm)** | **Position (center X, Y, Z)** | **Color / finish** |
| --- | --- | --- | --- | --- |
| Bezel / flange | Short cylinder (Y axis), Ø ≈ 23, thickness ≈ 2, slightly roundedouter edge | 23 × 2 × 23 | (0, +1.0, 0) | Matte black plastic |
| Rocker opening | Shallow oval recess in the bezel | ≈ 20 × 1 × 20 (void) | (0, +1.5, 0) | Black |
| Rocker cap | Rounded oval cap, **translucent red**, textured top, tilted **≈10–15° about the Z axis** (high side at −X, `I` side, to ≈ **+5.5**above the panel plane; low side at +X, `O` side, to ≈ **+3**). Thetilt direction **flips** for the other switch state. | ≈ 20 × 3.5 × 19 | (0, +3.8, 0), rotated | Red, translucent, glossy; white `I` and `O` marks |
| `I` / `O` markings | Thin white decals on the cap | `I`: ≈ 0.6 × 0.1 × 5; `O`: ≈ 4 ×0.1 × 4 | `I` near (−5, top surface, 0); `O` near (+5, topsurface, 0) | White |
| Body barrel | Cylinder (Y axis), Ø ≈ 18 **\[DS: 0.7 in label\]**, depth ≈ 14.8 | 18 × 14.8 × 18 | (0, −7.4, 0) | Matte black plastic |
| Lamp window /channel | Small recessed vertical channel under the bezel, ≈ 2 mm wide× 11 mm tall, with a ≈ 1.5 mm red glow spot near its top. **Lowconfidence.** | ≈ 2 × 11 × 0.8 | (−3.2, −5.5, +8.6) | Black, red glow at the spot |
| Snap tabs (2) | Thin angled spring plates, ≈ 2 mm thick × 4 mm wide × 11mm long, flaring outward ≈ 10°, with ribbed outer face and asmall catch ledge | ≈ 2 × 11 × 4 each | (±9.8, −6.5, 0) | Matte black |
| Lugs (3) | Flat blades, **≈ 3 wide × 9.4 long \[DS\] × 0.5 thick**, with a Ø≈ 1.5 hole near the tip. Blade face normal assumed along Z(low confidence) | 3 × 9.4 × 0.5 each | (−6.3, −19.5, 0), (0, −19.5, 0), (+6.3,−19.5, 0) | Lug at −X: **gold-colored brass look**. Other two:**bright nickel / silver**. |

**Overall check \[CALC\]:** bezel top (Y = +2) to lug tips (Y = −24.2) = **26.2 mm**, matching the vendor label. **Orientation notes for the Component Lab viewer:**

- The three lugs sit in a **single straight row** along X. In the front photos (Image 2) the gold lug is on the left, which is the `I` **side**, so it is placed at −X.
- Lug blade orientation in the photos is not consistent (perspective), so show the blades parallel to the row and mark the orientation as approximate.
- The snap tabs are on the ±X sides, next to the `I` and `O` ends of the rocker.
- The red glow spot should show as a small emissive dot, not as a full-surface glow.
- Printed text on the body side (`KCD1-5`-style code, `6A 250V AC`, `10A 125V AC`, CE mark) can be added as a small decal on the +Z face, low on the barrel. Weight and finish beyond

the above: `Not specified in source`. **Verification checklist (before finalizing the 3D model and buying terminals):** measure with calipers the bezel diameter and thickness, body diameter across the snap tabs, the hole size the body needs, depth below the bezel, rocker rise on each side, lug width, thickness, length, pitch and hole size, and the weight. Compare them with the table above. Also run the lug continuity test and the lamp test described in Pinout & Wiring, and measure contact resistance and voltage drop at about 1 A.
