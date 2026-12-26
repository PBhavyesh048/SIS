# SIS | Build Guide Research Sources

**MEGATRONICALS NETWORK (MN) · GTU Group G12 · Smart Automatic Irrigation System**  
**Research baseline:** 21 December 2026 | **Scope:** static physical prototype / 3D Prototype Lab  
**Companions:** `Build_Guide_Technical_Research.pdf` and `Build_Guide_Research.md`

## 1. Evidence hierarchy and use

The seven attached files are the authority for the actual project architecture, two different circuit tracks and enclosure. Manufacturer literature establishes component-family capabilities, not the installed specimen's identity, PCB pin order, electrical qualification or physical clearance. Observed bench results have **not** been supplied or fabricated. This bibliography lists every external source used for engineering claims in the companion documents. URL verification was performed via retrieved web results on 21 December 2026; a verified URL does not establish authenticity of a clone board. Public descriptions of standards are not a claim of formal conformance.

- **[SPEC]** supplied project requirement; **[DRAW]** source circuit drawing/netlist; **[CAD]** fit-guide geometry/reported CAD checks; **[DS]** manufacturer-published device-family information; **[VAR]** specimen- or variant-dependent; **[CALC]** calculation or proposed engineering method; **[REQUIRES MEASUREMENT]** missing physical value/acceptance evidence; **[OPEN]** design/approval gate.
- AC and AGPT are document labels, **not alternating-current versus DC power systems**. Both employ a low-voltage DC architecture. The user confirmed both tracks must remain separate and all differences remain gates.
- The 100° sweep is a user-specified nominal travel requirement, not a measured range, servo specification or verified endpoint.
- Project PDFs/HTML/SVG/Markdown are local attachments; no external URLs are invented for them. Page numbers are physical PDF page numbers, counting from page 1.

## 2. Project-primary sources (P series)

| ID | Bibliographic identification | Location / relevance | Confidence and limits |
|---|---|---|---|
| P1 | MEGATRONICALS NETWORK, *Smart Automatic Irrigation System: Circuit and Wiring Research Pack*, Rev A, 20 Dec 2026. `SIS_circuit_research_pack AC.pdf`, 61 pp. | pp. 1–6 AC pictorial (overview and zooms); pp. 7–12 netlist/gates; 13–17 ESP32; 18–22 soil; 23–27 relay; 28–31 pump; 32–35 servo; 36–40 buzzer; 41–46 pack; 47–51 buck; 52–56 jumper wires; 57–61 switch. | Primary project source, mixed [DS]/[VAR]/[CALC]; underlying original sheets not independently attached. |
| P2 | MEGATRONICALS NETWORK, *Smart Automatic Irrigation System: 2D Circuit and Wiring Specification*, Rev A, 20 Dec 2026. `smart_irrigation_2d_wiring_diagram_spec AC.md`. | §§0–6: conflict ledger, netlist, interlock, pulse/soak operation, G0–G14. | AC source of truth; GPIO34/26 candidates only; fuse/PTC/BMS ratings open. |
| P3 | MEGATRONICALS NETWORK, *Smart Automatic Irrigation System: IoT Wiring Diagram (pictorial)*. `smart_irrigation_iot_wiring AC.svg`. | Original vector drawing, color legend, dashed soil/relay connections, protection slots. | [DRAW]; labels, not apparent pin positions, govern wiring. |
| P4 | MEGATRONICALS NETWORK, *Smart Automatic Irrigation System | Circuit Research*, 20 Dec 2026. `SIS_Circuit_Research AGPT.md`. | Circuit and operating principle; passives; wire tables; relay gate; state machine; alarms; commissioning. | AGPT source of truth; GPIO34/26 assigned in this revision, input gate conditional; no discrete fuse/PTC. |
| P5 | MEGATRONICALS NETWORK, *Circuit Research*, 20 Dec 2026. `SIS_Circuit_Research AGPT.pdf`, 12 pp. | p. 1 operating principle; p. 2 pictorial; p. 3 electrical schematic; pp. 4–8 component/net data; pp. 9–11 control and commissioning; p. 12 sources. | [DRAW], same track as P4; original source drawings reproduced as reference appendices, not new release schematics. |
| P6 | MEGATRONICALS NETWORK, *Pictorial Wiring*. `SIS_Pictorial_Wiring AGPT.html`. | Interactive SVG net highlighting, terminal and color labels, safety notes. | [DRAW]; exact named net membership in P4 is the check against the drawing. |
| P7 | SIS, *Mechanical Design: Planter-rim Electronics Enclosure*, Rev A. `SIS_Fit_Guide(2).pdf`, 4 pp. | p. 1 envelope, rim and submerged-pump rule; p. 2 component placement, splice volume, clearance; p. 3 exact opening and pilot coordinates; p. 4 manufacturing and assembly, verification limits. | [CAD] reported 78 installed pairs without overlap, 69 feature definitions reproduced; no actual print, full sweep, leak, thermal or load validation. Date not specified on source. |
| P8 | Build Guide research brief and clarification from the user, 21 Dec 2026. | Nine assemblies; nominal 100° sweep; six build phases; both circuit tracks retained, no silently resolved differences. | [SPEC]; not proof of hardware acceptance. |

