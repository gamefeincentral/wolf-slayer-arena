import bpy, bmesh, math, os, shutil, datetime
import numpy as np
from PIL import Image, ImageDraw
from mathutils import Vector, Matrix, Euler
from collections import deque

TS = datetime.datetime.now().strftime("%Y%m%d_%H%M%S")
OUT_DIR = "/workspace/wolf-slayer-game/scripts/tex_wolf_wrap"
BAK_DIR = "/workspace/wolf-slayer-game/backups"
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(BAK_DIR, exist_ok=True)

REF_DIR = "/workspace/assets/refs/new_dog"
REF_LEFT   = f"{REF_DIR}/152e2db90264e64d7fc54d49e7dc46c829aeb6fa1cad177764844addd577aba8.jpg"
REF_RIGHT  = f"{REF_DIR}/cd86babe75315b66c6cbc7b6b5378bf3d1c0d77f6724d02d7dc8b9a06ad25d9f.jpg"
REF_FRONT  = f"{REF_DIR}/16a004eb1cba67f42da165c54d25ac493f3aa7ddd68e26efb6445787df5b29cb.jpg"
REF_TOP    = f"{REF_DIR}/41133eef6b1041516b9d075e29eefce224c93915e988ec8b5120762b7a471703.jpg"
REF_34     = f"{REF_DIR}/2a1c9cea07d3aee07153b2df699e6596d844ab44b974d8d93d47ce8e0a4929ae.jpg"
REF_BACK   = f"{REF_DIR}/6f23622f571a34fe0e0defa6c0298efbf2b184f74f73eee043d18b2f6ff84064.jpg"
REF_FACE_F = f"{REF_DIR}/7fe47450f71f776ee907a963d461aa99f75705e75a4d16a7f59f2ae97beedf1a.jpg"
REF_FACE_S = f"{REF_DIR}/1eeef399d30fe8b0168a8a4f768b4214ff174cd47670082ac408814613cfb06a.jpg"
REF_EYES   = f"{REF_DIR}/1f66b8b09e77d81d5f51e02352c47e50cc2af4786ee94fa6eebe5f5d202f4f24.jpg"

GLB_OUT = "/workspace/wolf-slayer-game/public/assets/armored_wolf.glb"
if os.path.exists(GLB_OUT):
    shutil.copy2(GLB_OUT, f"{BAK_DIR}/armored_wolf_pre_v11_{TS}.glb")

def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3.0 - 2.0 * t)

# ============================================================
# 1. IMPORT ORGANIC WOLF BASE & SCULPT MUSCULAR WOLF PROPORTIONS
# ============================================================
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
bpy.ops.import_scene.gltf(filepath="/workspace/assets/wolf/wolf.glb")

wolf = [o for o in scene.objects if o.type == 'MESH'][0]
wolf.name = "ArmoredWolf"
bpy.context.view_layer.objects.active = wolf
wolf.select_set(True)
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

# Weld split vertices so smooth shading is 100% seamless (fixes faceted nose & forehead triangles!)
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.remove_doubles(threshold=0.0004)
bpy.ops.object.mode_set(mode='OBJECT')

mat_names = [m.name for m in wolf.data.materials]
eye_slot  = mat_names.index('Wolf_Eyes') if 'Wolf_Eyes' in mat_names else -1
nose_slot = mat_names.index('Wolf_Nose') if 'Wolf_Nose' in mat_names else -1

eye_verts_L, eye_verts_R, nose_verts = set(), set(), set()
for p in wolf.data.polygons:
    if p.material_index == eye_slot:
        for vi in p.vertices:
            if wolf.data.vertices[vi].co.x < 0: eye_verts_L.add(vi)
            else: eye_verts_R.add(vi)
    elif p.material_index == nose_slot:
        for vi in p.vertices:
            nose_verts.add(vi)

# Smooth organic wolf sculpting
for v in wolf.data.vertices:
    x, y, z = v.co.x, v.co.y, v.co.z

    # A) WOLF HEAD, BROAD BROW/SKULL & STRONG WOLF MUZZLE
    if y < -0.44 and z > 0.54:
        w_snout = smoothstep(-0.56, -0.82, y)
        v.co.y += 0.020 * w_snout
        v.co.x *= (1.0 + 0.26 * w_snout)
        if z < 0.785:
            v.co.z -= 0.015 * w_snout

        # Fuller cranium, cheeks & brow ridge
        w_head = math.exp(-((y + 0.59) / 0.13) ** 2)
        if z < 0.92:
            v.co.x *= (1.0 + 0.24 * w_head)

        # Round & lift the upper forehead / crown between the ears
        w_crown = math.exp(-((y + 0.61) / 0.115) ** 2) * math.exp(-(x / 0.072) ** 2)
        if z > 0.835 and z < 0.96:
            v.co.z += 0.024 * w_crown

        # Gentle wolf brow ridge just above the eyes
        w_brow = math.exp(-((y + 0.675) / 0.045) ** 2) * math.exp(-((abs(x) - 0.048) / 0.034) ** 2)
        if z > 0.850 and z < 0.910:
            v.co.z += 0.011 * w_brow
            v.co.y -= 0.008 * w_brow

        # Sturdy upright wolf ears
        if z > 0.895:
            we = smoothstep(0.895, 1.03, z)
            v.co.x *= (1.0 + 0.10 * (1.0 - 0.35 * we))
            v.co.z += 0.006 * we

    # B) THICK SHAGGY NECK & CHEST MANE VOLUME
    if -0.60 < y < -0.18 and z > 0.44:
        dy = (y + 0.40) / 0.21
        dz = (z - 0.72) / 0.28
        w = max(0.0, 1.0 - (dy*dy + dz*dz)) ** 1.3
        if w > 0:
            rad = math.hypot(x, z - 0.72) + 1e-6
            v.co.x += (x / rad) * 0.088 * w
            v.co.z += ((z - 0.72) / rad) * 0.055 * w
            if z < 0.72:
                v.co.z -= 0.058 * w

    # C) FULLER MUSCULAR BODY & PADDED TACTICAL LEGS
    if -0.36 < y < 0.46:
        if z > 0.34:
            cw = math.exp(-((y + 0.12) / 0.24) ** 2)
            hw = math.exp(-((y - 0.28) / 0.20) ** 2)
            v.co.x *= (1.24 + 0.15 * cw + 0.09 * hw)
            if z > 0.56:
                v.co.z += 0.022 + 0.016 * cw
            elif z < 0.50:
                v.co.z -= 0.028 * cw
        else:
            leg_cx = -0.115 if x < 0 else 0.115
            v.co.x = leg_cx + (x - leg_cx) * 1.18 + (0.018 if x > 0 else -0.018)

    # D) Alert head posture
    if y < -0.34 and z > 0.48:
        hf = smoothstep(-0.34, -0.72, y)
        v.co.z += 0.042 * hf

    # E) Fuller bushy wolf tail (y > 0.38)
    if y > 0.38:
        t = smoothstep(0.38, 0.80, y)
        v.co.x *= (1.0 + 0.55 * math.sin(t * math.pi))
        v.co.z += 0.036 * t

