You are a senior frontend engineer and embedded-systems educator. Your task is to add a complete, production-quality **Code Studio & Serial Monitor** section into my existing offline single-file application (`staticprototype_2.html`), integrating BOTH attached ESP32 firmware sketches (**AC** and **AGPT**) verbatim with an interactive, deterministic offline Serial Monitor simulator.

Inspect the FULL attached `staticprototype_2.html` file and BOTH attached firmware files completely before writing any code. If a critical ambiguity or file truncation blocks safe integration, ask a single brief clarifying question first; otherwise output the complete, updated, ready-to-save downloadable `.html` file (`staticprototype.html`).

---

### 1. HARD INTEGRATION & OFFLINE CONSTRAINTS

1. **Preserve Everything Existing:** Do NOT remove, break, rename, or alter any existing section, 3D viewer, simulation, wiring view, Build Guide, BOM, header, footer, role/account switcher (`#accountMenu` / `#userMode`), sidebar collapse toggle (`.toggle[aria-expanded]`), or `<head>` metadata (keep `<meta name="robots" content="noindex">` and the inline SVG favicon intact).
2. **100% Offline Single-File Execution:** Must run directly from local disk (`file://`) in a modern browser with zero external CDNs, zero external JS/CSS libraries (no Prism, Highlight.js, Monaco, CodeMirror, or Google Fonts), zero external API calls, and zero server dependencies. All styles, scripts, SVG icons, and both firmware sketches must be embedded inline.
3. **Scoped CSS & JS Isolation:** Prefix every new ID, class, data attribute, CSS custom property, and JS helper with `cs-` / `#code-studio` (or wrap JS in an isolated IIFE) so nothing collides with `#lab`, `#soil`, `#relay`, `#pump-lab`, `#sg90-lab`, `#buzzer-lab`, `#lm2596-lab`, `#pack-lab`, `#wiring`, `#prototype`, or `#build-guide`.
4. **Sidebar Integration:** Add one new link in `<nav id="sections">` labeled **Code Studio & Serial Monitor** pointing to `#code-studio` with a matching crisp 20×20 stroke-based inline `<svg>` icon (`stroke-width: 1.75`, `fill: none`, `viewBox="0 0 24 24"`), honoring the existing `aria-current="page"` navigation routing, single-column/two-column layout switch, sidebar collapse state, and responsive breakpoints (`960px`, `660px`, `560px`).
5. **Visual Design System Lock (Exact Match to `staticprototype_2.html`):**
   - **Palette ONLY:** `--green: #174c39`, `--accent: #b94e27`, `--ink: #192c24`, `--muted: #495c52`, `--line: #dce3dc`, `--paper: #f6f7f2`, `--light: #edf3ee`, and crisp `#ffffff` cards. Use high-contrast dark text on light surfaces for both the Code Studio and the Serial Monitor (soft tint surfaces like `#fcfdfa` or `#f4f7f5` are ideal; use muted semantic tones derived from `--green`, `--accent`, and `--ink` for syntax tokens and log tags).
   - **Typography:** Single font pairing matching the host — `Georgia, serif` for section display headings, `Arial, sans-serif` for UI/body text, and `ui-monospace, "Courier New", monospace` for code, line numbers, command input, and serial output.
   - **Strict Prohibitions:** NO purple gradients, NO neon/glowy cyberpunk dark terminals, NO pill-shaped buttons (`border-radius` strictly `4px`–`7px` rectangular controls matching existing UI), NO cursor animations, NO fake metrics/reviews, NO placeholder/Lorem copy, NO fabricated telemetry presented as live hardware output.
   - **Accessibility & Responsiveness:** Full keyboard navigation (tabs with arrow keys/ARIA `role="tablist"`, `role="tab"`, `role="tabpanel"`), `:focus-visible` outline (`3px solid var(--accent); outline-offset: 3px`), `aria-live="polite"` on status messages (not flooding on rapid logs), container queries (`container-type: inline-size`), and clean mobile layouts down to `320px` width without horizontal page overflow.

---

### 2. ROLE-BASED ACCESS & BUILD-GUIDE-ALIGNED PERMISSIONS

Reuse the existing `#accountMenu` / role state (`Viewer`, `User`, `Admin`) from `staticprototype_2.html` and enforce Build-Guide-style security discipline:

