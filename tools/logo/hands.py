# Blender 5.x: original "AI meets human" logo render (chrome robot hand + human hand, index fingers almost touching).
# Run: blender -b --factory-startup -P hands2.py -- <out.png> [samples]
import bpy, math, sys
from mathutils import Vector, Matrix

argv = sys.argv[sys.argv.index("--") + 1:]
OUT = argv[0]
SAMPLES = int(argv[1]) if len(argv) > 1 else 128
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

# ---------------- materials ----------------
def mat(name, color, rough=.4, metal=0., coat=0., sss=0., emit=None, estr=0., aniso=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if coat: b.inputs["Coat Weight"].default_value = coat
    if aniso: b.inputs["Anisotropic"].default_value = aniso
    if sss:
        b.inputs["Subsurface Weight"].default_value = sss
        b.inputs["Subsurface Radius"].default_value = (1.0, .45, .28)
        b.inputs["Subsurface Scale"].default_value = .06
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1)
        b.inputs["Emission Strength"].default_value = estr
    return m

def skin_detail(m):
    nt = m.node_tree; n = nt.nodes
    tex = n.new("ShaderNodeTexNoise"); tex.inputs["Scale"].default_value = 420; tex.inputs["Detail"].default_value = 10
    bump = n.new("ShaderNodeBump"); bump.inputs["Strength"].default_value = .14; bump.inputs["Distance"].default_value = .002
    nt.links.new(tex.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], n["Principled BSDF"].inputs["Normal"])

SKIN   = mat("skin", (.52, .29, .17), rough=.5, sss=.2); skin_detail(SKIN)
NAIL   = mat("nail", (.78, .53, .45), rough=.3, coat=.25)
CHROME = mat("chrome", (.93, .93, .95), rough=.06, metal=1.)
SATIN  = mat("satin", (.80, .81, .84), rough=.22, metal=1.)
DARK   = mat("dark", (.03, .032, .036), rough=.35, metal=1.)
RED    = mat("red", (.62, .02, .03), rough=.28, metal=.4, coat=.8)
GLOW   = mat("glow", (1., .8, .45), emit=(1., .8, .4), estr=6.)

def obj_mat(o, m):
    o.data.materials.clear(); o.data.materials.append(m); return o
def smooth(o):
    for p in o.data.polygons: p.use_smooth = True
    return o

def chain(start, dirs, lens):
    pts = [Vector(start)]
    for d, L in zip(dirs, lens):
        pts.append(pts[-1] + Vector(d).normalized() * L)
    return pts
def ang(a, sx=-1):  # x-z plane direction; sx=-1 points to -x (human), +1 to +x (robot); a<0 = down
    return (sx * math.cos(math.radians(a)), 0, math.sin(math.radians(a)))

# ================= HUMAN HAND (right side, points to -x, palm down, fingers relaxed) =================
blobs = []
def blob(p, r, s=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=10, radius=r, location=p)
    o = bpy.context.object; o.scale = s; blobs.append(o); return o
def tube(points, radii, step=.3, s=(1, 1, 1)):
    for (a, ra), (b, rb) in zip(zip(points, radii), zip(points[1:], radii[1:])):
        a, b = Vector(a), Vector(b); L = (b - a).length
        n = max(2, int(L / (min(ra, rb) * step)))
        for i in range(n + 1):
            t = i / n; blob(a.lerp(b, t), ra + (rb - ra) * t, s)

H = {
 "index":  (chain((1.08, 0, .02),     [ang(-3), ang(-7), ang(-11)],    [.41, .26, .21]), [.092, .084, .076, .064]),
 "middle": (chain((1.10, .175, 0),    [ang(-34), ang(-66), ang(-92)], [.40, .25, .19]), [.090, .083, .075, .064]),
 "ring":   (chain((1.16, .335, -.01), [ang(-42), ang(-76), ang(-100)], [.37, .23, .18]), [.085, .078, .071, .060]),
 "pinky":  (chain((1.25, .475, -.03), [ang(-50), ang(-84), ang(-106)], [.30, .19, .15]), [.074, .067, .061, .052]),
 "thumb":  (chain((1.55, -.08, -.04), [(-.85, -.30, -.24), (-.93, -.10, -.22), (-.95, .03, -.16)], [.30, .24, .19]), [.115, .098, .086, .07]),
}
for k, (pts, rad) in H.items():
    tube(pts, rad)
    if k != "thumb": blob(pts[0] + Vector((0, 0, .03)), rad[0] * 1.08)   # knuckle
