# SIS | Step-by-Step Build Guide Research

**Smart Automatic Irrigation System · MEGATRONICALS NETWORK (MN) · GTU Group G12**  
**Physical static prototype / 3D Prototype Lab | 21 December 2026**

**STATUS: supervised research and commissioning guide, not an operational release.** No physical test was performed for this research. Every blank is a measurement or approval pending, not a simulated result. Use the companion Build_Guide_Sources.md for complete citations (P1–P8 project sources, E1–E21 manufacturer/technical references). 

## 0. Design freeze and release boundaries

**[SPEC]** project requirement; **[DRAW]** source circuit/netlist; **[CAD]** reported source geometry; **[DS]** manufacturer-family data; **[VAR]** specimen/variant estimate; **[CALC]** arithmetic/design procedure; **[REQUIRES MEASUREMENT]** missing physical value; **[OPEN]** requires approval. Manufacturer data do not certify a clone board. The fit guide's CAD checks do not certify physical fit. AC and AGPT name the source diagrams, not alternating-current/mains circuits. Both are low-voltage DC. The user confirmed: document both independently, do not select one or combine them.

| Assembly (AGPT ref) | Functional role | Electrical interface |
|---|---|---|
| BT1 2S1P 18650 pack | Energy supply | 7.4 V nominal, 8.4 V max, 6.0 V declared floor; 1500 mAh stated but unverified [SPEC/VAR] |
| SW1 KCD1-5 style rocker | Master positive cutoff | Two switching lugs; lamp lug insulated |
| U2 LM2596S-ADJ | Adjustable buck | 5 V rail target |
| U1 ESP32-WROOM-32 CH340 38-pin DevKit | Scheduler, ADC, LEDC, local Wi-Fi dashboard | Regulated 5V board input, 3V3 logic |
| P1 + S1 HL-69/HW-080 probe and HW-103/YL-38 comparator | Relative soil moisture | 3V3, AO; DO unused; two pieces, one assembly |
| SV1 SG90 9 g servo | Probe dip/retract | External 5 V, GPIO18, 50 Hz PWM, 100° nominal sweep [SPEC] |
| K1 Songle SRD-05VDC-SL-C 1-channel module | Pump switch | 5 V coil/driver, COM/NO contacts |
| M1 mini submersible DC pump | Irrigation | 3–5 V class [VAR]; relay-switched 5 V |
| BZ1 MH-FMD-type buzzer | Four fault alarms | 3V3, GPIO27 active-LOW after verification; FC-07 ID discrepancy |

Nine assemblies; harness/protection/passives are not extra active assemblies. No installed tank-level sensor, flow meter, pump current sensor, contact-state or position feedback. Do not confuse commanded states with measured flow or position.

### 0.1 Independent track ledger (P1–P6)

| Item | AC P1/P2/P3 | AGPT P4/P5/P6 | Release treatment |
|---|---|---|---|
| Soil AO | ADC1 pin TBD, GPIO34 candidate only | GPIO34 ADC1_CH6 | AC G8 open; AGPT verifies actual AO/board |
| Relay IN | GPIO and polarity TBD, GPIO26 candidate | GPIO26, active-HIGH, R4 pull-down | AC G9 open; AGPT safe direct interface gate |
| Protection | Inline fuse before switch, pump PTC/fuse before COM; ratings TBD | No separate fuse/PTC; integral pack protection assumed | No battery operation until documented protection adequate for cells and conductors |
| Passives | R1/R2, buzzer pull-up, flyback as drawn; P2 additional recommended parts not fitted by default | Seven fitted passives R1–R5, C1, D1 | No hybrid or optional circuits without approval |
| Buck trim | 5.00–5.05 V unloaded | 5.00 V unloaded | Common target 5.00 V; never overtrim to offset sag |
| Water cycle | Dip/read/retract → bounded pulse/soak → remeasure | Dip/read/hold in soil during pumping → stop at target → retract | Both prohibit servo travel while relay ON |
| Critical dry | Critical breach after retry limit (P2) | Valid reading below CRITICAL, water if safe | Separate triggering, no invented thresholds |
| No rise | Inferred empty tank/no rise after pulses or max runtime | No calibrated rise in response window or max runtime | Not direct tank sensing |

Use exact terminal names, not apparent connector positions in art. For actual build select one track in a signed release record; an unresolved pin/protection cannot be bridged. The physical pump remains unplugged until relay, electrical and protection gates pass. Early bench tests use independently verified test supplies, not the uncalibrated installed buck.

---

## Phase 1 | Tools & safety

### 1.1 Before ANY energization
1. Assign supervising instructor and independent polarity checker. Read P2 safety gates G0–G14 and P4 commissioning section; identify the proposed bench test track.
2. Remove jewelry, wear eye protection, work in a ventilated dry area on a nonconductive bench. Separate water test basin and electrical work area. Keep cutoff accessible. Remove lithium pack before soldering or mechanical work.
3. Disconnect pack, USB and all power; master OFF. Verify zero rail voltage before resistance/continuity/diode tests; discharge capacitors safely, never short terminals to discharge. Use board-edge handling and approved grounded ESD mat/current-limited strap per E18; workstation earth is not the project DC return.
4. Inspect battery and insulation; reject damaged, swollen, leaking, hot, corroded or suspect packs, do not charge or open. If smoke, hissing, heat or swelling develops, disconnect only if safe, move away and follow lab emergency procedure. No handling of failing battery.
5. Verify meter mode, lead jack, fuse/rating and voltage range. Connect clips while source OFF, no accidental bridging. Record specimen photos/markings, instrumentation, test configuration, measured result, PASS/FAIL/OPEN.

### 1.2 Tool selection and rationale (E18–E21, P1 pp 52–56)
| Tool | Why required | Safety/use |
|---|---|---|
| Digital multimeter (DMM), fused current mode | Independent polarity, wiring, divider, switch, contact and trim measurement | Voltage in parallel COM/VΩ; resistance/continuity/diode only dead and discharged; current in series, correct fused jack/range, OFF when inserting, immediately restore lead to VΩ. Never place current mode across pack. |
| Regulated adjustable current-limited DC bench supply | Low-energy fault containment and voltage sweep without discharging lithium | Output OFF before wiring; verify set voltage on meter; limit from rated device/test conductors and expected load, not an arbitrary large current. Never parallel battery. |
| Gauge-matched wire stripper and side cutters | Without nicking copper strands or weakening fatigue resistance | Strip length per terminal measured depth; no stray or cut strands, exposed copper beyond terminal or live work. |
| Matched crimper/terminal, insulated screwdriver | Secure low-resistance terminations | Correct die/gauge, inspection and sample pull-test; screw torque from actual terminal instructions [REQUIRES MEASUREMENT]. |
| Solder station, stand, ventilation, heat-shrink | Permanent splices, insulated joints | Pack absent; no direct soldering onto cells; no solder bridges, excessive wick or exposed joints. |
| Nonconductive trim tool | Adjust buck without shorting adjacent pads | Small steps, no blind full rotation; no metal tool near live circuit. |
| Calipers, protractor, ruler | Actual printed dimensions, horn angle and clearance | Zero instrument; no scaling screenshots; avoid conductive tool near energization. |
| Scope/logic analyzer and suitable current probe | Detect brief sag, ripple, PWM and peak currents DMM may miss | Place clips unpowered; verify scope ground reference, appropriate differential/isolated measurement if needed; never create ground short. |
| Temperature contact probe | Record buck, regulator, harness and enclosure heating | Electrically isolate probe as appropriate, attach before power. Actual temperature limit [REQUIRES MEASUREMENT]. |
| Rated dummy load; graduated vessel/timer | Load envelope, pump flow and dose | Respect dissipation; pump fully submerged, separate dry joints. Never deliberately stall or run dry. |