1. **Strict JS Re-Verification:** Re-verify the active role and permission flags in JavaScript inside every mutating handler (never rely on CSS `hidden` or `disabled` attributes alone).
2. **Viewer Access (Default):** Read-only Code Studio & full interactive simulator — switch between AC and AGPT tabs, inspect syntax-highlighted code, search/find in code, adjust font zoom, copy code, download `.ino`, inspect the AC vs. AGPT comparison table & safety gates, and operate the simulated Serial Monitor & bench fault injectors. Cannot edit stored code, upload/replace sketch files, or reset saved overrides.
3. **Admin (and Admin-Permitted User) Controls:**
   - Provide a subtle, clean permission toggle in the Code Studio management bar (visible/operable only to `Admin`) deciding whether `User` role may edit/replace/reset local sketch overrides, persisted in `localStorage` (default: Admin-only).
   - Authorized roles can: **(a)** toggle inline Edit Mode for the active sketch buffer with explicit **Save Override** (saved offline in `localStorage` / `IndexedDB` so large sketches persist cleanly), **(b)** **Upload / Replace** from a local `.ino` / `.cpp` / `.txt` file via file picker (with inline rights/safety confirmation notice matching the Build Guide pattern), and **(c)** **Reset to Embedded Default** with confirmation dialog (`<dialog>` styled like existing modals).
   - Always label clearly when viewing **Embedded Default** vs. **Local Override (modified)** with last-saved timestamp.

---

### 3. DUAL-TAB CODE STUDIO (EMBED BOTH SKETCHES VERBATIM)

Create a top section header using the host's kicker/display pattern (`CODE & TELEMETRY` kicker, Georgia serif `<h2>`: **Code Studio & Serial Monitor**, concise one-line description) followed by the **Dual-Tab Code Studio** panel:

1. **Two Firmware Tabs (Exact Source Fidelity — Never Truncate or Paraphrase):**
   - **Tab 1 — AC Firmware (`Bounded Intermittent Cycle`)** — Embed the FULL attached AC sketch verbatim (`Smart Automatic Irrigation System | ESP32-WROOM-32 (38-pin) | MEGATRONICALS`):
     - Cycle: `dip -> read -> retract -> decide -> bounded pulse -> soak -> re-dip`
     - Libraries: `<Arduino.h>`, `<Preferences.h>`, `<esp_system.h>` (NVS namespace `"sis"`, keys `"dry"`, `"wet"`, `"fault"`, `"pumping"`)
     - Pins: `PIN_SOIL=34`, `PIN_VBAT=35`, `PIN_SERVO=18`, `PIN_RELAY=26`, `PIN_BUZ=27`
     - Safety gates: `PUMP_ENABLED=false`, `RELAY_ACTIVE_HIGH=true` (unverified; IN->GND clicks = active-LOW -> `false`), `BUZZER_PASSIVE=false` (I/O to GND: one click = passive -> `true`)
     - Core constants: `MOIST_LOW=35.0`, `MOIST_TARGET=55.0`, `PULSE_MS=3000`, `SOAK_MS=60000`, `INTERVAL_MS=4h`, `FIRST_CYCLE_MS=30000`, `MAX_PULSES=5`, `DAILY_PUMP_CAP_MS=60000`, `MIN_RISE=3.0`, `ANGLE_RETRACT=20`, `ANGLE_DIP=100`, `SERVO_STEP_MS=20`, `SETTLE_MS=2000`, `DIVIDER=(100.0+47.0)/47.0`, `VBAT_WARN=6.8`, `VBAT_LOCK=6.4`, `VBAT_RELEASE=7.0`
     - PWM: ESP32 core 2.x/3.x `#if ESP_ARDUINO_VERSION_MAJOR >= 3` wrapper, 50 Hz 16-bit, `500–2400 us` mapped `0–180°` (constrained `10–170`), `enableLoopWDT()`, brownout & `RESET_IN_PULSE` boot check
     - Serial: `115200` baud, `"Newline"` (`\n`), commands trimmed & lowercased (max 32 chars)
   - **Tab 2 — AGPT Firmware (`Continuous Target-Driven Cycle`)** — Embed the FULL attached AGPT sketch verbatim (`MN / 4Hs | Smart Automatic Irrigation System | Bhavyesh Patel`, `namespace sis`):
     - Cycle: `LOCKED/IDLE -> DIP -> settle -> continuous WATER while dipped (50ms poll) -> RETURNING/HOME`
     - Libraries: `<Arduino.h>`, `<driver/gpio.h>`, `<string.h>` (ESP32 Arduino core 3.x, classic ESP32-WROOM / ESP32 Dev Module)
     - Pins: `SOIL=34`, `BAT=35`, `RELAY=26`, `SERVO=18`, `BUZZ=27`
     - Safety & tuning: `COMMISSIONED=false`, `PULSE_DEFAULT=false`, `AUTO_4H=true`, `DRY=3200`, `WET=1450`, `TARGET=60`, `CRITICAL=15`, `MIN_RAW=100`, `MAX_RAW=3980`, `MAX_SPREAD=180`, `HOME_US=1500`, `DIP_US=1100`, `SETTLE_MS=1500`, `RETURN_MS=1600`, `WINDOW_MS=5000`, `MAX_RUN_MS=15000`, `MIN_RISE=1.0f`, `CUT_MV=6400`, `WARN_MV=6800`, `RECOVER_MV=7000`, `PACK_GAIN=147.0f/47.0f`, `PERIOD=14400000UL`, `SAMPLE=50`
     - Safety features: `static_assert` validation checks, `gpio_set_level` pre-OUTPUT boot safety (`GPIO26=0`, `GPIO27=1`), `analogSetPinAttenuation(..., ADC_11db)`, `DIVIDER_RANGE` check (`>8500 mV`)
     - Serial: `115200` baud, NL or CR, strict lowercase (max 23 chars; overlong or non-printable ASCII rejected)
   - Store both exact sketches safely (e.g., inside `<script type="text/plain" id="cs-src-ac">` and `<script type="text/plain" id="cs-src-agpt">` so `<Arduino.h>` angle brackets never break HTML parsing, escaping only `</script` if present). Do NOT summarize or omit any comments or lines.

