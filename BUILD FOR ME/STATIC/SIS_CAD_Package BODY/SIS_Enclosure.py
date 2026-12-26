#!/usr/bin/env python3
"""SIS planter-rim case | millimetres, Z up | Python 3.11/3.12 + CadQuery 2.7.

Run: python SIS_Enclosure.py --out build
Optional: pip install trimesh manifold3d   then use --mesh-check.
Everything up to 'Primitives' is the design table. Change a dimension or
datum, rerun, and check the new fit report. Never infer a pump rating from fit.
The shell, lid and SolidWorks feature programs share the same operations.
"""

from pathlib import Path
from itertools import combinations
from math import ceil, sqrt
import json, argparse
import cadquery as cq

# ----- Design table. Origin at rear-left-bottom bounds of the main tray.
# +X right (tank), +Y toward plant, +Z up. Values in mm.
T = 2.5  # floor, side walls and lid skin
STAND = 4.0  # board underside above local floor
FIT = 1.0  # perimeter of PCB guides
BAT_PLAY = 1.5  # per side
LIP_GAP, LIP_W, LIP_H = 0.30, 1.6, 2.6
CORNER = 2.5  # plan chamfer on outside vertical edges
RIM_GAP, HOOK_DROP, HOOK_W, HOOK_T = 25.0, 22.0, 14.0, 5.0
HOOK_CENTRES = (57.0, 90.0)
DROP = HOOK_DROP + 14.0  # height of the over-rim underside
BEND = 13.0  # allowance above tallest wing device
PCB = 1.6

# Envelope lengths, widths, heights are in installed order.
BAT = (66.5, 38.0, 19.0)
BUCK = (43.0, 21.0, 14.0)
ESP = (28.0, 55.0, 12.0)  # length along Y, USB toward -Y
RELAY = (41.0, 17.5, 16.6)
CMP = (30.0, 16.0, 7.0)
BUZZ = (31.0, 12.5, 11.1)  # PCB + 9.5 can
SG = (22.2, 22.5, 11.8)  # bare case, +Y is now the spline direction
EAR_X, EAR_SPAN, EAR_D, EAR_C = 13.3, 31.0, 2.5, 4.25
BOSS_OD, BOSS_L, SPLINE_OD, SPLINE_L = 11.8, 4.0, 4.8, 4.5
SHAFT_OFFSET = 5.0
PUMP_L, PUMP_D, MOTOR_D = 45.0, 24.0, 23.0
HEAD_L, OUT_OFFSET, FOOT = 16.6, 17.3, (25.0, 5.0, 12.0)
NOZZLE, IN_REACH, OUT_REACH = 7.5, 5.0, 21.0
HOSE_OD = 9.0  # straight free hose, check stretched end separately
BAY_GAP, HEAT_GAP, RELAY_GAP = 7.0, 11.5, 12.0
PORT_RUN = 10.0  # head face to right wall inside
LEAD_RUN = 12.0  # relay terminal to right wall inside
POST_OD, PILOT, PILOT_DEPTH = 6.0, 1.9, 3.6
SERVO_PILOT, SERVO_DRILL = 1.55, 4.4
# Snap section, four independent fingers plus shallow continuous locator.
FINGER_W, FINGER_T, FLEX, RIB, DETENT = 12.0, 1.25, 11.0, 1.0, 0.4
# ----- Calculated datums. Positions of flat boards are minimum XY corners.
BAY_X, BAY_Y = BAT[0] + 2 * BAT_PLAY, BAT[1] + 2 * BAT_PLAY
BAT_X, BAT_Y = T + BAT_PLAY, T + BAT_PLAY
BUCK_X, BUCK_Y = 9.0, BAT_Y + BAT[1] + BAT_PLAY + HEAT_GAP
ESP_X, ESP_Y = T + BAY_X + BAY_GAP, T + 6.5
REL_X, REL_Y = ESP_X + ESP[0] + RELAY_GAP, ESP_Y
L = ceil(REL_X + RELAY[0] + LEAD_RUN + T)
D = ceil(max(BUCK_Y + BUCK[1] + 6.0 + T, ESP_Y + ESP[1] + 12.0 + T))
ARM = ceil(ESP_X + ESP[0] - 2.0)
ARM_RUN = max(RIM_GAP + 44.0, 69.0)
F = D + ARM_RUN
H = ceil(DROP + T + STAND + max(SG[2], BUZZ[2]) + BEND + 5.0)
TOP = H + T
DECK = DROP + T
BOARD_Z, WING_Z = T + STAND, DECK + STAND
ESP_Z = T + 18.1 + 10.9  # pins and 14 mm female sockets, plus bend room
CMP_X, CMP_Y = 25.0, D + 15.0
BUZ_X, BUZ_Y = ARM - 52.0, F - 24.0
SG_X, SG_Y, SG_Z = 27.0, F - T - 0.5 - SG[1] / 2, WING_Z + SG[2] / 2
PX, PY, PZ = L - T - PORT_RUN - PUMP_L / 2, D - T - OUT_REACH - 4.5, DROP + 16.0
DIV_X, DIV_Y = ESP_X + ESP[0] + 3.0, REL_Y + RELAY[1] + 7.5
DIV_H = H - 9.0
SADDLE_FIT, SADDLE_W = 0.4, 5.0
# Shaft and ports use the OUTSIDE face as the coordinate reference.
SWITCH = (0.0, BUCK_Y + 7.0, H - 19.0)  # X-normal
SWITCH_D, SWITCH_RESERVE = 20.0, 32.0
INLET, OUTLET = (L, PY, PZ), (PX + OUT_OFFSET, D, PZ)
INLET_D, OUTLET_D = 10.0, 10.0
SHAFT = (SG_X + SHAFT_OFFSET, F, SG_Z)
SHAFT_D = BOSS_OD + 2 * FIT
SLOT = (SG_X + 22.0, F, SG_Z + 10.0)
SLOT_W, SLOT_H = 5.0, 3.0
# Offsets on the buck are right-handed, board local +Z (viewer) maps
# to case -Y. The comparator and buzzer output headers point to +X.
BUCK_HOLES = [
    (BUCK_X + BUCK[0] / 2 + dx, BUCK_Y + BUCK[1] / 2 - dz) for dx, dz in ((-14.0, -7.0), (14.0, 7.0))
]
COMP_HOLE = (CMP_X + CMP[0] / 2 + 4.5, CMP_Y + CMP[1] / 2)
BUZZ_HOLE = (BUZ_X + BUZZ[0] / 2 + 0.3, BUZ_Y + BUZZ[1] / 2)
EAR_FACE = SG_Y + EAR_C + EAR_D / 2
EAR_HOLES = [(SG_X + dx, EAR_FACE, SG_Z) for dx in (-EAR_X, EAR_X)]
# (clip centre, wall outer Y, inward Y sign)
SNAPS = [(32.0, 0.0, 1), (L - 32.0, 0.0, 1), (ARM - 21.0, F, -1), (L - 32.0, D, -1)]
PROBE_LENGTH, PROBE_WIDTH, PROBE_T = 60.0, 20.0, 1.6
PROBE_HEAD_OFFSET, PROBE_FACE = 6.0, 9.0  # inner face forward of arm front
OUTLET_EXTENSION = 180.0  # routing illustration, not a cut length
# Secondary construction parameters. All values are local to the feature.
# These can be tuned without redrawing sketches.
PACK_STOP_T, PACK_STOP_H, PACK_END_LENGTH, PACK_SIDE_LENGTH = 2.0, 13.0, 12.0, 14.0
GUIDE_THICK, FENCE_THICK, ESP_RAIL_HEIGHT = 1.6, 2.0, 3.0
HEAD_SADDLE_OFFSET, BACK_SADDLE_OFFSET = 0.65, -17.0
HEAD_SADDLE_REAR, HEAD_SADDLE_FRONT = 15.0, 15.0
BACK_SADDLE_REAR, BACK_SADDLE_FRONT = 9.8, 14.5
HEAD_SEAT_X = PX + PUMP_L / 2 - HEAD_L + HEAD_SADDLE_OFFSET
REAR_SEAT_X = PX + BACK_SADDLE_OFFSET
SEAT_Y, SEAT_Z = PY, PZ + SADDLE_FIT
CLEAT_WIDTH, CLEAT_TOP = 4.0, 6.0
INSTALL_SHIFT = 9.5
EPS = 0.1  # cutter overshoot, never an added clearance


