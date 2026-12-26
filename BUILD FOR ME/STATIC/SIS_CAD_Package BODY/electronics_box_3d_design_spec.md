# Smart Automated Irrigation System — L-Shaped Electronics Box 3D Design Specification

> **For AI CAD Engine / Code Generator:** This document translates the user's physical demonstration video (`video_1.mp4`) and 10 verified component research files into deterministic parametric CAD instructions. **Do NOT use dimensions from the temporary prop box shown in the video.** Derive all enclosure dimensions mathematically from the component envelopes below plus wall thickness, wiring clearance, and tolerances.

---

## 1. Enclosure Architecture & Reference Pot Geometry

- **Enclosure Shape:** **L-Shaped Box** that hooks/mounts over the upper rim of a household plant pot.
- **Reference Pot (Context Only, do NOT model the plant/tank):**
  - Slant / cross length (`L`): **~270 mm** (27 cm)
  - Perpendicular height (`H`): **~260 mm** (26 cm)
  - Rim angle: Not specified; design the inner L-lip with a generic clamping/resting clearance.
- **External Water Tank:** User-supplied random container placed beside the pot. **Do NOT design the tank.** Constraint: tank max water height must remain below the electronics box to prevent siphoning.
- **Lid & Weatherproofing Rule:**
  - Must include a **removable, closeable top lid** (allowing periodic access to remove and charge the 2S Li-ion battery pack).
  - **Closed outer shell:** Aside from the lid seam and the **explicitly listed cutouts/holes below**, all outer walls must be **100% solid and closed**.
- **No Breadboard:** All circuits are wired directly (no breadboard space required). Provide internal slack/routing space for 20–22 AWG power wires and DuPont signal jumpers so wires never pinch or short.
- **Suggested Material/Print Defaults (Parametric):** Wall thickness = `2.5 mm`, PCB standoff height = `4.0 mm`, general fit clearance = `1.0–1.5 mm`, lid lip clearance = `0.3 mm`.

---

## 2. Component Envelopes (Extracted from the 10 Research Files)

All values are in **millimeters (mm)**; verify tolerances (`±1.5–3 mm` on photo-scaled parts).

| # | Component | Nominal Envelope (X × Y × Z mm) | Mounting / Cutout Notes |
| :- | :--- | :--- | :--- |
| 1 | **ESP32-WROOM-32 (38-Pin CH340)** | `55 × 28 × ~12` (PCB 1.6 mm thick + headers/module) | **No mounting holes** on most clones; use snap-in cradle, side rails, or pin-header socket support. Micro-USB faces accessible edge (optional/internal). |
| 2 | **Soil Moisture Probe (`HL-69 / HW-080`)** | `60 × 20 × 1.6` (prongs ~45 mm) | Mounted externally onto the **SG90 servo horn** so it swings down into the soil. Two Ø 3 mm holes at head (`±7.5 mm`). |
| 3 | **Soil Comparator Module (`HW-103 / YL-38`)** | `30 × 16 × ~7` (PCB 1.6 mm + trimmer ~5–6 mm) | Mounted **inside** box; one Ø 3 mm mounting hole. Needs small wire slot for 2-wire cable going to probe. |
| 4 | **1-Channel Relay Module (`SRD-05VDC-SL-C`)** | `41 × 17.5 × 16.6` | No mounting holes visible; use side retaining clips/cradle. Blue 3-pin screw terminal (`NC, COM, NO`) on one end. |
| 5 | **DC Submersible Pump Motor** | `~45 (L) × Ø 24 × ~37 (H incl. foot/outlet)` | Inlet nozzle (axial, front): **Ø 7.5 mm OD**. Outlet nozzle (top): **Ø 7.5 mm OD**. Silicone tubing: ~6 mm ID. |
| 6 | **SG90 Micro Servo Motor** | `22.2 × 11.8 × 31` (ears span `~31–32 mm`) | Two Ø 2 mm ear mounting holes (~26–28 mm spacing). Output shaft near one end (+5 mm offset). |
| 7 | **Active Buzzer Module (`MH-FMD`)** | `31 × 12.5 × ~10` (Ø 12 mm cylinder) | One Ø 3 mm mounting hole at center. Keep sound aperture unobstructed (facing internal vent/away from water). |
| 8 | **2S 18650 Li-ion Battery Pack** | `38 × 66.5 × 19` (two Ø 18 × 65 mm cells + wrap) | Must be **removable** through the top lid for external charging. Keep away from buck heat. |
| 9 | **LM2596S-ADJ Buck Converter** | `43 × 21 × ~14` | Two Ø 3.3 mm diagonal mounting holes (`(-14, -7)` & `(+14, +7)`). Keep trimmer screw accessible during setup. |
| 10 | **Master Power Switch (`KCD1-5` Round Rocker)** | Bezel Ø 23; Body Ø 17.8; Depth below bezel 14.8; Total height incl. lugs 26.2 | Snap-in panel mount. **Panel cutout: Ø 20.0 mm round hole** (confirm against snap tabs). |
| 11 | **Jumper Wires & Power Wiring** | 20 cm ribbons (Ø 1.3 mm/wire, 2.54 mm housings) + 20–22 AWG power wires | Reserve ~10–15 mm overhead/channel clearance for wire bends and star-ground splice. |

