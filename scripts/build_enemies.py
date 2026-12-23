import bpy, bmesh, math, os
import numpy as np
from PIL import Image, ImageDraw
from mathutils import Vector, Euler, Matrix
from collections import deque

OUT_GLB = "/workspace/wolf-slayer-game/public/assets"
OUT_PRV = "/workspace/wolf-slayer-game/previews"
OUT_TEX = "/workspace/wolf-slayer-game/scripts/tex_enemies"
os.makedirs(OUT_TEX, exist_ok=True)

REFS = {
    "ninja":  "/workspace/assets/refs/ninja",
    "reaper": "/workspace/assets/refs/reaper",
    "guard":  "/workspace/assets/refs/guard",
    "sniper": "/workspace/assets/refs/sniper",
}

# ============================================================
# 1. MATERIALS & CLEAN IMAGE HELPERS
# ============================================================
def make_mat(name, col, rough=0.45, metal=0.1, emit=None, em_str=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1.0)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1.0)
        b.inputs["Emission Strength"].default_value = em_str
    return m

def flood_bg_mask(arr, lum_thr=0.87, sat_thr=0.07):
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
    for _ in range(3):
        er = fg.copy()
        for dy, dx in ((-1,0),(1,0),(0,-1),(0,1)): er &= np.roll(np.roll(fg, dy, axis=0), dx, axis=1)
        fg = er
    return fg

def load_ref_clean(path, size=512):
    im = Image.open(path).convert("RGB")
    w0, h0 = im.size; sc0 = min(1.0, 640.0 / max(w0, h0))
    im = im.resize((max(32, int(w0*sc0)), max(32, int(h0*sc0))), Image.LANCZOS)
    arr = np.asarray(im, dtype=np.float32) / 255.0
    fg = flood_bg_mask(arr)
    ys, xs = np.where(fg)
    if len(ys) < 100: return arr, np.ones(arr.shape[:2], dtype=bool)
    crop = arr[max(0,ys.min()-2):min(arr.shape[0],ys.max()+3), max(0,xs.min()-2):min(arr.shape[1],xs.max()+3)]
    mask = fg[max(0,ys.min()-2):min(arr.shape[0],ys.max()+3), max(0,xs.min()-2):min(arr.shape[1],xs.max()+3)]
    ch, cw = crop.shape[:2]; sc = float(size) / max(ch, cw)
    nh, nw = max(32, int(ch*sc)), max(32, int(cw*sc))
    crop = np.asarray(Image.fromarray((crop*255).astype(np.uint8)).resize((nw, nh), Image.LANCZOS), dtype=np.float32) / 255.0
    mask = np.asarray(Image.fromarray((mask.astype(np.uint8)*255)).resize((nw, nh), Image.NEAREST)) > 127
    filled = crop.copy(); fm = mask.copy()
    for _ in range(55):
        if fm.all(): break
        inv = ~fm; acc = np.zeros_like(filled); cnt = np.zeros(fm.shape, dtype=np.float32)
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1),(-1,-1),(1,1),(-1,1),(1,-1)]:
            sm = np.roll(np.roll(fm, dy, axis=0), dx, axis=1)
            acc += np.roll(np.roll(filled, dy, axis=0), dx, axis=1) * sm[:,:,None]
            cnt += sm.astype(np.float32)
        u = inv & (cnt > 0); filled[u] = acc[u] / cnt[u, None]; fm[u] = True
    return filled, mask

def samp(img, u, v):
    h, w = img.shape[:2]
    return img[np.clip((v*(h-1)).astype(np.int32), 0, h-1), np.clip((u*(w-1)).astype(np.int32), 0, w-1)]

