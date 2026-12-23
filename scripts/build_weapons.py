import bpy, bmesh, math, os, glob
import numpy as np
from PIL import Image, ImageDraw
from mathutils import Vector

OUT_GLB = "/workspace/wolf-slayer-game/public/assets"
OUT_TEX = "/workspace/wolf-slayer-game/scripts/tex_weapons"
OUT_PRV = "/workspace/wolf-slayer-game/previews"
os.makedirs(OUT_TEX, exist_ok=True)

def pick_best_side_ref(folder):
    # Pick the widest aspect-ratio foreground silhouette (true side profile!)
    paths = sorted(glob.glob(f"/workspace/assets/refs/weapons/{folder}/*"))
    best_p, best_ratio = paths[0], 0.0
    for p in paths:
        im = Image.open(p).convert("RGB")
        arr = np.asarray(im, dtype=np.float32) / 255.0
        fg = (arr[:,:,0] < 0.92) | (arr[:,:,1] < 0.92) | (arr[:,:,2] < 0.92)
        ys, xs = np.where(fg)
        if len(xs) < 100: continue
        w = xs.max() - xs.min() + 1
        h = ys.max() - ys.min() + 1
        ratio = w / max(1, h)
        if ratio > best_ratio:
            best_ratio = ratio; best_p = p
    return best_p

def load_weapon_crop(path):
    im = Image.open(path).convert("RGB")
    arr = np.asarray(im, dtype=np.float32) / 255.0
    lum = 0.299*arr[:,:,0] + 0.587*arr[:,:,1] + 0.114*arr[:,:,2]
    sat = arr.max(axis=2) - arr.min(axis=2)
    fg = ((arr[:,:,0] < 0.93) | (arr[:,:,1] < 0.93) | (arr[:,:,2] < 0.93)) & ~((lum > 0.84) & (sat < 0.04))
    ys, xs = np.where(fg)
    y0, y1 = max(0, ys.min()-2), min(arr.shape[0], ys.max()+3)
    x0, x1 = max(0, xs.min()-2), min(arr.shape[1], xs.max()+3)
    crop = arr[y0:y1, x0:x1]
    mask = fg[y0:y1, x0:x1]
    ch, cw = crop.shape[:2]
    sc = 512.0 / max(ch, cw)
    nh, nw = max(32, int(ch*sc)), max(32, int(cw*sc))
    crop = np.asarray(Image.fromarray((crop*255).astype(np.uint8)).resize((nw, nh), Image.LANCZOS), dtype=np.float32)/255.0
    mask = np.asarray(Image.fromarray((mask.astype(np.uint8)*255)).resize((nw, nh), Image.NEAREST)) > 127
    filled = crop.copy(); fm = mask.copy()
    for _ in range(36):
        if fm.all(): break
        inv = ~fm; acc = np.zeros_like(filled); cnt = np.zeros(fm.shape, dtype=np.float32)
        for dy, dx in [(-1,0),(1,0),(0,-1),(0,1)]:
            sm = np.roll(np.roll(fm, dy, axis=0), dx, axis=1)
            acc += np.roll(np.roll(filled, dy, axis=0), dx, axis=1) * sm[:,:,None]
            cnt += sm.astype(np.float32)
        u = inv & (cnt > 0)
        filled[u] = acc[u] / cnt[u, None]; fm[u] = True
    return filled, mask, cw / max(1, ch)