2. **Code Viewer / IDE Controls:**
   - **Vanilla JS Offline Syntax Highlighter:** Highlight C++/Arduino preprocessor directives (`#include`, `#if`, `#else`, `#endif`, `#define`), keywords/types (`constexpr`, `const`, `uint8_t`, `uint32_t`, `enum`, `struct`, `namespace`, `static_assert`, `if`, `else`, `switch`, `case`, `return`, `while`, `for`), strings/chars, numeric literals, single-line `//` and block `/* ... */` comments, and Arduino/ESP32 symbols (`Serial`, `Preferences`, `ledcAttach`, `analogReadMilliVolts`, `gpio_set_level`, `millis`), rendering cleanly with aligned **line numbers** (no external libraries).
   - **Toolbar Actions:** `Copy Code` (with inline `"Copied"` confirmation & `file://` clipboard fallback via hidden `<textarea>` + `execCommand`), `Download .ino` (generates `smart_irrigation_ac_megatronicals.ino` or `smart_irrigation_agpt_mn4hs.ino`), `Find in Code` (case-insensitive search input, match count `1/N`, Next/Prev buttons, highlighted active match scrolled into view), `Word Wrap` toggle, **Font Size Zoom** (`-` / `%` / `+` / `Reset`), **Expand Fullscreen** button (reusing the `.wide` / `.bg-wide` full-viewport pattern with `Escape` to exit), and role-gated `Edit` / `Upload File` / `Reset Default` controls.