# Round & plump the wolf nose smoothly
if nose_verts:
    nctr = sum((wolf.data.vertices[vi].co for vi in nose_verts), Vector((0,0,0))) / len(nose_verts)
    for vi in nose_verts:
        v = wolf.data.vertices[vi]
        rel = v.co - nctr
        rel.x *= 1.02; rel.y *= 1.08; rel.z *= 1.06
        v.co = nctr + rel + Vector((0.0, -0.002, 0.001))

# Seat eyes flush in eye sockets (ZERO bulging!)
eye_centers = []
for side_verts, sx in [(eye_verts_L, -1.0), (eye_verts_R, 1.0)]:
    if not side_verts: continue
    ctr = sum((wolf.data.vertices[vi].co for vi in side_verts), Vector((0,0,0))) / len(side_verts)
    eye_centers.append(ctr.copy())
    for vi in side_verts:
        v = wolf.data.vertices[vi]
        rel = v.co - ctr
        rel.x *= 0.88; rel.y *= 0.72; rel.z *= 0.84
        v.co = ctr + rel + Vector((-sx * 0.002, 0.004, 0.001))

wolf.data.update()

eye_x_ref = sum(abs(c.x) for c in eye_centers) / max(1, len(eye_centers))
eye_y_ref = sum(c.y for c in eye_centers) / max(1, len(eye_centers))
eye_z_ref = sum(c.z for c in eye_centers) / max(1, len(eye_centers))
nose_ctr  = sum((wolf.data.vertices[vi].co for vi in nose_verts), Vector((0,0,0))) / max(1, len(nose_verts))
head_max_z = max(v.co.z for v in wolf.data.vertices if v.co.y < -0.45)

# ============================================================
# 1B. SCULPTED 3D SHAGGY MANE + SMOOTH COLLAR (blended cheek ruff, no spiky cones!)
# ============================================================
bm_add = bmesh.new()

def add_fur_tuft(bm, pos, direction, length, width, thick):
    d = Vector(direction).normalized()
    up = Vector((0, 0, 1)) if abs(d.z) < 0.9 else Vector((1, 0, 0))
    side = d.cross(up).normalized()
    up2 = side.cross(d).normalized()
    p0 = Vector(pos)
    rings = []
    for t, ws, ts in [(0.0, 1.0, 1.0), (0.38, 0.92, 0.84), (0.74, 0.56, 0.50), (1.0, 0.08, 0.08)]:
        c = p0 + d * (length * t)
        rw, rt = width * ws * 0.5, thick * ts * 0.5
        rings.append([
            bm.verts.new(c + side * rw),
            bm.verts.new(c + up2 * rt),
            bm.verts.new(c - side * rw),
            bm.verts.new(c - up2 * rt),
        ])
    for r in range(len(rings) - 1):
        a, b = rings[r], rings[r + 1]
        for i in range(4):
            ni = (i + 1) % 4
            bm.faces.new([a[i], a[ni], b[ni], b[i]])
    bm.faces.new(list(reversed(rings[0])))
    bm.faces.new(rings[-1])

# Neck & chest shaggy mane rings
mane_rings = [
    (-0.50, 0.77, 0.130, 0.134, 18, 0.115, 0.072, 0.036, 0.78),
    (-0.41, 0.73, 0.170, 0.174, 22, 0.142, 0.082, 0.040, 0.85),
    (-0.31, 0.68, 0.190, 0.188, 22, 0.134, 0.084, 0.042, 0.90),
]
for ri, (yc, zc, rx, rz, n, ln, wd, tk, tb) in enumerate(mane_rings):
    for i in range(n):
        ang = (i / n) * math.pi * 2.0 + ri * 0.16
        px, pz = math.cos(ang) * rx, zc + math.sin(ang) * rz
        l_mul = 1.25 if math.sin(ang) < -0.2 else (0.85 if math.sin(ang) > 0.6 else 1.05)
        out_dir = Vector((math.cos(ang) * 0.38, tb, math.sin(ang) * 0.28 - 0.30)).normalized()
        add_fur_tuft(bm_add, (px, yc, pz), out_dir, ln * l_mul, wd, tk)

# Clean padded tactical collar ring behind the mane
collar_rings = []
for i in range(24):
    a = (i / 24) * math.pi * 2.0
    ok, loc, nrm, _ = wolf.closest_point_on_mesh(Vector((math.cos(a)*0.28, -0.22, 0.67 + math.sin(a)*0.28)))
    center = loc + nrm.normalized() * 0.008
    n = nrm.normalized(); tang = Vector((0, 1, 0))
    ring = []
    for j in range(6):
        ja = (j / 6) * math.pi * 2.0
        ring.append(bm_add.verts.new(center + n * (math.cos(ja) * 0.014) + tang * (math.sin(ja) * 0.026)))
    collar_rings.append(ring)
for i in range(24):
    a, b = collar_rings[i], collar_rings[(i + 1) % 24]
    for j in range(6):
        nj = (j + 1) % 6
        bm_add.faces.new([a[j], b[j], b[nj], a[nj]])

add_mesh = bpy.data.meshes.new("WolfAddons")
bm_add.to_mesh(add_mesh); bm_add.free()
add_obj = bpy.data.objects.new("WolfAddons", add_mesh)
scene.collection.objects.link(add_obj)
add_obj.data.materials.append(wolf.data.materials[0])

bpy.ops.object.select_all(action='DESELECT')
wolf.select_set(True); add_obj.select_set(True)
bpy.context.view_layer.objects.active = wolf
bpy.ops.object.join()

for p in wolf.data.polygons:
    p.use_smooth = True

# Add dedicated material slot for Wolf Head so head gets its OWN full 1024x1024 UV atlas (10x sharper fur!)
head_slot = len(wolf.data.materials)
wolf.data.materials.append(bpy.data.materials.new("WolfHeadSkin"))
for p in wolf.data.polygons:
    if p.material_index in (eye_slot, nose_slot):
        continue
    c = p.center
    if c.y < -0.45 and c.z > 0.60:
        p.material_index = head_slot

# Clean normals + separate smart UV unwrap for HEAD vs BODY so HEAD gets 100% of its own 1024x1024 texture!
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.mesh.select_all(action='SELECT')
bpy.ops.mesh.normals_make_consistent(inside=False)
bpy.ops.mesh.select_all(action='DESELECT')
bpy.ops.object.mode_set(mode='OBJECT')

# Unwrap head polygons alone to fill [0..1]x[0..1]
for p in wolf.data.polygons:
    p.select = (p.material_index == head_slot)
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.008)
bpy.ops.object.mode_set(mode='OBJECT')

# Unwrap body polygons alone to fill [0..1]x[0..1]
for p in wolf.data.polygons:
    p.select = (p.material_index not in (head_slot, eye_slot, nose_slot))
bpy.ops.object.mode_set(mode='EDIT')
bpy.ops.uv.smart_project(angle_limit=math.radians(78), island_margin=0.004)
bpy.ops.object.mode_set(mode='OBJECT')