---

## 3. Placement Rules: FIXED vs. FLEXIBLE

### A. UNIVERSALLY FIXED Placements (DO NOT CHANGE)
1. **SG90 Servo Motor + Rotation Cutout:**
   - **Location:** Inner/front corner of the L-shape facing the soil inside the pot.
   - **Hole/Cutout:** Cut an opening sized strictly so the **servo output shaft/horn** protrudes outward, allowing the attached **soil moisture probe** to swing downward into the soil and retract back up smoothly without colliding with the enclosure wall.
2. **2S 18650 Battery Pack:**
   - **Location:** Back/inner corner of the main enclosure cavity (snug bay with ~1.5 mm clearance for easy vertical removal through the lid).
3. **DC Submersible Pump Motor + 2 Pipe Holes:**
   - **Location:** Outer edge of the enclosure (opposite/clear of the battery corner).
   - **Hole 1 — Pump Inlet Hole:** Aligned with the pump's axial front inlet stub (`Ø 7.5 mm OD`, hole **Ø 9–10 mm** with grommet/clearance) so a tube drops down into the external water tank beside the pot.
   - **Hole 2 — Pump Outlet Hole:** Aligned with the pump's top outlet stub (`Ø 7.5 mm OD`, hole **Ø 9–10 mm**). **Crucial irrigation logic:** Route/angle the outlet exit so the pipe extends **far forward across the pot** away from the soil moisture sensor, ensuring water spreads over the whole plant before reaching the sensor.
4. **Master Power Switch (`KCD1-5`):**
   - **Location:** **Left side wall** of the enclosure (dry upper zone).
   - **Hole/Cutout:** **Ø 20.0 mm circular hole** sized for the snap-in round rocker switch (verify internal clearance ≥ 25 mm behind the wall for the 14.8 mm barrel + 9.4 mm lugs + heat-shrink).

### B. FLEXIBLE Placements (Optimize for Wiring & Short-Circuit Safety)
- **Soil Comparator Module (`HW-103`):** Place **inside** near the SG90 servo. Add a small, snug **cable pass-through slot (~5 × 3 mm)** for the 2-wire probe cable.
- **LM2596 Buck Converter:** Mount above or directly adjacent to the battery corner (separate slightly for thermal airflow and easy removal of the battery).
- **ESP32-WROOM (38-pin):** Mount centrally in a dry cradle away from the pump and battery heat.
- **1-Channel Relay Module:** Place right beside the ESP32 and close to the pump terminals for short, clean power switching leads.
- **Buzzer Module (`MH-FMD`):** Mount on any dry interior face with clear space above its cylinder top.