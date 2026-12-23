import * as THREE from 'three';

const texLoader = new THREE.TextureLoader();

function loadAlphaTex(url) {
  const t = texLoader.load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const BLOOD_TEX_A = loadAlphaTex('./textures/fx_blood_splatter.png');
const BLOOD_TEX_B = loadAlphaTex('./textures/fx_blood2.png');

const ARCHETYPE_COLORS = {
  ninja:        { head: 0xe6dfd6, accent: 0xc91822, limb: 0x252d44, cuff: 0x7c1824, skin: 0xd8b49c },
  guard_g11:    { head: 0x22262f, accent: 0xe01624, limb: 0x2b303a, cuff: 0x4a4334, skin: 0xcfa78c },
  guard_rocket: { head: 0x22262f, accent: 0xe01624, limb: 0x2b303a, cuff: 0x4a4334, skin: 0xcfa78c },
  sniper:       { head: 0x1b1e26, accent: 0xff1a2b, limb: 0x626875, cuff: 0x4e592d, skin: 0xd4ae96 },
  reaper_boss:  { head: 0x16161c, accent: 0xf02298, limb: 0x1f1d28, cuff: 0xc81a7a, skin: 0xe0c0b4 },
  reaper_elite: { head: 0x16161c, accent: 0xf02298, limb: 0x1f1d28, cuff: 0xc81a7a, skin: 0xe0c0b4 },
  cyber_hound:  { head: 0x20232b, accent: 0xf01818, limb: 0x2b2e38, cuff: 0xc49022, skin: 0x222228 },
};

const LIMB_BONE_CANDIDATES = {
  head:  ['mixamorig:Head', 'mixamorig:Neck', 'Head', 'head'],
  armL:  ['mixamorig:LeftArm', 'mixamorig:LeftForeArm', 'L_UpperArm', 'L_Forearm'],
  armR:  ['mixamorig:RightArm', 'mixamorig:RightForeArm', 'R_UpperArm', 'R_Forearm'],
  legL:  ['mixamorig:LeftUpLeg', 'mixamorig:LeftLeg', 'L_Thigh', 'BL_Upper'],
  legR:  ['mixamorig:RightUpLeg', 'mixamorig:RightLeg', 'R_Thigh', 'BR_Upper'],
};

const _tmpBox = new THREE.Box3();
const _axX = new THREE.Vector3(1, 0, 0), _axY = new THREE.Vector3(0, 1, 0), _axZ = new THREE.Vector3(0, 0, 1);
const _q = new THREE.Quaternion(), _dq = new THREE.Quaternion(), _step = new THREE.Quaternion();
const _wv = new THREE.Vector3(), _horiz = new THREE.Vector3(), _target = new THREE.Vector3();

const fleshMat = new THREE.MeshStandardMaterial({
  color: 0x6e060c,
  roughness: 0.18,
  metalness: 0.12,
  emissive: 0x2c0205,
  emissiveIntensity: 0.65,
});

const boneCoreMat = new THREE.MeshStandardMaterial({
  color: 0xe4dac4,
  roughness: 0.45,
  metalness: 0.05,
  emissive: 0x1a1610,
  emissiveIntensity: 0.2,
});

const bloodDropGeo = new THREE.SphereGeometry(0.034, 5, 5);
const bloodDropMat = new THREE.MeshBasicMaterial({ color: 0x9c0810 });
const sharedDecalGeo = new THREE.PlaneGeometry(1, 1);
const decalMats = {
  aLight: new THREE.MeshBasicMaterial({ map: BLOOD_TEX_A, color: 0x8a0710, transparent: true, opacity: 0.86, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  aDark:  new THREE.MeshBasicMaterial({ map: BLOOD_TEX_A, color: 0x560409, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  bLight: new THREE.MeshBasicMaterial({ map: BLOOD_TEX_B, color: 0x8a0710, transparent: true, opacity: 0.86, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  bDark:  new THREE.MeshBasicMaterial({ map: BLOOD_TEX_B, color: 0x560409, transparent: true, opacity: 0.92, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
};
const charStainMat = new THREE.MeshBasicMaterial({ map: BLOOD_TEX_A, color: 0x7c050c, transparent: true, opacity: 0.84, depthWrite: false, side: THREE.DoubleSide });
const MAX_BLOOD_DROPS = 110;
const _dropMat4 = new THREE.Matrix4();
const _dropPos = new THREE.Vector3();
const _dropScale = new THREE.Vector3();
const _dropQuat = new THREE.Quaternion();

function disposeObjectTree(obj) {
  if (!obj) return;
  obj.traverse((o) => {
    if (o.isMesh) {
      if (o.geometry && o.geometry !== sharedDecalGeo && o.geometry !== bloodDropGeo) {
        o.geometry.dispose();
      }
      if (o.material && o.material !== fleshMat && o.material !== boneCoreMat &&
          o.material !== bloodDropMat && o.material !== charStainMat &&
          o.material !== decalMats.aLight && o.material !== decalMats.aDark &&
          o.material !== decalMats.bLight && o.material !== decalMats.bDark) {
        if (Array.isArray(o.material)) o.material.forEach((m) => m && m.dispose && m.dispose());
        else if (o.material.dispose) o.material.dispose();
      }
    }
  });
}

export class GoreSystem {
  constructor(scene, screenBloodLayer) {
    this.scene = scene;
    this.screenBloodLayer = screenBloodLayer;
    this.group = new THREE.Group();
    scene.add(this.group);

    this.groundDecals = [];
    this.maxGroundDecals = 36;

    this.severedParts = [];
    this.maxSeveredParts = 14;

    // Single InstancedMesh pool for all flying blood drops (1 draw call, zero GC)
    this.bloodInst = new THREE.InstancedMesh(bloodDropGeo, bloodDropMat, MAX_BLOOD_DROPS);
    this.bloodInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.bloodInst.frustumCulled = false;
    this.bloodInst.count = 0;
    this.group.add(this.bloodInst);

    this.bloodDrops = [];
    this.arterialEmitters = [];
    this.screenSplats = [];
  }

  clearAll() {
    for (const d of this.groundDecals) this.group.remove(d);
    for (const p of this.severedParts) {
      this.group.remove(p.mesh);
      disposeObjectTree(p.mesh);
    }
    this.groundDecals.length = 0;
    this.severedParts.length = 0;
    this.bloodDrops.length = 0;
    this.bloodInst.count = 0;
    this.arterialEmitters.length = 0;
    if (this.screenBloodLayer) this.screenBloodLayer.innerHTML = '';
    this.screenSplats.length = 0;
  }

  addGroundBlood(x, z, size = 1.25, dark = false) {
    const useA = Math.random() < 0.55;
    const mat = useA ? (dark ? decalMats.aDark : decalMats.aLight) : (dark ? decalMats.bDark : decalMats.bLight);
    let mesh;
    if (this.groundDecals.length >= this.maxGroundDecals) {
      // Reuse oldest ground decal mesh — zero allocation!
      mesh = this.groundDecals.shift();
      mesh.material = mat;
    } else {
      mesh = new THREE.Mesh(sharedDecalGeo, mat);
      mesh.rotation.x = -Math.PI / 2;
      this.group.add(mesh);
    }
    mesh.scale.set(size, size, 1);
    mesh.rotation.z = Math.random() * Math.PI * 2;
    mesh.position.set(x, 0.018 + (this.groundDecals.length % 18) * 0.001, z);
    this.groundDecals.push(mesh);
  }

  addCharacterBloodStain(enemy, worldHitPos) {
    if (!enemy || !enemy.model) return;
    if ((enemy.bloodStainCount || 0) >= 6) return;
    enemy.bloodStainCount = (enemy.bloodStainCount || 0) + 1;

    const localPos = enemy.root.worldToLocal(worldHitPos.clone());
    const s = 0.30 + Math.random() * 0.24;
    const decal = new THREE.Mesh(sharedDecalGeo, charStainMat);
    decal.scale.set(s, s, 1);
    decal.position.set(
      THREE.MathUtils.clamp(localPos.x, -0.25, 0.25),
      THREE.MathUtils.clamp(localPos.y, 0.4, 1.55),
      THREE.MathUtils.clamp(localPos.z, -0.22, 0.22)
    );
    decal.rotation.set(Math.random() * 0.6, Math.random() * Math.PI * 2, Math.random() * Math.PI);
    enemy.root.add(decal);
  }

  spawnBloodSpray(origin, dir, count = 12, speed = 6.5) {
    const n = Math.min(count, 14);
    for (let i = 0; i < n; i++) {
      if (this.bloodDrops.length >= MAX_BLOOD_DROPS) {
        this.bloodDrops.shift();
      }
      this.bloodDrops.push({
        px: origin.x, py: origin.y, pz: origin.z,
        vx: dir.x * speed * (0.35 + Math.random() * 0.95) + (Math.random() - 0.5) * 4.4,
        vy: 2.4 + Math.random() * 4.8,
        vz: dir.z * speed * (0.35 + Math.random() * 0.95) + (Math.random() - 0.5) * 4.4,
        sc: 0.45 + Math.random() * 0.6,
        life: 1.15,
      });
    }
  }

  addScreenBlood(intensity = 1.0, isKill = false) {
    if (!this.screenBloodLayer) return;
    const count = isKill ? (2 + Math.floor(Math.random() * 2)) : 1;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'screen-blood-splat';
      const useBig = isKill && i === 0 && Math.random() < 0.55;
      const size = useBig ? (230 + Math.random() * 150) : (110 + Math.random() * 165) * intensity;
      // Keep center gameplay sightline clearer by biasing splatters toward edges/corners
      const edgeX = Math.random() < 0.5 ? (3 + Math.random() * 26) : (71 + Math.random() * 26);
      const edgeY = 5 + Math.random() * 82;
      el.style.width = size + 'px';
      el.style.height = size + 'px';
      el.style.left = edgeX + '%';
      el.style.top = edgeY + '%';
      const texName = Math.random() < 0.5 ? 'fx_blood_splatter.png' : 'fx_blood2.png';
      el.style.backgroundImage = "url('./textures/" + texName + "')";
      const rot = Math.floor(Math.random() * 360);
      el.style.transform = 'translate(-50%, -50%) rotate(' + rot + 'deg) scale(1.12)';
      el.style.opacity = String(Math.min(0.86, 0.48 + intensity * 0.28));
      this.screenBloodLayer.appendChild(el);

      this.screenSplats.push({
        el,
        rot,
        yOffset: 0,
        dripSpeed: 7 + Math.random() * 15,
        life: 5.5 + Math.random() * 3.5,
        maxLife: 7.5,
      });

      if (this.screenSplats.length > 14) {
        const old = this.screenSplats.shift();
        old.el.remove();
      }
    }
  }

  _findBone(model, names) {
    let found = null;
    model.traverse((o) => {
      if (found || !o.isBone) return;
      if (names.includes(o.name)) found = o;
    });
    if (!found) {
      model.traverse((o) => {
        if (found || !o.isBone) return;
        const low = o.name.toLowerCase();
        for (const n of names) {
          if (low.includes(n.toLowerCase().replace('mixamorig:', ''))) {
            found = o;
            break;
          }
        }
      });
    }
    return found;
  }

  // Must be called AFTER e.mixer.update(dt) so animation scale tracks never restore severed bones!
  enforceSeveredBones(enemy) {
    if (!enemy || !enemy.severedBones || enemy.severedBones.length === 0) return;
    for (const b of enemy.severedBones) {
      b.scale.set(0.0001, 0.0001, 0.0001);
    }
  }

  _buildSeveredProp(partType, archetype) {
    const pal = ARCHETYPE_COLORS[archetype] || ARCHETYPE_COLORS.guard_g11;
    const g = new THREE.Group();
    const matPrimary = new THREE.MeshStandardMaterial({ color: partType === 'head' ? pal.head : pal.limb, roughness: 0.36, metalness: 0.30 });
    const matAccent  = new THREE.MeshStandardMaterial({ color: pal.accent, roughness: 0.22, metalness: 0.35, emissive: pal.accent, emissiveIntensity: 0.65 });
    const matCuff    = new THREE.MeshStandardMaterial({ color: pal.cuff, roughness: 0.45, metalness: 0.22 });
    const matSkin    = new THREE.MeshStandardMaterial({ color: pal.skin, roughness: 0.55, metalness: 0.05 });

    if (partType === 'head') {
      if (archetype === 'cyber_hound') {
        const skull = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.46, 7), matPrimary);
        skull.rotation.x = Math.PI / 2;
        g.add(skull);
        const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.26), matCuff);
        jaw.position.set(0, -0.07, 0.08);
        const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.028, 0.07), matAccent);
        eyeL.position.set(-0.075, 0.04, 0.11);
        const eyeR = eyeL.clone(); eyeR.position.x = 0.075;
        g.add(jaw, eyeL, eyeR);
      } else {
        // Heroic, clearly readable severed head (~0.17m radius) with archetype-accurate helmet/visor/hair
        const headMesh = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 12), matPrimary);
        headMesh.scale.set(0.90, 1.08, 0.98);
        g.add(headMesh);
        if (archetype === 'guard_g11' || archetype === 'guard_rocket') {
          const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.18, 0.06, 12), matPrimary);
          brim.position.y = 0.03;
          const visor = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.10), matAccent);
          visor.position.set(0, 0.015, 0.11);
          const chin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.10), matCuff);
          chin.position.set(0, -0.07, 0.09);
          g.add(brim, visor, chin);
        } else if (archetype === 'sniper') {
          const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.045, 12), matAccent);
          lens.rotation.x = Math.PI / 2;
          lens.position.set(0.055, 0.02, 0.145);
          g.add(lens);
        } else if (archetype === 'ninja') {
          const face = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.08), matSkin);
          face.position.set(0, -0.01, 0.115);
          const med = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.024, 12), matAccent);
          med.rotation.x = Math.PI / 2;
          med.position.set(0, 0.085, 0.14);
          g.add(face, med);
        } else if (archetype.startsWith('reaper')) {
          const bob = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.68), matPrimary);
          bob.position.y = 0.025;
          const eyeL = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.018, 0.02), matAccent);
          eyeL.position.set(-0.045, 0.01, 0.155);
          const eyeR = eyeL.clone(); eyeR.position.x = 0.045;
          g.add(bob, eyeL, eyeR);
        }
      }
      // Glistening crimson severed neck stump + exposed white spine vertebra
      const stump = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.08, 10), fleshMat);
      stump.position.y = -0.15;
      const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.10, 8), boneCoreMat);
      spine.position.y = -0.17;
      g.add(stump, spine);
    } else {
      const isLeg = partType === 'legL' || partType === 'legR';
      const len = isLeg ? 0.68 : 0.56;
      const rad = isLeg ? 0.082 : 0.058;
      const seg = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.80, rad, len, 10), matPrimary);
      g.add(seg);
      // Armor cuff / bracer / knee pad
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(rad * 1.02, rad * 0.94, len * 0.34, 10), matCuff);
      cuff.position.y = -len * 0.16;
      g.add(cuff);
      // Boot or gloved hand at the far end
      const endGeo = isLeg ? new THREE.BoxGeometry(rad * 1.9, rad * 1.4, rad * 3.0) : new THREE.BoxGeometry(rad * 1.6, rad * 1.9, rad * 1.2);
      const endMesh = new THREE.Mesh(endGeo, matPrimary);
      endMesh.position.set(0, -len * 0.52, isLeg ? rad * 0.65 : 0);
      g.add(endMesh);
      // Severed crimson meat stump + protruding white bone at the cut end
      const stump = new THREE.Mesh(new THREE.SphereGeometry(rad * 1.05, 8, 8), fleshMat);
      stump.position.y = len * 0.48;
      const bone = new THREE.Mesh(new THREE.CylinderGeometry(rad * 0.36, rad * 0.36, 0.11, 8), boneCoreMat);
      bone.position.y = len * 0.56;
      g.add(stump, bone);
    }

    g.traverse((o) => {
      if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
    });
    return g;
  }


  // Build a real severed piece by baking the vertices of the enemy's own skinned mesh
  // that are driven by the severed bone (and its children) in the current pose.
  _extractSeveredPiece(enemy, bone, partType) {
    if (!bone) return null;
    const boneSet = new Set();
    bone.traverse((o) => { if (o.isBone) boneSet.add(o); });
    enemy.model.updateMatrixWorld(true);
    const out = new THREE.Group();
    const v = new THREE.Vector3();
    const n = new THREE.Vector3();
    const nm = new THREE.Matrix3();
    let triTotal = 0;
    enemy.model.traverse((mesh) => {
      if (!mesh.isSkinnedMesh || !mesh.skeleton) return;
      const geo = mesh.geometry;
      const pos = geo.attributes.position;
      const nor = geo.attributes.normal;
      const uv = geo.attributes.uv;
      const si = geo.attributes.skinIndex;
      const sw = geo.attributes.skinWeight;
      if (!pos || !si || !sw) return;
      mesh.skeleton.update();
      const idxSet = new Set();
      mesh.skeleton.bones.forEach((b, i) => { if (boneSet.has(b)) idxSet.add(i); });
      if (idxSet.size === 0) return;
      const belongs = new Uint8Array(pos.count);
      for (let i = 0; i < pos.count; i++) {
        let w = 0;
        for (let k = 0; k < 4; k++) {
          if (idxSet.has(si.getComponent(i, k))) w += sw.getComponent(i, k);
        }
        belongs[i] = w >= 0.5 ? 1 : 0;
      }
      const index = geo.index;
      const triCount = index ? index.count / 3 : pos.count / 3;
      const P = [], N = [], U = [];
      nm.getNormalMatrix(mesh.matrixWorld);
      for (let t = 0; t < triCount; t++) {
        const ids = [0, 1, 2].map((k) => (index ? index.getX(t * 3 + k) : t * 3 + k));
        if (belongs[ids[0]] + belongs[ids[1]] + belongs[ids[2]] < 2) continue;
        for (const id of ids) {
          v.fromBufferAttribute(pos, id);
          mesh.applyBoneTransform(id, v);
          v.applyMatrix4(mesh.matrixWorld);
          P.push(v.x, v.y, v.z);
          if (nor) {
            n.fromBufferAttribute(nor, id).applyMatrix3(nm).normalize();
            N.push(n.x, n.y, n.z);
          }
          if (uv) U.push(uv.getX(id), uv.getY(id));
        }
        triTotal++;
      }
      if (!P.length) return;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
      if (N.length === P.length) g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
      if (U.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      if (!g.attributes.normal) g.computeVertexNormals();
      const src = Array.isArray(mesh.material) ? mesh.material[0] : mesh.material;
      const mat = src.clone();
      mat.side = THREE.DoubleSide;
      if (mat.emissive) { mat.emissive.setHex(0x000000); mat.emissiveIntensity = 0; }
      const m = new THREE.Mesh(g, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      out.add(m);
    });

    // Props rigidly attached to the severed bones (e.g. the guard's rifle in the hand) fly off with the limb
    bone.traverse((o) => {
      if (o === bone || o.isBone || o.isSkinnedMesh) return;
      if (o.parent && o.parent.isBone && (o.isMesh || o.isGroup)) {
        const c = o.clone(true);
        const wp = new THREE.Vector3(), wq = new THREE.Quaternion(), ws = new THREE.Vector3();
        o.matrixWorld.decompose(wp, wq, ws);
        c.position.copy(wp); c.quaternion.copy(wq); c.scale.copy(ws);
        c.matrixAutoUpdate = true;
        out.add(c);
        triTotal += 10;
      }
    });
    if (triTotal < 6 || out.children.length === 0) return null;

    // Recenter on the piece's bounding-box center; remember the world center for spawning
    out.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(out);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const bw = new THREE.Vector3(); bone.getWorldPosition(bw);
    for (const c of out.children) {
      c.position.sub(center);
    }
    // Fleshy cut cap at the severed end
    const capR = partType === 'head' ? Math.min(size.x, size.z) * 0.28 : Math.min(size.x, size.y, size.z) * 0.55;
    return { group: out, center, size, capR: Math.max(0.03, capR) };
  }

  _lowestY(part) {
    part.mesh.updateMatrixWorld(true);
    _tmpBox.setFromObject(part.mesh);
    return _tmpBox.min.y;
  }

  dismember(enemy, slashDir, partType = null) {
    if (!enemy || !enemy.model) return null;
    if (!enemy.severedSet) enemy.severedSet = new Set();
    if (!enemy.severedBones) enemy.severedBones = [];

    const available = enemy.archetype === 'cyber_hound'
      ? ['head', 'legL', 'legR'].filter((k) => !enemy.severedSet.has(k))
      : ['head', 'armR', 'armL', 'legR', 'legL'].filter((k) => !enemy.severedSet.has(k));

    if (available.length === 0) return null;
    const chosen = partType && available.includes(partType)
      ? partType
      : (available.includes('head') && Math.random() < 0.55 ? 'head' : available[Math.floor(Math.random() * available.length)]);

    const bone = this._findBone(enemy.model, LIMB_BONE_CANDIDATES[chosen]);
    const worldPos = new THREE.Vector3();
    // Extract the real piece BEFORE collapsing the bone, otherwise the skinned vertices are already crushed
    const piece = bone ? this._extractSeveredPiece(enemy, bone, chosen) : null;
    if (bone) {
      bone.getWorldPosition(worldPos);
      bone.scale.set(0.0001, 0.0001, 0.0001);
      if (!enemy.severedBones.includes(bone)) enemy.severedBones.push(bone);
      if (bone.parent) {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(chosen === 'head' ? 0.085 : 0.06, 8, 8), fleshMat);
        cap.position.copy(bone.position);
        bone.parent.add(cap);
        this.arterialEmitters.push({ node: cap, life: 1.1, tick: 0 });
      }
    } else {
      worldPos.copy(enemy.pos).add(new THREE.Vector3(0, chosen === 'head' ? 1.55 : 1.05, 0));
    }

    // Clamp spawn height so it never starts underground
    worldPos.y = Math.max(0.45, worldPos.y);
    enemy.severedSet.add(chosen);

    let prop;
    let restRadius;
    let halfExt = null;
    if (piece) {
      prop = piece.group;
      worldPos.copy(piece.center);
      halfExt = piece.size.clone().multiplyScalar(0.5);
      restRadius = Math.min(halfExt.x, halfExt.y, halfExt.z);
    } else {
      prop = this._buildSeveredProp(chosen, enemy.archetype);
      restRadius = chosen === 'head' ? 0.165 : 0.11;
    }
    prop.position.copy(worldPos);
    prop.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    this.group.add(prop);

    const impulse = slashDir.clone().normalize();
    const spreadAngle = (Math.random() - 0.5) * 1.1;
    const cosA = Math.cos(spreadAngle), sinA = Math.sin(spreadAngle);
    const ix = impulse.x * cosA - impulse.z * sinA;
    const iz = impulse.x * sinA + impulse.z * cosA;
    const speed = 3.2 + Math.random() * 3.4;
    const vel = new THREE.Vector3(
      ix * speed,
      3.8 + Math.random() * 3.2,
      iz * speed
    );
    const angVel = new THREE.Vector3(
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 15,
      (Math.random() - 0.5) * 15
    );

    this.severedParts.push({
      mesh: prop,
      pos: worldPos.clone(),
      vel,
      angVel,
      radius: restRadius,
      halfExt,
      realPiece: Boolean(piece),
      age: 0,
      bounces: 0,
      settled: false,
    });

    if (this.severedParts.length > this.maxSeveredParts) {
      const old = this.severedParts.shift();
      this.group.remove(old.mesh);
      disposeObjectTree(old.mesh);
    }

    this.spawnBloodSpray(worldPos, impulse, 9, 5.6);
    this.addGroundBlood(enemy.pos.x + (Math.random() - 0.5) * 0.7, enemy.pos.z + (Math.random() - 0.5) * 0.7, 1.75 + Math.random() * 0.9, true);

    return chosen;
  }

  // Lowest world-space point of a severed piece relative to its own origin
  _bottomOffset(part) {
    part.mesh.position.set(0, 0, 0);
    part.mesh.updateMatrixWorld(true);
    _tmpBox.setFromObject(part.mesh);
    const off = _tmpBox.min.y;
    part.mesh.position.copy(part.pos);
    return off;
  }

  // Tip the piece so it lies on its broadest side: rotate the local axis of SMALLEST extent
  // toward vertical, which minimises the piece's height and stops it balancing on an end.
  _layFlat(part, dt) {
    if (!part.halfExt) return false;
    const h = part.halfExt;
    const axis = h.x <= h.y && h.x <= h.z ? _axX : (h.y <= h.z ? _axY : _axZ);
    _q.copy(part.mesh.quaternion);
    _wv.copy(axis).applyQuaternion(_q).normalize();
    const up = Math.abs(_wv.y); // 1 = thin axis vertical (lying flat), 0 = on its side/end
    if (up > 0.985) return true;
    _target.set(0, _wv.y >= 0 ? 1 : -1, 0);
    _dq.setFromUnitVectors(_wv, _target);
    _step.identity().slerp(_dq, Math.min(1, dt * 4.0));
    part.mesh.quaternion.premultiply(_step);
    part.mesh.quaternion.normalize();
    return false;
  }

  _thinUp(part) {
    const h = part.halfExt;
    const axis = h.x <= h.y && h.x <= h.z ? _axX : (h.y <= h.z ? _axY : _axZ);
    return Math.abs(_wv.copy(axis).applyQuaternion(part.mesh.quaternion).normalize().y);
  }

  update(dt, arenaRadius = 25) {
    for (const part of this.severedParts) {
      if (part.settled) {
        if (part.lockedFlat) continue;
        const flat = this._layFlat(part, dt);
        const b2 = this._bottomOffset(part);
        part.pos.y = -b2 + 0.002;
        part.mesh.position.copy(part.pos);
        if (flat) part.lockedFlat = true;
        continue;
      }
      part.age += dt;
      part.vel.y -= 21.5 * dt;
      part.pos.addScaledVector(part.vel, dt);
      part.mesh.rotation.x += part.angVel.x * dt;
      part.mesh.rotation.y += part.angVel.y * dt;
      part.mesh.rotation.z += part.angVel.z * dt;
      part.mesh.position.copy(part.pos);

      let bottom = this._bottomOffset(part);
      const onGround = part.pos.y + bottom <= 0.004;
      if (onGround) {
        part.pos.y = -bottom + 0.002;
        if (part.vel.y < -1.25 && part.bounces < 3) {
          part.vel.y = -part.vel.y * 0.32;
          part.vel.x *= 0.62;
          part.vel.z *= 0.62;
          part.angVel.multiplyScalar(0.5);
          part.bounces++;
          this.addGroundBlood(part.pos.x, part.pos.z, 0.55 + Math.random() * 0.35, false);
        } else {
          part.vel.y = 0;
          part.vel.x *= Math.pow(0.02, dt);
          part.vel.z *= Math.pow(0.02, dt);
          part.angVel.multiplyScalar(Math.pow(0.01, dt));
          this._layFlat(part, dt);
          bottom = this._bottomOffset(part);
          part.pos.y = -bottom + 0.002;
          const slow = part.vel.lengthSq() < 0.02 && part.angVel.lengthSq() < 0.05;
          const isFlat = !part.halfExt || this._thinUp(part) > 0.97;
          if (isFlat && ((slow && part.age > 0.6) || part.age > 2.6)) {
            part.vel.set(0, 0, 0);
            part.angVel.set(0, 0, 0);
            part.settled = true;
            part.lockedFlat = isFlat;
            this.addGroundBlood(part.pos.x, part.pos.z, 0.8 + Math.random() * 0.4, true);
          }
        }
      }

      if (arenaRadius > 0) {
        const r = Math.hypot(part.pos.x, part.pos.z);
        if (r > arenaRadius - 0.8) {
          part.pos.x = (part.pos.x / r) * (arenaRadius - 0.8);
          part.pos.z = (part.pos.z / r) * (arenaRadius - 0.8);
          part.vel.x *= -0.4;
          part.vel.z *= -0.4;
        }
      }
      part.mesh.position.copy(part.pos);
    }

    let instCount = 0;
    for (let i = this.bloodDrops.length - 1; i >= 0; i--) {
      const d = this.bloodDrops[i];
      d.life -= dt;
      d.vy -= 21.0 * dt;
      d.px += d.vx * dt;
      d.py += d.vy * dt;
      d.pz += d.vz * dt;
      if (d.py <= 0.03 || d.life <= 0) {
        if (d.py <= 0.03 && Math.random() < 0.48) {
          this.addGroundBlood(d.px, d.pz, 0.42 + Math.random() * 0.55, Math.random() < 0.4);
        }
        this.bloodDrops.splice(i, 1);
      } else {
        _dropPos.set(d.px, d.py, d.pz);
        _dropScale.setScalar(d.sc);
        _dropMat4.compose(_dropPos, _dropQuat, _dropScale);
        this.bloodInst.setMatrixAt(instCount++, _dropMat4);
      }
    }
    this.bloodInst.count = instCount;
    if (instCount > 0) this.bloodInst.instanceMatrix.needsUpdate = true;

    for (let i = this.arterialEmitters.length - 1; i >= 0; i--) {
      const em = this.arterialEmitters[i];
      em.life -= dt;
      em.tick -= dt;
      if (em.tick <= 0) {
        em.tick = 0.12;
        const wp = new THREE.Vector3();
        em.node.getWorldPosition(wp);
        this.spawnBloodSpray(wp, new THREE.Vector3((Math.random() - 0.5), 1.0, (Math.random() - 0.5)), 2, 2.6);
      }
      if (em.life <= 0) this.arterialEmitters.splice(i, 1);
    }

    for (let i = this.screenSplats.length - 1; i >= 0; i--) {
      const s = this.screenSplats[i];
      s.life -= dt;
      s.yOffset += s.dripSpeed * dt;
      const alpha = Math.max(0, Math.min(0.86, (s.life / s.maxLife) * 0.95));
      s.el.style.opacity = alpha.toFixed(3);
      s.el.style.transform = 'translate(-50%, calc(-50% + ' + s.yOffset.toFixed(1) + 'px)) rotate(' + s.rot + 'deg)';
      if (s.life <= 0) {
        s.el.remove();
        this.screenSplats.splice(i, 1);
      }
    }
  }
}
