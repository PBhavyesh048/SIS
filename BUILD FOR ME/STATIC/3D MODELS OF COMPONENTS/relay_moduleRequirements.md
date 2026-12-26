# Component Lab: Relay Module — Technical & UI Requirements

## 1. Project Context & Scope
- **Section Name:** Component Lab → Relay Module
- **Parent Platform:** Personal Robotics & Electronics Web Interface (Bhavyesh Dineshbhai Patel / Megatronicals Network)
- **Execution Mode:** Self-contained, offline single-file `.html` application (runs locally via `file://` without public server hosting, external backend databases, or CDN-dependent broken assets).
- **Attached Inputs Required:**
  1. `Requirements.md` (this specification file)
  2. Relay Module Research Document (technical specs, working principle, pinouts, ratings, applications)
  3. Relay Module 3D Model (`Arduino relay.STEP` / complete `.STEP` or `.3MF` file)

## 2. Functional & Technical Features
- **Interactive 3D Component Viewer:**
  - Smooth 360° orbit rotation, zoom, and pan controls for the Relay Module 3D model.
  - Reset View button and predefined camera angles (Top, Bottom/Pins, Front/Terminals, Isometric).
  - Visual distinction of key parts matching the CAD palette: Blue casing (`#0080FF`), white top-surface markings (`#FFFFFF`), and metallic/grey pins & screw terminals (`#AAB2C4` / `#D3D6D3`).
  - Interactive hotspot/pin inspection (hover or click) showing exact pin labels and functions (e.g., `VCC`, `GND`, `IN`, `COM`, `NO`, `NC`).
  - Fallback handling: if the attached `.STEP` file is truncated/incomplete, cleanly render a geometrically accurate procedural 3D Relay Module using the verified dimensions and clearly flag any missing CAD geometry without throwing runtime errors.
- **Technical Specification & Pinout Panel:**
  - Structured specs strictly derived from the attached Relay Module research file (operating voltage, trigger logic Active High/Low, coil current, contact rating for AC/DC, optocoupler isolation if present, dimensions).
  - Interactive Pinout Table covering Signal Side (Low Voltage) and Load Side (High Voltage terminals: `COM`, `NO`, `NC`).
- **Working Principle & Interactive Simulation:**
  - Step-by-step explanation of electromechanical switching (coil energized vs. de-energized states).
  - Simple interactive **Signal Toggle (LOW / HIGH)** button inside the lab so users can visually test the switching state (`COM` connected to `NC` vs. `COM` connected to `NO`) with an indicator LED state change.
- **Safety & Practical Usage Notes:**
  - Clear safety warnings regarding AC mains isolation, flyback diode protection, and external power supply recommendations when driving multi-channel relays with Arduino or ESP32.
- **Local State Persistence & Security:**
  - Automatic `localStorage` auto-save for viewer preferences or user notes.
  - Compatible with the site's client-side password authentication gate (if integrated into the master offline portal).

## 3. UI, Design & Web Standards (Mandatory)
- **Visual System:**
  - Single font pair across the entire page (clean sans-serif for UI/headings + monospace for specs/pinouts/code).
  - Strictly **two brand colors** plus neutral dark text on clean light/contrasting surfaces.
  - Consistent grid alignment and mobile-optimized responsive layout.
- **Strict Prohibitions (DO NOT INCLUDE):**
  - No purple gradients.
  - No pill-shaped buttons (use crisp rectangular or slightly rounded corners).
  - No fake reviews, fake metrics, or invented telemetry numbers.
  - No AI-generated placeholder photos or filler copy.
  - No distracting cursor animations.
  - No default Vite/React browser tab titles (use exact title: `Relay Module — Component Lab`).
- **SEO & Legal Metadata (for web deployment readiness):**
  - Proper page slug (`/component-lab/relay-module`), unique `<title>`, meta description, canonical tag placeholder, favicon hook, structured data, and links for Privacy Policy / Terms & Conditions.
  - Clean custom 404 fallback reference if routed within the main site.

## 4. Verification & Zero-Assumption Rule
- Use ONLY verified specifications from the attached research document and 3D CAD file.
- Do not fabricate missing pin ratings, dimensions, or component variants. If a file is incomplete or data is missing, state it transparently in a dedicated technical note.