### 1.3 2S pack and buck safety (P1 pp 41–51; E15–E17)
- Two series cells add voltage, not Ah. 7.4 V × 1.5 Ah = 11.1 Wh [CALC] using unverified stated capacity, no runtime guarantee. 8.4 V nominal full is 4.2 V/cell only if balanced; terminal voltage cannot establish individual cell health. 6.0 V declared floor is not allowed continued operating point.
- Obtain exact intact pack/model, cell/protection documentation, P+/P−, rated continuous/pulse current, per-cell over/undervoltage and short/overcurrent protection. Use only compatible charger specified for that pack and chemistry. No charging through buck or ESP32, no improvised chargers, opened cells, balance-lead experiments or bypass.
- AC: verify inline fuse BEFORE rocker protects smallest conductor and can interrupt available DC fault current, pump PTC/fuse passes normal inrush and protects branch. Both ratings [OPEN]; determine using ratings, current time profiles and trip curves, not a deliberate battery short.
- AGPT has no discrete fuse/PTC; release only if documented integral pack protection is adequate for BOTH cells and exposed downstream wiring. With missing evidence, bench source only (external test equipment, not substitute installed protection). 
- Identify rocker switch pair using continuity with battery absent. Printed 6 A/250 VAC is not DC interruption rating [OPEN]. Lamp lug individually insulate. Use keyed polarized connectors; check voltage polarity at each mating half. 
- LM2596 buck is non-boosting. Wrong polarity or misadjusted output can destroy electronics; verify label and no-load voltage first. IC current limit and thermal shutdown are not battery/harness protection.
- Fit guide seam and shaft are unsealed. Keep tank below case/discharge, no wet electrical joints, no unattended operation without environmental release.

**STOP rules:** unexpected current limit, reversed polarity, abnormal rail, heating, odor, smoke, chatter/jam, unexpected pump flow or splash: OFF and disconnect if safe, record, correct dead, retest. **Phase 1 gate:** safe bench available, pack prohibited until protection/rating record closed.

---

## Phase 2 | Component pre-checks (before placement)

Safety order for every test: isolate battery, USB and supply; inspect component/silk/polarity, zero voltage and shorts; configure separately rated current-limited source OFF and verify meter voltage; connect only subject; power; record and disconnect before changing. Never inject an analog or relay signal into an unpowered ESP32. Actual specimen data [REQUIRES MEASUREMENT].

### 2.1 Research baseline and electrical characteristics
| Device | Family / project evidence | Measurement needed |
|---|---|---|
| ESP32 | Module 3.0–3.6 V [DS E1]; RF TX example ~240 mA P1 p13; supply capability ≥500 mA per P1/E4; board 5V→AMS1117 3V3 [VAR] | Actual clone regulator/USB isolation, board boot/RF current, 3V3 spare load and temperature |
| HW-103 + probe | LM393-class [VAR]; comparator IC 2–36 V, open collector [DS E11]; module <20 mA typical [VAR P1]; AO expected bounded by VCC | AO direction and valid range, supply/current, calibration and disconnect signatures |
| SG90 | TowerPro genuine analog 4.8 V, 9 g, advertised stall torque 1.8 kgf·cm, 0.12 s/60° main spec [DS E9]; 4.8–6 V and 650 mA stall estimate [VAR P1] | Actual unit 5V compatibility, signal endpoints, loaded hold/start current, travel |
| Songle relay | 5 V coil, Form C, L 0.36 W (E12 secondary mirror); 5V/70Ω≈71.4 mA [CALC/P1] | Entire module driver/LED current, input polarity/thresholds, reset, real DC motor rating |
| Pump | 3–5 V class, 130–220 mA typical run [VAR P1] | Motor type, rated voltage, peak start, actual flow at head, duty, diode stress |
| Buzzer | Possible PNP / 102=1 kΩ base resistor (P1/P4 [VAR]) | MH-FMD vs FC-07 identity, active/passive, sink current, HIGH/open OFF |
| LM2596 | 150 kHz nominal and up to 3 A IC under specified conditions [DS E15]; generic module 1.5–2 A estimate [VAR P1] | Actual board BOM, voltage, dropout, thermal and ripple |
| Pack/switch | Phase 1 values and printed AC rating | Actual DC ratings/protection, not label inference |

### 2.2 ESP32 boot and power qualification (P1 pp 13–17; E1–E8, E14)
1. Board unpowered, identify 38-pin silk: 5V, 3V3, GND, EN, BOOT GPIO0, CH340 and regulator. Reference official DevKitC only for pin functions, not exact clone circuit/header. Check debris, bent pins, rail short (initial beep may be capacitor charging; investigate persistent near-zero).
2. Use USB only on separate board for serial/program diagnostics; no buck/pack at same time. Verify 3V3, current, power LED if fitted. CH340 enumerates serial; ROM boot log 115200 bit/s E7. EN reset with BOOT released should run known flash test. Holding GPIO0 LOW during reset enters download mode; test only with actuators isolated and known firmware. Do not invent onboard LED GPIO.
3. Record reset/boot reason and serial heartbeat; known safe test firmware should run local Wi-Fi and ADC/PWM setup without blocking. No attached relay/pump. If download mode unexpectedly, inspect GPIO0/strap. If no COM port, cable/data/driver/CH340; if no rail, verify verified input path; if repeated reset, measure 5V/3V3 and firmware log. Never disable brownout detector.
4. OFF, disconnect USB. Feed verified 5V header input and own GND from standalone regulated source only. Check 3V3, idle and Wi-Fi peak at board. Verify reset, power cycle and local dashboard without external actuation. Never simultaneously power USB VBUS and 5V or externally drive 3V3. Board actual input tolerances [REQUIRES MEASUREMENT].
5. Record input/output rails, board current boot/idle/TX, actual reset cause, firmware/version, observed LED and dashboard. Failure: isolate board until verified.

### 2.3 Soil probe and ADC (P1 pp 18–22; P2 G8; P4; E1/E2/E5/E6/E11)
Resistance reflects water, salt, temperature, packing and electrode wear. AO is relative, not volumetric moisture; comparator DO threshold trimmer does not define software threshold. LM393 open collector and upper input common-mode limit make DO behavior variant-dependent. DO unused.

