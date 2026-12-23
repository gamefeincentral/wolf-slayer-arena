import bpy, bmesh, math, os
import numpy as np
from PIL import Image, ImageDraw
from mathutils import Vector, Euler, Matrix
from collections import deque

OUT_GLB = "/workspace/wolf-slayer-game/public/assets"
OUT_PRV = "/workspace/wolf-slayer-game/previews"
OUT_TEX = "/workspace/wolf-slayer-game/scripts/tex_enemies"
os.makedirs(OUT_TEX, exist_ok=True)
REF_DIR = "/workspace/assets/refs/cyber_hound"

# ============================================================
# 1. START FROM ORGANIC QUADRUPED WOLF BASE + RESHAPE TO PREDATORY CYBER HOUND STANCE
#    + SCULPTED AERODYNAMIC ARMOR PLATES + PHOTO-PROJECTED CYBER HOUND SKIN!
# ============================================================
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.ops.import_scene.gltf(filepath="/workspace/assets/wolf/wolf.glb")
hound = [o for o in scene.objects if o.type == 'MESH'][0]
hound.name = "CyberHound"
bpy.context.view_layer.objects.active = hound; hound.select_set(True)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

# Remove the organic wolf's fluffy tail (y > 0.44) — Cyber Hound has the iconic long silver cable claw tail!
bm = bmesh.new(); bm.from_mesh(hound.data)
del_f = [f for f in bm.faces if f.calc_center_median().y > 0.44 and abs(f.calc_center_median().x) < 0.10]
bmesh.ops.delete(bm, geom=del_f, context='FACES')

# Reshape organic wolf silhouette into sleek, angular predatory Cyber Hound proportions:
# - Sharper elongated angular canine head & tall swept-back ear fins
# - Powerful arched shoulders & chest, lean armored waist, muscular crouched hindquarters
for v in bm.verts:
    x, y, z = v.co.x, v.co.y, v.co.z
    # Elongate & sharpen ears into tall swept-back stealth ear fins!
    if y < -0.45 and z > 0.88:
        te = min(1.0, (z - 0.88) / 0.16)
        v.co.z += 0.12 * te
        v.co.y += 0.08 * te
        v.co.x *= (1.0 + 0.15 * te)
    # Sharper, sleeker angular wedge head & jaw
    if y < -0.52 and z > 0.62:
        th = min(1.0, (-0.52 - y) / 0.30)
        v.co.y -= 0.04 * th
        v.co.x *= (1.0 - 0.12 * th)
    # Powerful broad mechanical shoulders & deep chest
    if -0.35 < y < 0.05 and z > 0.42:
        w = math.exp(-((y + 0.18) / 0.20) ** 2)
        v.co.x *= (1.22 + 0.16 * w)
        v.co.z += 0.03 * w
    # Muscular armored hips
    if 0.15 < y < 0.45 and z > 0.38:
        w = math.exp(-((y - 0.30) / 0.16) ** 2)
        v.co.x *= (1.18 + 0.12 * w)
    # Wider athletic stance on legs
    if z < 0.46:
        v.co.x += math.copysign(0.035, x)

bm.to_mesh(hound.data); bm.free()
hound.data.materials.clear()

# Give base body clean Smart UVs for photo projection from Nushi's 9 Cyber Hound refs!
for p in hound.data.polygons: p.use_smooth = True
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.uv.smart_project(angle_limit=math.radians(75), island_margin=0.004)
bpy.ops.object.mode_set(mode='OBJECT')