# ----- Primitives. Plane UV for normal X,Y,Z is YZ,XZ,XY respectively.
def block(x, y, z, a, b, c):
    assert min(a, b, c) > 0, (x, y, z, a, b, c)
    return cq.Solid.makeBox(a, b, c, (x, y, z))


def cylinder(axis, lo, hi, u, v, d):
    center = [(lo, u, v), (u, lo, v), (u, v, lo)][axis]
    return cq.Solid.makeCylinder(d / 2, hi - lo, center, [(1, 0, 0), (0, 1, 0), (0, 0, 1)][axis])


def prism(axis, lo, hi, pts):
    vec = [(hi - lo, 0, 0), (0, hi - lo, 0), (0, 0, hi - lo)][axis]
    pts3 = [[(lo, u, v), (u, lo, v), (u, v, lo)][axis] for u, v in pts]
    return cq.Solid.extrudeLinear(cq.Wire.makePolygon(pts3, close=True), [], vec)


def rect(x, y, a, b):
    return [(x, y), (x + a, y), (x + a, y + b), (x, y + b)]


def plan(i=0.0, arm=True):
    """Offsets at the reentrant bend are square. Outside corners are mitred."""
    c = max(0.0, CORNER - (sqrt(2) - 1) * i)
    p = [(i + c, i), (L - i - c, i), (L - i, i + c), (L - i, D - i - c), (L - i - c, D - i)]
    if arm:
        p += [
            (ARM - i, D - i),
            (ARM - i, F - i - c),
            (ARM - i - c, F - i),
            (i + c, F - i),
            (i, F - i - c),
        ]
    else:
        p += [(i + c, D - i), (i, D - i - c)]
    p += [(i, i + c)]
    return [a for j, a in enumerate(p) if a != p[j - 1]]


class Part:
    """Ordered, named, editable features. Kept as simple extrusions for VBA."""

    def __init__(self, name):
        self.name, self.s, self.ops = name, None, []

    def op(self, name, axis, lo, hi, profile, cut=False, d=0.0):
        assert hi > lo
        tool = cylinder(axis, lo, hi, *profile, d) if d else prism(axis, lo, hi, profile)
        old = self.s
        self.s = tool if old is None else (old.cut(tool) if cut else old.fuse(tool)).clean()
        if len(self.s.Solids()) != 1 or not self.s.isValid():
            raise ValueError("Invalid or disconnected feature: " + name)
        self.s = self.s.Solids()[0]
        if old is not None and abs(old.Volume() - self.s.Volume()) < 1e-6:
            raise ValueError("Feature misses target: " + name)
        self.ops.append((name, axis, lo, hi, profile, cut, d, self.s.Volume()))

    def pad(self, name, x, y, z, a, b, c, cut=False):
        self.op(name, 2, z, z + c, rect(x, y, a, b), cut)

    def hole(self, name, axis, lo, hi, u, v, d):
        self.op(name, axis, lo, hi, (u, v), True, d)