# ============================================================
# 1C. CRISP AMBER WOLF EYE TEXTURE DIRECTLY FROM NUSHI'S REF_EYES!
# ============================================================
eyes_im = Image.open(REF_EYES).convert("RGB")
ew, eh = eyes_im.size
eye_crop = eyes_im.crop((int(ew*0.245), int(eh*0.460), int(ew*0.355), int(eh*0.560))).resize((256, 256), Image.LANCZOS)
e_arr = np.asarray(eye_crop, dtype=np.float32) / 255.0
e_arr = np.power(e_arr, 0.92)
e_lum = (0.299*e_arr[:,:,0] + 0.587*e_arr[:,:,1] + 0.114*e_arr[:,:,2])[:,:,None]
e_arr = np.clip(e_lum + (e_arr - e_lum) * 1.45, 0.0, 1.0)
eye_tex_path = f"{OUT_DIR}/wolf_eye_from_ref.png"
Image.fromarray((e_arr * 255).astype(np.uint8)).save(eye_tex_path)

uv_l = wolf.data.uv_layers.active.data
for sx in (-1.0, 1.0):
    e_polys = [p for p in wolf.data.polygons if p.material_index == eye_slot and (wolf.data.vertices[p.vertices[0]].co.x * sx > 0)]
    if not e_polys: continue
    e_vs = [wolf.data.vertices[vi].co for p in e_polys for vi in p.vertices]
    cx = sum(v.x for v in e_vs)/len(e_vs)
    cz = sum(v.z for v in e_vs)/len(e_vs)
    rx = max(0.008, max(abs(v.x - cx) for v in e_vs))
    rz = max(0.008, max(abs(v.z - cz) for v in e_vs))
    for p in e_polys:
        for li in p.loop_indices:
            co = wolf.data.vertices[wolf.data.loops[li].vertex_index].co
            u = 0.5 + ((co.x - cx) / (rx * 1.75)) * (1.0 if sx < 0 else -1.0)
            v = 0.5 + ((co.z - cz) / (rz * 1.75))
            uv_l[li].uv = (max(0.04, min(0.96, u)), max(0.04, min(0.96, v)))

# ============================================================
# 2. FLOOD-FILL MASKED PHOTO LOADER (ZERO WHITE HALO BLEED!)
# ============================================================
def flood_bg_mask(arr, lum_thr=0.83, sat_thr=0.08, erode_px=4):
    h, w = arr.shape[:2]
    lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
    sat = np.max(arr, axis=2) - np.min(arr, axis=2)
    cand = (lum > lum_thr) & (sat < sat_thr)
    bg = np.zeros((h, w), dtype=bool)
    q = deque()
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
    for _ in range(erode_px):
        er = fg.copy()
        for dy, dx in ((-1,0),(1,0),(0,-1),(0,1)):
            er &= np.roll(np.roll(fg, dy, axis=0), dx, axis=1)
        fg = er
    return fg

def dilate_inpaint(arr, mask, iters=90):
    filled = arr.copy()
    fmask = mask.copy()
    for _ in range(iters):
        if fmask.all(): break
        inv = ~fmask
        acc = np.zeros_like(filled)
        cnt = np.zeros(fmask.shape, dtype=np.float32)
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(1,1),(-1,1),(1,-1)]:
            sm = np.roll(np.roll(fmask, dy, axis=0), dx, axis=1)
            acc += np.roll(np.roll(filled, dy, axis=0), dx, axis=1) * sm[:, :, None]
            cnt += sm.astype(np.float32)
        upd = inv & (cnt > 0)
        filled[upd] = acc[upd] / cnt[upd, None]
        fmask[upd] = True
    return filled

def load_and_crop_ref(path, pad=2, size=512, erode_px=4):
    im = Image.open(path).convert("RGB")
    w0, h0 = im.size
    sc0 = min(1.0, 640.0 / max(w0, h0))
    im = im.resize((max(32, int(w0 * sc0)), max(32, int(h0 * sc0))), Image.LANCZOS)
    arr = np.asarray(im, dtype=np.float32) / 255.0
    is_fg = flood_bg_mask(arr, lum_thr=0.83, sat_thr=0.08, erode_px=erode_px)
    ys, xs = np.where(is_fg)
    y0, y1 = max(0, ys.min() - pad), min(arr.shape[0], ys.max() + pad + 1)
    x0, x1 = max(0, xs.min() - pad), min(arr.shape[1], xs.max() + pad + 1)
    crop = arr[y0:y1, x0:x1].copy(); mask = is_fg[y0:y1, x0:x1].copy()
    ch, cw = crop.shape[:2]; scale = float(size) / max(ch, cw)
    nh, nw = max(32, int(ch * scale)), max(32, int(cw * scale))
    crop = np.asarray(Image.fromarray((crop * 255).astype(np.uint8)).resize((nw, nh), Image.LANCZOS), dtype=np.float32) / 255.0
    mask = np.asarray(Image.fromarray((mask.astype(np.uint8) * 255)).resize((nw, nh), Image.NEAREST)) > 127
    filled = dilate_inpaint(crop, mask, iters=80)
    return filled, mask

def load_full_masked_ref(path, size=1024, erode_px=6):
    im = Image.open(path).convert("RGB").resize((size, size), Image.LANCZOS)
    arr = np.asarray(im, dtype=np.float32) / 255.0
    mask = flood_bg_mask(arr, lum_thr=0.83, sat_thr=0.08, erode_px=erode_px)
    filled = dilate_inpaint(arr, mask, iters=120)
    return filled, mask

ref_left,   mask_left   = load_and_crop_ref(REF_LEFT)
ref_right,  mask_right  = load_and_crop_ref(REF_RIGHT)
ref_front,  mask_front  = load_and_crop_ref(REF_FRONT)
ref_top,    mask_top    = load_and_crop_ref(REF_TOP)
ref_face_s, mask_face_s = load_and_crop_ref(REF_FACE_S, size=768, erode_px=6)

# 1024x1024 FULL-FRAME MASKED head close-ups for crisp hair-strand detail!
ref_face_f, mask_face_f = load_full_masked_ref(REF_FACE_F, size=1024, erode_px=8)
ref_eyes_f, mask_eyes_f = load_full_masked_ref(REF_EYES,   size=1024, erode_px=8)

th, tw = ref_top.shape[:2]
top_head_fur = ref_top[int(th*0.16):int(th*0.84), int(tw*0.02):int(tw*0.36)].copy()

eh2, ew2 = ref_eyes_f.shape[:2]
crown_fur = ref_eyes_f[int(eh2*0.05):int(eh2*0.36), int(ew2*0.24):int(ew2*0.76)].copy()
inner_ear_fur = ref_eyes_f[int(eh2*0.04):int(eh2*0.24), int(ew2*0.13):int(ew2*0.27)].copy()

fsh, fsw = ref_face_s.shape[:2]
pure_fur_swatch = ref_face_s[int(fsh*0.30):int(fsh*0.66), int(fsw*0.40):int(fsw*0.74)].copy()