# ============================================================
# 2. FLOOD-FILL PHOTO PROJECTION FROM NUSHI'S CYBER HOUND REFS (5.jpg 3/4, 2.jpg front, 1.jpg side!)
# ============================================================
def flood_bg_mask(arr, lum_thr=0.88, sat_thr=0.06):
    h, w = arr.shape[:2]
    lum = 0.299*arr[:,:,0] + 0.587*arr[:,:,1] + 0.114*arr[:,:,2]
    sat = np.max(arr, axis=2) - np.min(arr, axis=2)
    cand = (lum > lum_thr) & (sat < sat_thr)
    bg = np.zeros((h, w), dtype=bool); q = deque()
    for x in range(w):
        if cand[0, x]: bg[0, x] = True; q.append((0, x))
        if cand[h-1, x]: bg[h-1, x] = True; q.append((h-1, x))
    for y in range(h):
        if cand[y, 0] and not bg[y, 0]: bg[y, 0] = True; q.append((y, 0))
        if cand[y, w-1] and not bg[y, w-1]: bg[y, w-1] = True; q.append((y, w-1))
    while q:
        cy, cx = q.popleft()
        for dy, dx in ((-1,0),(1,0),(0,-1),(0,1)):
            ny, nx = cy + dy, cx + dx
            if 0 <= ny < h and 0 <= nx < w and not bg[ny, nx] and cand[ny, nx]:
                bg[ny, nx] = True; q.append((ny, nx))
    fg = ~bg
    for _ in range(2):
        er = fg.copy()
        for dy, dx in ((-1,0),(1,0),(0,-1),(0,1)): er &= np.roll(np.roll(fg, dy, axis=0), dx, axis=1)
        fg = er
    return fg

def load_ref(path, size=512):
    im = Image.open(path).convert("RGB")
    w0, h0 = im.size; sc0 = min(1.0, 640.0/max(w0,h0))
    im = im.resize((max(32, int(w0*sc0)), max(32, int(h0*sc0))), Image.LANCZOS)
    arr = np.asarray(im, dtype=np.float32)/255.0
    fg = flood_bg_mask(arr)
    ys, xs = np.where(fg)
    crop = arr[max(0,ys.min()-2):min(arr.shape[0],ys.max()+3), max(0,xs.min()-2):min(arr.shape[1],xs.max()+3)]
    mask = fg[max(0,ys.min()-2):min(arr.shape[0],ys.max()+3), max(0,xs.min()-2):min(arr.shape[1],xs.max()+3)]
    ch, cw = crop.shape[:2]; sc = float(size)/max(ch,cw)
    nh, nw = max(32, int(ch*sc)), max(32, int(cw*sc))
    crop = np.asarray(Image.fromarray((crop*255).astype(np.uint8)).resize((nw,nh), Image.LANCZOS), dtype=np.float32)/255.0
    mask = np.asarray(Image.fromarray((mask.astype(np.uint8)*255)).resize((nw,nh), Image.NEAREST)) > 127
    filled = crop.copy(); fm = mask.copy()
    for _ in range(60):
        if fm.all(): break
        inv = ~fm; acc = np.zeros_like(filled); cnt = np.zeros(fm.shape, dtype=np.float32)
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(1,1),(-1,1),(1,-1)]:
            sm = np.roll(np.roll(fm, dy, axis=0), dx, axis=1)
            acc += np.roll(np.roll(filled, dy, axis=0), dx, axis=1) * sm[:,:,None]
            cnt += sm.astype(np.float32)
        u = inv & (cnt > 0); filled[u] = acc[u] / cnt[u, None]; fm[u] = True
    return filled, mask

ref_s, m_s = load_ref(f"{REF_DIR}/5.jpg") # Clean side-ish 3/4 facing LEFT!
ref_f, m_f = load_ref(f"{REF_DIR}/2.jpg") # Clean front!

SZ = 1024
pos_b = np.zeros((SZ,SZ,3), dtype=np.float32); nrm_b = np.zeros((SZ,SZ,3), dtype=np.float32); cov_b = np.zeros((SZ,SZ), dtype=bool)
mesh = hound.data; mesh.calc_loop_triangles(); uv_l = mesh.uv_layers.active.data
vco = np.array([v.co for v in mesh.vertices], dtype=np.float32)
vno = np.array([v.normal for v in mesh.vertices], dtype=np.float32)
vmin, vmax = vco.min(axis=0), vco.max(axis=0); vspan = np.maximum(vmax - vmin, 1e-5)

