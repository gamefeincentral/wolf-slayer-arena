import * as THREE from 'three';

export const ARENA_RADIUS = 26;

function createWetConcreteTextures() {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  // Base wet dark slate
  ctx.fillStyle = '#1b212e';
  ctx.fillRect(0, 0, size, size);

  // Subtle tile grid & concrete noise
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const v = 22 + Math.floor(Math.random() * 24);
    ctx.fillStyle = `rgb(${v}, ${v + 4}, ${v + 12})`;
    ctx.fillRect(x, y, 2 + Math.random() * 4, 2 + Math.random() * 4);
  }

  // Concrete expansion joints
  ctx.strokeStyle = 'rgba(8, 10, 16, 0.75)';
  ctx.lineWidth = 3;
  const step = size / 4;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * step, 0); ctx.lineTo(i * step, size); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * step); ctx.lineTo(size, i * step); ctx.stroke();
  }

  // Roughness map: darker = slicker wet puddles
  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');
  rctx.fillStyle = '#999999';
  rctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 42; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const rad = 18 + Math.random() * 58;
    const grad = rctx.createRadialGradient(x, y, 2, x, y, rad);
    grad.addColorStop(0, '#1a1a1a');
    grad.addColorStop(0.65, '#3d3d3d');
    grad.addColorStop(1, 'rgba(153,153,153,0)');
    rctx.fillStyle = grad;
    rctx.beginPath();
    rctx.arc(x, y, rad, 0, Math.PI * 2);
    rctx.fill();
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(9, 9);
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(9, 9);

  return { map, roughnessMap };
}