def build_silhouette_weapon(name, ref_path, length_m, thickness_m, is_cylinder=False, rough=0.38, metal=0.45):
    """
    Extrudes the EXACT 2D weapon silhouette from Nushi's side-profile photo into a clean, beveled,
    smooth 3D early-2000s game weapon mesh, and wraps the exact photo onto its UVs!
    """
    filled, mask, aspect = load_weapon_crop(ref_path)
    h, w = mask.shape
    height_m = length_m / max(1.0, aspect)

    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene

    # Build clean 3D mesh from silhouette grid (marching columns -> solid extruded beveled shape)
    # Use a crisp 64x32 heightfield/silhouette mesh along Y (length) and Z (height), X (thickness)
    nx, nz = 64, 32
    m_small = np.asarray(Image.fromarray((mask.astype(np.uint8)*255)).resize((nx, nz), Image.NEAREST)) > 127

    bm = bmesh.new()
    # Create voxels for active silhouette cells with slight rounding on edges
    dy = length_m / nx
    dz = height_m / nz
    half_x = thickness_m * 0.5

    # Group contiguous Z spans per column for clean low-poly weapon geometry!
    for ix in range(nx):
        y0 = (ix / nx - 0.5) * length_m
        y1 = ((ix + 1) / nx - 0.5) * length_m
        iz = 0
        while iz < nz:
            if not m_small[nz - 1 - iz, ix]:
                iz += 1; continue
            iz_start = iz
            while iz < nz and m_small[nz - 1 - iz, ix]:
                iz += 1
            z0 = (iz_start / nz - 0.5) * height_m
            z1 = (iz / nz - 0.5) * height_m
            # Slightly narrower thickness near top/bottom edges for sculpted rounded profile
            if is_cylinder:
                rad = (z1 - z0) * 0.48
                cz = 0.5 * (z0 + z1)
                # Octagonal tube slice along Y
                segs = 10
                r0 = [bm.verts.new((math.cos(a)*rad, y0, cz + math.sin(a)*rad)) for a in [k*2*math.pi/segs for k in range(segs)]]
                r1 = [bm.verts.new((math.cos(a)*rad, y1, cz + math.sin(a)*rad)) for a in [k*2*math.pi/segs for k in range(segs)]]
                for k in range(segs):
                    nk = (k+1)%segs
                    bm.faces.new([r0[k], r0[nk], r1[nk], r1[k]])
                bm.faces.new(list(reversed(r0)))
                bm.faces.new(r1)
            else:
                bmesh.ops.create_cube(bm, size=1.0, matrix=
                    Matrix.Translation((0, 0.5*(y0+y1), 0.5*(z0+z1))) @
                    Matrix.Diagonal((thickness_m, dy*1.04, (z1-z0)*1.04, 1.0))
                )

    mesh = bpy.data.meshes.new(name)
    bm.normal_update()
    bm.to_mesh(mesh)
    bm.free()

    obj = bpy.data.objects.new(name, mesh)
    scene.collection.objects.link(obj)
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)

    # Fuse & smooth bevel with Voxel Remesh -> crisp sculpted weapon silhouette matching Nushi's photo 100%!
    rem = obj.modifiers.new("Remesh", 'REMESH')
    rem.mode = 'VOXEL'; rem.voxel_size = max(0.008, length_m / 95.0); rem.use_smooth_shade = True
    bpy.ops.object.modifier_apply(modifier=rem.name)
    sm = obj.modifiers.new("Smooth", 'SMOOTH')
    sm.factor = 0.55; sm.iterations = 3
    bpy.ops.object.modifier_apply(modifier=sm.name)
    dec = obj.modifiers.new("Decimate", 'DECIMATE')
    dec.ratio = 0.35
    bpy.ops.object.modifier_apply(modifier=dec.name)

    for p in obj.data.polygons: p.use_smooth = True

    # Project UVs directly from Side View (Y -> U, Z -> V) so Nushi's EXACT weapon photo wraps seamlessly on both sides!
    vco = np.array([v.co for v in obj.data.vertices], dtype=np.float32)
    ymin, ymax = vco[:,1].min(), vco[:,1].max()
    zmin, zmax = vco[:,2].min(), vco[:,2].max()
    yspan = max(ymax - ymin, 1e-5)
    zspan = max(zmax - zmin, 1e-5)

    uv_layer = obj.data.uv_layers.new(name="UVMap")
    for poly in obj.data.polygons:
        for li in poly.loop_indices:
            vi = obj.data.loops[li].vertex_index
            co = obj.data.vertices[vi].co
            u = (co.y - ymin) / yspan
            v = (co.z - zmin) / zspan
            uv_layer.data[li].uv = (u, v)

    # Save rich contrast photo texture
    tex = np.power(np.clip(filled, 0, 1), 1.18)
    tex_path = f"{OUT_TEX}/{name}_albedo.png"
    Image.fromarray((tex * 255).astype(np.uint8)).save(tex_path)

    mat = bpy.data.materials.new(f"{name}_Mat")
    mat.use_nodes = True
    nt = mat.node_tree; nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    bsdf.inputs['Roughness'].default_value = rough
    bsdf.inputs['Metallic'].default_value = metal
    img = bpy.data.images.load(tex_path); img.colorspace_settings.name = 'sRGB'; img.pack()
    ta = nt.nodes.new('ShaderNodeTexImage'); ta.image = img
    nt.links.new(ta.outputs['Color'], bsdf.inputs['Base Color'])
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])
    obj.data.materials.append(mat)

    # Export GLB
    glb_path = f"{OUT_GLB}/{name}.glb"
    bpy.ops.export_scene.gltf(filepath=glb_path, export_format='GLB', use_selection=True, export_image_format='JPEG', export_image_quality=88)
    print(f"Exported {name}.glb: {os.path.getsize(glb_path)//1024} KB, tris: {sum(len(p.vertices)-2 for p in obj.data.polygons)}")

    # Render side/3-4 preview
    scene.render.engine = 'BLENDER_EEVEE_NEXT'
    scene.render.resolution_x = 512; scene.render.resolution_y = 320
    prv_path = f"{OUT_PRV}/weapon_{name}.png"
    scene.render.filepath = prv_path
    wd = bpy.data.worlds.new("W"); scene.world = wd; wd.use_nodes = True
    wd.node_tree.nodes['Background'].inputs['Color'].default_value = (0.16, 0.17, 0.20, 1.0)
    wd.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.65
    for ln, loc, en in [("K", (-1.5, -0.6, 1.2), 110), ("F", (1.5, 0.5, 0.6), 55)]:
        ld = bpy.data.lights.new(ln, 'AREA'); ld.energy = en; ld.size = 1.6
        lo = bpy.data.objects.new(ln, ld); lo.location = loc
        lo.rotation_euler = (Vector((0,0,0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
        scene.collection.objects.link(lo)
    cd = bpy.data.cameras.new("C"); cd.lens = 50
    co = bpy.data.objects.new("C", cd); co.location = (-length_m*1.35, -length_m*0.25, height_m*0.35)
    co.rotation_euler = (Vector((0,0,0)) - co.location).to_track_quat('-Z', 'Y').to_euler()
    scene.collection.objects.link(co); scene.camera = co
    bpy.ops.render.render(write_still=True)
    return prv_path

from mathutils import Matrix

specs = [
    ("g11",             0.78, 0.075, False, 0.42, 0.35),
    ("shell_railgun",   1.12, 0.085, False, 0.38, 0.55),
    ("organic_rifle",   0.92, 0.085, False, 0.32, 0.40),
    ("rocket_launcher", 1.22, 0.135, True,  0.48, 0.45),
]

pairs = []
for name, length, thick, is_cyl, rgh, met in specs:
    ref_p = pick_best_side_ref(name)
    prv_p = build_silhouette_weapon(name, ref_p, length, thick, is_cyl, rgh, met)
    pairs.append((name, prv_p, ref_p))

# Stitch 4-weapon vs reference comparison sheet!
sheet = Image.new("RGB", (1024, 1280), (20, 22, 26))
dr = ImageDraw.Draw(sheet)
for i, (name, prv_p, ref_p) in enumerate(pairs):
    y = i * 320
    im1 = Image.open(prv_p).convert("RGB").resize((512, 320))
    im2 = Image.open(ref_p).convert("RGB")
    im2.thumbnail((512, 320))
    bg2 = Image.new("RGB", (512, 320), (245, 245, 245))
    bg2.paste(im2, ((512-im2.width)//2, (320-im2.height)//2))
    sheet.paste(im1, (0, y))
    sheet.paste(bg2, (512, y))
    dr.rectangle([8, y+8, 220, y+30], fill=(15, 16, 20))
    dr.text((14, y+13), f"3D MODEL: {name.upper()}", fill=(255, 255, 255))
    dr.rectangle([520, y+8, 720, y+30], fill=(15, 16, 20))
    dr.text((526, y+13), f"NUSHI REF: {name.upper()}", fill=(255, 255, 255))

sheet.save(f"{OUT_PRV}/weapons_vs_reference.png")
print("Saved weapons_vs_reference.png!")