for tri in mesh.loop_triangles:
    li0, li1, li2 = tri.loops[0], tri.loops[1], tri.loops[2]
    vi0, vi1, vi2 = tri.vertices[0], tri.vertices[1], tri.vertices[2]
    u0, v0 = uv_l[li0].uv.x*(SZ-1), (1.0-uv_l[li0].uv.y)*(SZ-1)
    u1, v1 = uv_l[li1].uv.x*(SZ-1), (1.0-uv_l[li1].uv.y)*(SZ-1)
    u2, v2 = uv_l[li2].uv.x*(SZ-1), (1.0-uv_l[li2].uv.y)*(SZ-1)
    x0, x1 = max(0, int(math.floor(min(u0,u1,u2)))), min(SZ-1, int(math.ceil(max(u0,u1,u2))))
    y0, y1 = max(0, int(math.floor(min(v0,v1,v2)))), min(SZ-1, int(math.ceil(max(v0,v1,v2))))
    if x1 < x0 or y1 < y0: continue
    den = (v1-v2)*(u0-u2) + (u2-u1)*(v0-v2)
    if abs(den) < 1e-7: continue
    invd = 1.0/den
    gx, gy = np.meshgrid(np.arange(x0, x1+1, dtype=np.float32)+0.5, np.arange(y0, y1+1, dtype=np.float32)+0.5)
    w0 = ((v1-v2)*(gx-u2) + (u2-u1)*(gy-v2))*invd
    w1 = ((v2-v0)*(gx-u2) + (u0-u2)*(gy-v2))*invd
    w2 = 1.0 - w0 - w1
    ins = (w0>=-0.002)&(w1>=-0.002)&(w2>=-0.002)
    if not ins.any(): continue
    cov_b[y0:y1+1, x0:x1+1][ins] = True
    pos_b[y0:y1+1, x0:x1+1][ins] = w0[ins,None]*vco[vi0] + w1[ins,None]*vco[vi1] + w2[ins,None]*vco[vi2]
    nrm_b[y0:y1+1, x0:x1+1][ins] = w0[ins,None]*vno[vi0] + w1[ins,None]*vno[vi1] + w2[ins,None]*vno[vi2]

def samp(img, u, v):
    h, w = img.shape[:2]
    return img[np.clip((v*(h-1)).astype(np.int32), 0, h-1), np.clip((u*(w-1)).astype(np.int32), 0, w-1)]

P = pos_b[cov_b]; N = nrm_b[cov_b]; N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-6)
nx = (P[:,0] - vmin[0]) / vspan[0]
ny = (P[:,1] - vmin[1]) / vspan[1]
nz = (P[:,2] - vmin[2]) / vspan[2]

cs = samp(ref_s, np.clip(ny * 0.88 + 0.04, 0, 1), 1.0 - nz)
ms = samp(m_s,   np.clip(ny * 0.88 + 0.04, 0, 1), 1.0 - nz).astype(np.float32)
cf = samp(ref_f, nx, 1.0 - nz)
mf = samp(m_f,   nx, 1.0 - nz).astype(np.float32)

ws = (np.abs(N[:,0])**1.8 + 0.25) * (0.15 + 0.85*ms)
wf = (np.maximum(0.0, -N[:,1])**2.0) * 1.4 * (0.15 + 0.85*mf)
col = (cs*ws[:,None] + cf*wf[:,None]) / (ws + wf + 1e-6)[:, None]

# Ensure rich stealth black armor contrast & warm gold/amber ribbed belly!
is_belly = (P[:,1] > -0.38) & (P[:,1] < 0.16) & (P[:,2] < 0.56) & (P[:,2] > 0.34) & (np.abs(P[:,0]) < 0.16) & (N[:,2] < 0.1)
rib = 0.78 + 0.22 * np.sin(P[is_belly, 1] * 95.0)
col[is_belly] = np.stack([0.62*rib, 0.42*rib, 0.08*rib], axis=-1)
# Prevent any white bg bleed on armor -> deep gunmetal black
lum = 0.299*col[:,0] + 0.587*col[:,1] + 0.114*col[:,2]
too_bright = (~is_belly) & (lum > 0.55)
col[too_bright] = np.array([0.07, 0.075, 0.085], dtype=np.float32)
col = np.power(np.clip(col, 0, 1), 1.25)

alb = np.zeros((SZ,SZ,3), dtype=np.float32); alb[cov_b] = col
fm = cov_b.copy()
for _ in range(8):
    inv = ~fm; acc = np.zeros_like(alb); cnt = np.zeros(fm.shape, dtype=np.float32)
    for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
        sm = np.roll(np.roll(fm, dy, axis=0), dx, axis=1)
        acc += np.roll(np.roll(alb, dy, axis=0), dx, axis=1) * sm[:,:,None]
        cnt += sm.astype(np.float32)
    u = inv & (cnt > 0); alb[u] = acc[u] / cnt[u, None]; fm[u] = True