1. OFF, inspect VCC/GND/AO/DO silk and separate two-wire electrode header; check continuity of pair, dry connector and no bridge. Power module alone at verified 3.3 V, never 5 V. DMM AO to its ground in air, expected dry soil and watered soil, same insertion depth; record current and voltage. Keep head, comparator, electronics out of soil/water. AO must not exceed safe GPIO level.
2. OFF. AC ADC1 pin unresolved G8; GPIO34 only candidate, cap conductor until approved. AGPT GPIO34 and R5 100 kΩ quiet ground; validate with fitted bias. AC R5 not silently added. ADC1 is Wi-Fi-compatible; actual 12-bit raw count 0–4095 is not linear 0–3.3V. E2 characterization 150–2450 mV highest attenuation; safe input voltage can still clip.
3. With calibrated mV and suitable attenuation, record dry D, wet W, sample A at repeatable depth. Relative moisture M=100(A−D)/(W−D) [CALC], valid even inverse direction, require D≠W. Reject invalid readings before bounding display 0–100. Calibrate with installed harness, actual rail, multiple samples, measured settling and noise at Wi-Fi. Median/filter and sample count/time [REQUIRES MEASUREMENT]. Reserve valid band from measured distributions, not arbitrary endpoints.
4. Test with pump disconnected: AO disconnected (OFF before unplug), electrode detached, safe simulated electrode short, rail missing or noisy; never short supply. Dry/open can overlap. R5 biases unplugged AO, cannot prove detached probe. If faults overlap valid state, hold automatic mode, document observability limit. Corrosion from DC bias is reduced by retracting; module itself remains powered. Inspect/recalibrate regularly.

Log D___ mV W___ mV depth___ mm direction___ settled spread___ ADC calibration___ valid/fault windows___ current___ result___.

### 2.4 Servo electrical pre-check (P1 pp 32–35; E8–E10)
1. OFF, remove horn and probe, inspect shaft; verify brown/black GND, red supply, orange/yellow signal on actual connector. Validate actual servo rated for external 5 V; never power from ESP32 3V3 or USB.
2. Guard moving shaft; 5 V branch independent return plus common signal reference. Verify 3.3 V PWM on GPIO18, 50 Hz (20 ms period). Begin known safe neutral pulse according to specimen data/supervisor verification, step conservatively and measure angle. No assumed 500–2500 µs mapping, end-stop force or generic 0–180° assertion. Never force gears by hand or intentionally stall.
3. Record 3.3 V PWM recognition, minimum/maximum validated pulse and angle, repeatability, current boot/idle/travel, rail minima. Abort buzzing/jam/heat/reset; diagnose supply/return/mechanical load. Later retest with linkage, no pulse reprogramming from buzzer. If passive buzzer use independent LEDC timer/channel.
4. Without encoder, commanded angle not position. Detach PWM only if selected track/holding behavior safe; after cut power probe may stay dipped.

### 2.5 Relay and contacts (P1 pp 23–27, P2 G9, P4; E12/E13)
1. OFF, ESP32 and motor unplugged. Identify VCC, GND, IN and isolated COM/NO/NC from silk and continuity; at rest COM–NC closed, COM–NO open. NC unused; never switch mains. Identify driver and coil suppression; coil must never directly connect to GPIO.
2. Verify regulated 5 V with independent current-limited test source, energize only module; measure floating IN voltage, input current and module draw, monitor LEDs/click (not proof of contacts). If > safe logic or possible 5 V backfeed to unpowered controller, keep IN disconnected.
3. Use supervised current-limited 0 and 3.3 V logic source shared ground, check LOW/HIGH/open/reset/power-down and contact states. Contacts must be isolated from motor voltage during continuity testing even if coil powered. Test release with approved bias. Never apply 5 V to GPIO. Oscilloscope if startup glitch suspected.
4. **AGPT** needs LOW/open OFF; 3.3V HIGH ON; R4 10 kΩ pull-down holds OFF during reset/loss of controller, no 5 V-source/current injection. Active-LOW or unsafe module fails direct AGPT: physically isolate; software inversion not hardware safety.
5. **AC** GPIO/polarity and fail-safe bias direction [OPEN] G9; cannot choose GPIO26 without approval. Test compatibility then update approved track only; optional interface is not installed. Actual DC motor current/contact lifetime from verified part and measured start are separate gate; resistive case rating not motor rating.

### 2.6 Buzzer (P1 pp 36–40; P2 G0/G12; P4)
OFF inspect exact MH-FMD versus FC-07 module, GND/I/O/VCC silk and circuit. Isolate GPIO; supply 3.3 V only. Measure I/O open voltage, LOW with safe current-limited sink, HIGH/open OFF; continuous tone suggests active, click suggests passive (needs separate PWM test). Record current in both states. PNP hypothesis: with 5 V emitter and 3.3 V HIGH, (5−0.7−3.3)/1k≈1mA injection [CALC]; unsafe and could keep tone ON. Never connect 5 V directly. 10k 3V3 pull-up sinks 0.33 mA when GPIO LOW plus module input current. OFF before connecting GPIO27, verify on/off and quiet reset; incompatible unit isolated. No optional 5 V transistor branch fitted.

### 2.7 Pump, switch, buck stand-alone
- Pump rated 5 V specimen only; OFF and dry cable joints, water test basin, confirm terminal markings/polarity rather than continuity alone. Keep pump fully submerged, hose secure, delivery at actual lift. Identify motor type, verify compatible suppression and diode rating/polarity. Apply verified current-limited 5 V after checks; record peak start (capture instrument), steady current, flow volume/time, heating/duty. Never dry-run/blocked stall. Relay remains separate.
- Rocker OFF/battery absent: identify contacts closing in I, open in O, isolate lamp lug. DC rating separate OPEN.
- Buck OFF: verify IN+/IN−/OUT+/OUT−, capacitor/trimmer, IN−/OUT− common continuity; no source to downstream until Phase 5.
**Gate P2:** specimen identification and isolated qualification record, no battery/pump integration.

---

## Phase 3 | Mechanical assembly and kinematics (P7 pp 1–4)

### 3.1 Dry fit, dimensions and coordinates
All energy removed, pack absent, no water. Inspect prints and test hook with dummy mass, not battery. P7 reports 78 installed pairs with zero overlap and 69 feature definitions reproduced in FreeCAD; printed fit, SolidWorks VBA execution, operating temperature and leak resistance untested. Several source estimates vary ±1.5–3 mm; not a print tolerance certificate. Do not scale images or add penetrations.

| Geometry [CAD] | Value / consequence |
|---|---|
| Closed envelope X×Y×Z | 175×154×75.5 mm |
| Outside leg to seam | 175×85×73 mm |
| Over-rim arm | 105×69×37 mm |
| Rim gap / return depth | 25 / 22 mm; measure rolled lip, taper and curvature, dummy load |
| Shell/floor/lid skin | 2.5 mm |
| Internal volume supports fitted | 1151.765 cm³ reported, not water capacity |
| Pack bay | 69.5×41 mm, nominal 1.5 mm per side; measure actual pack |
| Buck separation from nominal pack | 13 mm; check wires and temperature |
| ESP32 floor stand-off | 29 mm for socket and bends |
| Splice zone | 32×15×13 mm above buck; keep clear of lid/lift path |
| Outlet centerline | 125.3 mm right of pivot; 180 mm line illustrative |
| Probe reference | 9 mm forward of front face, head edge 6 mm from pivot → reported tips 53.6 mm below rim; actual depth measure |
| Lid | Four internal clips, 0.30 mm lip gap per side; no extra vents/windows/drains |

Datum rear-left-bottom bounding box; X right, Y toward pot, Z upward. Opening center on outside face; pilot center on entry face. Axis is drilling direction. All mm (P7 p3).