### Cross-reference by build phase

| Phase | Project evidence | External support |
|---|---|---|
| 1 Tools & safety | P1 pp. 41–56, P2 §5, P4 power and commissioning, P7 | E1–E3, E7, E15–E19 |
| 2 Pre-checks | P1 pp. 13–40; P2 G0/G7–G12; P4 relay gate and acceptance | E1–E14 |
| 3 Mechanics | P7 pp. 1–4, P1 pp. 19–22, 32–35, P8 | E9–E10; elementary geometry and torque equations |
| 4 Harness | P1 pp. 2–12, 49–56; P2–P6 | E1–E8, E11–E14, E17–E21 |
| 5 Calibration | P1 pp. 41–51; P2 G0c/G5–G7; P4 passive design | E1–E8, E15–E16 |
| 6 Commissioning | P1 pp. 11–12; P2 §4–5; P4 state machine and commissioning | E1–E8, E12–E16 |

## 3. Manufacturer literature and official technical documentation (E series)

### Espressif and ESP32

**E1.** Espressif Systems, *ESP32-WROOM-32 Datasheet*, official English PDF.  
https://www.espressif.com/sites/default/files/documentation/esp32-wroom-32_datasheet_en.pdf  
Pin definitions (IO34/35 ADC1, IO26/27 multifunction); electrical characteristics; ADC calibration range; module supply, RF current. Scope: genuine module, not the 38-pin CH340 board.

**E2.** Espressif Systems, *ESP32 Series Datasheet*, v5.3 as retrieved, especially GPIO definitions, boot configuration, DC characteristics and ADC calibration results (Table 4-4 in retrieved version).  
https://documentation.espressif.com/ESP32_datasheet_en.pdf  
Confirms input-only GPIO34–39 with no internal bias, ADC characterization including 150–2450 mV at highest attenuation in that table, and digital/strap functionality. Use the actual supplied revision if showing tables in Lab.

**E3.** Espressif Systems, *ESP32-DevKitC V4 Getting Started Guide*, current documentation.  
https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html  
Header function names and mutually exclusive USB/5V/3V3 supplies. Official DevKitC is **not** evidence that the CH340/AMS1117 clone has the same power circuit or physical header orientation.

**E4.** Espressif Systems, *ESP Hardware Design Guidelines: Schematic Checklist (ESP32)*.  
https://docs.espressif.com/projects/esp-hardware-design-guidelines/en/latest/esp32/schematic-checklist.html  
Power/decoupling, straps and ADC noise/accuracy recommendations. PCB design guidance is not a mandatory extra-passive authorization for the locked SIS circuits.

**E5.** Espressif Systems, *ESP-IDF Programming Guide v4.3.7: Analog to Digital Converter (ESP32)*.  
https://docs.espressif.com/projects/esp-idf/en/v4.3.7/esp32/api-reference/peripherals/adc.html  
ADC1 versus ADC2 coexistence with Wi-Fi, attenuation and sampling considerations. GPIO26/27 digital use is distinct from ADC2 conversion.

**E6.** Espressif Systems, *ESP-IDF Programming Guide: Analog to Digital Converter (ADC) Calibration Driver (ESP32)*, latest retrieved documentation.  
https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/adc/adc_calibration.html  
Calibrated voltage, eFuse/reference variation, measurement noise, bypass capacitor and multisampling. Names differ by SDK release; verify the actual firmware framework.

**E7.** Espressif Systems, *esptool: Boot Mode Selection (ESP32)*.  
https://docs.espressif.com/projects/esptool/en/latest/esp32/advanced-topics/boot-mode-selection.html  
GPIO0/reset, ROM bootloader and boot log (115200 bit/s); diagnostic reference, not a requirement to flash from the web prototype.

**E8.** Espressif Systems, *Arduino ESP32: LED Control (LEDC)*.  
https://documentation.espressif.com/projects/arduino-esp32/en/latest/libraries/ledc.html  
Independent PWM generation; actual servo pulse-width endpoints are a calibration task, not listed by Espressif.

### Actuation, sensing and conversion