alb_path = f"{OUT_TEX}/cyber_hound_albedo.png"
Image.fromarray((np.clip(alb,0,1)*255).astype(np.uint8)).save(alb_path)

mat_skin = bpy.data.materials.new("CyberHoundArmorSkin"); mat_skin.use_nodes = True
nt = mat_skin.node_tree; nt.nodes.clear()
out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
bsdf.inputs['Roughness'].default_value = 0.28; bsdf.inputs['Metallic'].default_value = 0.68
img = bpy.data.images.load(alb_path); img.colorspace_settings.name = 'sRGB'; img.pack()
ta = nt.nodes.new('ShaderNodeTexImage'); ta.image = img
bmp = nt.nodes.new('ShaderNodeBump'); bmp.inputs['Strength'].default_value = 0.30
nt.links.new(ta.outputs['Color'], bsdf.inputs['Base Color'])
nt.links.new(ta.outputs['Color'], bmp.inputs['Height'])
nt.links.new(bmp.outputs['Normal'], bsdf.inputs['Normal'])
nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
hound.data.materials.append(mat_skin)

# ============================================================
# 3. ADD SLEEK SCULPTED MECHANICAL HARDWARE:
#    - Glowing Red Optical Eyes + Silver Fangs
#    - Dorsal Blade Spikes, Circular Silver Shoulder Discs, Triple Hip Missile Pods
#    - Serrated Leg Combat Blades, 3-Clawed Silver Paws, Long Curving Silver Cable Tail + 3-Prong Claw!
# ============================================================
def make_mat(name, col, rough=0.25, metal=0.80, emit=None, em_str=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1.0)
    b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1.0); b.inputs["Emission Strength"].default_value = em_str
    return m

m_blk  = make_mat("CH_PlateBlack",  (0.035, 0.038, 0.044), 0.22, 0.78)
m_sil  = make_mat("CH_Steel",       (0.68, 0.72, 0.77),    0.18, 0.94)
m_red  = make_mat("CH_RedOptical",  (0.85, 0.01, 0.01),    0.08, 0.10, emit=(1.0, 0.01, 0.01), em_str=1.6)
m_pod  = make_mat("CH_MissilePod",  (0.07, 0.072, 0.08),   0.38, 0.65)

bm_hw = bmesh.new()
def add_blade(c, length, width, thick, rot, mat_idx):
    m = Matrix.Translation(Vector(c)) @ Euler(rot, 'XYZ').to_matrix().to_4x4()
    pts = [(-thick,0,0),(thick,0,0),(0,length,0),(0,0,width),(0,length*0.65,width*0.75)]
    vs = [bm_hw.verts.new(m @ Vector(p)) for p in pts]
    for f_i in [(0,2,3),(1,3,2),(0,3,4),(1,4,3),(2,4,3),(0,1,2)]:
        try:
            f = bm_hw.faces.new([vs[i] for i in f_i]); f.material_index = mat_idx
        except: pass

def add_cyl(c, r1, r2, d, rot=(0,0,0), segs=16, mat_idx=1):
    m = Matrix.Translation(Vector(c)) @ Euler(rot, 'XYZ').to_matrix().to_4x4()
    r = bmesh.ops.create_cone(bm_hw, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=d, matrix=m)
    for v in r['verts']:
        for f in v.link_faces: f.material_index = mat_idx

def add_tube(pts, rad, segs=14, mat_idx=1, rad_end=None):
    prev = None
    r_end = rad if rad_end is None else rad_end
    prev_s1 = None
    for idx, p in enumerate(pts):
        p = Vector(p)
        frac = idx / max(1, len(pts) - 1)
        r = rad * (1.0 - frac) + r_end * frac
        t = (Vector(pts[min(len(pts)-1,idx+1)]) - Vector(pts[max(0,idx-1)])).normalized()
        if prev_s1 is None:
            ref = Vector((1,0,0)) if abs(t.x) < 0.9 else Vector((0,0,1))
            s1 = (ref - t * ref.dot(t)).normalized()
        else:
            s1 = (prev_s1 - t * prev_s1.dot(t)).normalized()
        prev_s1 = s1
        s2 = t.cross(s1).normalized()
        ring = [bm_hw.verts.new(p + s1*(math.cos(i/segs*math.pi*2)*r) + s2*(math.sin(i/segs*math.pi*2)*r)) for i in range(segs)]
        if prev:
            for i in range(segs):
                ni = (i+1)%segs; f = bm_hw.faces.new([prev[i], prev[ni], ring[ni], ring[i]]); f.material_index = mat_idx
        prev = ring

