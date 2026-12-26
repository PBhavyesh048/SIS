# Component Lab Technical Requirements & Sequential Execution Specification (`understand.md`)

**Project:** Static Prototype of Smart Automatic Irrigation System — Component Lab  
**Target File:** `staticprototype.html` (Single-File Offline Application, `file://` compatible)  
**New Component Added:** **DC Submersible Water Pump Motor** (`Silent mini pump 3-5v D23.STEP`)  
**Execution Rule:** **STRICT SEQUENTIAL / LINE-BY-LINE EXECUTION ONLY.** Complete one sub-task completely before starting the next. Never bundle, parallelize, or skip steps. Do NOT create any separate output HTML files.

---

## 1. Attached Input Files Manifest

Before executing any changes, verify the presence of these **4 attached files**:
1. `understand.md` — This technical specification and sequential execution workflow document.
2. `staticprototype.html` — The primary single-file offline web application currently containing **ESP32-WROOM-32**, **Soil Moisture Sensor**, and **Relay Module**.
3. `dc_submersible_pump_research_2.md` — Verified technical specifications, 5 V rail wiring, irrigation cycle logic, safety constraints, and 3D modeling dimensions for the **DC Submersible Water Pump Motor**.
4. `Silent mini pump 3-5v D23.STEP` — The exact SolidWorks 2021 STEP AP214 3D geometry file (in millimeters) for the submersible mini pump[cite: 11].

---

## 2. Core Engineering & Design Rules (Global Constraints)

- **Single-File Offline Architecture:** The entire application must remain inside `staticprototype.html` and run cleanly via `file://` with zero external backend dependencies or broken CDN links.
- **Evidence Tag Preservation:** Preserve all `[DS]` (Datasheet), `[VAR]` (Variant/Typical listing), `[CALC]` (Calculated/Photo-scaled), and `Not specified in source` tags verbatim from `dc_submersible_pump_research_2.md`[cite: 12]. Never invent, estimate, or hallucinate missing figures (e.g., startup/stall current, cable length, weight, dry-run time-to-damage, IP rating)[cite: 12].
- **UI & Visual Consistency:**
  - Use the exact **5-tab reference layout** already used in `staticprototype.html`:
    1. `Pinout`
    2. `Specifications`
    3. `How it works`
    4. `Safety`
    5. `CAD notes`
  - Match the existing brand colors (`#174c39` and `#b94e27`), single font pair, dark readable text, grid alignment, mobile responsiveness, and `localStorage` persistence.
  - **Strictly Prohibited:** Purple gradients, pill-shaped buttons, fake metrics/reviews, AI placeholder copy/images, cursor animations, or default Vite/React page titles.
- **Namespace & Collision Isolation:** Scope all new CSS classes, DOM IDs, JS state variables, canvas/WebGL render loops, and `localStorage` keys with the `pump-*` prefix so nothing collides with `esp32-*`, `soil-*`, or `relay-*`.

---

## 3. Section Requirements: DC Submersible Water Pump Motor

### A. Sidebar Integration
- Add **`DC Water Pump`** (or `DC Submersible Pump`) as the **4th selectable component item** in the `Component Lab` left sidebar directly below **`Relay Module`**.

### B. Interactive 3D Viewer (`Silent mini pump 3-5v D23.STEP`)
- Parse/render the exact geometry from `Silent mini pump 3-5v D23.STEP` (horizontal cylindrical body Ø23–24 mm, length ~45 mm, outlet nozzle pointing `+Y`, axial inlet nozzle, flat base foot/skid).
- **Mandatory Controls & Parity:**
  - Full 360° **mouse/pointer drag orbit** (`pointerdown`, `pointermove`, `pointerup`, `pointercancel` + `setPointerCapture` + zero-dimension canvas fallback).
  - Keyboard arrow-key 360° rotation (`ArrowUp`, `ArrowDown`, `ArrowLeft`, `ArrowRight`).
  - Camera preset buttons (`Iso`, `Top`, `Back`, `Left`), zoom controls (`- 100% +`), and `Exploded View` toggle.
- **Mandatory 3D Callout Labels (non-overlapping, `Inspect This Part` compatible):**
  - `Pump Head (Impeller Chamber)` — Ivory/cream matte plastic[cite: 12]
  - `Motor Housing` — Frosted white-grey body[cite: 12]
  - `Inlet Nozzle (-X Axial, Ø7.5 OD / Ø5 ID)`[cite: 12]
  - `Outlet Nozzle (+Y Top, Ø7.5 OD / Ø5 ID)`[cite: 12]
  - `Base Foot (Skid)`[cite: 12]
  - `Rear Cable Exit / Grommet`[cite: 12]
  - `Red Wire (+5V Switched → Relay NO)`[cite: 12]
  - `Black Wire (0V → Common GND)`[cite: 12]
- **Interactive Pump & Water-Flow Simulation Toggle (Optional Enhancement inside Viewer):**
  - Include a clean `Relay COM–NO: OFF / ON (Pump Active)` toggle showing animated flow arrows/droplets entering the axial inlet (`-X`) and exiting the top outlet (`+Y`), plus a subtle warning badge if simulated dry-run or siphoning risk is toggled.

### C. 5-Tab Technical Specification Panel (Strictly from `dc_submersible_pump_research_2.md`)