def make_parts():
    b, l = Part("Tray"), Part("Cover")
    b.op("Outside leg", 2, 0, DROP, plan(0, False))
    b.op("Rim bridge", 2, DROP, H, plan())
    b.op("Lower cavity", 2, T, DECK + EPS, plan(T, False), True)
    b.op("Upper cavity", 2, DECK, H + EPS, plan(T), True)
    # The open-bottom channel is outside the shell. No mounting penetrations.
    for x in HOOK_CENTRES:
        y = D + RIM_GAP
        b.op(
            "Rim return",
            0,
            x - HOOK_W / 2,
            x + HOOK_W / 2,
            [
                (y, DROP),
                (y, DROP - HOOK_DROP + 1),
                (y + 1, DROP - HOOK_DROP),
                (y + HOOK_T - 1, DROP - HOOK_DROP),
                (y + HOOK_T, DROP - HOOK_DROP + 1),
                (y + HOOK_T, DROP - 4),
                (y + HOOK_T + 4, DROP),
            ],
        )
    l.op("Lid skin", 2, H, TOP, plan())
    lip = T + LIP_GAP
    l.op("Lip stock", 2, H - LIP_H, H, plan(lip))
    l.op("Lip centre", 2, H - LIP_H - EPS, H, plan(lip + LIP_W), True)
    for x, y, sgn in SNAPS:
        # Wall remains T throughout. Catch ribs project inward at the seam.
        def yz(points):
            return [(y + sgn * (T + u), H - v) for u, v in points]

        b.op(
            "Internal keeper",
            0,
            x - FINGER_W / 2 - 1,
            x + FINGER_W / 2 + 1,
            yz([(0, 3.2), (RIB, 4.4), (RIB, FLEX - 1.4), (0, FLEX - 0.4)]),
        )
        a = RIB + LIP_GAP
        l.op(
            "Flex latch",
            0,
            x - FINGER_W / 2,
            x + FINGER_W / 2,
            yz(
                [
                    (a, 0),
                    (a, FLEX - 1.4),
                    (RIB - DETENT, FLEX + 0.1),
                    (a, FLEX + 1.5),
                    (a + FINGER_T, FLEX + 1.5),
                    (a + FINGER_T, 0),
                ]
            ),
        )
    # Five shell penetrations only.
    b.hole("Left rocker", 0, -EPS, T + EPS, *SWITCH[1:], SWITCH_D)
    b.hole("Axial intake", 0, L - T - EPS, L + EPS, *INLET[1:], INLET_D)
    b.hole("Forward outlet", 1, D - T - EPS, D + EPS, OUTLET[0], OUTLET[2], OUTLET_D)
    b.pad(
        "Probe cable",
        SLOT[0] - SLOT_W / 2,
        F - T - EPS,
        SLOT[2] - SLOT_H / 2,
        SLOT_W,
        T + 2 * EPS,
        SLOT_H,
        True,
    )
    # Battery bay: rear and left wall already exist. Leave finger and lead gaps.
    for y in (T + 1, T + BAY_Y - PACK_END_LENGTH - 1):
        b.pad("Pack end stop", T + BAY_X, y, T, PACK_STOP_T, PACK_END_LENGTH, PACK_STOP_H)
    for x in (T + 2, T + BAY_X - PACK_SIDE_LENGTH - 2):
        b.pad("Pack side stop", x, T + BAY_Y, T, PACK_SIDE_LENGTH, PACK_STOP_T, PACK_STOP_H)
    # Four pilots stop in the posts. No drilled shell or USB window.
    for name, x, y, z in [("Buck", x, y, BOARD_Z) for x, y in BUCK_HOLES] + [
        ("Comparator", *COMP_HOLE, WING_Z),
        ("Buzzer", *BUZZ_HOLE, WING_Z),
    ]:
        b.op(name + " pedestal", 2, z - STAND, z, (x, y), False, POST_OD)
        b.hole(name + " pilot", 2, z - PILOT_DEPTH, z + EPS, x, y, PILOT)
    for name, x, y, dims, z in [
        ("Comparator", CMP_X, CMP_Y, CMP, WING_Z),
        ("Buzzer", BUZ_X, BUZ_Y, BUZZ, WING_Z),
    ]:
        # Low corner pads stop rocking, two rails resist turning.
        for dx in (2.0, dims[0] - 5.0):
            b.pad(name + " rest", x + dx, y + 1, z - STAND, 3, 2.2, STAND)
        for dy in (-FIT - GUIDE_THICK, dims[1] + FIT):
            b.pad(name + " guide", x + 8, y + dy, z - STAND, 13, GUIDE_THICK, STAND + 2.4)
    # Two tall shelves support the board between the header rows.
    x, y = ESP_X, ESP_Y
    for dy in (1.8, ESP[1] - 5.8):
        b.pad("ESP bridge", x + 6, y + dy, T, ESP[0] - 12, 4, ESP_Z - T)
    for dx in (-FIT - FENCE_THICK, ESP[0] + FIT):
        for dy in (3.0, ESP[1] - 11.0):
            b.pad("ESP side fence", x + dx, y + dy, T, FENCE_THICK, 8, ESP_Z - T + ESP_RAIL_HEIGHT)
    for dy in (-FIT - FENCE_THICK, ESP[1] + FIT):
        for dx in (4.0, ESP[0] - 8.0):
            b.pad("ESP end stop", x + dx, y + dy, T, 4, FENCE_THICK, ESP_Z - T + 2.8)
    # Relay rails carry only the edges, keeping the solder side off the floor.
    x, y = REL_X, REL_Y
    for dy, side in [(0, -FIT - GUIDE_THICK), (RELAY[1] - 1.6, RELAY[1] + FIT)]:
        b.pad("Relay shelf", x + 2, y + dy, T, RELAY[0] - 4, 1.6, STAND)
        b.pad("Relay guide", x + 3, y + side, T, RELAY[0] - 6, GUIDE_THICK, STAND + 3)
    for dx in (-FIT - GUIDE_THICK, RELAY[0] + FIT):
        b.pad("Relay toe", x + dx, y + 4, T, GUIDE_THICK, RELAY[1] - 8, STAND + 1.5)
    # Isolate pump footprint. Route two motor wires over divider below cover.
    b.pad("Bay web", DIV_X, DIV_Y, T, T, D - T - DIV_Y, DIV_H - T)
    b.pad("Bay sill", DIV_X + T, DIV_Y, T, L - DIV_X - 2 * T, T, DIV_H - T)
    # Pump rotated so the stock top stub faces +Y. Foot points toward -Y.
    # Relieved yoke around the head, narrower rear seat leaves skid clearance.
    for x, r, w1, w2 in [
        (HEAD_SEAT_X, PUMP_D / 2, HEAD_SADDLE_REAR, HEAD_SADDLE_FRONT),
        (REAR_SEAT_X, MOTOR_D / 2, BACK_SADDLE_REAR, BACK_SADDLE_FRONT),
    ]:
        b.pad("Pump saddle", x, PY - w1, T, SADDLE_W, w1 + w2, PZ - T)
        b.hole("Saddle seat", 0, x - EPS, x + SADDLE_W + EPS, SEAT_Y, SEAT_Z, 2 * (r + SADDLE_FIT))
    # Servo flange pads with blind rear-entry pilots and a flat bed.
    b.pad("Servo plinth", SG_X - SG[0] / 2 + 1, SG_Y - SG[1] / 2, DECK, SG[0] - 2, SG[1] - FIT, STAND)
    for x, y, z in EAR_HOLES:
        b.pad("Servo cleat", x - CLEAT_WIDTH / 2, y, DECK, CLEAT_WIDTH, F - T - y, z + CLEAT_TOP - DECK)
        b.hole("Servo screw pilot", 1, y - EPS, y + SERVO_DRILL, x, z, SERVO_PILOT)
    # Continue the bore into the adjacent shoulder for full gauge clearance.
    b.hole("Servo boss", 1, F - T - FIT, F + EPS, SHAFT[0], SHAFT[2], SHAFT_D)
    return b, l