# ============================================================
# 3. RASTERIZE DEDICATED 1024x1024 HEAD TEXTURE + 1024x1024 BODY TEXTURE!
# ============================================================
wolf.data.calc_loop_triangles()
verts_co = np.array([v.co[:] for v in wolf.data.vertices], dtype=np.float32)
verts_no = np.array([v.normal[:] for v in wolf.data.vertices], dtype=np.float32)
uv_layer = wolf.data.uv_layers.active.data

vmin = verts_co.min(axis=0)
vmax = verts_co.max(axis=0)
vspan = np.maximum(vmax - vmin, 1e-5)

def sample_img(img, u, v):
    h, w = img.shape[:2]
    return img[np.clip((v * (h - 1)).astype(np.int32), 0, h - 1), np.clip((u * (w - 1)).astype(np.int32), 0, w - 1)]

def evaluate_color(P, N):
    N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-6)
    nx_norm = (P[:, 0] - vmin[0]) / vspan[0]
    ny_norm = (P[:, 1] - vmin[1]) / vspan[1]
    nz_norm = (P[:, 2] - vmin[2]) / vspan[2]

    c_left  = sample_img(ref_left,  ny_norm, 1.0 - nz_norm)
    m_left  = sample_img(mask_left, ny_norm, 1.0 - nz_norm).astype(np.float32)
    c_right = sample_img(ref_right, 1.0 - ny_norm, 1.0 - nz_norm)
    m_right = sample_img(mask_right, 1.0 - ny_norm, 1.0 - nz_norm).astype(np.float32)
    c_front = sample_img(ref_front, nx_norm, 1.0 - nz_norm)
    m_front = sample_img(mask_front, nx_norm, 1.0 - nz_norm).astype(np.float32)
    c_top   = sample_img(ref_top,   ny_norm, nx_norm)
    m_top   = sample_img(mask_top,  ny_norm, nx_norm).astype(np.float32)

    is_head = np.clip((-0.24 - P[:, 1]) / 0.10, 0.0, 1.0) * np.clip((P[:, 2] - 0.48) / 0.08, 0.0, 1.0)
    is_back = np.clip((P[:, 1] - 0.32) / 0.10, 0.0, 1.0)

    w_left  = (np.maximum(0.0, -N[:, 0]) ** 2.2 + 0.06 * (P[:, 0] <= 0)) * (0.10 + 0.90 * m_left)
    w_right = (np.maximum(0.0,  N[:, 0]) ** 2.2 + 0.06 * (P[:, 0] > 0))  * (0.10 + 0.90 * m_right)
    w_front = (np.maximum(0.0, -N[:, 1]) ** 2.4) * 0.35 * (1.0 - is_back) * (0.05 + 0.95 * m_front)
    w_top   = (np.maximum(0.0,  N[:, 2]) ** 2.4) * (0.80 * (1.0 - is_head)) * (0.10 + 0.90 * m_top)

    w_sum = (w_left + w_right + w_front + w_top + 1e-6)[:, None]
    blended = (c_left * w_left[:, None] + c_right * w_right[:, None] + c_front * w_front[:, None] + c_top * w_top[:, None]) / w_sum

    dz_eye_nose = max(0.04, float(eye_z_ref - nose_ctr.z))

    # 1) REF_FACE_F (1024x1024 masked)
    hf_u = np.clip(0.5 + (P[:, 0] / max(0.03, float(eye_x_ref))) * 0.135, 0.03, 0.97)
    hf_v = np.clip(0.362 + ((float(eye_z_ref) - P[:, 2]) / dz_eye_nose) * 0.233, 0.03, 0.96)
    c_head_f = sample_img(ref_face_f, hf_u, hf_v)
    m_head_f = sample_img(mask_face_f, hf_u, hf_v).astype(np.float32)

    # 2) REF_EYES (1024x1024 ultra-crisp brow, forehead, dark central stripe & eye surround)
    he_u = np.clip(0.5 + (P[:, 0] / max(0.03, float(eye_x_ref))) * 0.205, 0.04, 0.96)
    he_v = np.clip(0.508 + ((float(eye_z_ref) - P[:, 2]) / dz_eye_nose) * 0.427, 0.04, 0.96)
    c_head_e = sample_img(ref_eyes_f, he_u, he_v)
    in_eye_closeup = (
        np.clip((P[:, 2] - (float(nose_ctr.z) - 0.01)) / 0.03, 0.0, 1.0) *
        np.clip(((float(eye_z_ref) + 0.085) - P[:, 2]) / 0.03, 0.0, 1.0) *
        np.clip((0.105 - np.abs(P[:, 0])) / 0.025, 0.0, 1.0) *
        np.clip((-0.52 - P[:, 1]) / 0.05, 0.0, 1.0)
    )
    c_front_head = c_head_f * (1.0 - 0.78 * in_eye_closeup[:, None]) + c_head_e * (0.78 * in_eye_closeup[:, None])

    # 3) REF_FACE_S (side head close-up)
    hs_u = np.clip((P[:, 1] - vmin[1]) / ((-0.26) - vmin[1]), 0.02, 0.94)
    hs_v = np.clip(1.0 - (P[:, 2] - 0.54) / max(0.35, float(head_max_z) - 0.52), 0.02, 0.96)
    c_head_s = sample_img(ref_face_s, hs_u, hs_v)
    m_head_s = sample_img(mask_face_s, hs_u, hs_v).astype(np.float32)

    # 4) TOP OF SKULL / CROWN / BACK OF HEAD from REF_TOP + crown_fur
    th_u = np.clip((P[:, 1] - vmin[1]) / ((-0.32) - vmin[1]), 0.04, 0.96)
    th_v = np.clip(0.5 + (P[:, 0] / 0.16) * 0.45, 0.04, 0.96)
    c_top_head = sample_img(top_head_fur, th_u, th_v)

    cu = np.clip(0.5 + (P[:, 0] / 0.13) * 0.46, 0.05, 0.95)
    cv = np.clip((P[:, 1] - (-0.82)) / 0.42, 0.05, 0.95)
    c_crown_hi = sample_img(crown_fur, cu, cv)
    c_crown = c_top_head * 0.50 + c_crown_hi * 0.50

    wh_f = (np.maximum(0.0, -N[:, 1]) ** 1.5) * 2.4 * (0.25 + 0.75 * m_head_f)
    wh_s = (np.abs(N[:, 0]) ** 1.4 + 0.14) * 1.4 * (0.25 + 0.75 * m_head_s)
    wh_c = (np.maximum(0.0,  N[:, 2]) ** 1.6 + np.maximum(0.0, N[:, 1]) * 0.65) * 2.1
    head_col = (c_front_head * wh_f[:, None] + c_head_s * wh_s[:, None] + c_crown * wh_c[:, None]) / (wh_f + wh_s + wh_c + 1e-6)[:, None]

    # 5) DEDICATED EAR TEXTURING (ZERO WHITE EDGES!)
    ear_base_z = float(eye_z_ref) + 0.052
    is_ear = (
        np.clip((P[:, 2] - ear_base_z) / 0.022, 0.0, 1.0) *
        np.clip((-0.47 - P[:, 1]) / 0.03, 0.0, 1.0) *
        np.clip((P[:, 1] - (-0.72)) / 0.03, 0.0, 1.0) *
        np.clip((np.abs(P[:, 0]) - 0.025) / 0.025, 0.0, 1.0)
    )
    ear_h = np.clip((P[:, 2] - ear_base_z) / max(0.05, float(head_max_z) - ear_base_z), 0.0, 1.0)
    eu = np.clip((np.abs(P[:, 0]) - 0.03) / 0.09, 0.06, 0.94)
    ev = np.clip(1.0 - ear_h, 0.06, 0.94)
    c_ear_in   = sample_img(inner_ear_fur, eu, ev)
    c_ear_back = sample_img(crown_fur, eu, ev) * 0.76
    inner_fac = np.clip((-N[:, 1] - 0.15) / 0.55, 0.0, 1.0) * (1.0 - 0.55 * ear_h)
    c_ear = c_ear_back * (1.0 - inner_fac[:, None]) + c_ear_in * inner_fac[:, None]
    tip_dark = 1.0 - 0.34 * (ear_h ** 1.4)
    c_ear = c_ear * tip_dark[:, None]
    head_col = head_col * (1.0 - is_ear[:, None]) + c_ear * is_ear[:, None]

    # Clean neck-mane fur (prevents vertical streaking on chest tufts!)
    is_chest_mane = np.clip((-0.24 - P[:, 1]) / 0.08, 0.0, 1.0) * np.clip((0.68 - P[:, 2]) / 0.08, 0.0, 1.0) * np.clip((P[:, 2] - 0.44) / 0.06, 0.0, 1.0)
    mu = np.clip(0.5 + (P[:, 0] * 2.2), 0.06, 0.94)
    mv = np.clip((0.72 - P[:, 2]) * 2.6, 0.06, 0.94)
    c_mane = sample_img(pure_fur_swatch, mu, mv)
    head_col = head_col * (1.0 - 0.55 * is_chest_mane[:, None]) + c_mane * (0.55 * is_chest_mane[:, None])

    blended = blended * (1.0 - is_head[:, None]) + head_col * is_head[:, None]

    # STRICT 100% PURE FUR TAIL
    tail_w = np.clip((P[:, 1] - 0.41) / 0.035, 0.0, 1.0) * (((P[:, 2] > 0.46) | (P[:, 1] > 0.51)).astype(np.float32))
    tu = np.clip(((P[:, 1] - 0.38) * 2.4) % 1.0, 0.04, 0.96)
    tv = np.clip(0.5 + (P[:, 2] - 0.52) * 1.4 + (P[:, 0] * 1.5), 0.04, 0.96)
    c_tail = sample_img(pure_fur_swatch, tu, tv)
    dorsal = np.clip(N[:, 2], 0.0, 1.0)[:, None]
    c_tail = c_tail * (1.0 - 0.25 * dorsal)
    blended = blended * (1.0 - tail_w[:, None]) + c_tail * tail_w[:, None]

    # STRICT DARK CHARCOAL TACTICAL SUIT
    in_suit = (((P[:, 1] > -0.25) & (P[:, 1] < 0.385) & (tail_w < 0.08) & (is_head < 0.25)) |
               ((P[:, 2] < 0.49) & (P[:, 1] > -0.42) & (P[:, 1] < 0.50) & (tail_w < 0.10)))
    suit_lum = 0.299*blended[:,0] + 0.587*blended[:,1] + 0.114*blended[:,2]
    clean_val = np.clip(0.105 + (np.clip(suit_lum, 0.04, 0.50) - 0.04) * 0.27, 0.085, 0.235)
    clean_suit = np.stack([clean_val * 0.95, clean_val * 0.98, clean_val * 1.04], axis=-1)
    blended[in_suit] = blended[in_suit] * 0.18 + clean_suit[in_suit] * 0.82

    # Rich dark grey-brown wolf fur tone & contrast
    is_fur = (~in_suit).astype(np.float32)[:, None]
    fur_col = np.power(np.clip(blended, 0.0, 1.0), 1.22)
    f_lum = (0.299*fur_col[:,0] + 0.587*fur_col[:,1] + 0.114*fur_col[:,2])[:, None]
    fur_col = np.clip(f_lum + (fur_col - f_lum) * 1.20, 0.0, 1.0)
    fur_col[:, 0] = np.clip(fur_col[:, 0] * 1.02, 0.0, 1.0)
    fur_col[:, 1] = np.clip(fur_col[:, 1] * 1.00, 0.0, 1.0)
    fur_col[:, 2] = np.clip(fur_col[:, 2] * 0.95, 0.0, 1.0)
    blended = blended * (1.0 - is_fur) + fur_col * is_fur
    return blended