**E9.** TowerPro, *SG90 Analog*, manufacturer product page.  
https://towerpro.com.tw/product/sg90-analog/  
Genuine analog nominal 4.8 V, 9 g, advertised stall torque 1.8 kgf·cm, speed 0.12 s/60° in main specification (configuration table also lists 0.1 s/60°, so use neither for an acceptance timing without measurement), POM gears. No validated fitted horn dimensions, current envelope, 100° availability or guarantee of actual 5 V clone compatibility.

**E10.** TowerPro, *SG90 Digital*, manufacturer product page.  
https://towerpro.com.tw/product/sg90-7/  
Distinguishes digital variant, advertised speed/torque at 4.8 V. Not proof of which servo is installed. The 4.8–6 V project-module range is [VAR]/P1; the product page for the analog servo lists 4.8 V, so qualify the actual 5 V unit. Treat stall torque as a limit, not a permissible continuous working load.

**E11.** Texas Instruments, *LM393B, LM2903B, LM193, LM293, LM393 and LM2903 Dual Comparators*, SLCS005AH, Rev AH, revised April 2025. Product page and linked datasheet.  
https://www.ti.com/product/LM393  
IC supply range and open-collector output; upper common-mode limits depend on variant, temperature and circuit. It does not specify the HL-69/HW-103 module circuit, connector, exact AO direction or current.

**E12.** Ningbo Songle Relay Co., Ltd., *SRD Series Relay, SRD-05VDC-SL-C*, manufacturer-attributed datasheet via third-party mirror.  
https://www.alldatasheet.com/html-pdf/1132028/SONGLERELAY/SRD-05VDC-SL-C/853/1/SRD-05VDC-SL-C.html  
**Secondary mirror; provenance not independently verified at manufacturer domain.** Form C, nominal 5 V coil, L sensitivity 0.36 W. Coil current from P1 plus 5 V and approximately 70 Ω is about 71.4 mA; 0.36 W/5 V gives about 72 mA. Not proof of module driver, logic polarity, optoisolation or DC motor-load rating. Printed case resistive ratings are not a motor qualification.

**E13.** OMRON Industrial Automation, *FAQ02804: General Purpose Relays*, contact protection guidance.  
https://www.ia.omron.com/support/faq/answer/36/faq02804/  
DC inductive suppression and diode use. General principle only, not a rating for the Songle relay or unfitted diode.

**E14.** Nanjing Qinheng Microelectronics (WCH), *CH340DS1.PDF*, manufacturer download page.  
https://www.wch-ic.com/downloads/CH340DS1_PDF.html  
USB-to-serial converter function. Does not verify the clone board's 5 V isolation or DTR/RTS circuitry. No precise CH340C electrical values needed in the guide.

**E15.** Texas Instruments, *LM2596 SIMPLE SWITCHER Power Converter 150-kHz 3-A Step-Down Voltage Regulator*, SNVS124G, Rev G, March 2023.  
https://www.ti.com/lit/ds/symlink/lm2596.pdf  
https://www.ti.com/product/LM2596  
Adjustable/fixed topology, switching frequency, specified input/output/load envelope, feedback, saturation, current limit/thermal protection. IC ratings are not a guarantee of generic adjustable board capacity.

**E16.** Texas Instruments, *LM2596S-ADJEVM Evaluation Module*.  
https://www.ti.com/tool/LM2596S-ADJEVM  
TI evaluation board: 7–40 V input, 5 V/3 A output under its own stated conditions. The SIS clone at 6.4 V and 7.4 V must be qualified under actual load, not inferred from this reference.

### Safety and workmanship

**E17.** U.S. Consumer Product Safety Commission, *CPSC Issues Consumer Safety Warning: Serious Injury or Death Can Occur if Lithium-Ion Battery Cells Are Separated from Battery Packs and Used to Power Devices*, 2021.  
https://www.cpsc.gov/Newsroom/News-Releases/2021/CPSC-Issues-Consumer-Safety-Warning-Serious-Injury-or-Death-Can-Occur-if-Lithium-Ion-Battery-Cells-Are-Separated-from-Battery-Packs-and-Used-to-Power-Devices?language=en  
Use appropriately protected, intact packs; don't build from unknown loose cells or bypass protection. Does not certify this pack or charger.

**E18.** EOS/ESD Association, *Fundamentals of Electrostatic Discharge, Part Three: Basic ESD Control Procedures and Materials*, copyright 2020.  
https://www.esda.org/esd-overview/esd-fundamentals/part-3-basic-esd-control-procedures-and-materials/  
ESD protected area, equipotential workstation and wrist strap practices. Workstation protective earth is distinct from the SIS DC star return.