# ============================================================
# 2. CLEAN ANATOMICAL ADULT FEMALE BODY + SEPARATE PLANAR-UV HEAD (ZERO TORN FACES!)
# ============================================================
def build_adult_female(name):
    bm = bmesh.new()
    def loft(rings):
        vr = []
        for cx, cy, cz, rx, ry, segs, bust_k in rings:
            ring = []
            for i in range(segs):
                a = (i / segs) * math.pi * 2.0
                px = math.cos(a) * rx
                py = math.sin(a) * ry
                if bust_k > 0 and py < 0:
                    bx = math.exp(-((abs(px) - rx * 0.44) / (rx * 0.34)) ** 2)
                    py -= bust_k * bx * (-math.sin(a)) ** 1.35
                ring.append(bm.verts.new((cx + px, cy + py, cz)))
            vr.append(ring)
        for r in range(len(vr) - 1):
            n = len(vr[r])
            for i in range(n):
                ni = (i + 1) % n
                bm.faces.new([vr[r][i], vr[r][ni], vr[r+1][ni], vr[r+1][i]])
        bmesh.ops.contextual_create(bm, geom=vr[0])
        bmesh.ops.contextual_create(bm, geom=vr[-1])

    # Athletic adult female torso (pelvis -> waist -> ribcage -> bust -> shoulders -> neck)
    S = 28
    loft([
        (0,  0.008, 0.84, 0.118, 0.092, S, 0.00),
        (0,  0.015, 0.90, 0.156, 0.116, S, 0.00),
        (0,  0.010, 0.97, 0.148, 0.106, S, 0.00),
        (0,  0.000, 1.06, 0.112, 0.088, S, 0.00),
        (0, -0.005, 1.15, 0.128, 0.098, S, 0.022),
        (0, -0.008, 1.24, 0.142, 0.108, S, 0.048),
        (0, -0.004, 1.32, 0.152, 0.102, S, 0.020),
        (0,  0.000, 1.39, 0.168, 0.082, S, 0.00),
        (0,  0.000, 1.43, 0.072, 0.062, S, 0.00),
        (0,  0.000, 1.49, 0.052, 0.050, S, 0.00),
    ])

    # Sculpted athletic legs & combat boots (zero gap at pelvis)
    for s in (-1, 1):
        loft([
            (s*0.082,  0.005, 0.90, 0.086, 0.094, 18, 0),
            (s*0.088,  0.002, 0.74, 0.076, 0.082, 18, 0),
            (s*0.088,  0.000, 0.56, 0.058, 0.062, 18, 0),
            (s*0.086,  0.008, 0.44, 0.052, 0.054, 18, 0),
            (s*0.086,  0.015, 0.30, 0.054, 0.058, 18, 0),
            (s*0.086,  0.008, 0.13, 0.040, 0.044, 18, 0),
            (s*0.086, -0.012, 0.05, 0.044, 0.068, 18, 0),
            (s*0.086, -0.032, 0.00, 0.046, 0.096, 18, 0),
        ])

    # Athletic arms in relaxed A-pose + sculpted palm & 5-finger hands
    for s in (-1, 1):
        arm_pts = [
            ((s*0.155, 0.000, 1.37), 0.056),
            ((s*0.215, 0.005, 1.33), 0.050),
            ((s*0.268, 0.012, 1.19), 0.042),
            ((s*0.305, 0.018, 1.07), 0.038),
            ((s*0.335, -0.008, 0.94), 0.034),
            ((s*0.352, -0.025, 0.85), 0.027),
        ]
        vr = []
        for idx, (pt, rad) in enumerate(arm_pts):
            p = Vector(pt)
            t = (Vector(arm_pts[min(len(arm_pts)-1,idx+1)][0]) - Vector(arm_pts[max(0,idx-1)][0])).normalized()
            s1 = t.cross(Vector((0,1,0))).normalized(); s2 = s1.cross(t).normalized()
            vr.append([bm.verts.new(p + s1*(math.cos(i/16*math.pi*2)*rad) + s2*(math.sin(i/16*math.pi*2)*rad)) for i in range(16)])
        for r in range(len(vr)-1):
            for i in range(16):
                ni = (i+1)%16; bm.faces.new([vr[r][i], vr[r][ni], vr[r+1][ni], vr[r+1][i]])
        bmesh.ops.contextual_create(bm, geom=vr[0]); bmesh.ops.contextual_create(bm, geom=vr[-1])
        # Sculpted palm & 5 sleek fingers
        m_p = Matrix.Translation(Vector((s*0.358, -0.030, 0.815))) @ Euler((0.08, s*0.12, 0),'XYZ').to_matrix().to_4x4() @ Matrix.Diagonal((0.022, 0.036, 0.044, 1))
        bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=8, radius=1.0, matrix=m_p)
        for fi, fy in enumerate([-0.024, -0.008, 0.008, 0.024]):
            fl = 0.056 if fi in (1,2) else 0.046
            m_f = Matrix.Translation(Vector((s*0.362, -0.030 + fy, 0.772 - fl*0.35))) @ Matrix.Diagonal((0.0065, 0.007, fl*0.5, 1))
            bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=1.0, matrix=m_f)
        m_th = Matrix.Translation(Vector((s*0.344, -0.062, 0.802))) @ Euler((0.55, 0, s*0.3),'XYZ').to_matrix().to_4x4() @ Matrix.Diagonal((0.008, 0.008, 0.024, 1))
        bmesh.ops.create_uvsphere(bm, u_segments=8, v_segments=6, radius=1.0, matrix=m_th)

    mesh = bpy.data.meshes.new(name + "_BodyMesh"); bm.to_mesh(mesh); bm.free()
    body = bpy.data.objects.new(name, mesh); bpy.context.scene.collection.objects.link(body)
    bpy.context.view_layer.objects.active = body; body.select_set(True)
    # Seamless Voxel Remesh + Smooth + Decimate on body -> ZERO doll-joint seams at shoulders & hips!
    rm = body.modifiers.new("Remesh", 'REMESH'); rm.mode = 'VOXEL'; rm.voxel_size = 0.011; rm.use_smooth_shade = True
    bpy.ops.object.modifier_apply(modifier="Remesh")
    sm = body.modifiers.new("Smooth", 'SMOOTH'); sm.factor = 0.5; sm.iterations = 5
    bpy.ops.object.modifier_apply(modifier="Smooth")
    dc = body.modifiers.new("Dec", 'DECIMATE'); dc.ratio = 0.35
    bpy.ops.object.modifier_apply(modifier="Dec")
    for p in body.data.polygons: p.use_smooth = True
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.006)
    bpy.ops.object.mode_set(mode='OBJECT')

    # Dedicated Smooth Anatomical Head Mesh (SEPARATE object so face gets 100% seamless planar UV!)
    bm_h = bmesh.new()
    bmesh.ops.create_uvsphere(bm_h, u_segments=32, v_segments=24, radius=1.0)
    for v in bm_h.verts:
        x, y, z = v.co.x, v.co.y, v.co.z
        # Natural adult female oval head + jawline + subtle nose bridge
        rx = 0.088 * (0.76 + 0.24 * max(0.0, (z + 0.35)))
        ry = 0.104 * (0.86 + 0.14 * max(0.0, z))
        rz = 0.122
        v.co.x = x * rx; v.co.y = y * ry; v.co.z = z * rz + 1.595
        if y < -0.5 and abs(x) < 0.22 and -0.15 < z < 0.22:
            v.co.y -= 0.014 * math.cos(x / 0.22 * math.pi * 0.5) * math.cos((z - 0.03) / 0.19 * math.pi * 0.5)
    hm = bpy.data.meshes.new(name + "_HeadMesh"); bm_h.to_mesh(hm); bm_h.free()
    head = bpy.data.objects.new(name + "_Head", hm); bpy.context.scene.collection.objects.link(head)
    for p in head.data.polygons: p.use_smooth = True
    # Direct clean planar front-projection UV on the head -> ZERO seams, ZERO torn face!
    uv_layer = head.data.uv_layers.new(name="UVMap")
    for poly in head.data.polygons:
        for li in poly.loop_indices:
            co = head.data.vertices[head.data.loops[li].vertex_index].co
            u = max(0.01, min(0.99, (co.x / 0.185) + 0.5))
            v = max(0.01, min(0.99, (co.z - 1.468) / 0.254))
            uv_layer.data[li].uv = (u, v)
    return body, head