| Feature | X | Y | Z | Axis | Size | Extent |
|---|---:|---:|---:|---|---|---|
| Rocker | 0 | 62 | 54 | +X | Ø20 | Through 2.5 |
| Tank inlet | 175 | 57 | 52 | −X | Ø10 | Through 2.5 |
| Forward outlet | 157.3 | 85 | 52 | −Y | Ø10 | Through 2.5 |
| SG90 boss | 32 | 154 | 48.4 | −Y | Ø13.8 | 2.5 wall + 1.0 relief |
| Probe pair | 49 | 154 | 58.4 | −Y | 5×3 | Through 2.5 |
| Buck A | 16.5 | 72.5 | 6.5 | −Z | Ø1.9 | Blind 3.6 |
| Buck B | 44.5 | 58.5 | 6.5 | −Z | Ø1.9 | Blind 3.6 |
| Comparator | 44.5 | 108 | 42.5 | −Z | Ø1.9 | Blind 3.6 |
| Buzzer | 68.8 | 136.25 | 42.5 | −Z | Ø1.9 | Blind 3.6 |
| Servo ear A | 13.7 | 145.25 | 48.4 | +Y | Ø1.55 | Blind 4.4 |
| Servo ear B | 40.3 | 145.25 | 48.4 | +Y | Ø1.55 | Blind 4.4 |

Saddle cuts X-axis Y=57 Z=52.4; Ø24.8 head relief X=146.55–151.55; Ø23.8 rear relief X=123–128. Both internal. **Pump saddle is for unpowered fit only** with supplied submersible pump; operate in tank outside the dry case. Ports Ø10; 9 mm OD tube would have 0.5 mm radial clearance, not evidence of a seal [CALC].

### 3.2 Workshop assembly sequence (dry)
1. P7 print starting process: PETG 0.20 mm layers, four perimeters, mm scale 100%, body base-down, lid flat clips upward, supports beneath 69 mm arm/returns and large horizontal bores, no supports in blind pilots. Parameter revision requires approval and regenerated models. No structural/heat certification.
2. Remove supports and deburr. Test clip closure empty, release four clips sequentially with plastic pick. Measure rolled rim and taper, test hook with dummy installed mass. Check actual switch tabs against Ø20 and 2.5 mm coupon. Screw length/thread/engagement measure; engagement below blind depth, trial on scrap. Do not drill through plastic.
3. Install servo first without horn: lower 9.5 mm behind seat, slide forward onto bed, blind ear pilots, short right-angle driver. Thread two loose electrode cores before fitting connector. Check actual shaft and boss alignment.
4. Buck before rocker; comparator/buzzer on specified pilots. Relay and ESP32 on rails with removable nonconductive retention; avoid screws contacting pads. No USB window cut. Battery pull ribbon, remove/keep unplugged until release. Preserve heat spacing and no wires across lift path/lid lip.
5. Route harness across pump divider below lid; keep splice zone usable and no conductive splice near hot buck pads. Secure cable loops out of horn path, no pinched housing.
6. Submerged pump in tank below case and discharge. Hose outside case, cable through sealed insert in one port; plug unused port. Check hose end over far soil, away from moving probe, no siphon after OFF, cable strain relief/drip path. Shaft/seam unsealed, no waterproof claim. Measure actual tube OD/sleeve and seal/retention before test.

### 3.3 Horn/probe structural coupling and 100° sweep
Servo is geared position actuator, not continuous rotation. Output spline mates horn; horn transfers torque through mechanical fasteners/bracket to probe head. Only electrodes enter soil. Measure actual horn spline, screw thread and engagement, horn hole pattern/radius, probe-head holes/thickness, cable connector projection and bracket shape. P1 approximate ~60×20×1.6 mm probe is [VAR] not measured; **[REQUIRES MEASUREMENT]** for all coupling tolerances and actual screw sizes. No assumption of aligned holes. Design/approve reversible rigid coupling to existing probe mounting holes if present; do not drill through electrodes/traces, short with metal fastener or load connector. Fit at measured retract reference (energize unloaded servo only after Phase 2 checks, then OFF before horn fitting). Free cable loop with strain relief, no cable-as-stop.

**Kinematics [CALC]:** P7 boss center nominal (32,154,48.4) in enclosure datum, bore axis Y; actual shaft pivot/axial offset [REQUIRES MEASUREMENT]. Nominal plane X–Z. Let measured retract vector from pivot to any corner of probe/horn be (u,w), angle θ from retract pose:

    x = xp + u cosθ − w sinθ
    z = zp + u sinθ + w cosθ
    y = measured axial offset (rigid planar approximation)
    deltaθ = abs(θdip − θretract) = 100° target = 1.74533 rad
    r = sqrt(u²+w²)
    arc length = 1.74533 r
    endpoint chord = 2r sin(50°) = 1.53209 r

Both endpoints and all intermediate positions must clear chassis, rim, soil surface, hose, wires, lid, fasteners and connector. Build swept solid using measured geometry in CAD or physical mock-up; check intermediate angle resolution enough not to miss collisions (continuous collision test if available). P7 static overlap and 125.3 mm hose offset alone do NOT prove swept clearance. For measured geometric minimum c and worst errors, remaining margin = c − Σ(print + assembly + horn play + cable excursion + deflection + measurement errors). Require positive documented margin AND approved reserve [REQUIRES MEASUREMENT], not arbitrary 1–3 mm.

Torque required = gravity torque + insertion force × perpendicular lever arm + cable friction/drag + acceleration term Iα. Worst gravity contribution m g r_cm. Genuine analog SG90 advertised stall 1.8 kgf·cm ≈0.1765 N·m at 4.8 V [E9/CALC]; not permissible continuous torque. Actual soil insertion force/operating torque/peak current [REQUIRES MEASUREMENT]. 0.12s/60° implies 0.20 s per 100° nominal no-load estimate [CALC]; manufacturer page table also lists 0.1s/60°, so neither is firmware travel time. Measure motion and settling with actual probe. 
1. Dry mock-up, pack/pump disconnected; no manual forcing servo gears. Check all moving envelope with cable and fasteners. Measure rim/soil depth, actual closest gap and angle.
2. Verified current-limited 5V and GPIO18; unload first, then OFF, attach horn, gradual measured sweep at safe PWM. No hard stops. Check reset and power cut mid-dip (probe may remain down). Representative soil test, no forcing rocks/hard ground.
3. AC retract before pump pulse; AGPT hold during watering, measure holding current and deflection at pump start, retract after OFF only. Never move servo while relay ON. If 100° conflicts with hardware, STOP and seek revised design; do not silently change nominal requirement.

**Capture:** actual shaft center___; horn radius___; attachment/fastener___; retract___° / dip___° / sweep___°; pulse endpoints___ µs; min gap___ at angle___ obstacle___; tolerance stack___; remaining margin___; soil depth___; travel/settle___; peak/hold current___; reset behavior___.
**Gate P3:** printed fit, swept clearance, rim retention, dry/wet separation and coupling verified; [REQUIRES MEASUREMENT] until tested.

---

## Phase 4 | Wiring and power harness

### 4.1 First: isolated verification
Pack and USB physically removed; bench OFF, caps discharged, meter zero. Select only one source track for bench test. Label each end by net/terminal and insulate spare ends. Do not connect AC TBD pins; keep pump unplugged through relay tests. Trace silk, no trusting color/header position by image. E21 harness guidance, E20 diagram principles, no formal compliance claim.