# ----- Collision proxies. Sub-envelopes within one purchased assembly may
# overlap. A compound, rather than its bounding box, preserves holes for pins.
def group(*ss):
    return cq.Compound.makeCompound(list(ss))


def installed():
    x, y = ESP_X, ESP_Y
    e = [block(x, y, ESP_Z, *ESP), block(x + ESP[0] / 2 - 3.75, y - 1.0, ESP_Z + PCB, 7.5, 1, 2.6)]
    # Allow fitted 14 mm female sockets on both 19-position rows.
    for dx in (-12.7, 12.7):
        e.append(
            block(x + ESP[0] / 2 + dx - 1.27, y + ESP[1] / 2 - 24.13, ESP_Z - 16.5, 2.54, 48.26, 16.5)
        )
    x, y = SG_X, SG_Y
    a = y + SG[1] / 2
    servo = group(
        block(x - SG[0] / 2, y - SG[1] / 2, SG_Z - SG[2] / 2, *SG),
        block(x - EAR_SPAN / 2, EAR_FACE - EAR_D, SG_Z - SG[2] / 2, EAR_SPAN, EAR_D, SG[2]),
        cylinder(1, a, a + BOSS_L, SHAFT[0], SG_Z, BOSS_OD),
        cylinder(1, a + BOSS_L, a + BOSS_L + SPLINE_L, SHAFT[0], SG_Z, SPLINE_OD),
        block(x - SG[0] / 2 - 3.0, y - 4.0, SG_Z - 1.5, 3, 2, 3),
    )
    x, y, z = PX, PY, PZ
    front = x + PUMP_L / 2
    p = group(
        cylinder(0, front - HEAD_L, front, y, z, PUMP_D),
        cylinder(0, x - PUMP_L / 2, front - HEAD_L, y, z, MOTOR_D),
        cylinder(0, front, front + IN_REACH, y, z, NOZZLE),
        cylinder(1, y + PUMP_D / 2, y + OUT_REACH, OUTLET[0], z, NOZZLE),
        block(x - 8.5 - FOOT[0] / 2, y - 13.2 - FOOT[1] / 2, z - FOOT[2] / 2, *FOOT),
        cylinder(0, x - PUMP_L / 2 - 2, x - PUMP_L / 2, y + 4, z, 3.0),
    )
    _, y, z = SWITCH
    sw = group(
        cylinder(0, -5.5, 0, y, z, 23.0),
        cylinder(0, 0, 14.8, y, z, 17.8),
        block(14.8, y - 8, z - 3, 9.4, 16, 6),
        block(T, y - 11, z - 2, 10.5, 22, 4),
    )
    x, y = CMP_X, CMP_Y + CMP[1] / 2
    c = group(
        block(x, CMP_Y, WING_Z, *CMP),
        block(x - 18, y - 2.54, WING_Z + PCB, 18, 5.08, 3),
        block(x + CMP[0], y - 5.08, WING_Z + PCB, 18, 10.16, 3),
    )
    return {
        "Battery": block(BAT_X, BAT_Y, T, *BAT),
        "Buck": block(BUCK_X, BUCK_Y, BOARD_Z, BUCK[0] + 1, BUCK[1], BUCK[2]),
        "ESP32": group(*e),
        "Relay": group(
            block(REL_X, REL_Y, BOARD_Z, *RELAY),
            block(REL_X + 1.5, REL_Y + 4.94, BOARD_Z + RELAY[2], 3, 7.62, 3),
        ),
        "HW103": c,
        "Buzzer": group(
            block(BUZ_X, BUZ_Y, WING_Z, *BUZZ),
            block(BUZ_X + BUZZ[0], BUZ_Y + 2.6, WING_Z + PCB, 15, 7.62, 3),
        ),
        "SG90": servo,
        "Pump": p,
        "Rocker": sw,
        "Inlet hose": cylinder(0, front + IN_REACH, L + 10.0, PY, PZ, HOSE_OD),
        "Outlet hose": cylinder(1, PY + OUT_REACH, D + OUTLET_EXTENSION, OUTLET[0], PZ, HOSE_OD),
    }