blob((1.48, .22, -.01), 1, (.46, .34, .13))
blob((1.25, .22, .00), 1, (.24, .32, .12))
blob((1.62, .05, -.08), 1, (.30, .16, .12))                               # thumb muscle
tube([(1.80, .2, -.02), (2.3, .2, -.02), (3.8, .2, -.02)], [.20, .23, .29], step=.35, s=(1, 1.15, .82))
# tendons on the back of the hand
for y in (.02, .18, .33):
    tube([(1.18, y, .09), (1.75, .2 + (y - .2) * .4, .075)], [.022, .018], step=.5)

bpy.ops.object.select_all(action="DESELECT")
for o in blobs: o.select_set(True)
bpy.context.view_layer.objects.active = blobs[0]
bpy.ops.object.join(); hand = bpy.context.object; hand.name = "human"
bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
rm = hand.modifiers.new("remesh", "REMESH"); rm.mode = "VOXEL"; rm.voxel_size = .009
sm = hand.modifiers.new("smooth", "SMOOTH"); sm.factor = 1.0; sm.iterations = 22
hand.modifiers.new("sub", "SUBSURF").levels = 1
smooth(obj_mat(hand, SKIN))

def nail(pts, rad, up=(0, 0, 1), frac=.62):
    a, b = pts[-2], pts[-1]; d = (b - a).normalized()
    p = a.lerp(b, frac) + Vector(up).normalized() * rad[-1] * .80
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=12, radius=1, location=p)
    o = bpy.context.object; o.scale = ((b - a).length * .42, rad[-1] * .78, rad[-1] * .22)
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = Vector((1, 0, 0)).rotation_difference(d)
    smooth(obj_mat(o, NAIL))
nail(*H["index"])
nail(*H["thumb"], up=(0, -.8, .6))

# ================= ROBOT HAND (left side, points to +x, chrome shells, red joints, wrist dropped) =================
robot = []
def keep(o): robot.append(o); return o

def shell(a, b, r, m=CHROME, tip=False, gap=.022):
    """Rounded chrome phalanx shell between joints a and b."""
    a, b = Vector(a), Vector(b); d = (b - a); L = d.length; d.normalize()
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=1, location=a + d * L / 2)
    o = bpy.context.object
    half = (L - gap) / 2 + (r * .3 if tip else 0)
    o.scale = (r * .92, r * .98, r * 1.0)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    hcyl = max(0., half - r * .92)
    for v in o.data.vertices:   # stretch the sphere into a capsule, slightly tapered toward the fingertip
        sgn = 1 if v.co.x > 0 else -1
        v.co.x += sgn * hcyl
        t = (v.co.x / half + 1) / 2
        v.co.y *= 1.04 - .1 * t; v.co.z *= 1.04 - .1 * t
    if tip:
        o.location = a + d * (L / 2 + r * .15)
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = Vector((1, 0, 0)).rotation_difference(d)
    return keep(smooth(obj_mat(o, m)))

def cyl(p, r, depth, axis=(0, 1, 0), m=RED, verts=32, bevel=.2):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=depth, location=p)
    o = bpy.context.object
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = Vector((0, 0, 1)).rotation_difference(Vector(axis))
    bv = o.modifiers.new("bevel", "BEVEL"); bv.width = min(r, depth) * bevel; bv.segments = 3
    return keep(smooth(obj_mat(o, m)))

def wire(points, r=.012, m=RED):
    bpy.ops.curve.primitive_nurbs_path_add(location=(0, 0, 0))
    cv = bpy.context.object; sp = cv.data.splines[0]
    sp.points.add(max(0, len(points) - len(sp.points)))
    for i, p in enumerate(points): sp.points[i].co = (*p, 1)
    for p in sp.points[len(points):]: p.co = (*points[-1], 1)
    sp.use_endpoint_u = True; sp.order_u = 3
    cv.data.bevel_depth = r; cv.data.bevel_resolution = 4; cv.data.materials.append(m)
    return keep(cv)

