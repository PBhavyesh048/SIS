# Component Understanding & Implementation Spec: MH-FMD Active-LOW Buzzer Module

> **Project Context: ** Automatic Irrigation System (`staticprototype.html` — Single-File Offline App)  
> **Reference Standard: ** Match the exact architectural depth, visual quality, UI styling, 3D Lab features, and Information Section tabs of all previously completed component subsections in `staticprototype.html` (ESP32, Soil Moisture Sensor, Relay Module, Buzzer Module, SG90 Servo). Do **NOT** treat prior modules as rough examples—treat their full feature set as the minimum mandatory baseline.

---

## 1. Source Integrity & Tag Preservation Rules
Every technical specification, dimension, electrical limit, or claim pulled from the attached buzzer research file **must** retain its exact provenance tag:
* `[DS]` — Verified from official datasheet / primary manufacturer spec
* `[VAR]` — Variant-dependent (e.g., cloning differences, active vs. passive tone characteristics)
* `[CALC]` — Calculated value (`current budget`, torque/voltage margins, PWM mappings)
* `Not specified in source` — Explicitly mark any missing parameter; **never** invent, guess, or silently fill in unverified numbers.

---

## 2. Target File & Modification Boundaries
* **Target File:** `staticprototype.html` — single-file, offline-first HTML application (`file://` compatible, zero external CDN or internet dependencies).
* **Preserve Existing Modules:** Do **NOT** delete, alter, or break the code, styling, 3D scenes, or state persistence of existing subsections (ESP32, Soil Moisture Sensor, Relay Module, SG90 Servo).
* **Surgical Integration:** Add or update only the **MH-FMD Active-LOW Buzzer Module** subsection using the exact same DOM structure, CSS variables, grid layout, and JS module registration pattern already present in `staticprototype.html`.
* **Conflict Flag (Must Keep Visible):** Clearly display that `6. buzzer_module_research_2.md` documents the **`MH-FMD`** PCB, while `Buzzer Module - FC-07_2.SLDASM` is a binary SOLIDWORKS assembly named **`FC-07`**. Do **NOT** claim exact CAD geometry match until `.STEP`/`.STL` export or caliper measurements are provided.

---

## 3. Mandatory 5-Tab Information Section Layout
The Buzzer Module panel inside `staticprototype.html` must implement the exact 5 tabs matching prior completed modules:

1. **Tab 1: Overview & Pinout**
   * Plain-language explanation (Active buzzer = built-in oscillator, fixed pitch; Active-LOW = `0 V` / `GND` turns ON, `VCC` turns OFF).
   * Pinout table (`VCC`, `I/O`, `GND`) with provenance tags (`[DS]`, `[VAR]`, `[CALC]`, or `Not specified in source`).
   * File discrepancy callout (`MH-FMD` vs. `FC-07`).

2. **Tab 2: Electrical Specs & Safety**
   * Operating voltage: `3.3 V`–`5 V` `[VAR]` (strict warning for ESP32).
   * **`3V3` vs. `5V` Backfeed Analysis:** Explain clearly why powering `VCC` at `5 V` on an ESP32 `GPIO27` can backfeed `~5 V` when `I/O` is HIGH/floating, risking GPIO damage. Recommend **`VCC -> 3V3`** as the safe default `[DS]` / `[CALC]`.
   * External NPN/MOSFET driver note if `5 V` loudness is required.
   * Any missing specs (exact dB SPL, exact transistor part marking, exact PCB mm dimensions) explicitly tagged `Not specified in source`.

3. **Tab 3: Wiring & System Integration**
   * Exact mapping for **Automatic Irrigation System**:
     * `VCC` → ESP32 `3V3`
     * `I/O` → ESP32 `GPIO27`
     * `GND` → ESP32 `GND`
   * Boot-chirp prevention rule (`digitalWrite(27, HIGH)` before/at `pinMode(27, OUTPUT)`).
   * Non-blocking `millis()` alert patterns (dry-soil warning, low-water alarm, pump fault) without `delay()`.

4. **Tab 4: 3D Lab & Geometry Notes**
   * Interactive 3D component preview matching the controls of prior modules (rotate, zoom, reset camera, exploded view toggle, pinout annotation labels).
   * Use only verified/reference coordinates from `6. buzzer_module_research_2.md`.
   * Visually flag that binary `.SLDASM` (`FC-07`) geometry was not directly imported/verified.

5. **Tab 5: Bench Test & Troubleshooting**
   * Pre-power safety checklist (confirm `3V3`, continuity, common `GND`).
   * Quick manual test (`I/O` briefly touched to `GND` → steady beep).
   * Common fault table (silent buzzer, always-on buzzer, boot chirp, weak volume at `3.3 V`).

---

## 4. 3D Lab & UI Constraints (Mandatory)
* **Offline Single-File Only:** Zero external scripts, fonts, or CDNs.
* **Security & Persistence:** Preserve front-gate password auth, current-password verification on password change, and `localStorage` auto-save.
* **Visual & Design Lock:**
  * Single font pair, two brand colors, consistent grid alignment, dark readable text, mobile-friendly layout.
  * **Strictly Prohibited:** Purple gradients, pill-shaped buttons, fake reviews/metrics, AI placeholder photos/copy, cursor animations, and default Vite/React tab titles.