### 4.2 Compatibility matrix (P2/P4; E1–E8)
| Board pin | Function | AC | AGPT | Acceptance |
|---|---|---|---|---|
| 5V | Board supply | V5 | 5V | Verified clone route; no USB parallel |
| 3V3 | LDO output | V3V3 | 3V3 | Soil + buzzer, not motor/servo |
| GND | Common reference | GND_STAR | Star | Direct branch, no motor through board |
| GPIO35 | ADC1_CH7 input-only | SIG_VSENSE | BAT | Locked divider, calibrated mV |
| GPIO34 | ADC1_CH6 input-only | Candidate, G8 TBD | SOIL | AO safe/valid |
| GPIO18 | PWM output | SIG_SERVO_PWM | PWM | 50Hz, 3.3V signal only |
| GPIO26 | Digital output | Candidate G9 TBD | RELAY | Active-HIGH gate AGPT |
| GPIO27 | Digital output | SIG_BUZ_IO | ALARM | Active-LOW, 3V3 |
| 1/3 | UART0 CH340 | Free external | Free external | Service diagnostics |
| 0/2/5/12/15 | Boot straps | Unwired | Unwired | No extra loads |
| 6–11 SD/CLK/CMD | Flash | Unwired | Unwired | Never use |
| Others | Unassigned | Unwired | Unwired | No new GPIO |

GPIO34/35 input-only, no internal pull; ADC1 suitable with Wi-Fi; ADC2 analog conflict, GPIO26/27 still valid DIGITAL outputs. No 5 V logic. Actual header silk governs.

### 4.3 AC pictorial wiring (P1 pp2–12, P2 §§1–3, P3)
| Exact net / wire color | Terminals joined |
|---|---|
| VBAT_P red | Pack + to inline fuse input (rating OPEN) |
| VBAT_F red | Fuse output to switch A/LINE |
| VSW red | Switch B/LOAD to U2.IN+ and R1 top; L lamp unused |
| V5 red | U2.OUT+ to ESP32.5V, SG90.VCC, relay.VCC, pump PTC/fuse input; PTC/fuse output to COM (OPEN) |
| PUMP_P red | NO to pump + and flyback cathode |
| V3V3 orange | ESP32.3V3 to soil.VCC, buzzer.VCC, pull-up top |
| GND_STAR black | Pack −, U2.IN−/OUT−, ESP32.GND, soil/buzzer GND, SG90 return, relay.GND, pump −, diode anode, R2 bottom |
| SIG_VSENSE teal | R1 lower/R2 upper midpoint to GPIO35 |
| SIG_BUZ_IO green | GPIO27 to buzzer I/O and 10k pull-up bottom |
| SIG_SERVO_PWM yellow | GPIO18 to servo signal |
| SIG_SOIL_AO amber/dashed | AO to ADC1 GPIO TBD; GPIO34 candidate only |
| SIG_RELAY_IN amber/dashed | IN to GPIO TBD; GPIO26 candidate, polarity TBD |
| Probe red/tan | Two electrodes to comparator probe header |

R1=100k upper, R2=47k lower, buzzer pull-up 10k, flyback across pump per P2. NC open, lamp insulated, DO unused. P2 recommended passives (not fitted by default): input 330–470µF/16–25V low ESR, output 470–1000µF+100nF, servo ~10k pulldown, relay ~10k fail-safe bias depending on G9, ADC35 100nF/soil bypass, 100nF across motor. P2 mentions candidate 1N5819/1N4007; actual diode rating/type unverified. Optional 2N3904 5V buzzer branch explicitly unfitted. If a safety gate needs a change, stop for approved revised drawing, never build a hybrid.

### 4.4 AGPT pictorial wiring (P4 P5 pp2–8, P6)
| Exact net / wire color | Terminals joined |
|---|---|
| B+ red | BT1.P+ to SW1.LINE (no discrete fuse; protection gate) |
| B.SW red | SW1.LOAD to U2.IN+, R1.1 |
| 5V red | U2.OUT+ to U1.5V, SV1.RED, K1.VCC, K1.COM (no PTC in source) |
| 3V3 orange | U1.3V3 to S1.VCC, BZ1.VCC, R3.1 |
| GND black/brown | BT1.P−, U2.IN−/OUT−, U1.GND, SV1.BRN, K1.GND, M1.−, S1.GND, BZ1.GND, D1.A, R2.2, C1.2, R4.2, R5.2 |
| BAT blue | R1.2, R2.1, C1.1, U1.IO35 |
| SOIL cyan | S1.AO, U1.IO34, R5.1 |
| RELAY violet | U1.IO26, K1.IN, R4.1 |
| PWM yellow/orange | U1.IO18, SV1.SIG |
| ALARM green | U1.IO27, R3.2, BZ1.I/O |
| M+ red marked M+ | K1.NO, M1.+, D1.K |
| Probe pairs slate/gray-brown | P1.A→S1.PA; P1.B→S1.PB |

Seven fitted passives:
| Ref | Value and location |
|---|---|
| R1 | 100k B.SW to BAT |
| R2 | 47k BAT to quiet controller ground |
| C1 | 100nF ceramic BAT to quiet local ground near GPIO35 |
| R3 | 10k ALARM to 3V3 near GPIO27 |
| R4 | 10k relay IN to local relay GND, active-HIGH OFF gate |
| R5 | 100k SOIL near GPIO34 to quiet controller ground |
| D1 | Flyback at dry-side pump lead termination; band/cathode M+, anode M−; device stress/type measure |

P4 prefers 1% divider; measure actual. NC/lamp/DO and spare GPIOs unused. No AC fuse/PTC or optional caps/transistor silently added. Integral pack protection adequate for leads must be documented; otherwise bench-only.

### 4.5 Star distribution and EMI
    OUT+ (5V) ─┬─ U1.5V
               ├─ SG90 VCC
               ├─ relay VCC
               └─ COM (AC: via PTC/fuse) → NO → pump+
    U1.3V3 ────┬─ soil VCC
               └─ BZ1 VCC

    pack protected − ──────┐
    ESP32 GND ─────────────┤
    soil GND ──────────────┤
    buzzer GND ────────────┤
    servo GND ─────────────┼── ONE physical star at U2 OUT−
    relay GND ─────────────┤           │
    pump negative ─────────┘     verified U2 IN−/OUT− common copper

R2/C1/R5 on AGPT reference quiet controller ground locally; R4 refs relay ground. No separate long parallel IN−/OUT− loop if verified common internally. Return branches each go to one physical low-impedance splice, no daisy chain through ESP32. Positive feeds parallel (servo and pump not through ESP32). Keep analog lead / reference short, away from buck inductor, motor and coil; pair motor positive/return, route signal with reference where possible, cross noisy wires at right angle if unavoidable. Star reduces common-impedance noise, cannot guarantee zero noise.

Shared resistance causes ΔV=I R; fast transients also L di/dt. P1 22 AWG copper ~0.053 Ω/m; 0.6 m round-trip gives 0.0318 Ω, at 1.3A drop 0.041V and ~0.054W [CALC], excluding contact resistance. A loose 0.2Ω joint at 1.3A dissipates ~0.34W in a small housing [illustration]. Measure star-to-load ground difference during transitions; scope brief droop. No guaranteed ampacity from AWG alone.