def schedule():
    rows = [
        ("KCD1-5", "X", SWITCH, SWITCH_D, T),
        ("Intake", "X", INLET, INLET_D, T),
        ("Delivery", "Y", OUTLET, OUTLET_D, T),
        ("SG90 boss", "Y", SHAFT, SHAFT_D, T),
        ("Two leads", "Y", SLOT, [SLOT_W, SLOT_H], T),
    ]
    for a, p, z in [
        ("LM2596", BUCK_HOLES, BOARD_Z),
        ("HW103", [COMP_HOLE], WING_Z),
        ("MH-FMD", [BUZZ_HOLE], WING_Z),
    ]:
        for x, y in p:
            rows.append((a, "-Z", (x, y, z), PILOT, PILOT_DEPTH))
    for pt in EAR_HOLES:
        rows.append(("SG90 cleat", "+Y", pt, SERVO_PILOT, SERVO_DRILL))
    return [
        dict(
            feature=n,
            axis=a,
            centre_mm=list(map(lambda k: round(k, 5), p)),
            diameter_or_wh_mm=d,
            depth_mm=depth,
        )
        for n, a, p, d, depth in rows
    ]


def verify(b, l, parts):
    """Exact B-rep common volumes. Zero-area contact with a seat is allowed."""
    log = {}

    def test(tag, u, v):
        # Boolean on separate solids to avoid double-counted compound faces.
        aa, bb = u.BoundingBox(), v.BoundingBox()
        if any(
            getattr(aa, k + "max") < getattr(bb, k + "min") - 1e-7
            or getattr(bb, k + "max") < getattr(aa, k + "min") - 1e-7
            for k in "xyz"
        ):
            log[tag] = 0.0
            return
        vol = sum(abs(s.intersect(t).Volume()) for s in u.Solids() for t in v.Solids())
        log[tag] = round(vol, 8)
        if vol > 1e-5:
            print("INTERFERENCE", tag, vol, flush=True)

    objs = {"Body": b.s, "Lid": l.s, **parts}
    for (n, s), (m, t) in combinations(objs.items(), 2):
        test(n + " / " + m, s, t)
    count = len(log)

    def path(name, solid, exclude):
        for n, s in objs.items():
            if n not in exclude:
                test(name + " / " + n, solid, s)

    # Unplug leads before lifting. Include the optional +1.25 mm wrap seam.
    path("Battery lift", block(BAT_X, BAT_Y, T, BAT[0] + 1.25, BAT[1], TOP + 20), ("Lid", "Battery"))
    path(
        "Rocker reserve",
        block(T, SWITCH[1] - 11.0, SWITCH[2] - 10.0, SWITCH_RESERVE, 22.0, 20.0),
        ("Rocker",),
    )
    # Servo installation: drop the case behind the boss, then slide forward.
    sy = SG_Y - SG[1] / 2 - INSTALL_SHIFT
    path(
        "Servo drop",
        group(
            block(SG_X - SG[0] / 2, sy, WING_Z, SG[0], SG[1], 50),
            block(SG_X - EAR_SPAN / 2, EAR_FACE - EAR_D - INSTALL_SHIFT, WING_Z, EAR_SPAN, EAR_D, 50),
            block(
                SHAFT[0] - BOSS_OD / 2, sy + SG[1], SG_Z - BOSS_OD / 2, BOSS_OD, BOSS_L + SPLINE_L, 50
            ),
        ),
        ("SG90", "Lid"),
    )
    path(
        "Servo slide",
        group(
            block(SG_X - SG[0] / 2, sy, WING_Z, SG[0], SG[1] + INSTALL_SHIFT, SG[2]),
            block(
                SG_X - EAR_SPAN / 2,
                EAR_FACE - EAR_D - INSTALL_SHIFT,
                WING_Z,
                EAR_SPAN,
                EAR_D + INSTALL_SHIFT,
                SG[2],
            ),
            cylinder(1, sy + SG[1], F + 5.5, SHAFT[0], SG_Z, BOSS_OD),
        ),
        ("SG90", "Lid"),
    )
    # The pump is lowered without any hose attached. An extrusion above
    # each cylindrical axis plus the seated half bounds the insertion path.
    path(
        "Pump drop",
        group(
            block(PX - PUMP_L / 2, PY - MOTOR_D / 2, PZ, PUMP_L - HEAD_L, MOTOR_D, 50),
            block(PX + PUMP_L / 2 - HEAD_L, PY - PUMP_D / 2, PZ, HEAD_L, PUMP_D, 50),
            block(
                PX - 8.5 - FOOT[0] / 2, PY - 13.2 - FOOT[1] / 2, PZ - FOOT[2] / 2, FOOT[0], FOOT[1], 50
            ),
            block(PX + PUMP_L / 2, PY - NOZZLE / 2, PZ - NOZZLE / 2, IN_REACH, NOZZLE, 50),
            block(
                OUTLET[0] - NOZZLE / 2,
                PY + PUMP_D / 2,
                PZ - NOZZLE / 2,
                NOZZLE,
                OUT_REACH - PUMP_D / 2,
                50,
            ),
        ),
        ("Pump", "Lid", "Inlet hose", "Outlet hose"),
    )
    # A full disk bounds every angle including the 90 degree downward dip.
    # Probe sits outboard of the hub. Its head is displaced along the arm.
    sweep_r = sqrt((PROBE_LENGTH + PROBE_HEAD_OFFSET) ** 2 + (PROBE_WIDTH / 2) ** 2)
    path(
        "Probe rotation",
        cylinder(1, F + PROBE_FACE, F + PROBE_FACE + PROBE_T + 4.0, SHAFT[0], SG_Z, 2 * sweep_r),
        (),
    )
    path("Horn rotation", cylinder(1, F + 4.5, F + PROBE_FACE, SHAFT[0], SG_Z, 40.0), ("SG90",))
    # Space for the insulated star joint, channel above the power board and
    # the local cable pair passing through the small external slot.
    path("Splice reserve", block(38.0, 49.0, 25.0, 32.0, 15.0, 13.0), ())
    path("Pack connector", block(38.0, 46.0, 42.0, 25.0, 11.0, 11.0), ())
    path(
        "Buck adjustment before rocker",
        cylinder(
            2, BOARD_Z + BUCK[2], TOP + 20, BUCK_X + BUCK[0] / 2 + 7.5, BUCK_Y + BUCK[1] / 2 + 6.5, 4.0
        ),
        ("Lid", "Rocker", "Buck"),
    )
    path("Probe leads", block(SLOT[0] - 1.5, F - T - 2.0, SLOT[2] - 0.75, 3.0, T + 4.0, 1.5), ())
    path("Board wireway", block(75.0, 18.0, 46.0, 30.0, 13.0, 13.0), ())
    path("Motor leads", block(DIV_X - 4, DIV_Y + 9, DIV_H + 0.5, 12, 6, 3), ())
    assert PILOT_DEPTH < STAND and EAR_FACE + SERVO_DRILL < F - T - FIT
    assert SWITCH_RESERVE >= 25 and HOSE_OD < min(INLET_D, OUTLET_D)
    assert min(LIP_GAP, FIT, BAT_PLAY) > 0 and STAND + T > PILOT_DEPTH
    # Check the connected wall interval of every aperture using a slightly
    # undersized plug. Check that all pilot floors exist.
    for row in schedule()[:5]:
        x, y, z = row["centre_mm"]
        d = row["diameter_or_wh_mm"]
        if isinstance(d, list):
            plug = block(
                x - d[0] / 2 + 0.01,
                y - T - EPS,
                z - d[1] / 2 + 0.01,
                d[0] - 0.02,
                T + 2 * EPS,
                d[1] - 0.02,
            )
        elif row["axis"] == "X":
            lo = 0 if x == 0 else x - T
            plug = cylinder(0, lo - EPS, lo + T + EPS, y, z, d - 0.02)
        else:
            plug = cylinder(1, y - T - EPS, y + EPS, x, z, d - 0.02)
        test("Clear opening / " + row["feature"], plug, b.s)
    for row in schedule()[5:]:
        x, y, z = row["centre_mm"]
        if row["axis"] == "-Z":
            at = (x, y, z - PILOT_DEPTH - 0.1)
        else:
            at = (x, y + SERVO_DRILL + 0.1, z)
        assert b.s.isInside(at), "Open pilot floor"
    assert max(log.values()) < 1e-5, "Update the design table before exporting"
    gross = prism(2, 0, DROP, plan(0, False)).Volume() + prism(2, DROP, TOP, plan()).Volume()
    raw = prism(2, T, DECK, plan(T, False)).Volume() + prism(2, DECK, H, plan(T)).Volume()
    hooks = sum(b.ops[j][7] - b.ops[j - 1][7] for j, p in enumerate(b.ops) if p[0] == "Rim return")
    # Cavity is capped at the inner wall faces (do not count port bores).
    cavity = prism(2, T, DECK, plan(T, False)).fuse(prism(2, DECK, H, plan(T))).clean()
    free = cavity.cut(b.s).cut(l.s).Volume()
    return dict(
        units="mm",
        size=[L, F, TOP],
        main=[L, D, H],
        arm=[ARM, ARM_RUN, H - DROP],
        lip_clearance=LIP_GAP,
        rim_gap=RIM_GAP,
        hook_drop=HOOK_DROP,
        gross_shell_without_hooks_cm3=round(gross / 1000, 3),
        gross_with_hooks_cm3=round((gross + hooks) / 1000, 3),
        empty_cavity_before_mounts_cm3=round(raw / 1000, 3),
        empty_cavity_after_mounts_cm3=round(free / 1000, 3),
        solid_mm3={p.name: round(p.s.Volume(), 5) for p in (b, l)},
        openings=schedule(),
        installed_pair_count=count,
        all_checks=len(log),
        common_mm3=log,
        shaft_to_outlet_dx=round(OUTLET[0] - SHAFT[0], 4),
        probe_sweep_radius=round(sweep_r, 4),
        limits="Nominal only. No pot, soil, loose harness, thermal, hydraulic, latch strain or print tolerance simulation.",
    )