3. **Safety Gates & Side-by-Side Architecture Comparison (Collapsible or Sub-Tab Panel Below Code Viewer):**
   - **Pre-Upload Safety Gate Callout** (`border-left: 3px solid var(--accent)`, warm `#fdf6f2` tint):
     - Explicitly highlight default safety locks: AC `PUMP_ENABLED = false` and AGPT `COMMISSIONED = false`.
     - Bench-test reminders directly from sketch headers: test relay `COM–NO` open on reset/power loss and `GPIO26` LOW (`IN->GND` clicks = active-LOW, reject 5V sourcing relay); verify 3.3V active-LOW buzzer (`I/O->GND` click = passive); verify 3.3V soil `AO` & disconnect bias; verify `100k/47k` battery divider & common/star ground; avoid USB + external power together unless isolated; remember software freezes/welded relays require independent physical protection.
   - **AC vs. AGPT Comparison Table** (responsive, turns into stacked card rows on mobile like `#pump-reference`): comparing Cycle Model, Arduino-ESP32 Core, Persistence (`Preferences` NVS vs. Boot-Locked), Sensor Median (`25` samples / `spread<=300` vs. `5` samples / `spread<=180`), Raw Validity (`11–4089` vs. `100–3980`), Calibration & Thresholds (`cal dry/wet`, `35%/55%` vs. `DRY=3200/WET=1450`, `15%/60%`), Servo Drive (`20°/100°` ramped `20 ms/deg` + `servoRelax()` vs. `1500/1100 us`), Pump Run Guard (`3s pulse / 60s soak / max 5 / 60s daily cap / +3% after 2 pulses` vs. `continuous dipped / 5s window +1% / 15s max`), Battery Divider & Limits (`6.4/6.8/7.0 V`, plus AGPT `>8.5 V DIVIDER_RANGE`), Buzzer Behavior (`P_READ..P_BATT` patterns vs. burst counts + `40 ms/2.5 s` chirp), Serial Commands, and Telemetry Log Format.

---

### 4. SIMULATED BOARD, PORT & UPLOAD TOOLBAR

Build a clean IDE-style configuration strip bridging the Code Studio and Serial Monitor:

1. **Honest Offline Labeling:** Prominently badge this control bar as **Offline Simulator Mode** (never pretend to actually flash physical silicon over `file://`).
2. **Controls:**
   - **Board Selector:** `ESP32 Dev Module (WROOM-32, 38-pin)` (default), `NodeMCU-32S (WROOM-32)`, `ESP32-WROOM-32D (Simulated)`. Note ESP32 Core compatibility warning badge (`2.x / 3.x` for AC vs. `3.x only` for AGPT).
   - **Port Selector:** `Simulated — COM3 (CP2102 USB-UART)`, `Simulated — COM4 (CH340 USB-UART)`, `Simulated — /dev/ttyUSB0 (Bench)`.
   - **Baud Rate Selector:** Default `115200 baud` (matching both sketches), plus `9600`, `57600`, `230400`, `921600` (selecting a baud other than `115200` displays realistic framing/mismatch warning or garbled-text toggle notice so learners see why baud rate must match `Serial.begin(115200)`!).
   - **Line Ending Selector:** `Newline (\n)` (default for AC), `CR (\r)`, `Both NL & CR (\r\n)`, `No line ending` (if set to `No line ending`, show realistic behavior where commands stay buffered until a terminator arrives).
   - **Compile / Load into Simulator Button** (also offers `Reset ESP32` / `Disconnect/Connect` toggle): Runs a brief deterministic check (e.g., verifies AGPT `static_assert`-equivalent rules if editing parameters, reports memory/pin summary honestly labeled as *simulated*—never fake byte counts presented as compiler output) and boots the **selected sketch's exact state machine** into the Serial Monitor with its verbatim boot message.
   - **Optional Real Web Serial API Bridge:** Include a clearly separated button (`Connect Real USB Serial`) that feature-detects `navigator.serial`. On `file://` or unsupported browsers, keep it cleanly disabled with a concise inline note explaining that browsers require HTTPS/`localhost` and Chrome/Edge for Web Serial, while the offline simulator remains fully usable.

---

### 5. LIVE INTERACTIVE SERIAL MONITOR & EXACT FIRMWARE SIMULATOR

Implement a **faithful, non-blocking JS state-machine simulator** (using `performance.now()` / simulated clock with `1x`, `10x`, and `60x` speed multipliers + manual `Fast-Forward Next Event` button so the 30s first cycle, 60s soak, and 4h interval are easy to demo). Switching tabs between AC and AGPT (or clicking `Load into Simulator`) cleanly resets the simulator to that firmware's real logic:

1. **Serial Console Display (Light Paper Aesthetic Matching Host):**
   - Crisp monospaced log area with optional **Timestamps (`[HH:MM:SS.mmm]`)** toggle, **Auto-scroll** toggle, **Pause/Resume** stream, **Tag Filter** (`All`, `STATE/PHASE`, `SOIL`, `BATT`, `PUMP`, `FAULT/ALERT`, `CMD`, `TX`), **Search in Logs**, **Copy Log**, **Export `.txt`**, and **Clear Output**.
   - Visually differentiate `TX` (user-sent commands), `RX` (device output), `ALERT`/`FAULT` (`--accent`), and `STATE`/`PUMP` (`--green`) using left-accent marks and crisp text color—always readable, high contrast, zero neon glow.
   - Bound the DOM log buffer (e.g., max 500–1000 lines rolling FIFO) so extended simulations never freeze the browser.