S = 1  # robot points to +x
R = {
 "index":  (chain((-1.08, 0, .02),     [ang(-6, S), ang(-12, S), ang(-18, S)],  [.41, .27, .21]), [.088, .080, .072, .060]),
 "middle": (chain((-1.10, .175, 0),    [ang(-24, S), ang(-40, S), ang(-58, S)], [.42, .28, .21]), [.086, .079, .071, .060]),
 "ring":   (chain((-1.16, .335, -.01), [ang(-32, S), ang(-52, S), ang(-70, S)], [.39, .26, .20]), [.082, .075, .068, .057]),
 "pinky":  (chain((-1.25, .475, -.03), [ang(-42, S), ang(-62, S), ang(-80, S)], [.31, .21, .17]), [.070, .064, .058, .050]),
 "thumb":  (chain((-1.55, -.08, -.04), [(.78, -.35, -.42), (.80, -.12, -.55), (.70, .02, -.70)], [.30, .24, .19]), [.11, .095, .084, .068]),
}
for k, (P, rad) in R.items():
    for i, (a, b) in enumerate(zip(P, P[1:])):
        shell(a, b, rad[i], tip=(i == len(P) - 2))
        cyl(a, rad[i] * .62, rad[i] * 1.7, m=DARK)                     # joint axle
        cyl(a, rad[i] * .70, rad[i] * .9, m=RED)                       # red joint ring
    # red tendon wire along the top of each finger
    top = [tuple(p + Vector((0, 0, rad[min(i, 3)] * 1.02))) for i, p in enumerate(P[:-1])]
    if k in ("index", "middle"): wire(top, r=.009)

# palm: chrome back plate over a dark mechanism, satin side plates, screws, red wires
def ell(c, s, m):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=1, location=c)
    o = bpy.context.object; o.scale = s; return keep(smooth(obj_mat(o, m)))
ell((-1.47, .22, -.03), (.44, .33, .10), DARK)
ell((-1.45, .22, .015), (.42, .31, .09), CHROME)
ell((-1.70, .0, -.06), (.24, .12, .10), SATIN)                            # thumb base
for x, y in ((-1.28, .04), (-1.28, .40), (-1.62, .06), (-1.62, .38)):
    cyl((x, y, .10), .018, .02, axis=(0, 0, 1), m=DARK, verts=16)
wire([(-1.95, .10, .06), (-1.70, .12, .12), (-1.40, .02, .12), (-1.12, .0, .10)], r=.013)
wire([(-1.95, .30, .06), (-1.65, .32, .12), (-1.35, .36, .11), (-1.18, .34, .09)], r=.013)

# wrist: dark ball joint with red collar
ell((-1.93, .2, -.02), (.17, .2, .17), DARK)
bpy.ops.mesh.primitive_torus_add(major_radius=.2, minor_radius=.03, location=(-1.98, .2, -.02), rotation=(0, math.pi / 2, 0))
keep(smooth(obj_mat(bpy.context.object, RED)))

# pivot the whole robot hand down at the wrist, then move it so the index tip sits at the target
pivot = Vector((-1.95, .2, -.02))
bpy.ops.object.empty_add(location=pivot); hp = bpy.context.object
for o in robot:
    o.parent = hp; o.matrix_parent_inverse = hp.matrix_world.inverted()
pitch = math.radians(9)
hp.rotation_euler = (0, pitch, 0)
P = R["index"][0]; tip = P[-1] + (P[-1] - P[-2]).normalized() * R["index"][1][-1]
rot = Matrix.Rotation(pitch, 3, "Y")
tip_w = pivot + rot @ (tip - pivot)
target = Vector((-.15, 0, -.06))
hp.location = pivot + (target - tip_w)
shift = target - tip_w

