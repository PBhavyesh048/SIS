# LM2596S-ADJ Buck Converter Component Lab — `understand.md`

## 1. Source Registry & Provenance Tags
- **Primary Research File:** `8._lm2596_buck_converter_research_CLAUDE.md`
- **Primary 3D CAD Model:** `buck_converter_lm2596.step` (`lm2596S_regulator.step`, Autodesk Inventor 2027, 3.43 MB, 67,434 lines)

### Strict Provenance Tagging System
Every specification, limit, equation, and note in the application MUST carry one of the following tags:
- **`[DS]`** — Directly verified from the manufacturer datasheet (e.g., Texas Instruments LM2596).
- **`[VAR]`** — Varies by PCB module vendor, clone IC, or third-party board component rating (inductor, electrolytic capacitors, potentiometer, Schottky diode).
- **`[CALC]`** — Derived mathematically using verified electrical engineering equations from `[DS]` or `[VAR]` inputs.
- **`Not specified in source`** — Parameter omitted or unconfirmed in the provided research/CAD files. Never invent or interpolate values.

---

## 2. Core Architectural Rules (5 Non-Negotiable Laws)
1. **Offline Single-File Architecture:** Self-contained single `.html` file (`staticprototype.html` module). Zero external CDN links, zero external fonts, zero internet dependencies at runtime.
2. **Zero-Regression Lock & Namespace Isolation:** All CSS classes, IDs, JS variables, and data attributes are strictly scoped under the `lm2596-*` namespace (e.g., `.lm2596-card`, `#lm2596-canvas`, `data-lm2596-tab`) to prevent collisions when integrated into the main MEGATRONICALS NETWORK lab.
3. **Brand Palette & Visual System:**
   - Primary Brand Color: `#174c39` (Deep Forest Green)
   - Secondary Accent Color: `#b94e27` (Burnt Terracotta)
   - Dark, high-contrast typography on clean neutral surfaces.
   - Single consistent font pair (system sans-serif + monospace fallback for offline reliability).
   - No purple gradients, no pill-shaped buttons, no cursor animations.
4. **5-Tab Offline Lab Structure:**
   - **Tab 1: Overview & Specs** — Provenance-tagged electrical table (`[DS]` / `[VAR]` / `[CALC]` / `Not specified in source`).
   - **Tab 2: Interactive 3D Lab** — Three.js Y-up coordinate viewer modeled from `buck_converter_lm2596.step` with exploded view toggle and pinout/component callouts.
   - **Tab 3: Headroom & Sag Calculator** — Real-time interactive math for input voltage headroom, dropout voltage, output voltage sag, and power dissipation / efficiency.
   - **Tab 4: Star-Ground Wiring Guide** — Clear wiring diagram and checklist showing input/output polarity, ground loop avoidance, and star-ground topology.
   - **Tab 5: Safety & Constraints** — All 7 mandatory safety rules and failure-mode warnings.
5. **Zero-Permission Step 1→5 Flow:** Execute the build sequentially from Step 1 to Step 5 without pausing to ask for redundant confirmation between steps.

---

## 3. Verified Technical Specifications & Calculations
| Parameter | Tag | Value / Note |
| :--- | :--- | :--- |
| Input Voltage ($V_{IN}$) | `[DS]` | 4.5 V – 40 V (LM2596S-ADJ IC rating; check PCB input capacitor rating `[VAR]`) |
| Output Voltage ($V_{OUT}$) | `[DS]` | 1.23 V – 37 V (adjustable via multiturn potentiometer `[VAR]`) |
| Continuous Output Current | `[DS]` / `[VAR]` | Up to 3 A IC rated `[DS]`; sustained current on typical unheatsinked modules often 1.5 A – 2 A `[VAR]` |
| Switching Frequency | `[DS]` | 150 kHz fixed internal oscillator |
| Dropout / Headroom Formula | `[CALC]` | $V_{IN,\min} \ge V_{OUT} + V_{\text{dropout}}$ (verify headroom before powering downstream logic) |
| Estimated Power Loss | `[CALC]` | $P_{\text{loss}} = P_{OUT} \times \left(\frac{1}{\eta} - 1\right)$ |
| Unverified Board-Specific Thermal $\theta_{JA}$ | — | `Not specified in source` |

---

## 4. 3D Lab Coordinate & Integration Spec (Three.js Y-Up)
- **Coordinate System:** Right-handed **Y-up** (`+Y` = vertical height above PCB plane, `X` = board length, `Z` = board width).
- **Origin:** Center of the bottom PCB surface at `(0, 0, 0)`.
- **Exploded View Axis:** Translate top-mounted components (LM2596S-ADJ IC, 33 µH inductor, input/output electrolytic capacitors, SS34 Schottky diode, blue multiturn trimpot) along `+Y` with non-overlapping clearance offsets.
- **Hotspot Callouts:** Each interactive marker links directly to its corresponding `[DS]` / `[VAR]` specification card.

---

## 5. Mandatory Wiring & 7 Safety Constraints
### Star-Ground Wiring Rule
- Route all high-current return paths (`IN-`, `OUT-`, motor/actuator grounds, and controller logic `GND`) to a single common star-ground reference node to avoid ground bounce and noise injection.

### 7 Safety Constraints
1. **No Reverse Polarity:** The IC lacks built-in reverse-polarity protection on `IN+` / `IN-`.
2. **Verify $V_{OUT}$ Before Connecting Load:** Always measure `OUT+` / `OUT-` with a multimeter before attaching an Arduino, ESP32, or servo rail.
3. **Never Short Output Under Load:** Avoid direct `OUT+` to `OUT-` shorts to prevent thermal runaway or diode failure.
4. **Account for Capacitor Voltage Limits `[VAR]`:** Module electrolytic capacitors may have lower voltage ratings than the 40 V IC limit.
5. **Thermal Derating & Airflow:** Add a heatsink or active cooling when operating near or above 2 A continuous load.
6. **Input-Output Headroom Check:** Maintain sufficient $V_{IN} - V_{OUT}$ margin to prevent output voltage sag under sudden load transients.
7. **Adjust Trimpot Gently:** Turn the multiturn potentiometer slowly to avoid overshoot or end-stop damage.