2. **Manual Command Input & Quick Commands:**
   - Text input (`Send` button + `Enter` key, `ArrowUp`/`ArrowDown` command history).
   - Crisp rectangular **Quick Command** buttons that swap dynamically for the active firmware:
     - **AC Commands (``):** `help`, `status`, `start`, `read`, `cal dry`, `cal wet`, `jog 20`, `jog 100`, `stop`, `auto`, `reset`.
     - **AGPT Commands (``):** `start`, `stop`, `status`, `pulse on`, `pulse off`, `clear`.
   - Enforce each sketch's **exact input validation rules**:
     - AC: trim + lowercase, max 32 chars, when `state !== IDLE` allow only `status` and `stop` (else `[CMD] busy, only status / stop`), unknown prints `[CMD] unknown, type help`.
     - AGPT: strict lowercase (uppercase rejected as unknown), max 23 chars, reject non-printable ASCII (`<32` or `>126`), `clear` works only in `FAULT` and verifies `pack > 7000 && pack <= 8500` else logs `CHECK_SUPPLY`, unknown prints `start | stop | status | pulse on | pulse off | clear (fault only)`.

3. **Exact AC State Machine & Log Formatting:**
   - States: `IDLE`, `DIPPING`, `SETTLING`, `RETRACTING`, `PUMP_PREP`, `PUMPING`, `SOAKING`, `JOGGING`.
   - Jobs: `JOB_CYCLE`, `JOB_READ`, `JOB_CAL_DRY`, `JOB_CAL_WET`.
   - Faults: `NONE`, `DRY_BREACH`, `EMPTY_TANK`, `SENSOR_FAULT`, `RESET_IN_PULSE` (latched until `reset`; add a **Simulate Reset During Pump** bench button to demonstrate `RESET_IN_PULSE` and brownout boot!).
   - Calibration starts uncalibrated (`dry=0`, `wet=0`) or offer a one-click bench preset (`Dry=3200, Wet=1450`); require `rawDry - rawWet >= 200` for valid calibration.
   - Soil median of 25 readings (`spread = s[22]-s[2]`, bad if `raw <= 10 || raw >= 4090 || spread > 300`).
   - Exact `decide()` logic: on `pulses == 0`, checks `moisture >= MOIST_LOW (35%)` -> `MOIST_ENOUGH`; on `pulses > 0`, checks `moisture >= MOIST_TARGET (55%)` -> `TARGET_REACHED`; `pulses >= 2 && moisture - startMoisture < 3.0` -> `EMPTY_TANK` / `NO_RESPONSE`; `pulses >= 5` -> `MAX_PULSES` (`DRY_BREACH` if `<35%`); `!PUMP_ENABLED` -> `PUMP_DISABLED (would pump now)`; `pumpedToday + 3000 > 60000` -> `DAILY_CAP`; `!batteryOk()` -> `LOW_BATT`; else `PUMP_PREP` -> wait buzzer + 300 ms -> `PUMPING` (3000 ms) -> `SOAKING` (60000 ms) -> re-dip.
   - Exact log tags: `[BOOT]`, `[STATE]`, `[CYCLE]`, `[ALERT]`, `[BATT]`, `[SOIL]`, `[CAL]`, `[PUMP]`, `[STATUS]`, `[SERVO]`, `[CMD]`.