def solids_to_file(out, b, l, mesh_check):
    a = cq.Assembly(name="SIS_rim_case")
    a.add(b.s, name="Body", color=cq.Color(0.12, 0.36, 0.30))
    a.add(l.s, name="Lid", color=cq.Color(0.89, 0.84, 0.73))
    path = out / "SIS_Enclosure.step"
    a.export(str(path))
    solids = cq.importers.importStep(str(path)).solids().vals()
    assert len(solids) == 2 and all(x.isValid() for x in solids)
    data = {}
    for p, s in zip(
        sorted([b, l], key=lambda p: p.s.Volume()), sorted(solids, key=lambda s: s.Volume())
    ):
        assert abs(s.Volume() - p.s.Volume()) < 1e-3
        data[p.name] = {"reloaded_STEP_mm3": round(s.Volume(), 5)}
    for p in (b, l):
        sh = p.s if p is b else p.s.rotate((0, 0, 0), (1, 0, 0), 180).translate((0, F, TOP))
        path = out / ("SIS_Body.stl" if p is b else "SIS_Lid.stl")
        sh.exportStl(str(path), tolerance=0.008, angularTolerance=0.075, relative=False)
        if mesh_check:
            import trimesh as tm
            from manifold3d import Manifold, Mesh, Error
            import numpy as np

            m = tm.load_mesh(path, process=True)
            mm = Manifold(
                Mesh(np.asarray(m.vertices, dtype=np.float32), np.asarray(m.faces, dtype=np.uint32))
            )
            assert mm.status() == Error.NoError and m.is_volume and m.body_count == 1
            assert m.is_watertight and m.is_winding_consistent
            assert np.all(np.bincount(m.edges_unique_inverse.reshape(-1)) == 2)
            assert abs(m.volume - p.s.Volume()) / p.s.Volume() < 0.0001
            data[p.name].update(
                watertight=True,
                manifold=True,
                outward=True,
                components=int(m.body_count),
                faces=len(m.faces),
                size=m.extents.round(4).tolist(),
                mesh_mm3=round(float(m.volume), 4),
            )
    return data