def bake_region(tag, match_fn, tex_sz=1024, metallic=0.06, norm_str=0.45):
    pos_buf = np.zeros((tex_sz, tex_sz, 3), dtype=np.float32)
    nrm_buf = np.zeros((tex_sz, tex_sz, 3), dtype=np.float32)
    cov_buf = np.zeros((tex_sz, tex_sz), dtype=bool)
    for tri in wolf.data.loop_triangles:
        if not match_fn(tri.material_index):
            continue
        li0, li1, li2 = tri.loops[0], tri.loops[1], tri.loops[2]
        vi0, vi1, vi2 = tri.vertices[0], tri.vertices[1], tri.vertices[2]
        u0, v0 = uv_layer[li0].uv.x * (tex_sz - 1), (1.0 - uv_layer[li0].uv.y) * (tex_sz - 1)
        u1, v1 = uv_layer[li1].uv.x * (tex_sz - 1), (1.0 - uv_layer[li1].uv.y) * (tex_sz - 1)
        u2, v2 = uv_layer[li2].uv.x * (tex_sz - 1), (1.0 - uv_layer[li2].uv.y) * (tex_sz - 1)
        minx, maxx = max(0, int(math.floor(min(u0, u1, u2)))), min(tex_sz - 1, int(math.ceil(max(u0, u1, u2))))
        miny, maxy = max(0, int(math.floor(min(v0, v1, v2)))), min(tex_sz - 1, int(math.ceil(max(v0, v1, v2))))
        if maxx < minx or maxy < miny: continue
        denom = (v1 - v2) * (u0 - u2) + (u2 - u1) * (v0 - v2)
        if abs(denom) < 1e-7: continue
        inv_d = 1.0 / denom
        gx, gy = np.meshgrid(np.arange(minx, maxx + 1, dtype=np.float32) + 0.5, np.arange(miny, maxy + 1, dtype=np.float32) + 0.5)
        w0 = ((v1 - v2) * (gx - u2) + (u2 - u1) * (gy - v2)) * inv_d
        w1 = ((v2 - v0) * (gx - u2) + (u0 - u2) * (gy - v2)) * inv_d
        w2 = 1.0 - w0 - w1
        inside = (w0 >= -0.002) & (w1 >= -0.002) & (w2 >= -0.002)
        if not inside.any(): continue
        w0i, w1i, w2i = w0[inside][:, None], w1[inside][:, None], w2[inside][:, None]
        cov_buf[miny:maxy+1, minx:maxx+1][inside] = True
        pos_buf[miny:maxy+1, minx:maxx+1][inside] = w0i * verts_co[vi0] + w1i * verts_co[vi1] + w2i * verts_co[vi2]
        nrm_buf[miny:maxy+1, minx:maxx+1][inside] = w0i * verts_no[vi0] + w1i * verts_no[vi1] + w2i * verts_no[vi2]

    albedo = np.zeros((tex_sz, tex_sz, 3), dtype=np.float32)
    if cov_buf.any():
        albedo[cov_buf] = np.clip(evaluate_color(pos_buf[cov_buf], nrm_buf[cov_buf]), 0.0, 1.0)
    fmask = cov_buf.copy()
    for _ in range(14):
        inv = ~fmask; acc = np.zeros_like(albedo); cnt = np.zeros(fmask.shape, dtype=np.float32)
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
            sm = np.roll(np.roll(fmask, dy, axis=0), dx, axis=1)
            acc += np.roll(np.roll(albedo, dy, axis=0), dx, axis=1) * sm[:, :, None]
            cnt += sm.astype(np.float32)
        upd = inv & (cnt > 0)
        albedo[upd] = acc[upd] / cnt[upd, None]; fmask[upd] = True

    alb_path = f"{OUT_DIR}/wolf_{tag}_albedo.png"
    Image.fromarray((np.clip(albedo, 0, 1) * 255).astype(np.uint8)).save(alb_path)
    lum = 0.299 * albedo[:, :, 0] + 0.587 * albedo[:, :, 1] + 0.114 * albedo[:, :, 2]
    gx = (np.roll(lum, -1, axis=1) - np.roll(lum, 1, axis=1)) * 1.45
    gy = (np.roll(lum, -1, axis=0) - np.roll(lum, 1, axis=0)) * 1.45
    nz = np.ones_like(gx); nl = np.sqrt(gx*gx + gy*gy + nz*nz)
    nmap = np.stack([0.5 - gx/nl*0.5, 0.5 - gy/nl*0.5, 0.5 + nz/nl*0.5], axis=-1)
    nrm_path = f"{OUT_DIR}/wolf_{tag}_normal.png"
    Image.fromarray((np.clip(nmap, 0, 1) * 255).astype(np.uint8)).save(nrm_path)
    rgh = np.clip(0.45 + lum * 0.45, 0.42, 0.90)
    rgh_path = f"{OUT_DIR}/wolf_{tag}_roughness.png"
    Image.fromarray((np.stack([rgh, rgh, rgh], axis=-1) * 255).astype(np.uint8)).save(rgh_path)

    mat = bpy.data.materials.new(f"ArmoredWolf_{tag}")
    mat.use_nodes = True
    nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.inputs['Metallic'].default_value = metallic
    img_a = bpy.data.images.load(alb_path); img_a.colorspace_settings.name = 'sRGB'; img_a.pack()
    img_r = bpy.data.images.load(rgh_path); img_r.colorspace_settings.name = 'Non-Color'; img_r.pack()
    img_n = bpy.data.images.load(nrm_path); img_n.colorspace_settings.name = 'Non-Color'; img_n.pack()
    ta = nt.nodes.new('ShaderNodeTexImage'); ta.image = img_a
    tr = nt.nodes.new('ShaderNodeTexImage'); tr.image = img_r
    tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = img_n
    nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = norm_str
    nt.links.new(ta.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(tr.outputs['Color'], bsdf.inputs['Roughness'])
    nt.links.new(tn.outputs['Color'], nm.inputs['Color'])
    nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    return mat

mat_head = bake_region("head", lambda mi: mi == head_slot, tex_sz=1024, metallic=0.02, norm_str=0.50)
mat_body = bake_region("body", lambda mi: mi not in (head_slot, eye_slot, nose_slot), tex_sz=1024, metallic=0.08, norm_str=0.40)

mat_eye = bpy.data.materials.new("WolfEyesRef")
mat_eye.use_nodes = True
nte = mat_eye.node_tree; nte.nodes.clear()
oute = nte.nodes.new('ShaderNodeOutputMaterial')
bsdfe = nte.nodes.new('ShaderNodeBsdfPrincipled')
bsdfe.inputs['Roughness'].default_value = 0.06
bsdfe.inputs['Specular IOR Level'].default_value = 0.90
bsdfe.inputs['Emission Strength'].default_value = 0.25
img_e = bpy.data.images.load(eye_tex_path); img_e.colorspace_settings.name = 'sRGB'; img_e.pack()
te = nte.nodes.new('ShaderNodeTexImage'); te.image = img_e
nte.links.new(te.outputs['Color'], bsdfe.inputs['Base Color'])
nte.links.new(te.outputs['Color'], bsdfe.inputs['Emission Color'])
nte.links.new(bsdfe.outputs['BSDF'], oute.inputs['Surface'])

mat_nose = bpy.data.materials.new("WolfNoseLeather")
mat_nose.use_nodes = True
ntn = mat_nose.node_tree; ntn.nodes.clear()
outn = ntn.nodes.new('ShaderNodeOutputMaterial')
bsdfn = ntn.nodes.new('ShaderNodeBsdfPrincipled')
bsdfn.inputs['Base Color'].default_value = (0.018, 0.017, 0.018, 1.0)
bsdfn.inputs['Roughness'].default_value = 0.32
bsdfn.inputs['Specular IOR Level'].default_value = 0.45
ntn.links.new(bsdfn.outputs['BSDF'], outn.inputs['Surface'])

for i in range(len(wolf.data.materials)):
    if i == eye_slot: wolf.data.materials[i] = mat_eye
    elif i == nose_slot: wolf.data.materials[i] = mat_nose
    elif i == head_slot: wolf.data.materials[i] = mat_head
    else: wolf.data.materials[i] = mat_body

# ============================================================
# 5. RIG & ANIMATIONS
# ============================================================
bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0, 0))
arm_obj = bpy.context.active_object
arm_obj.name = "ArmoredWolfRig"
arm = arm_obj.data
for b in list(arm.edit_bones):
    arm.edit_bones.remove(b)