Motor inductive E=½LI², v=L di/dt; opening NO produces turn-off spike. Compatible flyback diode reverse-biased normally, provides recirculation path at stop. Band to motor +, anode −; reversed diode produces short. Relay coil suppression separate onboard, verify. Actual motor brushed/electronic type, inductance, decay energy and diode ratings [REQUIRES MEASUREMENT]; E13 general contact protection. Contact may weld, GPIO OFF does not measure physical release.

### 4.6 Harness construction (power OFF)
1. Copy selected track rows into end-to-end label schedule. Red is not enough: mark battery +, switched +, regulated +, and pump M+. Measure lengths, gauge, terminal strip length and bend radii. P1 recommends 20–22 AWG input/at least 22 AWG copper output trunk plus branch sized for actual ratings, short trunk; verify conductor and fault protection. No DuPont/breadboard high-current routes. M-F/F-F jumpers only qualified low-current signal/logic uses.
2. Make one insulated low-resistance star joint and positive branch junction with rated termination; verify it fits 32×15×13 splice zone, no hot pad contact, strain-relief service loops, avoid shaft/lid/lift path. No uninsulated solder/crimp.
3. Battery absent, wire source side with no TBD fuse bypass. Verify switch lugs and input/output, divider tapped after SW. U1 separately, 3V3 and authorized passives, then actuator branches (pump physically unplugged). Keep AC signals individually capped until release and never incorrectly wire DO/NC/lamp.
4. Independent continuity/short checker compares all nets. Meter zero first; capacitor transient is not a settled short. Verify resistors isolated when needed, diode band, actual labels, ground path including internal buck bond, rail separation, connector retention, adjacent-pin bridges, no pinched cable. Correct de-energized, retest affected and shared nets.
**Gate P4:** exact track wiring record and safety approvals, no unapproved live pin/protection.

---

## Phase 5 | Buck converter calibration and electrical envelope

### 5.1 Theory and input sweep (P1 pp41–51, P2 G0c/G5–G7, P4, E15/E16)
LM2596 adjustable feedback nominal ~1.23V; Vout≈1.23(1+Rupper/Rlower) [DS/CALC]. Module's feedback network is distinct from GPIO35 battery divider. Trimmer direction/turn count [REQUIRES MEASUREMENT]; not boost. IC 150kHz, 3A only under specified design conditions, not generic module rating. TI own 5V/3A EVM specifies input 7–40V; this does not prove 6.4V regulation of SIS. Ideal duty D≈5/Vin and headroom H=Vin−5, ignores losses and dropout.

| Simulated Vin at buck | D ideal | H ideal | Divider midpoint | Purpose |
|---:|---:|---:|---:|---|
| 8.4 V | 59.5% | 3.4 V | 2.686 V | Full, ADC accuracy concern |
| 7.4 V | 67.6% | 2.4 V | 2.366 V | Nominal trim |
| 7.0 V | 71.4% | 2.0 V | 2.238 V | Recovery candidate |
| 6.8 V | 73.5% | 1.8 V | 2.174 V | Warning candidate |
| 6.4 V | 78.1% | 1.4 V | 2.046 V | Lockout candidate |
| 6.0 V | 83.3% | 1.0 V | 1.918 V | Bench equivalent ONLY, declared floor not operating limit |

### 5.2 Exact calibration sequence, no loads then staged loads
1. Pack/USB disconnected, output OFF, master OFF. All downstream loads unplugged, verify voltage zero, inspect labels and capacitor polarity/trimmer, check IN−/OUT− common and persistent shorts. Mount on nonconductive surface.
2. Set adjustable current-limited source to measured 7.4 V, current limit suitable for unloaded module and test wiring, no battery. OFF before connecting +→IN+, −→IN−, DMM VDC in VΩ jack red→OUT+, black→OUT−. Place clips to avoid shorts.
3. Enable source, check IN and OUT. Stop if wrong polarity/heating/unexpected current/no stable voltage. Use nonconductive adjustment tool in small increments, observe meter after each; direction not assumed. Target AGPT 5.00 V; AC 5.00–5.05 V unloaded, preferably 5.00 V. Note meter uncertainty. If no trim response, switch OFF, investigate correct module and feedback; no loads attached.
4. Keep trim fixed; at 8.4, 7.4 and 6.4 V input test unloaded, intermediate 7.0/6.8; characterize dropout at 6.0 V substitute source only if approved. Turn source OFF before connection changes. Measure actual IN terminal voltage. Do not retune upward to offset low-input sag. If out of regulation, record knee, adjust approved operational cutoff upward, not buck voltage.
5. Source OFF/discharge, attach rated dummy load. Increase only within tested equipment/device/wire capabilities. Measure stable and transient IN/OUT, Iin/Iout, ripple, temperature and loss. Do not seek destructive current limit or stall. Temperature limits from actual manufacturer and material [REQUIRES MEASUREMENT]. Use scope and DMM; clips unpowered, ground reference safe.
6. OFF/discharge each change: U1 only (USB absent) verify 3V3 and boot; add soil/buzzer 3V3 branches, then servo independent 5V, relay with motor unplugged, all after Phase 2 checks. AC unresolved pins isolated. Verify 5V at EACH load relative to own return, 3V3, current and reset. Test with allowed load cases and Wi-Fi; if sag/overheat OFF and isolate.
7. Pump last, only after contact, diode, motor and protection gates. Submerged with dry joints. AC servo retracted and not moving during pump; AGPT must test holding probe in soil during pump start. No servo motion while pump runs. Record min rail during start and stop, Wi-Fi, alarm and resets. Confirm no unpredictable actuation.
8. Power OFF, recheck nominal trim after removing load; secure adjustment only with approved method, away from hot parts. Document actual values and ambient/case open/closed/duration. Do not attach actual lithium until protection release.

### 5.3 Current budget, dropout, thermal and noise rationale
5V current = measured U1 input (including 3V3 loads if already counted) + servo + relay module + pump for the active state. P1 planning estimates: 0.5A ESP32 supply capability, servo stall ~0.65A [VAR], buzzer ~0.03A and sensor ~0.02A [VAR], coil 0.0714A, pump running 0.13–0.22A typical. Illustrative sum 0.5+0.65+0.03+0.02+0.0714=1.2714A; incl 0.22=1.4914A [CALC] only, not worst-case guarantee; motor peak/servo holding/driver electronics unknown. Do not force stall to obtain current. Avoid double count when measuring board total. AC stagger limits overlap; AGPT servo hold remains load.

Pout=Vout Iout; Iin≈Pout/(η Vin); Ploss=Pout(1/η−1). Illustrative 1.4A at 5V =7W; η assumed 85% [CALC, not measured]; Iin at 7.4V~1.11A, 6.4V~1.29A, loss~1.24W. Hypothetical total resistance 0.2Ω gives ~0.26V sag at 1.29A, Vin only ~6.14V despite 6.4V resting. None of these are fuse/pack design ratings; actual current profile, module cooling and input sag measured. Approx 4.5V board input in P1 is LDO-dropout screen, not universal peripheral minimum. Establish real 5V load tolerance and 3V3 regulation; do not use brownout suppression. Measure loaded case temperature with actual closed lid and wiring, no unattended test. 
Record output ripple, maximum/minimum at each pin, star-to-load ground shift, input sag, response time, actual efficiency. A DMM can miss millisecond dips; scope with short loop and adequate bandwidth. Separate peak/current-limited events from normal operating limits; set lockout ABOVE measured regulation knee with verified margin. No exact thermal limits/ratings invented.