# forearm (not pivoted): chrome tube with red framed panel, dark cuff and wires
fa = pivot + shift
cyl(fa + Vector((-.12, 0, 0)), .19, .14, axis=(1, 0, 0), m=DARK)
cyl(fa + Vector((-.55, 0, .01)), .26, .72, axis=(1, 0, 0), m=CHROME, verts=64, bevel=.35)
cyl(fa + Vector((-1.25, 0, .02)), .29, .62, axis=(1, 0, 0), m=SATIN, verts=64, bevel=.3)
cyl(fa + Vector((-.92, 0, .015)), .27, .05, axis=(1, 0, 0), m=RED)
bpy.ops.curve.primitive_bezier_circle_add(radius=1, location=fa + Vector((-.55, -.258, .0)), rotation=(math.pi / 2, 0, 0))
fr = bpy.context.object; fr.scale = (.2, .1, 1); fr.data.bevel_depth = .012; fr.data.materials.append(RED)
wire([tuple(fa + Vector((-.9, -.12, -.24))), tuple(fa + Vector((-.5, -.2, -.24))), tuple(fa + Vector((-.15, -.1, -.16)))], r=.014)

# spark light in the gap
bpy.ops.object.light_add(type="POINT", location=(0, -.02, -.05))
L = bpy.context.object.data; L.energy = 5; L.color = (1., .85, .5); L.shadow_soft_size = .03

# ---------------- slight 3/4 tilt ----------------
bpy.ops.object.empty_add(location=(0, 0, 0)); root = bpy.context.object
for o in sc.objects:
    if o is not root and o.parent is None and o.type != "LIGHT": o.parent = root
root.rotation_euler = (math.radians(12), 0, 0)

# ---------------- studio light: bright sky for chrome reflections, key, rim ----------------
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
nt = world.node_tree; n = nt.nodes
tc = n.new("ShaderNodeTexCoord"); sep = n.new("ShaderNodeSeparateXYZ"); ramp = n.new("ShaderNodeValToRGB")
nt.links.new(tc.outputs["Generated"], sep.inputs[0]); nt.links.new(sep.outputs["Z"], ramp.inputs["Fac"])
ramp.color_ramp.elements[0].position = .0; ramp.color_ramp.elements[0].color = (.015, .015, .018, 1)
ramp.color_ramp.elements[1].position = .55; ramp.color_ramp.elements[1].color = (.9, .92, .95, 1)
e = ramp.color_ramp.elements.new(.12); e.color = (.12, .12, .13, 1)
nt.links.new(ramp.outputs["Color"], n["Background"].inputs["Color"])
n["Background"].inputs["Strength"].default_value = .9
# big white studio panels: seen in chrome reflections, invisible to the camera
EMI = mat("softbox", (1, 1, 1), emit=(1, 1, 1), estr=2.5)
for loc, rot, sz in (((0, -2.5, 3.0), (math.radians(-40), 0, 0), (9, 2.2)), ((0, 3.0, 2.4), (math.radians(50), 0, 0), (9, 1.6)),
                     ((0, -3.2, -2.2), (math.radians(-125), 0, 0), (9, 1.4)), ((-5, -1, .5), (0, math.radians(-80), 0), (3, 3))):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc, rotation=rot); pl = bpy.context.object
    pl.scale = (*sz, 1); obj_mat(pl, EMI); pl.visible_camera = False; pl.visible_shadow = False

def area(loc, energy, size, color=(1, 1, 1), shape="RECTANGLE", sy=None):
    bpy.ops.object.light_add(type="AREA", location=loc); o = bpy.context.object
    o.data.energy = energy; o.data.shape = shape; o.data.size = size; o.data.size_y = sy or size; o.data.color = color
    o.rotation_mode = "QUATERNION"; o.rotation_quaternion = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat("-Z", "Y")
area((0.4, -3.0, 3.6), 700, 6, sy=1.2)                    # long soft key strip (nice chrome highlight)
area((-.3, 3.4, 1.8), 700, 3, (1., .86, .7))              # warm rim from behind
area((0, -3.6, -1.8), 120, 6, sy=1.0)                     # low fill strip

bpy.ops.object.camera_add(location=(0, -12, 0), rotation=(math.pi / 2, 0, 0))
cam = bpy.context.object; sc.camera = cam
cam.data.type = "ORTHO"; cam.data.ortho_scale = 5.6
sc.render.engine = "CYCLES"; sc.cycles.samples = SAMPLES; sc.cycles.use_denoising = True
sc.render.resolution_x = 2100; sc.render.resolution_y = 750
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - Medium High Contrast"
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print("RENDERED", OUT)
