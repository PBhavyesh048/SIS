# Soil Moisture Sensor — Technical Specification & 3D Modeling Reference

**Component Family:** Resistive bare-electrode soil moisture sensor (YL-69 / HL-69 / FC-28 family)  
**Sub-assemblies:** Soil Probe (`HL-69` / `HW-080`) + Comparator Module (`HW-103 V0.1` / `YL-38`)  
**Note:** This is a resistive sensor, **not** a capacitive v1.2/v2.0 sensor.

---

## 1. Evidence & Verification Tags
- `[DS]` — Datasheet / official documentation value
- `[VAR]` — Typical vendor/module variant value (verify against physical unit)
- `[CALC]` — Calculated from `[DS]` limits
- `Not specified in source` — Unconfirmed; do not fabricate

---

## 2. Electrical Specifications
| Parameter | Value | Tag | Notes |
|---|---|---|---|
| Operating Voltage (Module) | 3.3–5 V | `[VAR]` | **Use 3.3 V (`3V3` pin) with ESP32** |
| LM393 Supply Range | 2–36 V | `[DS]` | Comparator IC |
| ESP32 GPIO Max Input | ≈ VDD + 0.3 V | `[DS]` | **Not 5 V tolerant** |
| LM393 Common-Mode Input | 0 to VCC − 1.5 V (typ) | `[DS]` | ~1.8 V typ / ~1.3 V worst case at 3.3 V `[CALC]` |
| Total Current Draw | < 20 mA | `[VAR]` | Module total |
| LM393 Quiescent Current | ~0.4 mA (typ) | `[DS]` | IC only |
| Outputs | `AO` (analog, 0–VCC) + `DO` (open-collector pulled to VCC) | `[VAR]` | `AO` via ADC1 is primary; `DO` is optional |
| Sensing Direction | Inverse | `[VAR]` | Dry soil = higher `AO` / raw ADC; Wet soil = lower `AO` / raw ADC |
| ESP32 ADC Specs | 12-bit (0–4095), ~150–2450 mV usable @ 11 dB atten. | `[DS]` | ESP-IDF docs; calibrate `raw_dry` & `raw_wet` in soil and store in NVS |

---

## 3. Pinout & ESP32 Wiring
4-pin header silkscreen order: `VCC`, `GND`, `DO`, `AO` `[VAR]` (verify on physical PCB).

| Module Pin | ESP32 Connection | Notes |
|---|---|---|
| `VCC` | `3V3` | Mandatory 3.3 V rail |
| `GND` | Common `GND` | Shared ground |
| `AO` | `GPIO34` (`ADC1_CH6`) | Wi-Fi-safe, input-only, no internal pull-up/down |
| `DO` | Optional (`GPIO32` / `GPIO33`) | Avoid strapping pins `0, 2, 5, 12, 15` |
| 2-Pin Header | Probe cable (~20–21 cm `[VAR]`) | Connects to `HL-69` / `HW-080` probe |

---

## 4. Physical Dimensions
| Sub-assembly | Dimensions | Tag |
|---|---|---|
| Probe (`HL-69` / `HW-080`) | ~60 × 20 × 1.6 mm | `[VAR]` |
| Comparator PCB (`HW-103` / `YL-38`) | ~30 × 16 × 1.6 mm | `[VAR]` |
| Weight | `Not specified in source` | — |

---

## 5. STEP CAD Reference (`SOIL MS BOARD v3.step`)
- **Date / Exporter:** `2024-10-05`, `Autodesk Translation Framework v13.14.0.145`
- **Headers (6 pins total):** `pin base:1`, `90degree pin v2:1` to `90degree pin v2:6` (2-pin probe header + 4-pin output header)
- **LEDs (2):** `LED:1`, `LED:2` (SMD)
- **Comparator IC (1):** `LM393 SMD IC SOIC(8) v2:1`
- **Trimmer Potentiometer (1):** `3362 smd resistor pot v3:1`
- **SMD Resistors (6):** `102 SMD Resistor v1:1`–`:4` and `102 SMD Resistor v1 (1):1`–`:2`
- **SMD Capacitors (2):** `0805 Ceramic Capacitor v1:1`–`:2`

---