### 5.4 Battery divider calibration (P2/P4, E2/E4–E6)
Vadc=Vsw×47/147≈0.319728 Vsw; Vsw≈3.127660×calibrated Vadc [CALC]. R1=100k/R2=47k. Full divider current 8.4/147k=57.1µA; Rth=31.97k. AGPT C1=100nF gives τ≈3.20ms, 5τ≈16ms, actual acquisition/settling measure. AC capacitor only as recommended, not fitted without review. 
Even 1% resistor extremes yield ratio ~0.3154–0.3241; at 8.4V ~2.649–2.723V [CALC]. E2 highest attenuation effective range 150–2450mV; full midpoint 2686mV beyond characterized range, ~7.66V pack corresponds to 2450mV. Safe electrical range ≠ accurate ADC range. E2 ±60mV characterized ADC calibration error maps to ~±0.188V pack before other errors. Detect clipping, never report full capacity from clipped reading.
1. OFF, independently check resistor values/top and bottom continuity; R1 after switch, bottom to quiet reference, never raw battery onto ADC. Measure midpoint with GPIO disconnected under substitute source sweep. Verify no dangerous input when controller rail OFF/on sequencing; if back-power present, isolate divider and do not enable. Do not silently alter resistor ratio even though P2 mentions alternatives.
2. OFF, connect GPIO35 only after safety gate. Use calibrated mV and appropriate highest attenuation, repeated samples/settling; compare meter vs ADC at each input and load. Record monotonicity, clipping, threshold error and Wi-Fi/transient noise. Required accuracy must be demonstrated, not assume 12-bit count conversion. If top-end clipped display invalid; if threshold not reliably resolved, no battery automatic mode.
3. Candidates only: warning ≤6.8V resting, lockout both actuators ≤6.4V, recovery above approx 7.0V and acknowledgement/healthy evidence. Verify actual loaded sag promptly as well as filtered resting; raise values with review if dropout or weak cell/protection requires. 6.0V hard floor only if documented cell protection enforces it. No intentional pack discharge to trip. Lockout release relay first and inhibit servo (probe may stay down).
4. Test recovery with simulated bench voltages, motor disconnected first; no chatter causing repeated rearm. 
| Vin target | Actual IN | OUT unloaded | Load / Iout | 5V min at load | 3V3 min | Ripple/peak | DMM vs ADC BAT mV | Temp/time | Result |
|---|---|---|---|---|---|---|---|---|---|
| 8.4 | | | | | | | | | |
| 7.4 | | | | | | | | | |
| 7.0 | | | | | | | | | |
| 6.8 | | | | | | | | | |
| 6.4 | | | | | | | | | |
| 6.0 bench only | | | | | | | | | |

Repeat per load: U1 boot/TX, 3V3 peripherals, servo travel/hold, coil, qualified pump start/run, fault/reset and allowed combined case. Record firmware/track, instruments, ambient, duration, verified operating range and lockout. **Gate P5:** unloaded trim plus qualified rail/load/thermal/headroom, ADC and power sequence, not just buck LED.

---

## Phase 6 | Verification and controlled first power-on

### 6.1 Pre-flight checklist
“Smoke test” means initial supervised energization with NO smoke. Actual pack absent, USB absent, power OFF, pump unplugged, no water near electronics.
- [ ] Correct track and source nets, AC G8/G9 unresolved means capped ends; AGPT direct active-HIGH verified. 
- [ ] All module silk and polarity, meter mode, ESD and isolation checked; no debris or shorts, capacitors discharged, D1 correct orientation, 3V3-only soil/buzzer, star and insulated unused lugs.
- [ ] Mechanical dry fit, hardware screw depths, motion area, probe head/wire loop, no pinch; submerged pump located externally; cable sealed port/unused plugged, dry terminal joints.
- [ ] Approved rail/current limit/temperature test plan, reachable emergency switch; supervisor checks all nets. AC fuse/PTC and pack/switch documentation, AGPT integral protection open means bench-only. 
- [ ] No automatic activation with pump until all electrical, logic, mechanical and overflow/timeout gates passed.

### 6.2 Diagnostic sequence of LEDs, buzzer and electrical behavior
| Stage | Only after preflight and OFF between additions | Expected diagnostic / if not |
|---|---|---|
| A regulator only | Verified source, no load, DMM OUT | 5.00V AGPT, AC 5.00–5.05V. LED if fitted only indicates presence; OFF wrong rail. |
| B U1 | Add U1 (USB disconnected) | 3V3 stable, normal boot/reset log, dashboard heartbeat. LED if fitted; no invented GPIO LED. If fail OFF, check rails/boot. |
| C sensing and buzzer | Add qualified 3V3 modules/divider | Soil PWR if fitted, OUT comparator-dependent not calibrated firmware threshold; buzzer silent healthy boot/reset; AO/BAT validated. If fail OFF, isolate. |
| D servo | Add verified 5V branch and PWM, guarded mechanism | Safe retract if supply healthy, no jitter/collision, measured rail minima. OFF on jam/reset. |
| E relay no motor | Verified IN only, isolated contacts | Released on boot/reset, commanded test LED/click and dry COM/NO contact test. No energized continuity. Reject unsafe polarity/input. |
| F pump submerged | All pump/relay/power/mech gates passed first | Bounded test from current-limited supply, observable flow, stop on OFF. If unexpectedly running, master OFF immediately, check NC or welded relay. |
| G combined | Actual permitted track conditions, thermal/load and noise | No abnormal heat, droop, reset, leak, or interference. OFF on any fault. |
| H battery | Only documented protection/DC switch/harness and prior test approval; remove bench/USB; switch OFF to connect | Supervised same sequence; no battery use if open safety gates. |

Buzzer alarm test is not a success startup beep. Normal watering silent. Relay LED does not prove contacts; power LED not correct voltage; sensor OUT LED not calibrated target. Record command and directly observed evidence separately.

### 6.3 Four-step logic with independent safety scheduler (P2 §4 and P4)
Four hours = 14,400,000ms. Use unsigned millis elapsed subtraction; one due slot at a time; non-blocking independent sampling/actuator/safety/buzzer/log/network ticks. No delay(), blocking servo sweeps, wait-for-buzzer or reconnect loops; Wi-Fi loss cannot inhibit local shutdown. Thresholds/timings all [REQUIRES MEASUREMENT]. AGPT CRITICAL < START ≤ TARGET. Determine threshold and valid detection from real calibrated soil, dose/time, minimum significant rise above measured noise, arrival/soak, independent hard maximum. Don't invent numerical constants or firmware changes.