# ----- Standalone SolidWorks source. The points are written as VBA literals
# (not strings), so a comma-decimal workstation does not have to parse CSV.
VBA = r"""Option Explicit
' SIS | Run main once in SOLIDWORKS with a default Part template.
' Creates two unsaved parts at their common assembly coordinates.
' Values below are in mm. Set CheckVolumes = False for hand edits.
' For linked changes edit the Python design table and regenerate this file.
Private Const CheckVolumes As Boolean = True
Private appS As Object, doc As Object, skMgr As Object, fm As Object, mu As Object
Private bases(0 To 2) As Object, signs(0 To 2) As Double
Private savedPlanes As Collection
Private stage As String

Public Sub main()
    Dim msg As String
    On Error GoTo failed
    Set appS = Application.SldWorks
    Set mu = appS.GetMathUtility
    BuildTray
    BuildCover
    MsgBox "Body and lid created in two new part windows. Save each as SLDPRT.", vbInformation
    Exit Sub
failed:
    msg = Err.Description
    On Error Resume Next
    skMgr.AddToDB = False
    MsgBox "Stopped at " & stage & vbCrLf & msg, vbExclamation, "SIS enclosure"
End Sub

Private Sub Require(ByVal ok As Boolean, ByVal why As String)
    If Not ok Then Err.Raise vbObjectError + 188, "SIS", why
End Sub

Private Sub StartPart(ByVal opName As String)
    Dim ft As Object, rp As Object, tr As Object, a As Variant, i As Long
    Dim templatePath As String
    stage = opName & " - template"
    templatePath = appS.GetUserPreferenceStringValue(8)
    If Len(templatePath) = 0 Then Err.Raise 5, , "Choose a default part template."
    Set doc = appS.NewDocument(templatePath, 0, 0#, 0#)
    If doc Is Nothing Then Err.Raise 5, , "Set the default part template first."
    Set skMgr = doc.SketchManager
    Set fm = doc.FeatureManager
    Set savedPlanes = New Collection
    For i = 0 To 2
        Set bases(i) = Nothing
    Next i
    Set ft = doc.FirstFeature
    Do While Not ft Is Nothing
        If ft.GetTypeName2 = "RefPlane" Then
            Set rp = ft.GetSpecificFeature2
            Set tr = rp.Transform
            a = tr.ArrayData
            For i = 0 To 2
                If Abs(a(6 + i)) > 0.999999 And Abs(a(9 + i)) < 0.00000001 Then
                    If bases(i) Is Nothing Then
                        Set bases(i) = ft
                        signs(i) = Sgn(a(6 + i))
                    End If
                End If
            Next i
        End If
        Set ft = ft.GetNextFeature
    Loop
    For i = 0 To 2
        If bases(i) Is Nothing Then Err.Raise 5, , "Missing default origin plane."
    Next i
End Sub

Private Function MostRecent(ByVal kind As String) As Object
    Dim f As Object
    Set f = doc.FirstFeature
    Do While Not f Is Nothing
        If f.GetTypeName2 = kind Then Set MostRecent = f
        Set f = f.GetNextFeature
    Loop
End Function

Private Function PlaneAt(ByVal ax As Long, ByVal mm As Double) As Object
    Dim key As String, f As Object, rp As Object, mode As Long, ary As Variant
    If Abs(mm) < 0.000001 Then
        Set PlaneAt = bases(ax)
        Exit Function
    End If
    key = "P" & CStr(ax) & "_" & CStr(CLng(mm * 100000#))
    On Error Resume Next
    Set f = savedPlanes.Item(key)
    On Error GoTo 0
    If f Is Nothing Then
        doc.ClearSelection2 True
        Require bases(ax).Select2(False, 0), "Origin plane selection failed."
        mode = 8
        If mm * signs(ax) < 0 Then mode = 264
        Set rp = fm.InsertRefPlane(mode, Abs(mm) / 1000#, 0, 0#, 0, 0#)
        If rp Is Nothing Then Err.Raise 5, , "Offset plane creation failed."
        ary = rp.Transform.ArrayData
        Require Abs(ary(9 + ax) * 1000# - mm) < 0.0001, "Offset direction mismatch."
        Set f = MostRecent("RefPlane")
        f.Name = "Datum_" & key
        savedPlanes.Add f, key
        doc.ClearSelection2 True
        If f.Select2(False, 0) Then doc.BlankRefGeom
    End If
    Set PlaneAt = f
End Function

Private Function LocalPoint(ByVal tr As Object, ByVal ax As Long, ByVal lo As Double, ByVal u As Double, ByVal v As Double) As Variant
    Dim q(0 To 2) As Double, data As Variant, pt As Object
    q(ax) = lo / 1000#
    If ax = 0 Then
        q(1) = u / 1000#
    Else
        q(0) = u / 1000#
    End If
    If ax = 2 Then
        q(1) = v / 1000#
    Else
        q(2) = v / 1000#
    End If
    data = q
    Set pt = mu.CreatePoint(data)
    Set pt = pt.MultiplyTransform(tr)
    LocalPoint = pt.ArrayData
End Function

' ax 0/1/2 = X/Y/Z. lo and hi are absolute start and end stations.
' dia > 0 uses a centre, otherwise xy contains a closed polygon without repeat.
Private Sub MakeOp(ByVal opName As String, ByVal ax As Long, ByVal lo As Double, ByVal hi As Double, ByVal isCut As Boolean, ByVal dia As Double, ByVal xy As Variant, ByVal target As Double)
    Dim pl As Object, sk As Object, tr As Object, feat As Object, seg As Object
    Dim sf As Object, i As Long, j As Long, a As Variant, b As Variant
    Dim dep As Double, rev As Boolean, solids As Variant, mass As Variant, body As Object
    stage = opName
    Set pl = PlaneAt(ax, lo)
    doc.ClearSelection2 True
    Require pl.Select2(False, 0), "Sketch support selection failed."
    skMgr.InsertSketch True
    Set sk = skMgr.ActiveSketch
    Set tr = sk.ModelToSketchTransform
    a = LocalPoint(tr, ax, lo, 0#, 0#)
    b = LocalPoint(tr, ax, lo + 1#, 0#, 0#)
    Require Abs(a(2)) < 0.0000001, "Sketch datum mismatch."
    rev = (b(2) < a(2))
    skMgr.AddToDB = True
    If dia > 0# Then
        a = LocalPoint(tr, ax, lo, xy(0), xy(1))
        Set seg = skMgr.CreateCircleByRadius(a(0), a(1), 0#, dia / 2000#)
    Else
        For i = 0 To UBound(xy) Step 2
            j = (i + 2) Mod (UBound(xy) + 1)
            a = LocalPoint(tr, ax, lo, xy(i), xy(i + 1))
            b = LocalPoint(tr, ax, lo, xy(j), xy(j + 1))
            Set seg = skMgr.CreateLine(a(0), a(1), 0#, b(0), b(1), 0#)
        Next i
    End If
    skMgr.AddToDB = False
    doc.ClearSelection2 True
    skMgr.InsertSketch True
    Set sf = MostRecent("ProfileFeature")
    doc.ClearSelection2 True
    Require sf.Select2(False, 0), "Could not select sketch."
    dep = (hi - lo) / 1000#
    If isCut Then
        Set feat = fm.FeatureCut4(True, False, Not rev, 0, 0, dep, 0#, _
            False, False, False, False, 0#, 0#, False, False, False, False, _
            False, True, True, False, False, False, 0, 0#, False, False)
    Else
        Set feat = fm.FeatureExtrusion3(True, False, rev, 0, 0, dep, 0#, _
            False, False, False, False, 0#, 0#, False, False, False, False, _
            True, True, True, 0, 0#, False)
    End If
    If feat Is Nothing Then Err.Raise 5, , "Extrusion failed. Check the profile."
    feat.Name = opName
    doc.ClearSelection2 True
    If CheckVolumes Then
        solids = doc.GetBodies2(0, False)
        Require IsArray(solids), "No solid."
        Require UBound(solids) = 0, "Expected one connected solid."
        Set body = solids(0)
        mass = body.GetMassProperties(1#)
        Require Abs(mass(3) * 1000000000# - target) < 0.1, "Volume check failed."
    End If
End Sub

Private Sub FinishPart()
    doc.ForceRebuild3 False
    doc.ShowNamedView2 "*Isometric", 7
    doc.ViewZoomtofit2
End Sub
"""