1. **Tab 1 — `Pinout`:**
   - 2-wire termination table:
     - `Red Wire (+)` → `5 V DC (switched)` → Relay module `NO` terminal (`COM` to buck converter `5 V` rail via fuse)[cite: 12].
     - `Black Wire (−)` → `0 V (GND)` → Common GND rail, direct star-return to buck converter GND (not through ESP32 GND)[cite: 12].
   - Required external protection components list: Flyback diode (`1N5819` or `1N4007`, cathode to `+`/red, anode to `−`/black, mounted above water line), `100 nF` ceramic capacitor across motor terminals, `470–1000 µF` low-ESR bulk decoupling on 5 V rail, fuse/resettable PTC in pump branch, and `~6 mm ID` silicone tubing with clip/tie[cite: 12].
2. **Tab 2 — `Specifications`:**
   - Grouped `<dl>` preserving all tags verbatim:
     - **Operating Voltage:** `DC 2.5/3 V – 6 V [VAR]` (runs on **5 V buck rail** via relay `COM–NO`; **never** direct from 2-cell 7.4–8.4 V pack `[CALC]`)[cite: 12].
     - **Current Draw:** Normal pumping `130–220 mA [VAR]`; Power `≈ 0.65–1.1 W at 5 V [CALC]`; No-load / Startup / Stall current `Not specified in source`[cite: 12].
     - **Converter Load Budget `[CALC]`:** ESP32 Wi-Fi peak `~0.5 A [DS]` + Relay coil `71.4 mA [DS]` + Pump `0.13–0.22 A [VAR]` = `≈ 0.7–0.8 A` + startup surge[cite: 12].
     - **Performance `[VAR]`:** Max flow `80–120 L/h` (`≈ 22–33 mL/s [CALC]`), Max lift `40–110 cm`, Noise `≲ 40 dB`, Dry-run tolerance `Not specified in source` (assume none)[cite: 12].
     - **Dimensions:** `~45 × Ø24 × 33 mm [VAR]` (photo-scaled `~37 mm` total height `[CALC ±3 mm]`), Nozzles `~7.5 mm OD / ~5 mm ID [VAR]`, Cable length & weight `Not specified in source`[cite: 12].
3. **Tab 3 — `How it works`:**
   - Step-by-step irrigation cycle logic (triggered after `GPIO34` moisture check → `GPIO26` relay closes `COM–NO` for bounded pulse staggered from servo → relay opens → soak wait → hard max runtime & no-response lockout → Serial Monitor log + optional virtual tank gauge)[cite: 12].
   - Include the exact Serial Monitor log format (`[PUMP] t=...`, `[PUMP] OFF reason=...`, `[PUMP] LOCKOUT reason=...`)[cite: 12].
4. **Tab 4 — `Safety`:**
   - Dry-run & submersion hazards (minimum usable depth `≈ 24–33 mm [CALC]`, clean water only, recommended hardware float switch)[cite: 12].
   - Inductive spikes, arcing & brownout resets (`≥ 4.5 V` at ESP32 5V pin for AMS1117, `≥ 3.75 V` relay pick-up, star-wiring, never run pump during servo motion)[cite: 12].
   - Waterproofing & siphoning prevention (keep splices/diode/cap above water line, drip loop, air break / check valve / reservoir below pot)[cite: 12].
   - Polarity & motor-type warning (brushed vs brushless `Not specified in source`; reverse polarity can destroy driver IC or short the flyback diode)[cite: 12].
5. **Tab 5 — `CAD notes`:**
   - Coordinate convention (`Three.js Y-up`, mm, origin at midpoint of ~45 mm body, `-X` = inlet/head, `+X` = cable end, `+Y` = outlet)[cite: 12].
   - Part geometry mapping table matching `Silent mini pump 3-5v D23.STEP` (Pump head `16.6 mm / Ø24`, Motor housing `28.4 mm / Ø~23`, Inlet/Outlet nozzles, Base foot, Grommet, Cable, Red/Black wire ends)[cite: 11, 12].

---

## 4. Mandatory Line-by-Line Sequential Workflow (Execution Protocol)

Execute **strictly one step at a time in order**. Complete and verify each step before moving to the next:

- **Step 1:** Add `DC Water Pump` as the 4th item in the `Component Lab` left sidebar directly below `Relay Module`. Verify switching hides/shows cleanly with zero layout shift.
- **Step 2:** Build the isolated `pump-*` HTML container, scoped CSS, and interactive 3D viewer using `Silent mini pump 3-5v D23.STEP`[cite: 11] with working mouse/pointer drag orbit, arrow-key 360° rotation, preset views, zoom, and `Exploded View`.
- **Step 3:** Add all 8 non-overlapping 3D component and pin callout labels plus the `Relay COM–NO: OFF / ON` water-flow simulation toggle inside the pump 3D viewer.
- **Step 4:** Populate the exact 5-tab reference panel (`Pinout`, `Specifications`, `How it works`, `Safety`, `CAD notes`) strictly from `dc_submersible_pump_research_2.md`[cite: 12], preserving all `[DS]`, `[VAR]`, `[CALC]`, and `Not specified in source` tags verbatim[cite: 12].
- **Step 5 (Final Audit):** Verify zero console errors, zero ID/CSS/JS collisions across all 4 components (`esp32-*`, `soil-*`, `relay-*`, `pump-*`), intact offline `file://` compatibility, and output the single updated `staticprototype.html` file.