**E19.** Fluke, *What is Continuity?* and *How to Use a Multimeter: A Comprehensive Guide*.  
https://www.fluke.com/en-us/learn/blog/electrical/what-is-continuity  
https://www.fluke.com/en/learn/blog/maintenance-monitoring/how-to-use-a-multimeter-guide  
Voltage/continuity modes, no energized resistance test, meter jack checks. Consult the actual instrument manual for fuses, input ratings and current mode.

**E20.** International Electrotechnical Commission, *IEC 60617 Database: Graphical Symbols for Diagrams*, 2026 database edition.  
https://webstore.iec.ch/en/publication/2723  
IEC, *IEC 61082-1:2014, Preparation of Documents Used in Electrotechnology – Part 1: Rules*.  
https://webstore.iec.ch/en/publication/4469  
Official catalog descriptions accessed. Used as documentation principles (recognized symbols, legible references, consistent diagrams/tables). Full paid standards not reviewed; no compliance claim.

**E21.** NASA, *NASA-STD-8739.4A, Workmanship Standard for Crimping, Interconnecting Cables, Harnesses, and Wiring*, June 30 2016; Change 4 April 13 2022 per catalog.  
https://standards.nasa.gov/node/283  
IPC, *Introduction to Wire Harness* (course overview referring to IPC/WHMA-A-620).  
https://www.ipc.org/media/10165/download  
Workmanship references for wire identification, appropriate termination, routing, retention and inspection. Classroom adaptation only. IPC/WHMA-A-620 full text not reviewed, no class/conformance claim.

## 4. Explicitly unverified or missing product documentation

| Subject | What is available | What is required before release |
|---|---|---|
| 2S pack | P1/P2/P4 quote 7.4 V nominal, 8.4 V max, 6.0 V project floor, 1500 mAh stated but unconfirmed. | Exact pack manufacturer/model, cell data and protection thresholds, current, capacity, charger instructions, harness fault rating. No external cell datasheet can substitute. |
| KCD1-5 rocker | P1/P2/P7, AC marking 6 A / 250 VAC; third lug identified by continuity. | Exact switch DC interruption and continuous rating; lamp circuit/pinout, terminal retention. No AC-to-DC rating conversion. |
| LM2596 module | TI IC/EVM documentation and P1 photos/research. | PCB manufacturer, fitted inductor/diode/caps, measured output/load/dropout/thermal behavior. |
| CH340 DevKit | P1 ref header diagram; E1–E4/E14 chip/board-family references. | Actual 38-pin board schematic and silk, regulator identity, USB power isolation, 3V3 spare current. |
| SG90 | E9/E10 genuine products, P1 estimates. | Actual analog/digital/clone identity, PWM-safe endpoints, current, horn spline/hole geometry, torque and travel under load. |
| Probe and comparator | P1 photo analysis and E11 comparator IC. | Exact LM393 marking, AO transfer curve, electrode geometry, connector order and wet/dry/fault separability. |
| Relay module | P1 case markings, E12 mirrored coil datasheet. | Actual input schematic, coil driver/clamp, module current, thresholds, DC motor rating, contact conditions. |
| Submersible pump | P1, 3–5 V class and 130–220 mA seller-typical run current [VAR]. | Product-specific current, motor type, safe duty, flow/head, diode stress, waterproof cable termination. |
| MH-FMD / FC-07 | P1/P4/P2 conflict; circuit hypothesis and 3V3 safety rule. | Actual module ID, active/passive, PNP stage, I/O voltage/current, 3.3 V sound/LED behavior. |
| Diode / fuse / PTC / harness | P1/P2/P4 propose device functions; exact specimen unspecified. | Diode pulse/reverse rating and inductive compatibility; actual branch current/peak and wire/connector limits; fuse and PTC DC ratings/trip curves. |
| Mechanical source CAD | P7 summarizes STEP and fit checks; source STEP not attached for this turn. | Printed fit/coupon, actual probe-horn full moving envelope and tolerance stack, screw size/engagement, soil force and environmental validation. |

**Not consulted directly:** the individual historical component Markdown files, the original `understand.md`, native STEP/SolidWorks files, exact clone schematics, battery datasheet and complete subscription standards. Their reported values, where quoted from P1/P4/P7, retain project-source provenance rather than pretending that primary manufacturer verification exists.

## 5. Citation practice

The companion guide refers to P/E identifiers alongside engineering claims. Arithmetic is explicitly [CALC]; no external source is needed for algebra itself. No citation is presented as evidence of physical tests that were not run. If a future measurement modifies a limit, append the instrument, load condition, sample record, revision and approver, rather than overwriting the original source semantics.