def add_bone(name, head, tail, parent=None, deform=True):
    b = arm.edit_bones.new(name)
    b.head = Vector(head); b.tail = Vector(tail); b.use_deform = deform
    if parent: b.parent = arm.edit_bones[parent]
    return b

add_bone("Root",   (0,  0.00, 0.64), (0, -0.08, 0.64), None, False)
add_bone("Spine",  (0,  0.30, 0.64), (0, -0.06, 0.65), "Root")
add_bone("Chest",  (0, -0.06, 0.65), (0, -0.36, 0.68), "Spine")
add_bone("Neck",   (0, -0.36, 0.68), (0, -0.54, 0.80), "Chest")
add_bone("Head",   (0, -0.54, 0.80), (0, -0.84, 0.79), "Neck")
add_bone("SwordSocket", (0, -0.76, 0.755), (0, -0.88, 0.755), "Head", False)
add_bone("Tail1",  (0,  0.42, 0.64), (0,  0.62, 0.50), "Spine")
add_bone("Tail2",  (0,  0.62, 0.50), (0,  0.80, 0.34), "Tail1")

for side, pfx in [(-1, "FL"), (1, "FR")]:
    x = side * 0.13
    add_bone(f"{pfx}_Upper", (x, -0.28, 0.60), (x, -0.29, 0.36), "Chest")
    add_bone(f"{pfx}_Lower", (x, -0.29, 0.36), (x, -0.30, 0.08), f"{pfx}_Upper")
    add_bone(f"{pfx}_Paw",   (x, -0.30, 0.08), (x, -0.38, 0.02), f"{pfx}_Lower")