4. **Exact AGPT State Machine & Log Formatting:**
   - Phases: `LOCKED`, `IDLE`, `DIP`, `WATER` (prints `PUMPING`), `RETURNING` (prints `RETRACT`), `FAULT`.
   - Boots into `LOCKED` when `COMMISSIONED = false`, printing:
     `LOCKED: calibrate and verify before enabling COMMISSIONED`
     `115200 NL | start | stop | status | pulse on | pulse off | clear`
   - Soil median of 5 samples (`spread = a[4]-a[0]`), valid if `a[0] >= 100 && a[4] <= 3980 && spread <= 180`, formula `constrain(100 * (raw - DRY) / (WET - DRY), 0, 100)`. Note: in `LOCKED` or `IDLE`, `status` reads raw ADC and prints `soil=NA`.
   - While in `DIP`, waits `SETTLE_MS (1500ms)`, validates sensor, checks `>= TARGET (60%)` -> `TARGET_MET_HOME_COMMANDED`, else enters `WATER` (`PUMPING`), prints `DRY_CRITICAL` if `< 15%` else `BELOW_TARGET`, polls every `50ms` (logs `LIVE` every `1000ms`), checks `>= 1.0%` rise every `5000ms` window (`TANK_NO_RISE`), enforces `15000ms` max continuous runtime (`TANK_NO_RISE_RUNTIME`), checks pack voltage every `50ms` (`<=6400mV` -> `BATTERY_LOW`, `<=6800mV` -> `BATTERY_WARNING`, `>8500mV` -> `DIVIDER_RANGE`, recovers `>7000mV`).
   - Exact log format: `<ms> ms <PHASE> <EVENT> relay=<ON|OFF> pack=<mV>mV raw=<raw> soil=<%.2f%|NA> target=60% pulse=<0|1> fault=<reason>`.

5. **Interactive Bench Environment & Live Telemetry Strip:**
   - **Live Status Readout Strip** above/beside the console: Current FSM State/Phase, Relay (`ON`/`OFF` highlighted in `--accent` when ON), Servo (`angle°` or `us`), Soil (`raw` / `%` / `spread`), Pack (`V` / `mV`), Active Fault, `pumpedToday` (AC) or `pulse` (AGPT), Next Auto-Cycle countdown, and **Buzzer Pattern Visualizer** (displays active pattern name e.g. `P_TANK`, `P_SENS`, `5x BATT`, `40 ms chirp` with visual pulse indicator; include a **muted-by-default** Web Audio API sound toggle so no unexpected audio plays on load).
   - **Bench Simulator Inputs** (clearly marked *Simulated Bench Inputs*):
     - Soil ADC Raw slider (`0–4095`) + quick presets (`Dry Air 3850`, `Dry Soil 3200`, `Moist 2350`, `Wet 1450`, `Unplugged/Short 0`, `High Noise Spread`).
     - Noise Spread toggle/slider (`0–400`) to test median rejection (`>300` AC / `>180` AGPT).
     - Battery Pack Voltage slider (`5.8V–9.0V`) to test warn (`6.8V`), lock (`6.4V`), release (`7.0V`), and AGPT divider over-range (`>8.5V`).
     - Safety Gate Sim Toggles: **Sim `PUMP_ENABLED`** (AC, starts `false`) / **Sim `COMMISSIONED`** (AGPT, starts `false`) — toggling them updates simulator behavior ONLY and displays a clear reminder that the source file defaults remain `false` unless explicitly edited & saved.
     - **Tank Has Water** checkbox (when unchecked, simulated pumping fails to raise soil moisture, reliably demonstrating `F_EMPTY_TANK` / `TANK_NO_RISE`).
     - **Simulate Time Speed** (`1x`, `10x`, `60x`) + `Skip Wait / Next Event` button.
     - **Bench Fault Injectors:** `Simulate Brownout / Reset in Pulse` (AC), `Simulate Servo Attach Error` (AGPT), `Auto-Refill Wetting Model` (gradually drops raw soil ADC while pump relay is ON and tank has water, so a full watering cycle completes organically!).

---

### 6. DELIVERABLE & VERIFICATION CHECKLIST

1. Deliver the **complete updated `staticprototype.html`** (no snippets, no `/* rest of file unchanged */` placeholders, ready to download and open offline via `file://`).
2. After the file, provide a concise **Verification Checklist** confirming:
   - All prior sections and scripts of `staticprototype_2.html` remain intact and unaffected.
   - Both AC and AGPT sketches are embedded **character-for-character verbatim**.
   - Offline syntax highlighting, line numbers, find, copy, `.ino` download, zoom, wrap, and fullscreen work without internet.
   - Role checks (`Viewer` vs `User` vs `Admin` + Admin permission toggle + `localStorage`/`IndexedDB` persistence + Reset Confirmation) are strictly enforced in JS.
   - Both serial state machines, exact log formats, input validation rules, safety gate defaults (`false`), fault latches, and buzzer sequences work identically to the attached sketches.
   - Zero purple gradients, zero pill-shaped buttons, zero external network requests, responsive at desktop, tablet, and `320px` mobile.