**AC mapping (P2):**
| Step | Action and decision |
|---|---|
| 1 | IDLE_WAIT four-hour due → BATT_CHECK healthy → SERVO_DIP timed ramp, pump OFF |
| 2 | SETTLE_READ median validated AO → SERVO_RETRACT, detach only when verified safe → DECIDE |
| 3 | Dry below approved threshold → bounded PUMP_ON; stop after pulse or fault/hard cap; never travel while ON |
| 4 | PUMP_SOAK OFF, re-dip/read/retract; first remeasurement at/above target stops further pulses; repeat only within approved retry/time; return wait or fault |

AC target measured at re-check, not continuous in-water feedback. Critical alarm after retry-limit breach per P2. Keep pulse duration, soak time, retries, runtime and exact angles TBD.

**AGPT mapping (P4):**
| Step | Action and decision |
|---|---|
| 1 | Boot/wait (cold boot fresh 4h timer, skip missed slots), battery/interlocks healthy then dip; pump OFF |
| 2 | Settle and read in-soil ADC; adequate leaves K1 OFF and retracts; below START and safe energizes |
| 3 | Water and monitor while probe HELD in soil; no servo travel; first valid filtered reading ≥TARGET releases K1 immediately |
| 4 | Stop first, retract only if safe, then log; invalid/no-rise/runtime/lockout release K1 and hold fault, require healthy evidence/acknowledgement |

### 6.4 Alarm and fault tests (no hazardous injection)
| Fault | Pattern | AC | AGPT |
|---|---|---|---|
| Healthy boot/routine watering | Silent | No alarm | No alarm |
| Critical dry | 2 short | Critical breach after retries | Valid M below CRITICAL, water if safe |
| No rise/timeout | 1 long + 2 short | Inferred empty tank, bounded pulse retry/cap | No calibrated rise or max runtime; stop/latch |
| Circuit/sensor fault | 4 short | Invalid/pinned/noisy/ambiguous, inhibit | Invalid/ambiguous, stop/inhibit |
| Low battery | 5 short | Warning/lockout candidates 6.8/6.4V | Same candidates, priority lockout, inhibit both actuators |

P4 suggests 100ms short, 500ms long [CALC/design], gaps/AC exact timings open. AGPT priority battery lockout > sensor/circuit > no-rise > critical; log all. GPIO27 HIGH silent, LOW ON for qualified module. Serial and Wi-Fi include timestamp, fault code, cause, calibrated values, validity, reset reason, pump COMMAND (not physical flow) and stale status. No level sensor: do not report proven empty tank. 
1. Pump unplugged first, power OFF before fault fixture changes. Use reviewed calibrated test inputs/real soils to verify dry start and already-moist skip. Temporary authorized test-time abstraction can accelerate schedule testing, not production change; restore production 4h and record override.
2. Critical dry test with valid readings; verify two short tones and safe state. Fault ADC cases with safe disconnected/simulated condition, never deliberate 5V GPIO injection/rail short; four short, inhibit. If overlap with dry legitimate, no unattended mode.
3. No-rise logic simulated first; then supervised submerged pump, divert discharge safely into container, keep sufficient water and bounded time. Never dry-run. Verify stop/latch plus 1 long+2 short, distinguish nozzle blockage/no-rise not actual tank diagnosis.
4. Low battery substituted bench supply sweep, initially motor unplugged; log warn/lockout/recovery and 5 short, no actual battery over-discharge or BMS trip. At lockout stop relay first and inhibit motion; no rearming around threshold.
5. Reset EN/power loss/firmware restart, Wi-Fi outage with pump disconnected first; ensure relay physically released. If passed, supervised bounded submerged run and reset, ready master OFF. Check stuck contact risk; if motor continues after command OFF, master cut. Test simultaneous faults and priority. Verify actual sensor-to-release latency under load and nonblocking scheduler rollover with software time abstraction.
6. Restore production settings; verify selected track, no diagnostic override. Review measured water dose allowable, response threshold and hard cap; no unattended release with any unknown.

### 6.5 Troubleshooting branches (isolate before touching)
| Symptom | De-energized check | Instrumented follow-up; safe response |
|---|---|---|
| No power | Switch, fuse if AC, connector, polarity | Measure switched node/IN/OUT with bench source; do not bypass fuse |
| IN okay / wrong OUT | IN/OUT labels, shorts, trimmer | Unloaded trim at 7.4V then loads; no overtrim |
| Resets when motor/servo starts | Star, loose socket, current path, bind | Scope 5V/3V3 minima and Vin sag; review source/headroom; keep brownout detector |
| Servo no motion/jitter | Pigtail / linkage / GPIO18 | Verify PWM and safe pulses, 3.3V recognition, supply; no hard-stop force |
| AO pinned/noisy | AO vs DO, 3V3, probe, bias and pin | Meter AO, ADC calibration/range, Wi-Fi noise/fault overlap; inhibit |
| Battery reading clipped | Divider/polarity/ground | Meter vs ADC sweep, check sequencing, mark invalid; no ratio change |
| Relay click but no flow | COM/NO, diode and branch fuse if AC | Isolated contact test, actual motor voltage and separately submerged run |
| Pump ON at boot/won't stop | Master OFF immediately, isolate motor | Contact weld/NC, relay IN/bias/polarity/reset; reject incompatible design |
| Buzzer constant or absent | 3V3, I/O, pull-up, type | LOW/HIGH/open test, actual current, active/passive; isolate if incompatible |
| No rise or reduced flow | Tank level (visually), hose, probe position | Measure dose/head and response, safe submerged pump; no blind runtime increase |
| Hot joint/water nearby | Cut power safely and isolate pack | Dry/repair and requalify, no live handling or leak test on energized boards |

### 6.6 Acceptance ledger (unfilled measurements intentionally)
| Gate | Evidence | Status |
|---|---|---|
| R1 | Select actual AC or AGPT build with exact approved revision | OPEN; both documented only |
| R2 | Pack model/protection/charger, DC switch/harness rating, AC fuse/PTC values | OPEN; battery prohibited |
| R3 | AC G8/G9 final choice or AGPT safe active-HIGH interface/reset; no injection | OPEN; motor unplugged |
| R4 | Printed fit/rim, 100° actual full-sweep clearance, coupling tolerances, cable/slack | REQUIRES MEASUREMENT |
| R5 | ADC divider calibrated, fault fingerprints, safe powered-off behavior | REQUIRES MEASUREMENT |
| R6 | No-load/loaded regulation, peaks, scope sag/ripple, actual temperatures, cutoff | REQUIRES MEASUREMENT |
| R7 | Submerged pump rating, diode/contact protection, flow/head and no ingress/siphon | REQUIRES MEASUREMENT |
| R8 | Thresholds/timings/dose, all fault tests, reset and local shutdown | OPEN + REQUIRES MEASUREMENT |
| R9 | Reviewer signatures, revisioned schematic, calibration sheets, environmental test | OPEN; no unattended release |

Test record template: ID___ date___ technician___ checker___ track___ drawing revision___ specimen ID/photo___ firmware version___ instrument/range___ source setting and actual rail___ load/ambient/time___ measured result___ PASS/FAIL/OPEN___ corrective action___ retest___ approval___.

For 3D Prototype Lab, display each phase with safety gate before switching visuals, both unmodified original pictorials separately, pins by silk and net membership, actual P7 coordinates with documented axis conversion if viewer Y-up, blank measured values until entered, no physical hardware flashing from digital prototype. No new components or dimensions are asserted; this is a traceable engineering foundation, not release documentation or test certification.