# Glowing Red Eyes + Silver Teeth along jaw
for s in (-1, 1):
    m_e = Matrix.Translation(Vector((s*0.044, -0.71, 0.822))) @ Euler((-0.18, s*0.30, -s*0.25),'XYZ').to_matrix().to_4x4() @ Matrix.Diagonal((0.011, 0.024, 0.005, 1))
    r = bmesh.ops.create_uvsphere(bm_hw, u_segments=12, v_segments=8, radius=1.0, matrix=m_e)
    for v in r['verts']:
        for f in v.link_faces: f.material_index = 2
    for ty in (-0.82, -0.78, -0.74, -0.70):
        add_cyl((s*0.042, ty, 0.748), 0.006, 0.001, 0.022, (math.pi,0,0), 6, 1)

# Sleek Dorsal Blade Spikes along neck & spine
for sy, sz, ln in [(-0.50, 0.85, 0.13), (-0.42, 0.82, 0.14), (-0.34, 0.79, 0.13), (0.04, 0.77, 0.12), (0.18, 0.76, 0.12), (0.30, 0.74, 0.11)]:
    add_blade((0, sy, sz), ln, 0.065, 0.010, (-0.35, 0, 0), 0)

# Circular Silver Shoulder Discs + Triple Hip Missile Pods + Serrated Leg Blades + 3-Clawed Silver Paws!
for s in (-1, 1):
    add_cyl((s*0.185, -0.18, 0.60), 0.054, 0.054, 0.032, (0, math.pi/2, 0), 20, 3)
    # Triple Missile Pods on Hips!
    for mi in range(3):
        add_cyl((s*0.21, 0.30 + mi*0.028, 0.64 + mi*0.032), 0.016, 0.016, 0.14, (0.82, 0, s*0.18), 12, 3)
        add_cyl((s*0.225, 0.365 + mi*0.028, 0.70 + mi*0.032), 0.013, 0.006, 0.065, (0.82, 0, s*0.18), 12, 1)
    # Serrated Combat Blades on Front & Rear Legs!
    add_blade((s*0.165, -0.17, 0.24), 0.20, 0.034, 0.008, (-0.38, 0, 0), 1)
    add_blade((s*0.165,  0.35, 0.28), 0.20, 0.034, 0.008, ( 0.45, 0, 0), 1)
    # 3 Silver Claws on all 4 feet!
    for fx, fy in [(s*0.140, -0.24), (s*0.145, 0.36)]:
        for cx in (-0.026, 0.0, 0.026):
            add_cyl((fx + cx, fy - 0.075, 0.026), 0.012, 0.002, 0.095, (1.42, 0, 0), 8, 1)

# Smooth Long Sweeping Metallic Silver Cable Tail + 3-Prong Mechanical Claw (Cubic Bezier S-Loop matching Nushi Ref!)
def cubic_bez(p0, p1, p2, p3, u):
    mu = 1.0 - u
    return (p0 * (mu**3) + p1 * (3 * mu**2 * u) + p2 * (3 * mu * u**2) + p3 * (u**3))

# First half: out from rump, dipping & sweeping far back into a high rear arch
p0 = Vector((0.0, 0.43, 0.64))
p1 = Vector((0.0, 0.85, 0.52))
p2 = Vector((0.0, 1.18, 0.72))
p3 = Vector((0.0, 1.02, 1.08))
# Second half: curving smoothly forward over the back to a menacing poised claw
q1 = Vector((0.0, 0.88, 1.30))
q2 = Vector((0.0, 0.48, 1.24))
q3 = Vector((0.0, 0.16, 1.14))

t_pts = []
for i in range(18):
    t_pts.append(cubic_bez(p0, p1, p2, p3, i / 17.0))
for i in range(1, 18):
    t_pts.append(cubic_bez(p3, q1, q2, q3, i / 17.0))