def write_macro(out, body, lid):
    def v(x):
        return f"{x:.9f}".rstrip("0").rstrip(".") + "#"

    lines = [VBA]
    for p in [body, lid]:
        lines.extend(["Private Sub Build" + p.name + "()", f'    StartPart "{p.name}"'])
        for i, (name, axis, lo, hi, profile, cut, d, vol) in enumerate(p.ops, 1):
            coords = profile if d else [t for uv in profile for t in uv]
            row = ", ".join(v(value) for value in coords)
            lines.append(
                f'    MakeOp "{p.name}_{i:02d}_{name.replace(" ","_")}", '
                f"{axis}, {v(lo)}, {v(hi)}, {cut}, {v(d)}, Array({row}), {v(vol)}"
            )
        lines.extend(["    FinishPart", "End Sub", ""])
    data = "\n".join(lines).replace("\n", "\r\n").encode("ascii")
    for suffix in ("swb", "txt"):
        (out / ("SIS_Build." + suffix)).write_bytes(data)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--out", type=Path, default=Path("build"))
    p.add_argument("--mesh-check", action="store_true", help="also run trimesh + manifold3d")
    args = p.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    body, lid = make_parts()
    hardware = installed()
    report = verify(body, lid, hardware)
    report["reload"] = solids_to_file(args.out, body, lid, args.mesh_check)
    write_macro(args.out, body, lid)
    (args.out / "SIS_Checks.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print("Closed dimensions in mm:", report["size"])
    print(
        "Checks:",
        report["all_checks"],
        "Maximum intersection mm^3:",
        max(report["common_mm3"].values()),
    )
    print("Output:", args.out.resolve())


if __name__ == "__main__":
    main()