for side, pfx in [(-1, "BL"), (1, "BR")]:
    x = side * 0.13
    add_bone(f"{pfx}_Upper", (x,  0.30, 0.60), (x,  0.36, 0.36), "Spine")
    add_bone(f"{pfx}_Lower", (x,  0.36, 0.36), (x,  0.33, 0.08), f"{pfx}_Upper")
    add_bone(f"{pfx}_Paw",   (x,  0.33, 0.08), (x,  0.25, 0.02), f"{pfx}_Lower")

bpy.ops.object.mode_set(mode='OBJECT')

deform_bones = [b for b in arm.bones if b.use_deform]
vgs = {b.name: wolf.vertex_groups.new(name=b.name) for b in deform_bones}
bone_segs = [(b.name, b.head_local.copy(), b.tail_local.copy()) for b in deform_bones]

def pt_seg_dist(p, a, b):
    ab = b - a; l2 = ab.length_squared
    if l2 < 1e-8: return (p - a).length
    t = max(0.0, min(1.0, (p - a).dot(ab) / l2))
    return (p - (a + ab * t)).length

for v in wolf.data.vertices:
    p = v.co
    dists = []
    for bname, a, b in bone_segs:
        d = pt_seg_dist(p, a, b)
        if bname.startswith("FL") and (p.x > 0.01 or p.y > 0.05): d += 0.5
        if bname.startswith("FR") and (p.x < -0.01 or p.y > 0.05): d += 0.5
        if bname.startswith("BL") and (p.x > 0.01 or p.y < -0.05): d += 0.5
        if bname.startswith("BR") and (p.x < -0.01 or p.y < -0.05): d += 0.5
        dists.append((d, bname))
    dists.sort(key=lambda x: x[0])
    top = dists[:3]
    ws = [1.0 / ((d + 0.028) ** 3.6) for d, _ in top]
    s = sum(ws)
    for (d, bname), w in zip(top, ws):
        vgs[bname].add([v.index], w / s, 'REPLACE')

wolf.parent = arm_obj
mod = wolf.modifiers.new("Armature", 'ARMATURE'); mod.object = arm_obj

bpy.context.view_layer.objects.active = arm_obj
bpy.ops.object.mode_set(mode='POSE')
pb = arm_obj.pose.bones
for b in pb: b.rotation_mode = 'XYZ'

def reset_pose():
    for b in pb: b.location = (0,0,0); b.rotation_euler = (0,0,0)

def key_all(frame):
    for b in pb:
        b.keyframe_insert(data_path="rotation_euler", frame=frame)
        if b.name == "Root": b.keyframe_insert(data_path="location", frame=frame)

def build_action(name, total_frames, fn):
    act = bpy.data.actions.new(name=name)
    arm_obj.animation_data_create()
    arm_obj.animation_data.action = act
    for f in range(1, total_frames + 1, 2):
        reset_pose(); fn((f - 1) / max(1, total_frames - 1)); key_all(f)
    reset_pose(); fn(1.0); key_all(total_frames)
    track = arm_obj.animation_data.nla_tracks.new(); track.name = name
    strip = track.strips.new(name, 1, act); strip.name = name

def anim_idle(t):
    s = math.sin(t * math.pi * 2)
    pb["Root"].location = (0, 0, s * 0.015)
    pb["Chest"].rotation_euler = (s * 0.025, 0, 0)
    pb["Head"].rotation_euler = (-s * 0.03, 0, math.sin(t * math.pi * 2) * 0.05)
    pb["Tail1"].rotation_euler = (s * 0.06, 0, math.cos(t * math.pi * 2) * 0.14)
    pb["Tail2"].rotation_euler = (s * 0.08, 0, math.sin(t * math.pi * 2) * 0.18)

def anim_run(t):
    ph = t * math.pi * 2
    pb["Root"].location = (0, 0, math.sin(ph) * 0.075)
    pb["Spine"].rotation_euler = (math.cos(ph) * 0.16, 0, 0)
    pb["Chest"].rotation_euler = (-math.cos(ph) * 0.13, 0, 0)
    pb["Neck"].rotation_euler = (math.cos(ph) * 0.09, 0, 0)
    pb["Head"].rotation_euler = (-math.cos(ph) * 0.07, 0, 0)
    pb["Tail1"].rotation_euler = (-0.28 + math.sin(ph) * 0.16, 0, 0)
    pb["Tail2"].rotation_euler = (math.sin(ph - 0.6) * 0.20, 0, 0)
    for pfx, off in [("FL", 0.0), ("FR", 0.55)]:
        s = math.sin(ph + off); c = math.cos(ph + off)
        pb[f"{pfx}_Upper"].rotation_euler = (s * 0.68, 0, 0)
        pb[f"{pfx}_Lower"].rotation_euler = (max(0, -c) * 0.68, 0, 0)
        pb[f"{pfx}_Paw"].rotation_euler   = (-s * 0.30, 0, 0)
    for pfx, off in [("BL", math.pi), ("BR", math.pi + 0.55)]:
        s = math.sin(ph + off); c = math.cos(ph + off)
        pb[f"{pfx}_Upper"].rotation_euler = (s * 0.72, 0, 0)
        pb[f"{pfx}_Lower"].rotation_euler = (-max(0, c) * 0.65, 0, 0)
        pb[f"{pfx}_Paw"].rotation_euler   = (s * 0.28, 0, 0)

def anim_atk1(t):
    s = math.sin(t * math.pi)
    sweep = -1.1 + 2.3 * (1 - (1 - t) ** 3)
    pb["Root"].location = (0, -s * 0.10, s * 0.05)
    pb["Chest"].rotation_euler = (0.10 * s, 0, sweep * 0.26)
    pb["Neck"].rotation_euler = (0.06 * s, 0, sweep * 0.38)
    pb["Head"].rotation_euler = (0.04 * s, 0, sweep * 0.52)