# Thicker, darker brushed-chrome metallic silver cable (never a thin white wire!)
m_sil.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (0.48, 0.52, 0.58, 1.0)
m_sil.node_tree.nodes["Principled BSDF"].inputs["Roughness"].default_value = 0.22
m_sil.node_tree.nodes["Principled BSDF"].inputs["Metallic"].default_value = 0.92

add_tube(t_pts, rad=0.025, segs=14, mat_idx=1, rad_end=0.017)
# Segmented dark armor collar rings along the silver cable for mechanical realism
for idx in range(2, len(t_pts)-2, 4):
    c_pt = t_pts[idx]
    t_dir = (t_pts[idx+1] - t_pts[idx-1]).normalized()
    q_rot = t_dir.to_track_quat('Z', 'Y').to_euler()
    add_cyl(c_pt, 0.027, 0.027, 0.016, (q_rot.x, q_rot.y, q_rot.z), 12, 3)

tip = t_pts[-1]
tip_dir = (t_pts[-1] - t_pts[-2]).normalized()
q_tip = tip_dir.to_track_quat('Z', 'Y').to_euler()
# Claw housing cuff
add_cyl(tip + tip_dir * 0.03, 0.026, 0.022, 0.075, (q_tip.x, q_tip.y, q_tip.z), 12, 3)
# 3 curved silver mechanical claw prongs flaring forward
up_t = Vector((1, 0, 0))
side_t = tip_dir.cross(up_t).normalized()
for ang in (0.0, 2.094, 4.188):
    rad_v = up_t * math.cos(ang) + side_t * math.sin(ang)
    c0 = tip + tip_dir * 0.05 + rad_v * 0.016
    c1 = tip + tip_dir * 0.12 + rad_v * 0.055
    c2 = tip + tip_dir * 0.20 + rad_v * 0.068
    c3 = tip + tip_dir * 0.26 + rad_v * 0.028
    add_tube([c0, c1, c2, c3], rad=0.0085, segs=8, mat_idx=1, rad_end=0.0025)

hw_m = bpy.data.meshes.new("CH_HW"); bm_hw.to_mesh(hw_m); bm_hw.free()
hw_o = bpy.data.objects.new("CH_HW", hw_m); scene.collection.objects.link(hw_o)
for p in hw_o.data.polygons: p.use_smooth = True
for m in [m_blk, m_sil, m_red, m_pod]: hw_o.data.materials.append(m)

bpy.ops.object.select_all(action='DESELECT')
hound.select_set(True); hw_o.select_set(True); bpy.context.view_layer.objects.active = hound
bpy.ops.object.join()

# ============================================================
# 4. RIG & ANIMATE (Idle, Run, Attack, Hit, Death)
# ============================================================
bpy.ops.object.armature_add(enter_editmode=True, location=(0,0,0))
arm_obj = bpy.context.active_object; arm_obj.name = "CyberHoundRig"; arm = arm_obj.data
for b in list(arm.edit_bones): arm.edit_bones.remove(b)
def ab(n, h, t, p=None, d=True):
    b = arm.edit_bones.new(n); b.head = Vector(h); b.tail = Vector(t); b.use_deform = d
    if p: b.parent = arm.edit_bones[p]
    return b

ab("Root",  (0, 0.05, 0.60), (0, -0.05, 0.60), None, False)
ab("Spine", (0, 0.34, 0.60), (0, -0.05, 0.60), "Root")
ab("Chest", (0, -0.05, 0.60), (0, -0.36, 0.66), "Spine")
ab("Neck",  (0, -0.36, 0.66), (0, -0.58, 0.78), "Chest")
ab("Head",  (0, -0.58, 0.78), (0, -0.86, 0.80), "Neck")
ab("Tail1", (0, 0.43, 0.64), (0, 1.02, 0.72), "Spine")
ab("Tail2", (0, 1.02, 0.72), (0, 0.86, 1.20), "Tail1")
ab("Tail3", (0, 0.86, 1.20), (0, 0.16, 1.14), "Tail2")
for s, pfx in [(-1, "L"), (1, "R")]:
    ab(f"F{pfx}_Upper", (s*0.16, -0.20, 0.58), (s*0.15, -0.22, 0.30), "Chest")
    ab(f"F{pfx}_Lower", (s*0.15, -0.22, 0.30), (s*0.15, -0.28, 0.03), f"F{pfx}_Upper")
    ab(f"B{pfx}_Upper", (s*0.16,  0.32, 0.56), (s*0.15,  0.34, 0.28), "Spine")
    ab(f"B{pfx}_Lower", (s*0.15,  0.34, 0.28), (s*0.15,  0.24, 0.03), f"B{pfx}_Upper")
