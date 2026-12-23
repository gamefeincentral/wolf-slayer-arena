import * as THREE from 'three';

export const ARENA_RADIUS = 26;

const texLoader = new THREE.TextureLoader();

function loadTileTex(url, rx = 8, ry = 8) {
  const t = texLoader.load(url);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function loadClampTex(url) {
  const t = texLoader.load(url);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class AreaManager {
  constructor(scene) {
    this.scene = scene;
    this.areaGroup = new THREE.Group();
    scene.add(this.areaGroup);

    // Preload Nushi's environment textures
    this.tex = {
      forestFloor: loadTileTex('./textures/forest_floor.jpg', 10, 10),
      mossyRock: loadTileTex('./textures/mossy_rock.jpg', 2, 2),
      treeBark: loadTileTex('./textures/tree_bark.jpg', 2, 4),
      deadTree: loadClampTex('./textures/dead_tree.png'),
      forestBackdrop: loadTileTex('./textures/forest_backdrop.jpg', 3, 1),
      rustyMetal: loadTileTex('./textures/rusty_metal.jpg', 2, 2),
      stainedConcrete: loadTileTex('./textures/stained_concrete.jpg', 8, 8),
      stainedConcreteWall: loadTileTex('./textures/stained_concrete.jpg', 2, 1),
      chainlink: loadTileTex('./textures/chainlink_fence.png', 3, 1),
      baseBackdrop: loadTileTex('./textures/base_backdrop.jpg', 3, 1),
    };

    // Persistent moody lighting rig (early-2000s MGS / Ninja Gaiden hard shadows & sodium floodlights)
    this.hemi = new THREE.HemisphereLight(0x9fb2c8, 0x303338, 1.35);
    scene.add(this.hemi);

    this.moonLight = new THREE.DirectionalLight(0xd4e2f0, 2.25);
    this.moonLight.position.set(18, 34, 16);
    this.moonLight.castShadow = true;
    this.moonLight.shadow.mapSize.set(2048, 2048);
    this.moonLight.shadow.camera.near = 4;
    this.moonLight.shadow.camera.far = 95;
    const d = 32;
    this.moonLight.shadow.camera.left = -d;
    this.moonLight.shadow.camera.right = d;
    this.moonLight.shadow.camera.top = d;
    this.moonLight.shadow.camera.bottom = -d;
    this.moonLight.shadow.bias = -0.0005;
    scene.add(this.moonLight);

    this.rimLight = new THREE.DirectionalLight(0xd0e2f5, 2.05);
    this.rimLight.position.set(-22, 15, -24);
    scene.add(this.rimLight);

    // Falling Rain Streaks
    const rainCount = 620;
    const rainPositions = new Float32Array(rainCount * 6);
    for (let i = 0; i < rainCount; i++) {
      const rx = (Math.random() - 0.5) * 66;
      const ry = Math.random() * 26;
      const rz = (Math.random() - 0.5) * 66;
      const idx = i * 6;
      rainPositions[idx] = rx; rainPositions[idx + 1] = ry; rainPositions[idx + 2] = rz;
      rainPositions[idx + 3] = rx - 0.14; rainPositions[idx + 4] = ry - 0.95; rainPositions[idx + 5] = rz - 0.08;
    }
    this.rainGeo = new THREE.BufferGeometry();
    this.rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
    this.rain = new THREE.LineSegments(
      this.rainGeo,
      new THREE.LineBasicMaterial({ color: 0xb8c4cc, transparent: true, opacity: 0.25 })
    );
    scene.add(this.rain);

    this.currentArea = 0;
    this.pickups = [];
    this.weaponTemplates = {};
  }

  setWeaponTemplates(map) {
    this.weaponTemplates = map;
  }

  clearArea() {
    while (this.areaGroup.children.length > 0) {
      this.areaGroup.remove(this.areaGroup.children[0]);
    }
    this.pickups = [];
  }

  loadArea(areaNum) {
    this.clearArea();
    this.currentArea = areaNum;

    if (areaNum === 1) this._buildForest();
    else if (areaNum === 2) this._buildMilitaryBase();
    else this._buildFinalSanctum();
  }

  _addBackdropCylinder(tex, tint = 0xffffff, height = 46, radius = 64) {
    const geo = new THREE.CylinderGeometry(radius, radius, height, 36, 1, true);
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      color: tint,
      side: THREE.BackSide,
      fog: false,
    });
    const cyl = new THREE.Mesh(geo, mat);
    cyl.position.y = height * 0.36;
    this.areaGroup.add(cyl);
  }

  _addSodiumFloodlight(angle, dist = ARENA_RADIUS + 1.2, intensity = 38) {
    const x = Math.cos(angle) * dist;
    const z = Math.sin(angle) * dist;
    const poleMat = new THREE.MeshStandardMaterial({ color: 0x262826, roughness: 0.72, metalness: 0.65 });
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = -angle + Math.PI / 2;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 8.2, 8), poleMat);
    pole.position.y = 4.1;
    pole.castShadow = true;
    g.add(pole);

    const hood = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.42, 0.7), poleMat);
    hood.position.set(0, 8.2, -0.35);
    g.add(hood);

    const bulb = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.22, 0.16),
      new THREE.MeshBasicMaterial({ color: 0xffd18c })
    );
    bulb.position.set(0, 8.15, -0.72);
    g.add(bulb);
    this.areaGroup.add(g);

    const pt = new THREE.PointLight(0xffb562, intensity, 30, 1.5);
    pt.position.set(Math.cos(angle) * (dist - 2.0), 7.6, Math.sin(angle) * (dist - 2.0));
    this.areaGroup.add(pt);
  }

  _addWeaponCratePickup(x, z, weaponKey, label) {
    const crateMat = new THREE.MeshStandardMaterial({
      map: this.tex.rustyMetal,
      color: 0xa2ab98,
      roughness: 0.74,
      metalness: 0.22,
    });
    const crate = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.75, 1.0), crateMat);
    crate.position.set(x, 0.375, z);
    crate.castShadow = true;
    crate.receiveShadow = true;
    this.areaGroup.add(crate);

    const tpl = this.weaponTemplates[weaponKey];
    let prop = null;
    if (tpl) {
      prop = tpl.clone(true);
      prop.scale.setScalar(1.35);
      prop.position.set(x, 1.12, z);
      this.areaGroup.add(prop);
    }

    const pt = new THREE.PointLight(0xd9b36c, 6, 5.5, 1.6);
    pt.position.set(x, 1.6, z);
    this.areaGroup.add(pt);

    this.pickups.push({
      x, z, weaponKey, label, prop, light: pt, active: true, respawnTimer: 0
    });
  }

  // ============================================================
  // AREA 1: DARK MISTY FOREST (Ninjas)
  // ============================================================
  _buildForest() {
    this.scene.background = new THREE.Color(0x0b1012);
    this.scene.fog = new THREE.FogExp2(0x11191e, 0.017);
    this.hemi.color.setHex(0x94aec0);
    this.hemi.groundColor.setHex(0x2c362a);
    this.hemi.intensity = 1.85;
    this.moonLight.color.setHex(0xcbe0ee);
    this.moonLight.intensity = 3.1;

    this._addBackdropCylinder(this.tex.forestBackdrop, 0xa8b8c0, 44, 62);

    // Forest floor tiled with Nushi's forest_floor_leaves_moss.jpg
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 4, ARENA_RADIUS + 5, 1.0, 48),
      new THREE.MeshStandardMaterial({
        map: this.tex.forestFloor,
        roughness: 0.86,
        metalness: 0.05,
      })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.areaGroup.add(floor);

    // Perimeter gnarly tree trunks (tree_bark.jpg) + Nushi's dead_tree.png cutouts!
    const barkMat = new THREE.MeshStandardMaterial({ map: this.tex.treeBark, roughness: 0.92 });
    const rockMat = new THREE.MeshStandardMaterial({ map: this.tex.mossyRock, roughness: 0.88 });
    const deadTreeMat = new THREE.MeshStandardMaterial({
      map: this.tex.deadTree,
      transparent: true,
      alphaTest: 0.35,
      side: THREE.DoubleSide,
      roughness: 0.9,
    });

    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2 + (i % 2) * 0.08;
      const r = ARENA_RADIUS + 1.2 + (i % 3) * 2.2;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;

      if (i % 2 === 0) {
        // Crossed billboard dead tree using Nushi's transparent dead_tree.png
        const h = 11 + (i % 4) * 2.2;
        const w = h * 0.76;
        const p1 = new THREE.Mesh(new THREE.PlaneGeometry(w, h), deadTreeMat);
        p1.position.set(x, h * 0.46, z);
        p1.rotation.y = a + Math.PI * 0.5;
        const p2 = p1.clone();
        p2.rotation.y = a;
        this.areaGroup.add(p1, p2);
      } else {
        // Solid mossy tree trunk
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.72, 13, 8), barkMat);
        trunk.position.set(x, 6.2, z);
        trunk.rotation.z = ((i % 3) - 1) * 0.06;
        trunk.castShadow = true;
        trunk.receiveShadow = true;
        this.areaGroup.add(trunk);
      }
    }

    // Mossy boulders & weathered stone ruins around the clearing edge
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + 0.22;
      const r = ARENA_RADIUS - 0.8 + (i % 2) * 1.6;
      const sx = 1.6 + (i % 3) * 0.8;
      const sy = 1.1 + (i % 2) * 0.9;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 1), rockMat);
      rock.scale.set(sx, sy, sx * 0.85);
      rock.position.set(Math.cos(a) * r, sy * 0.45, Math.sin(a) * r);
      rock.rotation.set(i * 0.5, i * 1.1, 0);
      rock.castShadow = true;
      rock.receiveShadow = true;
      this.areaGroup.add(rock);
    }

    // Dim moonlit stone lanterns casting subtle warm amber pools
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const x = Math.cos(a) * (ARENA_RADIUS - 4.5);
      const z = Math.sin(a) * (ARENA_RADIUS - 4.5);
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.6, 2.2, 0.6), rockMat);
      post.position.set(x, 1.1, z);
      post.castShadow = true;
      this.areaGroup.add(post);
      const pt = new THREE.PointLight(0xd99b52, 16, 18, 1.6);
      pt.position.set(x, 2.5, z);
      this.areaGroup.add(pt);
    }
  }

  // ============================================================
  // AREA 2: MILITARY BASE COMPOUND (Red-Visor Guards w/ G11 & Rocket Launcher)
  // ============================================================
  _buildMilitaryBase() {
    this.scene.background = new THREE.Color(0x0d1012);
    this.scene.fog = new THREE.FogExp2(0x14191e, 0.014);
    this.hemi.color.setHex(0x8a939a);
    this.hemi.groundColor.setHex(0x252420);
    this.moonLight.color.setHex(0xc8d2d8);
    this.hemi.intensity = 1.75;
    this.moonLight.intensity = 2.75;

    this._addBackdropCylinder(this.tex.baseBackdrop, 0x9aa4ac, 46, 64);

    // Wet stained concrete tarmac floor
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 3, ARENA_RADIUS + 4, 1.0, 48),
      new THREE.MeshStandardMaterial({
        map: this.tex.stainedConcrete,
        color: 0x6e7370,
        roughness: 0.56,
        metalness: 0.22,
      })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.areaGroup.add(floor);

    const concreteMat = new THREE.MeshStandardMaterial({ map: this.tex.stainedConcreteWall, roughness: 0.85 });
    const metalMat = new THREE.MeshStandardMaterial({ map: this.tex.rustyMetal, roughness: 0.72, metalness: 0.45 });
    const fenceMat = new THREE.MeshStandardMaterial({
      map: this.tex.chainlink,
      transparent: true,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.6,
      metalness: 0.65,
    });
    const sandbagMat = new THREE.MeshStandardMaterial({ color: 0x5c5744, roughness: 0.94 });

    // Chain-link fence & concrete blast barriers ringing perimeter
    const segs = 20;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const x = Math.cos(a) * (ARENA_RADIUS + 0.9);
      const z = Math.sin(a) * (ARENA_RADIUS + 0.9);

      const fence = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 4.2), fenceMat);
      fence.position.set(x, 2.6, z);
      fence.rotation.y = -a + Math.PI / 2;
      this.areaGroup.add(fence);

      if (i % 2 === 0) {
        const barrier = new THREE.Mesh(new THREE.BoxGeometry(5.5, 1.3, 0.95), concreteMat);
        barrier.position.set(Math.cos(a) * (ARENA_RADIUS + 0.2), 0.65, Math.sin(a) * (ARENA_RADIUS + 0.2));
        barrier.rotation.y = -a + Math.PI / 2;
        barrier.castShadow = true;
        barrier.receiveShadow = true;
        this.areaGroup.add(barrier);
      }
    }

    // Rusted Steel Shipping Containers (Nushi's rusty_corrugated_metal.jpg)
    const containers = [
      { x: -16, z: -15, ry: 0.45 },
      { x:  17, z: -13, ry: -0.6 },
      { x: -17, z:  14, ry: -0.35 },
      { x:  15, z:  16, ry: 0.8 },
    ];
    for (const c of containers) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(6.2, 2.9, 2.6), metalMat);
      box.position.set(c.x, 1.45, c.z);
      box.rotation.y = c.ry;
      box.castShadow = true;
      box.receiveShadow = true;
      this.areaGroup.add(box);
    }

    // Stacked Sandbag Barricades
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.5;
      const r = 13.5;
      const sb = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.95), sandbagMat);
      sb.position.set(Math.cos(a) * r, 0.45, Math.sin(a) * r);
      sb.rotation.y = -a + Math.PI / 2;
      sb.castShadow = true;
      sb.receiveShadow = true;
      this.areaGroup.add(sb);
    }

    // 4 Warm Sodium-Vapor Military Floodlights
    for (let i = 0; i < 4; i++) {
      this._addSodiumFloodlight((i / 4) * Math.PI * 2 + Math.PI / 4, ARENA_RADIUS + 1.1, 44);
    }

    // Place Shell Railgun & Organic Rifle weapon caches on military supply crates!
    this._addWeaponCratePickup(-9.5, 0, 'shell_railgun', 'SHELL RAILGUN OVERDRIVE');
    this._addWeaponCratePickup(9.5, 0, 'organic_rifle', 'ORGANIC RIFLE OVERDRIVE');
  }

  // ============================================================
  // AREA 3: INNER SANCTUM // CODENAME: REAPER (Final Boss + Ninjas + Guards)
  // ============================================================
  _buildFinalSanctum() {
    this.scene.background = new THREE.Color(0x0c0b0e);
    this.scene.fog = new THREE.FogExp2(0x141216, 0.018);
    this.hemi.color.setHex(0x8c8a98);
    this.hemi.groundColor.setHex(0x261f22);
    this.moonLight.color.setHex(0xd4ccd6);
    this.moonLight.intensity = 1.95;

    this._addBackdropCylinder(this.tex.baseBackdrop, 0x7c7480, 48, 66);

    // Cracked dark stained concrete helipad / sanctum floor
    const floor = new THREE.Mesh(
      new THREE.CylinderGeometry(ARENA_RADIUS + 3, ARENA_RADIUS + 4, 1.0, 48),
      new THREE.MeshStandardMaterial({
        map: this.tex.stainedConcrete,
        color: 0x5c585a,
        roughness: 0.48,
        metalness: 0.28,
      })
    );
    floor.position.y = -0.5;
    floor.receiveShadow = true;
    this.areaGroup.add(floor);

    // Painted weathered helipad circle (plain worn paint, NOT neon!)
    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(10.5, 11.1, 48),
      new THREE.MeshBasicMaterial({ color: 0x8a7e5c, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
    );
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.y = 0.02;
    this.areaGroup.add(padRing);

    const concreteMat = new THREE.MeshStandardMaterial({ map: this.tex.stainedConcreteWall, roughness: 0.85 });
    const metalMat = new THREE.MeshStandardMaterial({ map: this.tex.rustyMetal, roughness: 0.72, metalness: 0.5 });
    const fenceMat = new THREE.MeshStandardMaterial({
      map: this.tex.chainlink,
      transparent: true,
      alphaTest: 0.3,
      side: THREE.DoubleSide,
      roughness: 0.65,
      metalness: 0.6,
    });

    // Heavy Concrete Pillars + Rusted Steel Wall Panels + Chainlink
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const x = Math.cos(a) * (ARENA_RADIUS + 0.6);
      const z = Math.sin(a) * (ARENA_RADIUS + 0.6);
      if (i % 2 === 0) {
        const pil = new THREE.Mesh(new THREE.BoxGeometry(2.2, 7.5, 2.2), concreteMat);
        pil.position.set(x, 3.75, z);
        pil.rotation.y = -a;
        pil.castShadow = true;
        pil.receiveShadow = true;
        this.areaGroup.add(pil);
      } else {
        const f = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 4.4), fenceMat);
        f.position.set(x, 2.2, z);
        f.rotation.y = -a + Math.PI / 2;
        this.areaGroup.add(f);
      }
    }

    // Two weathered bunker structures
    for (const side of [-1, 1]) {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(7.0, 3.4, 3.8), metalMat);
      bk.position.set(side * 18, 1.7, -14);
      bk.rotation.y = side * -0.4;
      bk.castShadow = true;
      this.areaGroup.add(bk);
    }

    // Harsh sodium floodlights
    for (let i = 0; i < 4; i++) {
      this._addSodiumFloodlight((i / 4) * Math.PI * 2, ARENA_RADIUS + 1.1, 46);
    }

    this._addWeaponCratePickup(0, -12, 'shell_railgun', 'SHELL RAILGUN OVERDRIVE');
  }

  update(dt, elapsed) {
    const rPos = this.rainGeo.attributes.position.array;
    const fall = 32 * dt;
    for (let i = 0; i < rPos.length; i += 6) {
      rPos[i + 1] -= fall;
      rPos[i + 4] -= fall;
      if (rPos[i + 1] < 0) {
        const ny = 22 + Math.random() * 6;
        rPos[i + 1] = ny;
        rPos[i + 4] = ny - 0.95;
      }
    }
    this.rainGeo.attributes.position.needsUpdate = true;

    for (const pk of this.pickups) {
      if (pk.prop) {
        pk.prop.visible = pk.active;
        if (pk.active) {
          pk.prop.rotation.y = elapsed * 1.4;
          pk.prop.position.y = 1.15 + Math.sin(elapsed * 2.6) * 0.08;
        }
      }
      if (!pk.active) {
        pk.respawnTimer -= dt;
        if (pk.respawnTimer <= 0) pk.active = true;
      }
    }
  }
}
