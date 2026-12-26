# Component Understanding: 18650 2S1P Li-ion Battery Pack (7.4V, 1500 mAh)

## 1. Core Identity & Source Grounding
- **Component Name:** 18650 2S1P Rechargeable Li-ion Battery Pack
- **CAD Reference:** `2S 7,4V 1500 mAh Battery.step` (STEP AP242, Onshape export)
- **Photo-Scaled Envelope:** `38.0 × 66.5 × 19.0 mm` (2 cells side-by-side in heat-shrink sleeve)
- **Nominal Configuration:** 2 cells in series (2S1P)
- **Electrical Rail Summary:**
  - **Nominal Voltage:** 7.4 V (3.7 V per cell)
  - **Full Charge Voltage:** 8.4 V (4.2 V per cell)
  - **Safe Cutoff Voltage:** 6.0 V (3.0 V per cell)
  - **Capacity (CAD-Verified):** 1500 mAh (1.5 Ah)
  - **Nominal Energy:** `7.4 V × 1.5 Ah = 11.1 Wh`
  - **Usable Energy (80% DoD):** `11.1 Wh × 0.80 = 8.88 Wh`

## 2. Terminal & Balance Tap Architecture
- **B+ (Main Positive):** 6.0 V – 8.4 V DC output to buck converter / motor driver rail.
- **B- (Main Negative / GND):** System common ground reference.
- **BM (Midpoint / Balance Tap):** Junction between Cell 1 (+) and Cell 2 (-), nominal 3.7 V (range 3.0 V – 4.2 V) used for 2S balance charging and cell-drift monitoring.

## 3. GPIO35 Voltage-Divider Monitoring (ESP32 Integration)
- **Target Pin:** `ESP32 GPIO35` (ADC1_CH7, input-only, safe during Wi-Fi use).
- **Problem:** Direct 8.4 V connection will permanently destroy the 3.3 V ESP32 GPIO.
- **Solution:** External resistive voltage divider scaled so `V_out <= 3.0 V` at full charge (`8.4 V`).
  - Example ratio: `R1 = 100 kΩ` (to `B+`), `R2 = 47 kΩ` (to `B-` / `GND`).
  - At `8.4 V`: `V_ADC = 8.4 × (47 / 147) ≈ 2.69 V` (safely below 3.3 V).
  - At `7.4 V`: `V_ADC ≈ 2.37 V`.
  - At `6.0 V`: `V_ADC ≈ 1.92 V`.
- **Formula:** `V_bat = V_ADC × ((R1 + R2) / R2)`

## 4. Runtime Estimation (1500 mAh Pack @ 80% Usable = 1200 mAh)
| Load Profile | Average Draw | Est. Runtime (Usable 80%) |
| :--- | :--- | :--- |
| Low Baseline | 110 mA | ~10.9 hours |
| Typical Mixed | 160 mA | ~7.5 hours |
| High Baseline | 210 mA | ~5.7 hours |
| Nominal Full (100% theoretical) | 110–210 mA | ~7.1 – 13.6 hours |

## 5. Safety Constraints & Failure Modes
- **Never short `B+` to `B-`** — Li-ion cells can deliver high fault currents causing fire/thermal runaway.
- **Do not bypass BMS / over-discharge below 6.0 V** (3.0 V/cell).
- **Balance charging required** via `B+`, `BM`, and `B-` to prevent cell mismatch.
- **Reverse polarity protection** recommended before buck converter / ESP32 rail.
- **Thermal limit:** Avoid charging below 0 °C or above 45 °C.