bpy.ops.object.mode_set(mode='OBJECT')

dbones = [b for b in arm.bones if b.use_deform]
vgs = {b.name: hound.vertex_groups.new(name=b.name) for b in dbones}
bsegs = [(b.name, b.head_local.copy(), b.tail_local.copy()) for b in dbones]
def pdist(p, a, b):
    abv = b - a; l2 = abv.length_squared
    if l2 < 1e-8: return (p - a).length
    return (p - (a + abv * max(0.0, min(1.0, (p - a).dot(abv) / l2)))).length

for v in hound.data.vertices:
    p = v.co; ds = []
    for bn, a, b in bsegs:
        d = pdist(p, a, b)
        if "L_" in bn and p.x > 0.02: d += 0.6
        if "R_" in bn and p.x < -0.02: d += 0.6
        if bn.startswith("Tail") and p.z < 0.54: d += 0.8
        ds.append((d, bn))
    ds.sort(key=lambda x: x[0]); top = ds[:2]
    ws = [1.0 / ((d + 0.025)**3.5) for d, _ in top]; sm = sum(ws)
    for (_, bn), w in zip(top, ws): vgs[bn].add([v.index], w/sm, 'REPLACE')

hound.parent = arm_obj
m = hound.modifiers.new("Armature", 'ARMATURE'); m.object = arm_obj
bpy.context.view_layer.objects.active = arm_obj
bpy.ops.object.mode_set(mode='POSE'); pb = arm_obj.pose.bones
for b in pb: b.rotation_mode = 'XYZ'
def rst():
    for b in pb: b.location = (0,0,0); b.rotation_euler = (0,0,0)
def ka(fr):
    for b in pb:
        b.keyframe_insert("rotation_euler", frame=fr)
        if b.name == "Root": b.keyframe_insert("location", frame=fr)
def mk_act(name, frames, fn):
    act = bpy.data.actions.new(name=name); arm_obj.animation_data_create(); arm_obj.animation_data.action = act
    for f in range(1, frames+1, 2): rst(); fn((f-1)/max(1, frames-1)); ka(f)
    rst(); fn(1.0); ka(frames)
    tr = arm_obj.animation_data.nla_tracks.new(); tr.name = name
    st = tr.strips.new(name, 1, act); st.name = name

def a_idle(t):
    s = math.sin(t*math.pi*2)
    pb["Root"].location = (0, 0, -0.03 + s*0.02)
    pb["Head"].rotation_euler = (0.06 + s*0.04, 0, 0)
    pb["Tail1"].rotation_euler = (s*0.08, 0, math.sin(t*math.pi*2)*0.15)
def a_run(t):
    ph = t*math.pi*2
    pb["Root"].location = (0, 0, abs(math.sin(ph))*0.10 - 0.04)
    pb["FL_Upper"].rotation_euler = (math.sin(ph)*0.82, 0, 0)
    pb["FR_Upper"].rotation_euler = (math.sin(ph+0.35)*0.82, 0, 0)
    pb["BL_Upper"].rotation_euler = (-math.sin(ph)*0.82, 0, 0)
    pb["BR_Upper"].rotation_euler = (-math.sin(ph+0.35)*0.82, 0, 0)
def a_attack(t):
    s = math.sin(t*math.pi)
    pb["Root"].location = (0, -s*0.35, s*0.26)
    pb["Head"].rotation_euler = (0.32*s, 0, 0)
    pb["FL_Upper"].rotation_euler = (-0.90*s, 0, 0); pb["FR_Upper"].rotation_euler = (-0.90*s, 0, 0)
def a_hit(t):
    s = math.sin(t*math.pi); pb["Root"].location = (0, s*0.18, s*0.06)
def a_death(t):
    u = min(1.0, t*1.35); pb["Root"].location = (0, u*0.25, -u*0.42); pb["Root"].rotation_euler = (0, u*1.48, 0)