def anim_atk2(t):
    s = math.sin(t * math.pi)
    sweep = 1.15 - 2.35 * (1 - (1 - t) ** 3)
    pb["Root"].location = (0, -s * 0.12, s * 0.06)
    pb["Chest"].rotation_euler = (0.12 * s, 0, sweep * 0.28)
    pb["Neck"].rotation_euler = (0.08 * s, 0, sweep * 0.40)
    pb["Head"].rotation_euler = (0.05 * s, 0, sweep * 0.55)

def anim_atk_heavy(t):
    s = math.sin(t * math.pi)
    pb["Root"].location = (0, -s * 0.16, math.sin(t * math.pi) * 0.24)
    pb["Spine"].rotation_euler = (-0.28 * math.sin(t * math.pi * 2), 0, 0)
    pb["Chest"].rotation_euler = (0.30 * math.sin(t * math.pi * 2), 0, 0)
    pb["Neck"].rotation_euler = (0.35 * (t - 0.3), 0, 0)
    pb["Head"].rotation_euler = (0.45 * (t - 0.3), 0, 0)

def anim_dodge(t):
    s = math.sin(t * math.pi)
    pb["Root"].location = (0, -s * 0.22, -0.06 * s + 0.14 * math.sin(t * math.pi))
    pb["Spine"].rotation_euler = (0.20 * s, 0, 0)
    pb["Head"].rotation_euler = (-0.18 * s, 0, 0)
    for pfx in ("FL", "FR"):
        pb[f"{pfx}_Upper"].rotation_euler = (-0.55 * s, 0, 0)
    for pfx in ("BL", "BR"):
        pb[f"{pfx}_Upper"].rotation_euler = (0.65 * s, 0, 0)

build_action("Idle",        30, anim_idle)
build_action("Run",         20, anim_run)
build_action("Attack1",     16, anim_atk1)
build_action("Attack2",     16, anim_atk2)
build_action("AttackHeavy", 24, anim_atk_heavy)
build_action("Dodge",       14, anim_dodge)

arm_obj.animation_data.action = None
reset_pose()
bpy.ops.object.mode_set(mode='OBJECT')

bpy.ops.object.select_all(action='DESELECT')
arm_obj.select_set(True); wolf.select_set(True)
bpy.context.view_layer.objects.active = arm_obj
bpy.ops.export_scene.gltf(
    filepath=GLB_OUT,
    export_format='GLB',
    use_selection=True,
    export_animations=True,
    export_nla_strips=True,
    export_force_sampling=True,
)
shutil.copy2(GLB_OUT, f"{BAK_DIR}/armored_wolf_{TS}.glb")

# ============================================================
# 6. RENDER ALL 5 ANGLES VS NUSHI'S REFS!
# ============================================================
scene.render.engine = 'BLENDER_EEVEE_NEXT'
scene.eevee.taa_render_samples = 32
scene.render.resolution_x = 480
scene.render.resolution_y = 480
scene.render.image_settings.file_format = 'PNG'
world = bpy.data.worlds.new("W"); scene.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs[0].default_value = (0.32, 0.33, 0.35, 1.0)
world.node_tree.nodes["Background"].inputs[1].default_value = 0.9

def add_light(name, loc, energy, size=2.5, rot=(0.6, 0, 0.5)):
    ld = bpy.data.lights.new(name, 'AREA'); ld.energy = energy; ld.size = size
    lo = bpy.data.objects.new(name, ld); scene.collection.objects.link(lo)
    lo.location = loc; lo.rotation_euler = rot

add_light("Key", (2.2, -2.5, 2.8), 260, 2.5, (0.75, 0, 0.6))
add_light("Fill", (-2.2, -1.5, 1.6), 130, 3.0, (1.1, 0, -0.9))
add_light("Rim", (-0.2, 2.4, 2.2), 160, 2.0, (1.0, 0, 3.1))

cam_d = bpy.data.cameras.new("Cam"); cam_d.lens = 55
cam = bpy.data.objects.new("Cam", cam_d); scene.collection.objects.link(cam); scene.camera = cam

def render_view(loc, target, out_path, lens=55):
    cam_d.lens = lens
    cam.location = Vector(loc)
    d = Vector(target) - cam.location
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    scene.render.filepath = out_path
    bpy.ops.render.render(write_still=True)

p34    = "/workspace/wolf-slayer-game/previews/armored_wolf_preview.png"
pside  = "/workspace/wolf-slayer-game/previews/armored_wolf_side.png"
pfront = "/workspace/wolf-slayer-game/previews/armored_wolf_front.png"
pback  = "/workspace/wolf-slayer-game/previews/armored_wolf_back.png"
phead  = "/workspace/wolf-slayer-game/previews/armored_wolf_head.png"

render_view((1.85, -1.35, 0.90), (0.0, -0.05, 0.56), p34,    lens=52)
render_view((2.35, -0.02, 0.58), (0.0, -0.02, 0.56), pside,  lens=52)
render_view((0.0,  -2.20, 0.68), (0.0, -0.10, 0.54), pfront, lens=55)
render_view((1.55,  1.55, 0.98), (0.0,  0.10, 0.54), pback,  lens=52)
render_view((0.03, -1.52, 0.91), (0.0, -0.60, 0.85), phead,  lens=82)

def fit_sq(path, sz=480):
    im = Image.open(path).convert("RGB")
    im.thumbnail((sz, sz), Image.LANCZOS)
    bg = Image.new("RGB", (sz, sz), (245, 245, 245))
    bg.paste(im, ((sz - im.width)//2, (sz - im.height)//2))
    return bg

grid = Image.new("RGB", (960, 2400), (24, 24, 26))
pairs = [
    (p34,    REF_34,     "3D WOLF (3/4)",       "NUSHI REF (3/4)"),
    (pside,  REF_LEFT,   "3D WOLF (SIDE)",      "NUSHI REF (SIDE)"),
    (pfront, REF_FRONT,  "3D WOLF (FRONT)",     "NUSHI REF (FRONT)"),
    (pback,  REF_BACK,   "3D WOLF (BACK/TAIL)", "NUSHI REF (BACK/TAIL)"),
    (phead,  REF_FACE_F, "3D WOLF (HEAD/EYES)", "NUSHI REF (HEAD/EYES)"),
]
draw = ImageDraw.Draw(grid)
for row, (mp, rp, ml, rl) in enumerate(pairs):
    grid.paste(fit_sq(mp, 480), (0, row * 480))
    grid.paste(fit_sq(rp, 480), (480, row * 480))
    draw.rectangle([8, row*480 + 8, 225, row*480 + 30], fill=(15, 15, 18))
    draw.text((14, row*480 + 13), ml, fill=(240, 240, 240))
    draw.rectangle([488, row*480 + 8, 710, row*480 + 30], fill=(15, 15, 18))
    draw.text((494, row*480 + 13), rl, fill=(240, 240, 240))

out_cmp = "/workspace/wolf-slayer-game/previews/wolf_vs_reference.png"
grid.save(out_cmp)
shutil.copy2(out_cmp, f"{BAK_DIR}/wolf_vs_reference_{TS}.png")
print(f"Saved Wolf v11 + backup {TS}!")
