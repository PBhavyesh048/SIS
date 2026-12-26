# ESP32-WROOM-32 3D Model Creation & Integration Requirements

## 1. Objective
To design, reconstruct, and integrate a fully functional, visually accurate, and web-optimized 3D model of the **ESP32-WROOM-32 DevKit V1 (38-pin, CH340 USB-to-Serial variant)** directly into the existing single-file offline web application: **`staticprototype.html`**.

All unrelated existing features, HTML structure, CSS, JavaScript, client-side authentication gates, password-update flow, and `localStorage` auto-save state must remain **100% intact and unchanged**.

---

## 2. Input Artifacts & Reference Hierarchy
Because complete native CAD downloads were unavailable, reconstruct and verify the model using the following source hierarchy:

1. **Primary Visual & Structural Reference (Authoritative):**
   - **Files:** Screen recording videos (`6.2. ESP32`, duration: `2:27`, and `6.3. ESP RE.mp4`, duration: `5:41`).
   - **Status:** Ground-truth references for assembled 3D model appearance, component layout, silkscreen orientation, UI layout placement, hover-lift behavior, and header/footer styling.
   - **Instruction:** Treat these videos as the definitive reference for geometry, proportions, pin count (38 pins: 19 per side), USB connector placement, button positions, and visual fidelity.

2. **Secondary Dimensional / Partial References (Raw/Incomplete):**
   - **Files:** Raw `.step` (`ESP32-DEVKITC-32D.STEP` — truncated/incomplete header + initial entities) and `.3mf` files sourced online.
   - **Status:** Supplemental raw reference data.
   - **Instruction:** Do NOT rely on these files directly for final rendering or assume they are complete. Use them strictly as supplemental dimensional hints (e.g., millimeter scale, PCB outline reference) only where consistent with the primary video references.

---

## 3. Hardware & Geometric Specifications
Ensure the reconstructed 3D model accurately represents the **ESP32-WROOM-32 (CH340 38-pin)** board:

* **PCB Substrate:** Matte black solder mask with accurate mounting holes (4 corner holes), subtle fiberglass edge bevel, and clean copper/gold-plated pads.
* **RF Shield / Module (`ESP-WROOM-32`):** Brushed metallic silver shield can with engraved/textured labeling and exposed gold PCB meander antenna trace extending beyond the shield.
* **Pin Headers (38 Pins Total):**
  * Two parallel rows of 19 gold-plated square header pins (`2.54 mm` pitch).
  * Black plastic insulating shroud blocks properly seated on the PCB.
* **Core SMD Components:**
  * **USB-to-Serial Chip:** CH340 IC package (SOP-16) positioned accurately near the USB port.
  * **USB Connector:** Micro-USB (or Type-C matching the video reference) metallic housing with internal tongue and pins.
  * **Voltage Regulator:** AMS1117-3.3V (SOT-223 package) with tab soldered to PCB pad.
  * **Tactile Buttons:** `EN` (Reset) and `BOOT` micro push-buttons with metallic housings and black/white actuator caps.
  * **LEDs:** Power LED (red) and onboard programmable LED (blue) with translucent SMD housings.
  * **Passives:** Supporting SMD capacitors, resistors, and diodes placed cleanly per the board layout.
* **Silkscreen Markings:** Crisp white top-layer silkscreen labels for pin names (`3V3`, `GND`, `EN`, `VP`, `VN`, `D34`–`D13`, `TX0`, `RX0`, etc.), component labels (`BOOT`, `EN`), and board name matching the reference video.

---

## 4. Navigation & Component Lab Layout Architecture

### 4.1 Right-Side Sub-Menu Navigation
* Keep the **10 main menu items** in the main sidebar as-is.
* **Sub-Menu Rule:** Do NOT open sub-menus below a main menu item. Open them in a dedicated **right-side panel immediately adjacent to the main menu bar**.
* Display the right-side sub-menu **ONLY** for sections that contain sub-items (e.g., **Component Lab**, with **ESP32** open by default). Hide it completely for sections without sub-items (e.g., **Overview**).
* **Scalability:** Architect **Component Lab** as a clean, reusable template so 9 additional components (**10 total sub-sections**) can be added seamlessly using the same layout and viewer system.

### 4.2 Spatial Layout (Component Lab)
* **3D Viewer Panel:** Position in the **right-side corner** of the Component Lab view (do NOT center it).
* **Technical Specifications Panel:** Place in the **bottom / right-side bottom corner** as a compact, well-organized grid containing:
  * Operating voltage & logic level
  * Operating current
  * Maximum current output & max current tolerance
  * Board dimensions & mounting hole diameters
  * All additional verified parameters from technical research.

---

## 5. Interactive Controls, Hover & Full-Screen Mode

### 5.1 Mouse & Camera Controls
* **`Scroll Wheel`:** Zoom In / Zoom Out
* **`Left-Click + Drag`:** Full 360° Rotate (Orbit)
* **`Right-Click + Drag`:** Move / Pan position
* **`Reset View`:** One-click camera reset button.

### 5.2 Component Hover-Lift Effect
* When the cursor hovers over any individual sub-component on the 3D board, that component must **slightly elevate/lift upward** and highlight cleanly.
* This hover-lift effect must remain **active in BOTH normal embedded view and Full-Screen / Inspect the Part mode**.

### 5.3 Full-Screen Mode Features
* Keep the existing **Full-Screen** toggle button intact.
* Render advanced inspection tools **strictly inside Full-Screen mode** (keep the normal embedded view uncluttered):
  1. **Explode View:** Separates all board components outward along their axes so each part can be inspected individually.
  2. **Inspect the Part Panel:** Dedicated side panel displaying selected component details (do NOT display this panel outside Full-Screen mode).

---

## 6. Footer Customization
* **Height Constraint:** Set footer height strictly between **`0.8 cm` and `1.0 cm`**.
* **`"Created by Bhavyesh Patel"`:** Match the exact font style and typography of the header text **`"Static Prototype of Smart Automatic Irrigation System"`**.
* **`"GTU Design Thinking"`:** Retain its existing visual style, with a slightly increased font size to balance harmoniously with the final footer height.

---

## 7. Technical, Offline & UI Quality Standards
* **Offline Self-Contained Execution:** Must run locally (`file://`) as a **single self-contained `.html` file (`staticprototype.html`)** with zero dependency on external servers, backend APIs, or hosted databases.
* **3D Rendering Approach:** Build geometry procedurally (e.g., embedded Three.js / WebGL geometry builders) or embed optimized inline mesh/texture data directly inside the single HTML file. Ensure balanced lighting (key, fill, and ambient) to highlight metallic shields and gold pins, and maintain smooth frame rates on desktop and mobile.
* **Visual Restraint:** Maximum of **one font pair** and **two brand colors**, crisp **dark readable text**, consistent **grid alignment**, and full **mobile responsiveness**.
* **Prohibited Elements:**
  * NO purple gradients
  * NO pill-shaped buttons
  * NO cursor animations
  * NO fake metrics or reviews
  * NO AI-generated placeholder text or dummy images
  * NO default Vite/React browser tab titles.
* **Verification Checklist (Pre-Deploy / GitHub Ready):**
  * Zero JavaScript or WebGL console errors
  * Zero missing or broken asset paths
  * Smooth Orbit/Pan/Zoom/Hover/Explode interactions
  * Existing local password authentication, password-update flow, and `localStorage` auto-save fully verified.