mk_act("Idle", 32, a_idle); mk_act("Run", 16, a_run); mk_act("Attack", 18, a_attack); mk_act("Hit", 12, a_hit); mk_act("Death", 20, a_death)
rst(); arm_obj.animation_data.action = None; bpy.ops.object.mode_set(mode='OBJECT')

bpy.ops.object.select_all(action='DESELECT')
arm_obj.select_set(True); hound.select_set(True)
bpy.ops.export_scene.gltf(filepath=f"{OUT_GLB}/cyber_hound.glb", export_format='GLB', use_selection=True, export_animations=True, export_nla_strips=True, export_image_format='JPEG', export_image_quality=90)
print("Exported cyber_hound.glb:", round(os.path.getsize(f"{OUT_GLB}/cyber_hound.glb")/1024), "KB")

# Render 3/4, Front & Side + Side-by-Side Comparison!
scene.render.engine = 'BLENDER_EEVEE_NEXT'
scene.render.resolution_x = 512; scene.render.resolution_y = 512
scene.render.image_settings.file_format = 'PNG'
w = bpy.data.worlds.new("W"); scene.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0.30, 0.32, 0.35, 1.0)
w.node_tree.nodes["Background"].inputs[1].default_value = 0.9
for n, loc, en, rot in [("Key",(2.2,-2.5,2.8),300,(0.75,0,0.6)),("Fill",(-2.2,-1.8,1.6),150,(1.1,0,-0.8)),("Rim",(0,2.5,2.4),220,(1.0,0,3.1))]:
    ld = bpy.data.lights.new(n, 'AREA'); ld.energy = en; ld.size = 2.6
    lo = bpy.data.objects.new(n, ld); scene.collection.objects.link(lo); lo.location = loc; lo.rotation_euler = rot
cd = bpy.data.cameras.new("Cam"); cd.lens = 50
cam = bpy.data.objects.new("Cam", cd); scene.collection.objects.link(cam); scene.camera = cam
def rv(loc, tgt, path, lens=50):
    cd.lens = lens; cam.location = Vector(loc)
    cam.rotation_euler = (Vector(tgt) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = path; bpy.ops.render.render(write_still=True)

p34 = f"{OUT_PRV}/cyber_hound_34.png"; pfront = f"{OUT_PRV}/cyber_hound_front.png"; pside = f"{OUT_PRV}/cyber_hound_side.png"
rv((1.95, -1.55, 0.96), (0.0, 0.0, 0.56), p34, 50)
rv((0.0,  -2.25, 0.72), (0.0, 0.0, 0.54), pfront, 52)
rv((2.55,  0.02, 0.65), (0.0, 0.0, 0.56), pside, 50)

def fit(p, sz=480):
    im = Image.open(p).convert("RGB"); im.thumbnail((sz, sz), Image.LANCZOS)
    bg = Image.new("RGB", (sz, sz), (245, 245, 245)); bg.paste(im, ((sz-im.width)//2, (sz-im.height)//2)); return bg
grid = Image.new("RGB", (960, 1440), (24, 24, 28)); draw = ImageDraw.Draw(grid)
for r, (mp, rp, ml, rl) in enumerate([
    (p34,    f"{REF_DIR}/5.jpg", "3D CYBER HOUND (3/4)",   "NUSHI REF (3/4)"),
    (pfront, f"{REF_DIR}/2.jpg", "3D CYBER HOUND (FRONT)", "NUSHI REF (FRONT)"),
    (pside,  f"{REF_DIR}/1.jpg", "3D CYBER HOUND (SIDE)",  "NUSHI REF (SIDE)"),
]):
    grid.paste(fit(mp), (0, r*480)); grid.paste(fit(rp), (480, r*480))
    draw.rectangle([8, r*480+8, 250, r*480+30], fill=(16,16,20)); draw.text((14, r*480+13), ml, fill=(240,240,245))
    draw.rectangle([488, r*480+8, 720, r*480+30], fill=(16,16,20)); draw.text((494, r*480+13), rl, fill=(240,240,245))
grid.save(f"{OUT_PRV}/cyber_hound_vs_reference.png")
print("Saved upgraded cyber_hound_vs_reference.png!")