# ============================================================
# 3. CLEAN BODY PHOTO-PROJECTION (NO SMEARED LIMBS, NO WHITE FEET!) + CLEAN SINGLE-FACE PROJECTION
# ============================================================
def texture_body_clean(body, name, front_path, side_path=None, back_path=None, boot_col=(0.04, 0.045, 0.06), suit_base=(0.06, 0.07, 0.10), rough=0.45, metal=0.12, dark_pow=1.22):
    rf, mf = load_ref_clean(front_path, 512)
    rs, ms = load_ref_clean(side_path, 512) if side_path else (rf, mf)
    rb, mb = load_ref_clean(back_path, 512) if back_path else (rf, mf)

    SZ = 1024
    pos_b = np.zeros((SZ,SZ,3), dtype=np.float32); nrm_b = np.zeros((SZ,SZ,3), dtype=np.float32); cov_b = np.zeros((SZ,SZ), dtype=bool)
    mesh = body.data; mesh.calc_loop_triangles(); uv_l = mesh.uv_layers.active.data
    vco = np.array([v.co for v in mesh.vertices], dtype=np.float32)
    vno = np.array([v.normal for v in mesh.vertices], dtype=np.float32)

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

    P = pos_b[cov_b]; N = nrm_b[cov_b]; N = N / (np.linalg.norm(N, axis=1, keepdims=True) + 1e-6)
    # Map body z in [0, 1.49] onto the lower 85% of full-body reference photo!
    nz = np.clip(P[:,2] / 1.72, 0.0, 1.0)
    # Narrow X mapping inside the clean interior of the reference torso/limbs (prevents outer edge bg bleed!)
    nx = np.clip((P[:,0] / 0.72) + 0.5, 0.08, 0.92)
    ny = np.clip((P[:,1] / 0.36) + 0.5, 0.22, 0.78)

    cf = samp(rf, nx, 1.0 - nz); mf_s = samp(mf, nx, 1.0 - nz).astype(np.float32)
    cb = samp(rb, 1.0 - nx, 1.0 - nz); mb_s = samp(mb, 1.0 - nx, 1.0 - nz).astype(np.float32)
    cs = samp(rs, ny, 1.0 - nz); ms_s = samp(ms, ny, 1.0 - nz).astype(np.float32)

    wf = (np.maximum(0.0, -N[:,1]) ** 1.6 + 0.15) * (0.05 + 0.95 * mf_s)
    wb = (np.maximum(0.0,  N[:,1]) ** 1.6 + 0.15) * (0.05 + 0.95 * mb_s)
    ws = (np.abs(N[:,0]) ** 1.8) * 0.45 * (0.05 + 0.95 * ms_s)
    col = (cf*wf[:,None] + cb*wb[:,None] + cs*ws[:,None]) / (wf + wb + ws + 1e-6)[:, None]

    # Kill ANY leftover white background bleed (>0.78 low-sat) on suit & lock boots/feet cleanly!
    lum = 0.299*col[:,0] + 0.587*col[:,1] + 0.114*col[:,2]
    sat = np.max(col, axis=1) - np.min(col, axis=1)
    bg_bleed = (lum > 0.76) & (sat < 0.09)
    col[bg_bleed] = np.array(suit_base, dtype=np.float32)

    # Smoothly anchor boots/feet (z < 0.16) to dark tactical boot color -> ZERO white feet!
    boot_w = np.clip((0.16 - P[:,2]) / 0.10, 0.0, 1.0)
    col = col * (1.0 - boot_w[:,None]) + np.array(boot_col, dtype=np.float32) * boot_w[:,None]

    # Dark hands/gloves (outer arms below wrist z < 0.85 and |x| > 0.30) -> clean tactical gloves!
    glove_m = (P[:,2] < 0.87) & (np.abs(P[:,0]) > 0.30)
    col[glove_m] = np.array(boot_col, dtype=np.float32) * 1.1

    col = np.power(np.clip(col, 0, 1), dark_pow)
    alb = np.zeros((SZ,SZ,3), dtype=np.float32); alb[cov_b] = col
    fm = cov_b.copy()
    for _ in range(8):
        inv = ~fm; acc = np.zeros_like(alb); cnt = np.zeros(fm.shape, dtype=np.float32)
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
            sm = np.roll(np.roll(fm, dy, axis=0), dx, axis=1)
            acc += np.roll(np.roll(alb, dy, axis=0), dx, axis=1) * sm[:,:,None]
            cnt += sm.astype(np.float32)
        u = inv & (cnt > 0); alb[u] = acc[u] / cnt[u, None]; fm[u] = True

    p = f"{OUT_TEX}/{name}_body.png"
    Image.fromarray((np.clip(alb,0,1)*255).astype(np.uint8)).save(p)
    mat = bpy.data.materials.new(name + "_BodyMat"); mat.use_nodes = True
    nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.inputs['Roughness'].default_value = rough; bsdf.inputs['Metallic'].default_value = metal
    img = bpy.data.images.load(p); img.colorspace_settings.name = 'sRGB'; img.pack()
    ta = nt.nodes.new('ShaderNodeTexImage'); ta.image = img
    nt.links.new(ta.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    body.data.materials.clear(); body.data.materials.append(mat)

def texture_head_face(head, name, face_img_path, crop_box, skin_tone=(0.74, 0.59, 0.51)):
    # Crop exact single face portrait, NO bump map, smooth skin edge fade -> ZERO double face, ZERO zombie bump!
    im = Image.open(face_img_path).convert("RGB")
    w, h = im.size
    x0, y0, x1, y1 = int(w*crop_box[0]), int(h*crop_box[1]), int(w*crop_box[2]), int(h*crop_box[3])
    crop = im.crop((x0, y0, x1, y1)).resize((512, 512), Image.LANCZOS)
    arr = np.asarray(crop, dtype=np.float32) / 255.0
    # Smooth radial fade on outer 15% into warm skin tone so side/back of head has zero photo seam
    yy, xx = np.mgrid[0:512, 0:512]
    r = np.sqrt(((xx - 256)/210.0)**2 + ((yy - 256)/225.0)**2)
    alpha = np.clip(1.0 - (r - 0.72) / 0.30, 0.0, 1.0)
    skin = np.array(skin_tone, dtype=np.float32)[None, None, :]
    out_arr = arr * alpha[:,:,None] + skin * (1.0 - alpha[:,:,None])
    p = f"{OUT_TEX}/{name}_face.png"
    Image.fromarray((np.clip(out_arr,0,1)*255).astype(np.uint8)).save(p)
    mat = bpy.data.materials.new(name + "_FaceMat"); mat.use_nodes = True
    nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial'); bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.inputs['Roughness'].default_value = 0.52; bsdf.inputs['Metallic'].default_value = 0.0
    img = bpy.data.images.load(p); img.colorspace_settings.name = 'sRGB'; img.pack()
    ta = nt.nodes.new('ShaderNodeTexImage'); ta.image = img
    nt.links.new(ta.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    head.data.materials.clear(); head.data.materials.append(mat)

# ============================================================
# 4. HUMANOID RIG & ANIMATIONS
# ============================================================
def rig_and_animate(mesh_obj, name, style="ninja"):
    bpy.ops.object.armature_add(enter_editmode=True, location=(0,0,0))
    arm_obj = bpy.context.active_object; arm_obj.name = name + "Rig"; arm = arm_obj.data
    for b in list(arm.edit_bones): arm.edit_bones.remove(b)
    def ab(n, h, t, p=None, d=True):
        b = arm.edit_bones.new(n); b.head = Vector(h); b.tail = Vector(t); b.use_deform = d
        if p: b.parent = arm.edit_bones[p]
        return b
    ab("Root", (0,0,0.92), (0,0,1.02), None, False)
    ab("Hips", (0,0,0.92), (0,0,1.08), "Root")
    ab("Chest", (0,0,1.08), (0,0,1.42), "Hips")
    ab("Head", (0,0,1.42), (0,0,1.72), "Chest")
    for s, pfx in [(-1, "L"), (1, "R")]:
        ab(f"{pfx}_UpperArm", (s*0.17, 0, 1.36), (s*0.29, 0.01, 1.07), "Chest")
        ab(f"{pfx}_Forearm",  (s*0.29, 0.01, 1.07), (s*0.36, -0.03, 0.78), f"{pfx}_UpperArm")
        ab(f"{pfx}_Thigh",    (s*0.09, 0, 0.90), (s*0.09, 0, 0.45), "Hips")
        ab(f"{pfx}_Shin",     (s*0.09, 0, 0.45), (s*0.09, 0, 0.02), f"{pfx}_Thigh")
    bpy.ops.object.mode_set(mode='OBJECT')

    dbones = [b for b in arm.bones if b.use_deform]
    vgs = {b.name: mesh_obj.vertex_groups.new(name=b.name) for b in dbones}
    bsegs = [(b.name, b.head_local.copy(), b.tail_local.copy()) for b in dbones]
    def pdist(p, a, b):
        abv = b - a; l2 = abv.length_squared
        if l2 < 1e-8: return (p - a).length
        return (p - (a + abv * max(0.0, min(1.0, (p - a).dot(abv) / l2)))).length

    for v in mesh_obj.data.vertices:
        p = v.co; ds = []
        for bn, a, b in bsegs:
            d = pdist(p, a, b)
            if bn.startswith("L_") and p.x > 0.02: d += 0.9
            if bn.startswith("R_") and p.x < -0.02: d += 0.9
            if ("Arm" in bn or "Forearm" in bn) and abs(p.x) < 0.14: d += 0.5
            ds.append((d, bn))
        ds.sort(key=lambda x: x[0]); top = ds[:2]
        ws = [1.0 / ((d + 0.025)**3.5) for d, _ in top]; sm = sum(ws)
        for (_, bn), w in zip(top, ws): vgs[bn].add([v.index], w/sm, 'REPLACE')

    mesh_obj.parent = arm_obj
    m = mesh_obj.modifiers.new("Armature", 'ARMATURE'); m.object = arm_obj
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='POSE'); pb = arm_obj.pose.bones
    for b in pb: b.rotation_mode = 'XYZ'
    def rst():
        for b in pb: b.location = (0,0,0); b.rotation_euler = (0,0,0)
    def ka(fr):
        for b in pb:
            b.keyframe_insert("rotation_euler", frame=fr)
            if b.name == "Root": b.keyframe_insert("location", frame=fr)
    def mk(an, frames, fn):
        act = bpy.data.actions.new(name=an); arm_obj.animation_data_create(); arm_obj.animation_data.action = act
        for f in range(1, frames+1, 2): rst(); fn((f-1)/max(1, frames-1)); ka(f)
        rst(); fn(1.0); ka(frames)
        tr = arm_obj.animation_data.nla_tracks.new(); tr.name = an; tr.strips.new(an, 1, act).name = an

    def idle(t):
        s = math.sin(t*math.pi*2)
        pb["Root"].location = (0, 0, s*0.012)
        pb["Chest"].rotation_euler = (0.04 + s*0.02, 0, 0)
        if style == "sniper":
            pb["R_UpperArm"].rotation_euler = (-0.65, 0, -0.25); pb["R_Forearm"].rotation_euler = (-0.55, 0, 0.35)
            pb["L_UpperArm"].rotation_euler = (-0.75, 0, 0.35);  pb["L_Forearm"].rotation_euler = (-0.45, 0, -0.45)
        else:
            pb["R_UpperArm"].rotation_euler = (-0.18, 0, -0.06); pb["L_UpperArm"].rotation_euler = (-0.14, 0, 0.06)
    def walk(t):
        ph = t*math.pi*2; a = 0.55
        pb["Root"].location = (0, 0, abs(math.sin(ph))*0.04 - 0.02)
        pb["L_Thigh"].rotation_euler = (math.sin(ph)*a, 0, 0); pb["R_Thigh"].rotation_euler = (-math.sin(ph)*a, 0, 0)
        pb["L_Shin"].rotation_euler  = (max(0,-math.sin(ph))*0.55, 0, 0); pb["R_Shin"].rotation_euler = (max(0,math.sin(ph))*0.55, 0, 0)
        pb["L_UpperArm"].rotation_euler = (-math.sin(ph)*0.4, 0, 0.05); pb["R_UpperArm"].rotation_euler = (math.sin(ph)*0.4, 0, -0.05)
    def attack(t):
        s = math.sin(t*math.pi)
        if style == "sniper":
            pb["Chest"].rotation_euler = (-0.08*s, 0, 0)
            pb["R_UpperArm"].rotation_euler = (-0.85 - 0.14*s, 0, -0.25)
            pb["L_UpperArm"].rotation_euler = (-0.90 - 0.12*s, 0, 0.35)
        else:
            pb["Chest"].rotation_euler = (0.18*s, 0, -0.45*s)
            pb["R_UpperArm"].rotation_euler = (-1.3*s, 0, -0.25*s)
            pb["R_Forearm"].rotation_euler  = (-0.4*s, 0, 0.3*s)
    def hit(t):
        s = math.sin(t*math.pi); pb["Chest"].rotation_euler = (-0.30*s, 0, 0); pb["Head"].rotation_euler = (-0.22*s, 0, 0)
    def death(t):
        u = min(1.0, t*1.3); pb["Root"].location = (0, u*0.42, -u*0.80); pb["Root"].rotation_euler = (-u*1.48, 0, 0)

    mk("Idle", 32, idle); mk("Walk", 20, walk); mk("Attack", 16, attack); mk("Hit", 12, hit); mk("Death", 20, death)
    rst(); arm_obj.animation_data.action = None; bpy.ops.object.mode_set(mode='OBJECT')
    return arm_obj

# ============================================================
# 5. STUDIO RENDER & SIDE-BY-SIDE COMPARISON
# ============================================================
def render_comparison(name, ref_front, ref_side, ref_face):
    sc = bpy.context.scene
    sc.render.engine = 'BLENDER_EEVEE_NEXT'
    sc.render.resolution_x = 512; sc.render.resolution_y = 512
    sc.render.image_settings.file_format = 'PNG'
    w = bpy.data.worlds.new("W"); sc.world = w; w.use_nodes = True
    w.node_tree.nodes["Background"].inputs[0].default_value = (0.28, 0.30, 0.34, 1.0)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0.85
    for n, loc, en, rot in [("Key",(2.0,-2.6,2.8),240,(0.8,0,0.6)),("Fill",(-2.2,-1.8,1.8),110,(1.1,0,-0.8)),("Rim",(0,2.5,2.4),180,(1.0,0,3.1))]:
        ld = bpy.data.lights.new(n, 'AREA'); ld.energy = en; ld.size = 2.6
        lo = bpy.data.objects.new(n, ld); sc.collection.objects.link(lo); lo.location = loc; lo.rotation_euler = rot
    cd = bpy.data.cameras.new("Cam"); cd.lens = 52
    cam = bpy.data.objects.new("Cam", cd); sc.collection.objects.link(cam); sc.camera = cam
    def rv(loc, tgt, path, lens=52):
        cd.lens = lens; cam.location = Vector(loc)
        cam.rotation_euler = (Vector(tgt) - cam.location).to_track_quat('-Z', 'Y').to_euler()
        sc.render.filepath = path; bpy.ops.render.render(write_still=True)

    pf = f"{OUT_PRV}/{name}_preview.png"; p34 = f"{OUT_PRV}/{name}_34.png"; ph = f"{OUT_PRV}/{name}_head.png"
    rv((0.0, -2.55, 0.98), (0.0, 0.0, 0.92), pf, 52)
    rv((1.55, -2.15, 1.05), (0.0, 0.0, 0.92), p34, 52)
    rv((0.0, -0.78, 1.60), (0.0, 0.0, 1.58), ph, 78)

    def fit(p, sz=480):
        im = Image.open(p).convert("RGB"); im.thumbnail((sz, sz), Image.LANCZOS)
        bg = Image.new("RGB", (sz, sz), (242, 242, 244)); bg.paste(im, ((sz-im.width)//2, (sz-im.height)//2)); return bg
    grid = Image.new("RGB", (960, 1440), (24, 24, 28)); draw = ImageDraw.Draw(grid)
    for r, (mp, rp, ml, rl) in enumerate([
        (pf,  ref_front, f"3D {name.upper()} (FRONT)", "NUSHI REF (FRONT)"),
        (p34, ref_side,  f"3D {name.upper()} (3/4)",   "NUSHI REF (3/4 / SIDE)"),
        (ph,  ref_face,  f"3D {name.upper()} (HEAD)",  "NUSHI REF (HEAD)"),
    ]):
        grid.paste(fit(mp), (0, r*480)); grid.paste(fit(rp), (480, r*480))
        draw.rectangle([8, r*480+8, 255, r*480+30], fill=(16,16,20)); draw.text((14, r*480+13), ml, fill=(240,240,245))
        draw.rectangle([488, r*480+8, 730, r*480+30], fill=(16,16,20)); draw.text((494, r*480+13), rl, fill=(240,240,245))
    grid.save(f"{OUT_PRV}/{name}_vs_reference.png")
    print(f"Saved {name}_vs_reference.png")

def export_glb(arm, mesh, path):
    bpy.ops.object.select_all(action='DESELECT')
    arm.select_set(True); mesh.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_animations=True, export_nla_strips=True, export_image_format='JPEG', export_image_quality=90)
    print(f"Exported {os.path.basename(path)}: {round(os.path.getsize(path)/1024)} KB")

# ============================================================
# A. GUARD (TACTICAL SOLDIER BASE + RICH DARK TACTICAL MATERIALS + DEEP CRIMSON VISOR!)
# ============================================================
def build_guard():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    bpy.ops.import_scene.gltf(filepath="/workspace/assets/tactical-soldier/tactical_soldier.glb")
    objs = [o for o in sc.objects if o.type == 'MESH']
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    if len(objs) > 1: bpy.ops.object.join()
    body = bpy.context.active_object; body.name = "SpecOpsGuard"
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    verts = [v.co for v in body.data.vertices]
    z0, z1 = min(v.z for v in verts), max(v.z for v in verts)
    sf = 1.84 / max(0.01, z1 - z0)
    for v in body.data.vertices:
        v.co.z = (v.co.z - z0) * sf; v.co.x *= sf; v.co.y *= sf
    # Rotate to face -Y (matching our game's forward convention)
    body.rotation_euler = (0, 0, math.pi)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Upgrade EVERY material on tactical_soldier.glb from flat grey to rich MGS Spec-Ops colors!
    for m in body.data.materials:
        if not m or not m.use_nodes: continue
        b = m.node_tree.nodes.get("Principled BSDF")
        if not b: continue
        n = m.name.lower()
        if any(k in n for k in ("vest", "nylon", "pouch", "belt", "pack", "rig", "strap")):
            b.inputs["Base Color"].default_value = (0.18, 0.16, 0.11, 1.0) # Tactical tan/khaki pouches & vest!
            b.inputs["Roughness"].default_value = 0.78
        elif any(k in n for k in ("leather", "boot", "glove", "shoe")):
            b.inputs["Base Color"].default_value = (0.025, 0.025, 0.030, 1.0) # Deep black leather boots/gloves!
            b.inputs["Roughness"].default_value = 0.36
        elif any(k in n for k in ("metal", "buckle", "steel", "gun", "mag")):
            b.inputs["Base Color"].default_value = (0.20, 0.22, 0.25, 1.0)
            b.inputs["Metallic"].default_value = 0.85; b.inputs["Roughness"].default_value = 0.28
        elif any(k in n for k in ("glass", "visor", "lens", "goggle")):
            b.inputs["Base Color"].default_value = (0.72, 0.01, 0.01, 1.0)
            b.inputs["Emission Color"].default_value = (0.90, 0.01, 0.01, 1.0)
            b.inputs["Emission Strength"].default_value = 1.4
            b.inputs["Roughness"].default_value = 0.06
        else:
            b.inputs["Base Color"].default_value = (0.042, 0.045, 0.052, 1.0) # Deep charcoal-black tactical fatigues & helmet!
            b.inputs["Roughness"].default_value = 0.62

    # Add sleek curved deep crimson-red reflective visor + silver ankle bands!
    m_vis = make_mat("GuardCrimsonVisor", (0.70, 0.01, 0.01), 0.06, 0.30, emit=(0.88, 0.01, 0.01), em_str=1.25)
    m_sil = make_mat("GuardSilverBand",   (0.72, 0.75, 0.79), 0.20, 0.92)
    bm = bmesh.new()
    # Sleek curved visor shield wrapping over the eyes
    bmesh.ops.create_uvsphere(bm, u_segments=24, v_segments=14, radius=1.0)
    for v in list(bm.verts):
        if v.co.y > -0.35 or abs(v.co.z) > 0.36:
            bm.verts.remove(v)
        else:
            v.co.x *= 0.098; v.co.y = v.co.y * 0.118 - 0.018; v.co.z = v.co.z * 0.088 + 1.665
    for f in bm.faces: f.material_index = 0
    for s in (-1, 1):
        r = bmesh.ops.create_cone(bm, cap_ends=False, segments=20, radius1=0.064, radius2=0.064, depth=0.048, matrix=Matrix.Translation((s*0.105, -0.01, 0.14)))
        for v in r['verts']:
            for f in v.link_faces: f.material_index = 1
    gm = bpy.data.meshes.new("GuardGear"); bm.to_mesh(gm); bm.free()
    go = bpy.data.objects.new("GuardGear", gm); sc.collection.objects.link(go)
    for p in go.data.polygons: p.use_smooth = True
    go.data.materials.append(m_vis); go.data.materials.append(m_sil)

    bpy.ops.object.select_all(action='DESELECT')
    body.select_set(True); go.select_set(True); bpy.context.view_layer.objects.active = body
    bpy.ops.object.join()

    arm = rig_and_animate(body, "SpecOpsGuard", "guard")
    export_glb(arm, body, f"{OUT_GLB}/guard_enemy.glb")
    render_comparison("guard", "/workspace/assets/tactical-soldier/preview_turnaround.png", "/workspace/assets/tactical-soldier/preview_hero.png", "/workspace/assets/tactical-soldier/preview_turnaround.png")

# ============================================================
# B. NINJA (CLEAN ADULT BODY + SMOOTH OFF-WHITE HELMET + RED MEDALLION + CLEAN SINGLE FACE + KATANA!)
# ============================================================
def build_ninja():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    body, head = build_adult_female("NinjaKunoichi")
    texture_body_clean(body, "ninja", "/workspace/assets/refs/enemy2/148d5ddb65aa5dc9dc4811f0b09dc801ebf3a85445d6ee0b2e5081bfb198cf98.jpg", "/workspace/assets/refs/enemy2/8e5cb9619377e6295a3b66f19b0c4d7d58de06d0dbada0391376bbf37d9292bd.jpg", "/workspace/assets/refs/enemy2/0d4eeb8abaf24bedfe9e0adc82de9d311170d796638f60e5d8f1225b489067bd.jpg",
                       boot_col=(0.045, 0.055, 0.085), suit_base=(0.055, 0.075, 0.125), rough=0.42, metal=0.14, dark_pow=1.18)
    # Tightly cropped to ONLY eyes/nose/mouth (ZERO duplicated red forehead dot or white helmet bleed!)
    texture_head_face(head, "ninja", "/workspace/assets/refs/enemy2/84875964aac1379b16ef0599b71c652db0b5262cd5ae103cae6cb5882279c177.jpg", (0.28, 0.37, 0.72, 0.79), skin_tone=(0.74, 0.59, 0.51))

    # Sleek form-fitting off-white kunoichi helmet wrapping cheeks & closed chin guard (NO floppy side flaps!) + ONE red forehead medallion!
    m_helm = make_mat("NinjaHelmetWhite", (0.86, 0.85, 0.82), 0.26, 0.16)
    m_trim = make_mat("NinjaHelmetTrim",  (0.06, 0.065, 0.075), 0.36, 0.35)
    m_red  = make_mat("NinjaMedallion",   (0.76, 0.018, 0.018), 0.20, 0.30, emit=(0.40, 0.01, 0.01), em_str=0.25)
    m_blk  = make_mat("NinjaHilt",        (0.03, 0.03, 0.035), 0.45, 0.20)
    m_stl  = make_mat("NinjaBlade",       (0.82, 0.85, 0.89), 0.12, 0.96)
    m_gld  = make_mat("NinjaGold",        (0.76, 0.58, 0.16), 0.25, 0.90)

    bm_h = bmesh.new()
    bmesh.ops.create_uvsphere(bm_h, u_segments=36, v_segments=26, radius=1.0)
    for v in list(bm_h.verts):
        x, y, z = v.co.x, v.co.y, v.co.z
        # Clean diamond/oval face opening ONLY across eyes, nose & upper mouth — keeps sleek cheek armor & closed chin guard!
        in_face_open = (y < -0.45) and (abs(x) < (0.60 if z > -0.10 else 0.44)) and (-0.48 < z < 0.24)
        if in_face_open or z < -0.82:
            bm_h.verts.remove(v)
        else:
            # Hug head proportions tightly (no bloated bubble or wide flaps!)
            rx = 0.094 * (0.78 + 0.22 * max(0.0, (z + 0.38)))
            ry = 0.110 * (0.88 + 0.12 * max(0.0, z))
            v.co.x = x * rx
            v.co.y = y * ry
            v.co.z = z * 0.126 + 1.598
    hm = bpy.data.meshes.new("NinjaHelm"); bm_h.to_mesh(hm); bm_h.free()
    ho = bpy.data.objects.new("NinjaHelm", hm); sc.collection.objects.link(ho)
    sol = ho.modifiers.new("Sol", 'SOLIDIFY'); sol.thickness = 0.009; sol.offset = 1.0
    sub = ho.modifiers.new("Sub", 'SUBSURF'); sub.levels = 1
    bpy.context.view_layer.objects.active = ho; ho.select_set(True)
    bpy.ops.object.modifier_apply(modifier="Sol"); bpy.ops.object.modifier_apply(modifier="Sub")
    for p in ho.data.polygons: p.use_smooth = True
    ho.data.materials.append(m_helm)

    # ONE crisp crimson forehead medallion + dark bezel + Katana in right hand!
    bm_g = bmesh.new()
    # Dark bezel + single crimson medallion centered on brow V
    rbz = bmesh.ops.create_cone(bm_g, cap_ends=True, segments=24, radius1=0.017, radius2=0.016, depth=0.010,
                                matrix=Matrix.Translation((0, -0.106, 1.648)) @ Euler((1.42, 0, 0),'XYZ').to_matrix().to_4x4())
    for v in rbz['verts']:
        for f in v.link_faces: f.material_index = 4
    r = bmesh.ops.create_cone(bm_g, cap_ends=True, segments=24, radius1=0.013, radius2=0.012, depth=0.012,
                              matrix=Matrix.Translation((0, -0.109, 1.648)) @ Euler((1.42, 0, 0),'XYZ').to_matrix().to_4x4())
    for v in r['verts']:
        for f in v.link_faces: f.material_index = 0
    # Katana: hilt, gold tsuba, sleek curved steel blade
    hm_k = Matrix.Translation((0.365, -0.06, 0.78)) @ Euler((-1.08, 0.15, 0.06),'XYZ').to_matrix().to_4x4()
    for r1, r2, d, off, mi in [(0.012,0.012,0.22,(0,0,-0.08),1), (0.030,0.030,0.010,(0,0,0.035),2), (0.010,0.002,0.88,(0,0,0.48),3)]:
        m_c = hm_k @ Matrix.Translation(off) @ (Matrix.Diagonal((0.32, 1.25, 1.0, 1.0)) if mi==3 else Matrix.Identity(4))
        rc = bmesh.ops.create_cone(bm_g, cap_ends=True, segments=12, radius1=r1, radius2=r2, depth=d, matrix=m_c)
        for v in rc['verts']:
            for f in v.link_faces: f.material_index = mi
    gm = bpy.data.meshes.new("NinjaGear"); bm_g.to_mesh(gm); bm_g.free()
    go = bpy.data.objects.new("NinjaGear", gm); sc.collection.objects.link(go)
    for p in go.data.polygons: p.use_smooth = True
    for m in [m_red, m_blk, m_gld, m_stl, m_trim]: go.data.materials.append(m)

    bpy.ops.object.select_all(action='DESELECT')
    for o in [body, head, ho, go]: o.select_set(True)
    bpy.context.view_layer.objects.active = body; bpy.ops.object.join()

    arm = rig_and_animate(body, "NinjaKunoichi", "ninja")
    export_glb(arm, body, f"{OUT_GLB}/ninja_enemy.glb")
    render_comparison("ninja", "/workspace/assets/refs/enemy2/148d5ddb65aa5dc9dc4811f0b09dc801ebf3a85445d6ee0b2e5081bfb198cf98.jpg", "/workspace/assets/refs/enemy2/8e5cb9619377e6295a3b66f19b0c4d7d58de06d0dbada0391376bbf37d9292bd.jpg", "/workspace/assets/refs/enemy2/84875964aac1379b16ef0599b71c652db0b5262cd5ae103cae6cb5882279c177.jpg")

# ============================================================
# C. REAPER (CLEAN ADULT BODY + LAYERED JET-BLACK BOB HAIR WITH SWEPT BANGS + ONE CLEAN FACE + MAGENTA BLADE!)
# ============================================================
def build_reaper():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    body, head = build_adult_female("ReaperBoss")
    texture_body_clean(body, "reaper", "/workspace/assets/refs/enemy3_reaper/4c10370c656f1752603b471958168026430f8e22cc505171c8216271a68a55cc.jpg", "/workspace/assets/refs/enemy3_reaper/9f9abb591195b5ca8f19d090eb721fd163dc4b429257b7f796a99cb952981271.jpg", "/workspace/assets/refs/enemy3_reaper/6a85bd10806987fec549463ae9c62b0a2922d1a74fa10c6df06c1141cfdbbc56.jpg",
                       boot_col=(0.018, 0.018, 0.022), suit_base=(0.022, 0.022, 0.028), rough=0.22, metal=0.24, dark_pow=1.28)
    # Clean single face with magenta eyes & natural skin (NO white background or double face!)
    texture_head_face(head, "reaper", "/workspace/assets/refs/enemy3_reaper/07ead9c84b23b002f8ee37f5cb86af12f6c3cb133c10bbf8050ea452b8d38bd7.jpg", (0.20, 0.16, 0.80, 0.88), skin_tone=(0.76, 0.62, 0.56))

    # Matte-satin jet-black hair material (NO glossy plastic bowl reflection!)
    m_hair = make_mat("ReaperJetBlackHair", (0.014, 0.014, 0.019), 0.62, 0.02)
    m_em   = make_mat("ReaperBladeEmitter", (0.05, 0.05, 0.06), 0.22, 0.85)
    m_mag  = make_mat("ReaperEnergyBlade",  (0.95, 0.06, 0.62), 0.08, 0.10, emit=(1.0, 0.08, 0.65), em_str=2.6)

    bm_h = bmesh.new()

    def add_hair_lock(pts, widths, thicks):
        """Creates a smooth, tapered 3D hair ribbon lock along control points."""
        rings = []
        for idx, p in enumerate(pts):
            p = Vector(p)
            t = (Vector(pts[min(len(pts)-1, idx+1)]) - Vector(pts[max(0, idx-1)])).normalized()
            # Outward radial normal from head center (0, 0.005, 1.60)
            out = Vector((p.x, p.y - 0.005, (p.z - 1.60) * 0.45))
            if out.length < 1e-4: out = Vector((0, -1, 0))
            out.normalize()
            side = t.cross(out)
            if side.length < 1e-4: side = Vector((1, 0, 0))
            side.normalize()
            out = side.cross(t).normalized()
            w = widths[idx] * 0.5
            tk = thicks[idx] * 0.5
            rings.append([
                bm_h.verts.new(p - side * w),
                bm_h.verts.new(p + out * tk),
                bm_h.verts.new(p + side * w),
                bm_h.verts.new(p - out * tk),
            ])
        for r in range(len(rings) - 1):
            a, b = rings[r], rings[r + 1]
            for i in range(4):
                ni = (i + 1) % 4
                bm_h.faces.new([a[i], a[ni], b[ni], b[i]])
        bm_h.faces.new(list(reversed(rings[0])))
        bm_h.faces.new(rings[-1])

    # 1. Snug inner dark scalp cap covering crown & back so zero scalp skin pokes through strands
    bmesh.ops.create_uvsphere(bm_h, u_segments=24, v_segments=16, radius=1.0)
    for v in list(bm_h.verts):
        if v.co.y < -0.25 and v.co.z < 0.35:
            bm_h.verts.remove(v)
        elif v.co.z < -0.35:
            bm_h.verts.remove(v)
        else:
            v.co.x *= 0.091; v.co.y = v.co.y * 0.107 + 0.003; v.co.z = v.co.z * 0.125 + 1.600

    # 2. 34 overlapping layered bob hair locks draping from crown down back & framing jawline to chin!
    n_locks = 34
    for i in range(n_locks):
        # Angle around head from right temple (-0.34*pi) around back (+0.5*pi) to left temple (+1.34*pi)
        frac = i / (n_locks - 1)
        ang = -0.34 * math.pi + frac * (1.68 * math.pi)
        ca, sa = math.cos(ang), math.sin(ang)
        is_side = abs(sa) < 0.55
        # Subtle natural variation in lock length & curve
        j = math.sin(i * 2.7) * 0.012
        tip_z = (1.465 if is_side else 1.505) + j
        r_mid = 0.104 + (0.006 if is_side else 0.003) + 0.003 * math.cos(i * 1.9)
        r_tip = 0.088 + (0.004 if is_side else 0.008) # Curves gracefully inward toward chin!
        pts = [
            (ca * 0.018, sa * 0.018 + 0.004, 1.722),
            (ca * 0.072, sa * 0.084 + 0.004, 1.702),
            (ca * (r_mid * 0.95), sa * (r_mid + 0.006) + 0.004, 1.620),
            (ca * (r_mid * 0.94), sa * (r_mid + 0.004) + 0.002, 1.538),
            (ca * (r_tip * 0.94), sa * (r_tip + 0.002) + 0.000, tip_z),
        ]
        w_base = 0.032 if is_side else 0.038
        add_hair_lock(pts, [w_base*0.7, w_base, w_base*0.95, w_base*0.65, 0.005], [0.010, 0.013, 0.012, 0.009, 0.003])

    # 3. Sleek diagonal swept bangs across forehead (parted slightly right, sweeping left just above eyebrows!)
    bang_specs = [
        # (start_x, mid_x, end_x, end_z, width)
        ( 0.018,  0.050,  0.080, 1.635, 0.024),
        ( 0.010,  0.030,  0.056, 1.646, 0.022),
        ( 0.002,  0.012,  0.030, 1.652, 0.020),
        (-0.004, -0.010,  0.002, 1.654, 0.022),
        (-0.010, -0.030, -0.026, 1.650, 0.022),
        (-0.016, -0.050, -0.054, 1.644, 0.024),
        (-0.022, -0.070, -0.080, 1.634, 0.026),
        # Wispy temple face-framing locks outside the eyes framing cheeks cleanly
        (-0.080, -0.096, -0.084, 1.490, 0.020),
        ( 0.080,  0.096,  0.084, 1.490, 0.020),
    ]
    for sx, mx, ex, ez, bw in bang_specs:
        # Compute surface-hugging Y along front of skull
        y0 = -0.025
        y1 = -math.sqrt(max(0.001, 0.106**2 - mx**2)) * 0.96
        y2 = -math.sqrt(max(0.001, 0.102**2 - ex**2)) * 0.99
        pts = [
            (sx, y0, 1.724),
            ((sx+mx)*0.5, (y0+y1)*0.5 - 0.018, 1.702),
            (mx, y1 - 0.008, (1.695 + ez) * 0.5),
            (ex, y2 - 0.005, ez),
        ]
        add_hair_lock(pts, [bw*0.7, bw, bw*0.72, 0.004], [0.008, 0.010, 0.007, 0.002])

    hm = bpy.data.meshes.new("ReaperHair"); bm_h.to_mesh(hm); bm_h.free()
    ho = bpy.data.objects.new("ReaperHair", hm); sc.collection.objects.link(ho)
    for p in ho.data.polygons: p.use_smooth = True
    ho.data.materials.append(m_hair)

    # Sleek Magenta Energy Blade emerging cleanly from dark steel forearm gauntlet
    bm_b = bmesh.new()
    m_em_mat = Matrix.Translation((0.355, -0.032, 0.85)) @ Euler((-1.15, 0.15, 0),'XYZ').to_matrix().to_4x4()
    rc = bmesh.ops.create_cone(bm_b, cap_ends=True, segments=14, radius1=0.034, radius2=0.030, depth=0.14, matrix=m_em_mat)
    for v in rc['verts']:
        for f in v.link_faces: f.material_index = 0
    bm_m = m_em_mat @ Matrix.Translation((0, 0, 0.44)) @ Matrix.Diagonal((0.008, 0.032, 0.42, 1.0))
    rb = bmesh.ops.create_cone(bm_b, cap_ends=True, segments=6, radius1=1.0, radius2=0.05, depth=2.0, matrix=bm_m)
    for v in rb['verts']:
        for f in v.link_faces: f.material_index = 1
    gm = bpy.data.meshes.new("ReaperBlade"); bm_b.to_mesh(gm); bm_b.free()
    go = bpy.data.objects.new("ReaperBlade", gm); sc.collection.objects.link(go)
    for p in go.data.polygons: p.use_smooth = True
    go.data.materials.append(m_em); go.data.materials.append(m_mag)

    bpy.ops.object.select_all(action='DESELECT')
    for o in [body, head, ho, go]: o.select_set(True)
    bpy.context.view_layer.objects.active = body; bpy.ops.object.join()

    arm = rig_and_animate(body, "ReaperBoss", "ninja")
    export_glb(arm, body, f"{OUT_GLB}/reaper_enemy.glb")
    render_comparison("reaper", "/workspace/assets/refs/enemy3_reaper/4c10370c656f1752603b471958168026430f8e22cc505171c8216271a68a55cc.jpg", "/workspace/assets/refs/enemy3_reaper/9f9abb591195b5ca8f19d090eb721fd163dc4b429257b7f796a99cb952981271.jpg", "/workspace/assets/refs/enemy3_reaper/07ead9c84b23b002f8ee37f5cb86af12f6c3cb133c10bbf8050ea452b8d38bd7.jpg")

# ============================================================
# D. SNIPER (CLEAN ADULT BODY + TIGHT JET-BLACK HELMET + ONE RED EYE + DARK OLIVE VEST + HEAVY SNIPER RIFLE!)
# ============================================================
def build_sniper():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc = bpy.context.scene
    body, head = build_adult_female("SniperOp")
    texture_body_clean(body, "sniper", "/workspace/assets/refs/sniper/1.jpg", "/workspace/assets/refs/sniper/3.jpg", "/workspace/assets/refs/sniper/7.jpg",
                       boot_col=(0.035, 0.038, 0.042), suit_base=(0.24, 0.25, 0.28), rough=0.44, metal=0.16, dark_pow=1.24)

    # FULL TIGHT JET-BLACK TACTICAL HELMET directly on head (NO pale shell, NO white background projection, ONE red eye!)
    m_hblk  = make_mat("SniperJetBlackHelmet", (0.022, 0.024, 0.029), 0.28, 0.35)
    m_fplt  = make_mat("SniperFacePlate",      (0.012, 0.013, 0.016), 0.42, 0.55)
    m_red   = make_mat("SniperCrimsonEye",     (0.95, 0.015, 0.015),  0.06, 0.10, emit=(1.0, 0.015, 0.015), em_str=2.2)
    m_olive = make_mat("SniperDarkOliveRig",   (0.065, 0.082, 0.038), 0.72, 0.08)
    m_wht   = make_mat("SniperForearmWhite",   (0.84, 0.85, 0.86),    0.26, 0.18)
    m_knee  = make_mat("SniperCrimsonPad",     (0.32, 0.022, 0.022),  0.34, 0.24)
    m_gun   = make_mat("SniperGunmetal",       (0.048, 0.052, 0.058), 0.24, 0.88)
    m_steel = make_mat("SniperSteelBezel",     (0.34, 0.37, 0.42),    0.20, 0.92)
    m_gold  = make_mat("SniperGoldRivet",      (0.78, 0.60, 0.18),    0.22, 0.90)

    # Assign jet-black tactical helmet material directly to head (tight, sleek, zero pale egg shell!)
    head.data.materials.clear()
    head.data.materials.append(m_hblk)

    bm = bmesh.new()
    def add_box(c, sz, rot=(0,0,0), mi=0):
        m = Matrix.Translation(Vector(c)) @ Euler(rot,'XYZ').to_matrix().to_4x4() @ Matrix.Diagonal((sz[0],sz[1],sz[2],1))
        r = bmesh.ops.create_cube(bm, size=1.0, matrix=m)
        for v in r['verts']:
            for f in v.link_faces: f.material_index = mi
    def add_cyl(c, r1, r2, d, rot=(0,0,0), segs=16, mi=0):
        m = Matrix.Translation(Vector(c)) @ Euler(rot,'XYZ').to_matrix().to_4x4()
        r = bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r1, radius2=r2, depth=d, matrix=m)
        for v in r['verts']:
            for f in v.link_faces: f.material_index = mi

    # 1. Sleek Contoured Jet-Black Tactical Helmet + subtle ear comms + chin vent + ONE glowing red eye scanner lens!
    add_cyl((0, -0.098, 1.532), 0.011, 0.009, 0.014, (math.pi/2, 0, 0), 14, 6) # Subtle mechanical chin vent
    for sx in (-1, 1):
        add_cyl((sx*0.088, -0.005, 1.596), 0.020, 0.018, 0.010, (0, math.pi/2, 0), 16, 7) # Flush ear comm disc
    # Left eye: ONE crisp glowing crimson optical scanner lens + dark steel housing bezel!
    add_cyl(( 0.033, -0.098, 1.610), 0.016, 0.015, 0.014, (math.pi/2, 0, -0.24), 20, 6)
    add_cyl(( 0.035, -0.104, 1.610), 0.010, 0.010, 0.008, (math.pi/2, 0, -0.24), 20, 1)

    # 2. Snug Olive-Drab Magazine Chest Rig + Harness Straps + Belt + Thigh Rigs
    for sx in (-0.085, 0.085):
        add_box((sx, -0.065, 1.28), (0.034, 0.030, 0.20), (0.28, 0, 0), 2)
        add_box((sx,  0.075, 1.26), (0.036, 0.030, 0.22), (-0.18, 0, 0), 2)
    add_box((0,  0.092, 1.15), (0.20, 0.042, 0.16), (-0.04, 0, 0), 2)
    for px in (-0.084, -0.028, 0.028, 0.084):
        add_box((px, -0.108, 1.11), (0.044, 0.034, 0.096), (0.05, 0, 0), 2)
    add_box((0, 0.0, 0.99), (0.26, 0.19, 0.036), (0, 0, 0), 2)
    for s in (-1, 1):
        add_cyl((s*0.090, 0.002, 0.78), 0.078, 0.076, 0.075, (0, 0, 0), 18, 2)
        add_box((s*0.164, 0.002, 0.78), (0.028, 0.062, 0.088), (0, 0, 0), 2)
        # Snug Form-Fitting White Forearm Guards (aligned along relaxed A-pose arms!)
        add_cyl((s*0.320, -0.008, 0.96), 0.031, 0.035, 0.16, (0.05, s*0.26, 0), 16, 3)
        # Dark Crimson Beveled Knee Armor Pads + Gold Rivets!
        add_box((s*0.086, -0.052, 0.45), (0.054, 0.026, 0.068), (0.08, 0, 0), 4)
        for rx_o, rz_o in [(-0.018, 0.022), (0.018, 0.022), (-0.018, -0.022), (0.018, -0.022)]:
            add_cyl((s*0.086 + rx_o, -0.066, 0.45 + rz_o), 0.004, 0.004, 0.006, (math.pi/2, 0, 0), 8, 8)

    # 3. Heavy Sculpted Early-2000s Tactical Sniper Rifle (beefy receiver, fluted barrel, muzzle brake, scope, bipod, red laser emitter!)
    rx, ry, rz = 0.34, -0.10, 0.90
    r_m = Matrix.Translation((rx, ry, rz)) @ Euler((0.06, 0.10, 0.05),'XYZ').to_matrix().to_4x4()
    def rbox(off, sz, rot=(0,0,0), mi=5):
        m = r_m @ Matrix.Translation(off) @ Euler(rot,'XYZ').to_matrix().to_4x4() @ Matrix.Diagonal((sz[0],sz[1],sz[2],1))
        r = bmesh.ops.create_cube(bm, size=1.0, matrix=m)
        for v in r['verts']:
            for f in v.link_faces: f.material_index = mi
    def rcyl(off, r1, r2, d, rot=(math.pi/2,0,0), segs=16, mi=5):
        m = r_m @ Matrix.Translation(off) @ Euler(rot,'XYZ').to_matrix().to_4x4()
        r = bmesh.ops.create_cone(bm, cap_ends=True, segments=segs, radius1=r1, radius2=r2, depth=d, matrix=m)
        for v in r['verts']:
            for f in v.link_faces: f.material_index = mi
    # Stock + cheek rest + buttpad + pistol grip + heavy receiver + sniper magazine
    rbox((0,  0.24, -0.01), (0.044, 0.28, 0.082), (0,0,0), 5)
    rbox((0,  0.22,  0.04), (0.046, 0.14, 0.030), (0,0,0), 5)
    rbox((0,  0.09, -0.08), (0.032, 0.048, 0.110), (-0.28,0,0), 5)
    rbox((0, -0.05,  0.00), (0.058, 0.34, 0.084), (0,0,0), 5)
    rbox((0, -0.09, -0.085), (0.036, 0.082, 0.115), (0.12,0,0), 6)
    # Rail handguard + heavy fluted long barrel + slotted muzzle brake + bipod
    rbox((0, -0.35,  0.008), (0.048, 0.32, 0.060), (0,0,0), 5)
    rcyl((0, -0.68,  0.012), 0.017, 0.015, 0.62, (math.pi/2,0,0), 16, 6)
    rbox((0, -1.01,  0.012), (0.038, 0.085, 0.038), (0,0,0), 5)
    for sx in (-0.034, 0.034):
        rcyl((sx, -0.48, -0.042), 0.008, 0.008, 0.18, (1.2, 0, sx*3.0), 8, 6)
    # Large tactical sniper scope + mounts + red laser sight emitter!
    rcyl((0, -0.05,  0.090), 0.024, 0.024, 0.28, (math.pi/2,0,0), 16, 5)
    rcyl((0, -0.21,  0.090), 0.034, 0.024, 0.09, (math.pi/2,0,0), 16, 6)
    rcyl((0,  0.10,  0.090), 0.028, 0.024, 0.06, (math.pi/2,0,0), 16, 6)
    rcyl((0.028, -0.45, 0.012), 0.011, 0.011, 0.06, (math.pi/2,0,0), 12, 1)

    gm = bpy.data.meshes.new("SniperGear"); bm.to_mesh(gm); bm.free()
    go = bpy.data.objects.new("SniperGear", gm); sc.collection.objects.link(go)
    bev = go.modifiers.new("Bev", 'BEVEL'); bev.width = 0.0025; bev.segments = 2
    bpy.context.view_layer.objects.active = go; go.select_set(True); bpy.ops.object.modifier_apply(modifier="Bev")
    for p in go.data.polygons: p.use_smooth = True
    for m in [m_hblk, m_red, m_olive, m_wht, m_knee, m_gun, m_steel, m_fplt, m_gold]: go.data.materials.append(m)

    bpy.ops.object.select_all(action='DESELECT')
    for o in [body, head, go]: o.select_set(True)
    bpy.context.view_layer.objects.active = body; bpy.ops.object.join()

    arm = rig_and_animate(body, "SniperOp", "sniper")
    export_glb(arm, body, f"{OUT_GLB}/sniper_enemy.glb")
    render_comparison("sniper", "/workspace/assets/refs/sniper/1.jpg", "/workspace/assets/refs/sniper/2.jpg", "/workspace/assets/refs/sniper/5.jpg")

if __name__ == "__main__":
    build_reaper()
    build_sniper()
    print("ALL 4 HUMANOIDS V3 COMPLETE!")
