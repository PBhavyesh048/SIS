# understand.md — SG90 Micro Servo Integration Specification
**Target Application:** `staticprototype.html` (Smart Automatic Irrigation System — Single-File Offline Interactive 3D Component Lab)
**Execution Environment:** Offline `file://` protocol (Zero external CDNs, zero remote dependencies, zero build step)

---

## 1. STRICT REGRESSION LOCKS (DO NOT MODIFY EXISTING MODULES)
The following existing components, layouts, styles, and scripts in `staticprototype.html` are **LOCKED**:
1. **ESP32-WROOM-32 (CH340 38-pin)** — Do NOT alter its 3D geometry, pin mapping, labels, CSS, JS handlers, or tab content.
2. **Soil Moisture Sensor** — Do NOT alter its 3D geometry, pin mapping, labels, CSS, JS handlers, or tab content.
3. **Relay Module** — Do NOT alter its 3D geometry, pin mapping, labels, CSS, JS handlers, or tab content.
4. **Global Architecture** — Keep single-file offline `file://` compatibility intact. Do not introduce external `<script src="http...">`, `<link href="http...">`, or fetch calls to local files that fail under CORS on `file://`.
5. **UI Theme & Layout Shell** — Preserve the existing sidebar structure, typography, color variables, dark text contrast, grid alignment, and viewport layout.

---

## 2. NEW COMPONENT SPECIFICATION: SG90 Micro Servo (9g)
- **Component Name:** Tower Pro SG90 Micro Servo (9g)
- **Sidebar Placement:** Add as the **4th sidebar item**, directly below **Relay Module**.
- **Strict Namespacing:** Prefix ALL new CSS classes, DOM IDs, JS variables, functions, and state keys with `sg90-` (e.g., `#sg90-view`, `.sg90-tab`, `initSG90Scene()`). Do NOT collide with global or existing component identifiers.

---

## 3. MANDATORY 5-TAB REFERENCE UI
Implement the exact same 5-tab structure used by the existing components:
1. **Pinout**
   - 3-wire color-coded interface:
     - **Brown / Black:** GND (Ground)
     - **Red:** VCC (+5V Power Supply)
     - **Orange / Yellow:** PWM Signal (Control Line)
   - Include mapping/connection notes from the attached SG90 research file.
2. **Specifications**
   - Populate every electrical, mechanical, and physical parameter strictly from the attached SG90 research file (operating voltage, stall torque, operating speed, rotation angle, dimensions, weight, gear type, dead band width, operating temperature).
3. **How it works**
   - Explain PWM control (period/frequency, pulse width mapping to angle: 0°–180°), internal potentiometer feedback loop, DC motor + gearbox actuation, and role in the **Smart Automatic Irrigation System** (e.g., valve actuation / flow control).
4. **Safety**
   - Current draw & brownout protection (avoid powering directly from ESP32 3.3V pin; use regulated 5V external supply with common GND).
   - Mechanical stall warning (do not force horn beyond mechanical stops), thermal limits, and wiring polarity checks.
5. **CAD notes**
   - Source reference: `SG90 - Micro Servo 9g - Tower Pro.STEP` (ISO-10303-21 AP214, SolidWorks 2018 export).
   - Mounting hole coordinates, flange dimensions, shaft axis orientation, clearance envelope, and horn attachment geometry extracted from the attached `.STEP` / 3D file.

---

## 4. SOURCE-TAGGING & ZERO-HALLUCINATION RULES
- Preserve every source tag from the attached SG90 research file verbatim:
  - `[DS]` — Datasheet value
  - `[VAR]` — Variant / vendor-dependent value
  - `[CALC]` — Calculated value
  - `Not specified in source` — Whenever a parameter is missing in the attached file.
- **DO NOT** invent, round, or replace missing values with guessed defaults.

---

## 5. 3D MODEL & INTERACTIVE VIEWER REQUIREMENTS
- Use the attached SG90 3D model file (`.step` / `.stl` / `.obj` / `.glb`) as the exact geometric reference (translucent blue body, mounting tabs, gearbox top, white servo horn, 3-wire pigtail).
- Provide smooth orbit/zoom/pan and reset view controls matching the existing component viewer.
- If the attached `.STEP` file cannot be parsed directly in offline JS without external WASM/CDN libraries, embed the simplified/converted geometry inline as self-contained JS data (`BufferGeometry` / vertex-face arrays) so it renders reliably over `file://`.
- Maintain clean FPS and dispose/pause inactive component animation loops when switching sidebar items.

---

## 6. VERIFICATION CHECKLIST (MUST PASS BEFORE OUTPUT)
- [ ] Opens directly via double-click (`file://`) with zero console errors.
- [ ] ESP32, Soil Moisture Sensor, and Relay Module still render and behave identically.
- [ ] SG90 appears as the 4th item in the sidebar below Relay Module.
- [ ] All 5 tabs (Pinout, Specifications, How it works, Safety, CAD notes) switch cleanly.
- [ ] All `[DS]`, `[VAR]`, `[CALC]`, and `Not specified in source` tags are preserved.
- [ ] No CSS/JS name collisions (`sg90-*` namespace strictly enforced).