## 6. 3D Modeling Reference Data (Three.js Y-up, mm)

### A. Soil Moisture Probe (`HL-69` / `HW-080`)
- **Origin:** Bounding-box center, prong tips pointing down (`-Y`)
- **Black head:** 20 × ~13.9 × 1.6 mm, center `(0, +23.0, 0)`, spanning Y `+30` to `+16.1`, black solder mask + white silkscreen
- **U-notch:** ~6 mm wide, rounded top (~3 mm radius), apex at `(0, +18.4, 0)`
- **Prongs (×2):** ~7 × ~46 × 1.6 mm (tapered point over last ~7 mm), centers `(±6.5, −7.0, 0)`, tip Y ≈ `−30`, pale yellow-green substrate (`#CFD98C`)
- **Plated traces (×2):** ~3 × ~40 × 0.05 mm, centered on prongs (Y `+16` to `−24`), silver/tin metallic (`#C0C0C0`)
- **Pads (7 per prong):** ~5 × 2.7 mm flat ovals, ~1 mm holes, ~5 mm pitch, silver finish
- **Mounting holes (×2):** Ø ≈ 3 mm through-holes at `(±7.5, +27.2, 0)`
- **2-pin right-angle header:** body `5.08 × 2.5 × 2.5 mm`, `0.64 mm` square pins, `2.54 mm` pitch, near `(0, +27, +2.1)`; pins extend ~5–8 mm in `+Y` (Y `+30` to `+36–38`), black body, gold pins

### B. Comparator Module (`HW-103` / `YL-38`)
- **Orientation:** Flat, probe header facing `−X`, 4-pin output header facing `+X`
- **PCB:** `30 × 1.6 × 16 mm` `[VAR]`, blue solder mask (`#0A4F8F`)
- **Trimmer pot (3362):** ~6–7 mm square, ~5–6 mm tall, at `(−3, +3.5, −4)`, bright blue (`#1565C0`), silver/brass dial slot
- **LM393 IC (SOIC-8):** `4.9 × 1.75 × 3.9 mm` `[DS]`, at `(−3, +1.2, +4)`, black
- **PWR LED (~0805):** ~2 × 0.6 × 1.2 mm, at `(+8, +1.0, −5.5)` (color: `Not specified in source`)
- **OUT LED (~0805):** ~2 × 0.6 × 1.2 mm, at `(+4, +1.0, +5)` (color: `Not specified in source`)
- **Mounting hole:** Ø ≈ 3 mm, at `(+4.5, 0, 0)`
- **2-pin probe header (−X):** body `5.08 × 2.5 × 2.5 mm`, `0.64 mm` pins, `2.54 mm` pitch, at `(−13, +2.1, 0)`, pins extend ~6–8 mm toward `−X`
- **4-pin output header (+X):** body `10.16 × 2.5 × 2.5 mm`, `0.64 mm` pins, `2.54 mm` pitch, at `(+13, +2.1, 0)`, pins extend ~6–8 mm toward `+X`
- **SMD passives:** 6× `102` resistors, 2× `0805` capacitors (~2 × 0.5 × 1.2 mm, dark gray/tan)

---

## 7. Unconfirmed Fields
- Exact air vs. water `AO` voltages: `Not specified in source`
- LED colors & series resistor values: `Not specified in source`
- Exact trimmer resistance (commonly 10 kΩ `[VAR]`): `Not specified in source`
- Operating temperature range: `Not specified in source`
- Lifespan under continuous DC power: `Not specified in source`
- `DO` hysteresis: `Not specified in source`

---

## 8. Safety & Engineering Notes
- **Corrosion prevention:** Continuous DC bias corrodes bare electrodes; mitigate using SG90 servo dip-and-retract plus power gating.
- **Open-probe fault handling:** An open/disconnected probe reads like dry soil; enforce pump timeout, bounded watering pulses, and no-response lockout.
- **Signal conditioning:** Optional ~100 kΩ pull-down resistor and 100 nF decoupling capacitor on `GPIO34`.
- **Waterproofing:** Never submerge the probe above the black head.
- **ADC restriction:** Use `ADC1` only — `ADC2` is unavailable when Wi-Fi is active on ESP32.