export function buildArena(scene) {
  scene.background = new THREE.Color(0x0a0f1c);
  scene.fog = new THREE.FogExp2(0x0c1324, 0.017);

  // --- Lighting Rig (tuned so dark charcoal wolf & black tactical guards pop crisply) ---
  const hemi = new THREE.HemisphereLight(0x7ca2d6, 0x262030, 1.15);
  scene.add(hemi);

  const moonLight = new THREE.DirectionalLight(0xc8deff, 2.2);
  moonLight.position.set(18, 34, 16);
  moonLight.castShadow = true;
  moonLight.shadow.mapSize.set(2048, 2048);
  moonLight.shadow.camera.near = 4;
  moonLight.shadow.camera.far = 95;
  const d = 32;
  moonLight.shadow.camera.left = -d;
  moonLight.shadow.camera.right = d;
  moonLight.shadow.camera.top = d;
  moonLight.shadow.camera.bottom = -d;
  moonLight.shadow.bias = -0.0005;
  scene.add(moonLight);

  // Cool silver-cyan rim backlight for sharp silhouettes
  const rimLight = new THREE.DirectionalLight(0x7ec8ff, 1.35);
  rimLight.position.set(-22, 16, -24);
  scene.add(rimLight);

  // Warm amber fill from opposite flank
  const warmFill = new THREE.DirectionalLight(0xffb470, 0.75);
  warmFill.position.set(24, 10, -18);
  scene.add(warmFill);

  // --- Moon Disc in the Night Sky ---
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xe6f0ff, fog: false })
  );
  moonMesh.position.set(42, 62, -70);
  scene.add(moonMesh);

  // --- Wet Rain-Slicked Rooftop / Stone Floor ---
  const { map, roughnessMap } = createWetConcreteTextures();
  const floorGeo = new THREE.CylinderGeometry(ARENA_RADIUS + 2.5, ARENA_RADIUS + 3.5, 1.2, 48);
  const floorMat = new THREE.MeshStandardMaterial({
    map,
    roughnessMap,
    roughness: 0.55,
    metalness: 0.35,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.position.y = -0.6;
  floor.receiveShadow = true;
  scene.add(floor);

  // Subtle glowing tactical arena rings
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xe11d48,
    transparent: true,
    opacity: 0.35,
    side: THREE.DoubleSide,
  });
  const outerRing = new THREE.Mesh(new THREE.RingGeometry(ARENA_RADIUS - 0.55, ARENA_RADIUS - 0.15, 64), ringMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.position.y = 0.025;
  scene.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.RingGeometry(8.8, 9.05, 64),
    new THREE.MeshBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
  );
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.position.y = 0.02;
  scene.add(innerRing);

  // --- Perimeter Concrete Barriers & Industrial Floodlight Pylons ---
  const barrierMat = new THREE.MeshStandardMaterial({ color: 0x262d3d, roughness: 0.78, metalness: 0.25 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x161b26, roughness: 0.45, metalness: 0.75 });
  const beaconMat = new THREE.MeshBasicMaterial({ color: 0xff2a48 });
  const amberBulbMat = new THREE.MeshBasicMaterial({ color: 0xffc168 });

  const beaconMeshes = [];
  const pylonCount = 8;
  const barrierCount = 24;

  for (let i = 0; i < barrierCount; i++) {
    const angle = (i / barrierCount) * Math.PI * 2;
    const x = Math.cos(angle) * (ARENA_RADIUS + 0.8);
    const z = Math.sin(angle) * (ARENA_RADIUS + 0.8);
    const barrier = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.35, 0.85), barrierMat);
    barrier.position.set(x, 0.675, z);
    barrier.rotation.y = -angle + Math.PI / 2;
    barrier.castShadow = true;
    barrier.receiveShadow = true;
    scene.add(barrier);
  }

  for (let i = 0; i < pylonCount; i++) {
    const angle = (i / pylonCount) * Math.PI * 2 + Math.PI / 8;
    const x = Math.cos(angle) * (ARENA_RADIUS + 1.4);
    const z = Math.sin(angle) * (ARENA_RADIUS + 1.4);

    const group = new THREE.Group();
    group.position.set(x, 0, z);
    group.rotation.y = -angle + Math.PI / 2;

    // Pillar base
    const pillar = new THREE.Mesh(new THREE.BoxGeometry(1.3, 6.5, 1.3), darkMetalMat);
    pillar.position.y = 3.25;
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    group.add(pillar);

    // Light housing
    const head = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 0.9), darkMetalMat);
    head.position.set(0, 6.7, -0.3);
    group.add(head);

    const bulb = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.3, 0.2), amberBulbMat);
    bulb.position.set(0, 6.65, -0.78);
    group.add(bulb);

    // Red warning beacon on top
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), beaconMat.clone());
    beacon.position.set(0, 7.25, 0);
    group.add(beacon);
    beaconMeshes.push(beacon);

    scene.add(group);

    // Every second pylon has a warm amber industrial spotlight
    if (i % 2 === 0) {
      const pt = new THREE.PointLight(0xffa952, 32, 26, 1.6);
      pt.position.set(Math.cos(angle) * (ARENA_RADIUS - 1.5), 6.2, Math.sin(angle) * (ARENA_RADIUS - 1.5));
      scene.add(pt);
    }
  }

  // --- Distant Industrial Skyline Silhouettes ---
  const skylineMat = new THREE.MeshStandardMaterial({ color: 0x0f1626, roughness: 0.9, metalness: 0.1 });
  const winMat = new THREE.MeshBasicMaterial({ color: 0xffb35c, transparent: true, opacity: 0.45 });
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2 + (Math.random() - 0.5) * 0.15;
    const dist = 56 + Math.random() * 44;
    const w = 6 + Math.random() * 11;
    const h = 18 + Math.random() * 46;
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), skylineMat);
    b.position.set(Math.cos(a) * dist, h / 2 - 14, Math.sin(a) * dist);
    scene.add(b);

    if (Math.random() > 0.45) {
      const strip = new THREE.Mesh(new THREE.BoxGeometry(w * 0.6, 0.35, w + 0.15), winMat);
      strip.position.set(b.position.x, b.position.y + h * 0.35, b.position.z);
      scene.add(strip);
    }
  }

  // --- Falling Rain Streaks ---
  const rainCount = 550;
  const rainPositions = new Float32Array(rainCount * 6);
  for (let i = 0; i < rainCount; i++) {
    const rx = (Math.random() - 0.5) * 68;
    const ry = Math.random() * 28;
    const rz = (Math.random() - 0.5) * 68;
    const idx = i * 6;
    rainPositions[idx] = rx;
    rainPositions[idx + 1] = ry;
    rainPositions[idx + 2] = rz;
    rainPositions[idx + 3] = rx - 0.12;
    rainPositions[idx + 4] = ry - 0.95;
    rainPositions[idx + 5] = rz - 0.08;
  }
  const rainGeo = new THREE.BufferGeometry();
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPositions, 3));
  const rainMat = new THREE.LineBasicMaterial({
    color: 0x9ec5ff,
    transparent: true,
    opacity: 0.28,
  });
  const rain = new THREE.LineSegments(rainGeo, rainMat);
  scene.add(rain);

  // --- Drifting Embers ---
  const emberCount = 90;
  const emberPositions = new Float32Array(emberCount * 3);
  for (let i = 0; i < emberCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.random() * ARENA_RADIUS;
    emberPositions[i * 3] = Math.cos(a) * r;
    emberPositions[i * 3 + 1] = Math.random() * 9;
    emberPositions[i * 3 + 2] = Math.sin(a) * r;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPositions, 3));
  const emberMat = new THREE.PointsMaterial({
    color: 0xff5a45,
    size: 0.16,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const embers = new THREE.Points(emberGeo, emberMat);
  scene.add(embers);

  function updateArena(dt, elapsed) {
    // Animate rain
    const rPos = rainGeo.attributes.position.array;
    const fall = 34 * dt;
    for (let i = 0; i < rainCount; i++) {
      const idx = i * 6;
      rPos[idx + 1] -= fall;
      rPos[idx + 4] -= fall;
      if (rPos[idx + 1] < 0) {
        const ny = 24 + Math.random() * 6;
        rPos[idx + 1] = ny;
        rPos[idx + 4] = ny - 0.95;
      }
    }
    rainGeo.attributes.position.needsUpdate = true;

    // Animate drifting embers
    const ePos = emberGeo.attributes.position.array;
    for (let i = 0; i < emberCount; i++) {
      ePos[i * 3 + 1] += (0.7 + (i % 5) * 0.15) * dt;
      ePos[i * 3] += Math.sin(elapsed * 1.4 + i) * 0.35 * dt;
      if (ePos[i * 3 + 1] > 10) {
        ePos[i * 3 + 1] = 0.2;
      }
    }
    emberGeo.attributes.position.needsUpdate = true;

    // Pulse red warning beacons
    const pulse = 0.45 + 0.55 * Math.sin(elapsed * 3.8);
    for (const b of beaconMeshes) {
      b.material.color.setRGB(1.0 * pulse, 0.12 * pulse, 0.22 * pulse);
    }
  }

  return { updateArena };
}
