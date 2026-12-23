import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { AreaManager, ARENA_RADIUS } from './areas.js';
import { SwordTrail, ParticleSystem, FloatingTextManager } from './vfx.js';
import { sound } from './audio.js';
import { GoreSystem } from './gore.js';
import { WolfAnimator } from './animations.js';
import { initEnemyPhysics, applyEnemyHitImpulse, startEnemyRagdoll, updateLiveEnemyPhysics, updateDeadEnemyRagdoll } from './ragdoll.js';

// ============================================================
// DOM REFERENCES
// ============================================================
const canvas = document.getElementById('game-canvas');
const screenFx = document.getElementById('screen-fx');
const bloodBorder = document.getElementById('blood-border');
const screenBloodLayer = document.getElementById('screen-blood-layer');
const levelSelectOverlay = document.getElementById('level-select-overlay');
const levelSelectBtn = document.getElementById('level-select-btn');
const levelBackBtn = document.getElementById('level-back-btn');
const endlessSelectOverlay = document.getElementById('endless-select-overlay');
const endlessBackBtn = document.getElementById('endless-back-btn');
const controlsToggleBtn = document.getElementById('controls-toggle-btn');
const briefingOverlay = document.getElementById('briefing-overlay');
const briefingBackBtn = document.getElementById('briefing-back-btn');
const pauseOverlay = document.getElementById('pause-overlay');
const pauseSectorBadge = document.getElementById('pause-sector-badge');
const pauseResumeBtn = document.getElementById('pause-resume-btn');
const pauseRestartBtn = document.getElementById('pause-restart-btn');
const pauseLevelsBtn = document.getElementById('pause-levels-btn');
const pauseBriefingBtn = document.getElementById('pause-briefing-btn');
const pauseDmgNumsBtn = document.getElementById('pause-dmg-nums-btn');
const pauseDmgNumsPill = document.getElementById('pause-dmg-nums-pill');
const pauseNotifsBtn = document.getElementById('pause-notifs-btn');
const pauseNotifsPill = document.getElementById('pause-notifs-pill');
const pauseMenuBtn = document.getElementById('pause-menu-btn');
const menuBtn = document.getElementById('menu-btn');
const endLevelBtn = document.getElementById('end-level-btn');
const floatingLayer = document.getElementById('floating-layer');
const lockReticle = document.getElementById('lock-reticle');
const execPrompt = document.getElementById('exec-prompt');
const execTagKey = document.getElementById('exec-tag-key');
const execTagLabel = document.getElementById('exec-tag-label');

// User setting: Hide floating damage numbers (persisted in localStorage)
const DMG_NUMS_STORAGE_KEY = 'wolf_slayer_hide_damage_numbers';
let hideDamageNumbers = false;
try {
  hideDamageNumbers = localStorage.getItem(DMG_NUMS_STORAGE_KEY) === '1';
} catch (_) {}
function syncDamageNumbersUI() {
  if (!pauseDmgNumsPill) return;
  pauseDmgNumsPill.textContent = hideDamageNumbers ? 'HIDDEN' : 'SHOWN';
  pauseDmgNumsPill.classList.toggle('off', hideDamageNumbers);
  pauseDmgNumsPill.classList.toggle('on', !hideDamageNumbers);
}
function setHideDamageNumbers(val) {
  hideDamageNumbers = Boolean(val);
  try { localStorage.setItem(DMG_NUMS_STORAGE_KEY, hideDamageNumbers ? '1' : '0'); } catch (_) {}
  syncDamageNumbersUI();
}
syncDamageNumbersUI();

// User setting: In-game text notifications & callouts (persisted in localStorage, DEFAULT OFF)
const TEXT_NOTIFS_STORAGE_KEY = 'wolf_slayer_text_notifications';
let showTextNotifications = false;
try {
  showTextNotifications = localStorage.getItem(TEXT_NOTIFS_STORAGE_KEY) === '1';
} catch (_) {}
function syncTextNotificationsUI() {
  if (!pauseNotifsPill) return;
  pauseNotifsPill.textContent = showTextNotifications ? 'ON' : 'OFF';
  pauseNotifsPill.classList.toggle('on', showTextNotifications);
  pauseNotifsPill.classList.toggle('off', !showTextNotifications);
}
function setShowTextNotifications(val) {
  showTextNotifications = Boolean(val);
  try { localStorage.setItem(TEXT_NOTIFS_STORAGE_KEY, showTextNotifications ? '1' : '0'); } catch (_) {}
  syncTextNotificationsUI();
  if (!showTextNotifications) {
    if (areaCard) areaCard.classList.add('hidden');
    if (execPrompt) execPrompt.classList.add('hidden');
    if (swordStatusPill) swordStatusPill.classList.add('hidden');
    if (cachePill) cachePill.classList.add('hidden');
    if (floatingLayer) {
      Array.from(floatingLayer.children).forEach((el) => {
        if (el.classList.contains('callout') || el.classList.contains('rage')) el.remove();
      });
    }
  }
}
function spawnCallout(pos, text, cls = 'callout') {
  if (!showTextNotifications) return;
  floatingText.spawn(pos, text, cls);
}
syncTextNotificationsUI();

function getGroundMaterial(pos) {
  if (currentArea === 1) return 'grass';
  if (currentArea === 2) return 'stone';
  if (currentArea === 3) return 'metal';
  if (currentArea === 4) {
    if (pos.z < -24) return 'grass';
    return Math.abs(pos.x) <= 5.4 ? 'stone' : 'dirt';
  }
  return 'stone';
}
const hud = document.getElementById('hud');
const titleOverlay = document.getElementById('title-overlay');
const endOverlay = document.getElementById('end-overlay');

const areaCard = document.getElementById('area-card');
const areaCardSector = document.getElementById('area-card-sector');
const areaCardTitle = document.getElementById('area-card-title');
const areaCardSub = document.getElementById('area-card-sub');

const loadSection = document.getElementById('load-section');
const loadBarFill = document.getElementById('load-bar-fill');
const loadStatus = document.getElementById('load-status');
const modeButtons = document.getElementById('mode-buttons');
const startBtn = document.getElementById('start-btn');
const endlessTitleBtn = document.getElementById('endless-title-btn');

const hpFill = document.getElementById('hp-fill');
const hpTrail = document.getElementById('hp-trail');
const hpText = document.getElementById('hp-text');
const rageFill = document.getElementById('rage-fill');
const rageText = document.getElementById('rage-text');
const rageLabel = document.getElementById('rage-label');
const areaHudLabel = document.getElementById('area-hud-label');
const waveLabel = document.getElementById('wave-label');
const enemiesLeftEl = document.getElementById('enemies-left');
const swordStatusPill = document.getElementById('sword-status-pill');
const cachePill = document.getElementById('cache-pill');

const bossBar = document.getElementById('boss-bar');
const bossNameEl = document.getElementById('boss-name');
const bossHpText = document.getElementById('boss-hp-text');
const bossFill = document.getElementById('boss-fill');

const styleBox = document.getElementById('style-box');
const styleLetterEl = document.getElementById('style-letter');
const styleWordEl = document.getElementById('style-word');
const styleMeterFill = document.getElementById('style-meter-fill');
const comboCountEl = document.getElementById('combo-count');
const scoreValEl = document.getElementById('score-val');
const muteBtn = document.getElementById('mute-btn');

const touchHud = document.getElementById('touch-hud');
const joystickZone = document.getElementById('joystick-zone');
const joystickKnob = document.getElementById('joystick-knob');

const endEyebrow = document.getElementById('end-eyebrow');
const endTitle = document.getElementById('end-title');
const statScore = document.getElementById('stat-score');
const statStyle = document.getElementById('stat-style');
const statCombo = document.getElementById('stat-combo');
const statKills = document.getElementById('stat-kills');
const statWave = document.getElementById('stat-wave');
const restartBtn = document.getElementById('restart-btn');
const continueBtn = document.getElementById('continue-btn');

// ============================================================
// THREE.JS RENDERER & SCENE
// ============================================================
const isMobileViewport = () => Math.min(window.innerWidth, window.innerHeight) <= 520 || 'ontouchstart' in window;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); }, false);
canvas.addEventListener('webglcontextrestored', () => {
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
}, false);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.34;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 220);

// Character readability fill light (tracks wolf in combat) + Dramatic Y2K Menu Showcase lights
const playerFillLight = new THREE.PointLight(0xdce8f8, 6.5, 16, 1.3);
playerFillLight.position.set(0, 3.2, 6.5);
scene.add(playerFillLight);

const menuKeyLight = new THREE.SpotLight(0xeef5ff, 26, 20, Math.PI * 0.28, 0.55, 1.2);
menuKeyLight.position.set(2.4, 3.4, 8.6);
menuKeyLight.target.position.set(0, 0.85, 5);
scene.add(menuKeyLight, menuKeyLight.target);

const menuCrimsonRim = new THREE.PointLight(0xff1a2e, 18, 12, 1.35);
menuCrimsonRim.position.set(-2.2, 2.2, 3.4);
scene.add(menuCrimsonRim);

let activeMenuView = 'title'; // 'title' | 'level_select' | 'briefing'
let briefingReturnTo = 'title'; // 'title' | 'paused'
let customShowcaseCam = null;

const areaManager = new AreaManager(scene);
const particles = new ParticleSystem(scene);
const swordTrail = new SwordTrail(scene, 18);
const floatingText = new FloatingTextManager(floatingLayer);
const gore = new GoreSystem(scene, screenBloodLayer);

// ============================================================
// GAME STATE
// ============================================================
const STYLE_RANKS = [
  { letter: 'D', word: 'DISMAL', threshold: 0 },
  { letter: 'C', word: 'CRAZY', threshold: 120 },
  { letter: 'B', word: 'BADASS', threshold: 280 },
  { letter: 'A', word: 'APOCALYPTIC', threshold: 480 },
  { letter: 'S', word: 'SAVAGE!', threshold: 720 },
  { letter: 'SS', word: 'SICK SKILLS!!', threshold: 1000 },
  { letter: 'SSS', word: "SMOKIN' STYLE!!!", threshold: 1350 },
];

let gameMode = 'loading'; // loading | title | playing | gameover | victory
let playMode = 'campaign'; // campaign | endless
let currentArea = 1;       // 1 = Forest, 2 = Military Base, 3 = Inner Sanctum (Reaper)
let areaWave = 1;          // 1..2 per area in campaign, or 1..inf in endless
let endlessWave = 1;
let endlessLockedArea = 4;
let areaCardTimer = 0;
let waveClearDelay = 0;

let elapsed = 0;
let hitstopTimer = 0;
let slowMoTimer = 0;
let timeScale = 1.0;

let score = 0;
let kills = 0;
let comboHits = 0;
let maxCombo = 0;
let comboTimer = 0;
let stylePoints = 0;
let maxStyleIdx = 0;
let lastMoveTag = '';
let repeatMoveCount = 0;

let camYaw = 0;
let camPitch = 0.33;
const camTarget = new THREE.Vector3();
let camTrauma = 0;
let lockedEnemy = null;
let isPointerLocked = false;
let isDraggingOrbit = false;
let lastDragX = 0;
let lastDragY = 0;

const keys = {};
const touchMove = { x: 0, y: 0 };
const isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 960 && window.innerHeight <= 520) || new URLSearchParams(window.location.search).has('mobile');

// Loaded GLB assets + animation clips
const assets = {};
const projectiles = [];
const enemies = [];

// Player container & skeletal mixer
const playerGroup = new THREE.Group();
scene.add(playerGroup);
const wolfVisual = new THREE.Group();
playerGroup.add(wolfVisual);

let wolfMixer = null;
let wolfAnimator = null;
let wolfActions = {};
let wolfCurrentAnim = '';
let wolfCurrentLoop = true;
let swordSocketBone = null;
let wolfMoveMag = 0;

// Sword mount pivot (child of SwordSocket bone if found, else fallback jaw pivot)
const swordPivot = new THREE.Group();
let swordMesh = null;
const bladeBaseMarker = new THREE.Object3D();
const bladeTipMarker = new THREE.Object3D();
bladeBaseMarker.position.set(-0.22, 0, 0);
bladeTipMarker.position.set(-1.44, 0, 0);

// Merged into playerFillLight

const player = {
  hp: 100,
  maxHp: 100,
  rage: 0,
  rageActive: false,
  rageTimer: 0,
  rageFlameTick: 0,
  cacheTimer: 0,
  cacheName: '',
  pos: new THREE.Vector3(0, 0, 5),
  vel: new THREE.Vector3(),
  yaw: Math.PI,
  speed: 10.6,
  invulnTimer: 0,
  attackType: null,
  attackTimer: 0,
  attackDuration: 0,
  attackHitSet: new Set(),
  vy: 0,
  grounded: true,
  footstepTimer: 0,
  comboStep: 0,
  heavyComboStep: 0,
  comboWindow: 0,
  queuedLight: false,
  queuedHeavy: false,
  launchHeld: false,
  launchHoldTime: 0,
  launchFollowed: false,
  lastLaunchTime: -10,
  dashTimer: 0,
  dashCooldown: 0,
  dashDir: new THREE.Vector3(),
  exec: null,
};

const EXEC_THRESHOLD_NORMAL = 0.25;
const EXEC_THRESHOLD_BOSS = 0.12;
const EXEC_RANGE = 4.8;

const thrownSword = {
  state: 'held',
  group: new THREE.Group(),
  pos: new THREE.Vector3(),
  dir: new THREE.Vector3(),
  distTraveled: 0,
  hoverTimer: 0,
  tickTimer: 0,
  hitSet: new Set(),
};
scene.add(thrownSword.group);

// ============================================================
// ASSET LOADER (All Characters + All 4 Weapons + Greatsword)
// ============================================================
const loader = new GLTFLoader();
const manifest = [
  ['wolf', './assets/armored_wolf.glb'],
  ['sword', './assets/greatsword.glb'],
  ['ninja', './assets/ninja_kunoichi.glb'],
  ['guard', './assets/guard_specops.glb'],
  ['reaper', './assets/reaper_enemy.glb'],
  ['sniper', './assets/sniper_enemy.glb'],
  ['cyber_hound', './assets/cyber_hound.glb'],
  ['g11', './assets/g11.glb'],
  ['rocket_launcher', './assets/rocket_launcher.glb'],
  ['shell_railgun', './assets/shell_railgun.glb'],
  ['organic_rifle', './assets/organic_rifle.glb'],
];
const prog = {};
manifest.forEach(([k]) => (prog[k] = 0));

function updateProgress() {
  const total = manifest.reduce((s, [k]) => s + prog[k], 0) / manifest.length;
  const pct = Math.round(total * 100);
  loadBarFill.style.width = pct + '%';
  loadStatus.textContent = `LOADING TACTICAL ASSETS... ${pct}%`;
}

function loadOne(key, url) {
  return new Promise((resolve, reject) => {
    loader.load(
      url,
      (gltf) => {
        prog[key] = 1;
        updateProgress();
        gltf.scene.traverse((o) => {
          if (o.isMesh) {
            o.castShadow = true;
            o.receiveShadow = true;
          }
        });
        assets[key] = gltf;
        resolve(gltf);
      },
      (xhr) => {
        if (xhr.total > 0) {
          prog[key] = Math.min(0.99, xhr.loaded / xhr.total);
          updateProgress();
        }
      },
      reject
    );
  });
}

function resolveWolfClip(name) {
  if (wolfActions[name]) return name;
  const map = {
    Idle:        ['dog_idle', 'dog_idle1', 'Idle'],
    IdleVar:     ['dog_idle1', 'dog_idle', 'Idle'],
    Run:         ['dog_run', 'dog_walk', 'Run'],
    Walk:        ['dog_walk', 'dog_run'],
    Dodge:       ['dog_run', 'dog_walk', 'Dodge'],
    Attack1:     ['dog_idle', 'dog_walk', 'Attack1'],
    Attack2:     ['dog_idle', 'dog_walk', 'Attack2'],
    AttackHeavy: ['dog_idle', 'dog_dog_squat', 'AttackHeavy'],
    AttackFeral: ['dog_idle', 'dog_run', 'AttackFeral'],
    Exec:        ['dog_idle', 'dog_walk'],
  };
  for (const cand of (map[name] || [])) {
    if (wolfActions[cand]) return cand;
  }
  const keys = Object.keys(wolfActions);
  return keys.length ? keys[0] : null;
}

function playWolfAnim(name, loop = true, timeScaleVal = 1.0, fade = 0.11) {
  const actual = resolveWolfClip(name);
  if (!actual || !wolfActions[actual]) return;
  const next = wolfActions[actual];
  // Only skip reset if ALREADY playing this exact clip in active repeating loop mode!
  if (
    wolfCurrentAnim === actual &&
    loop &&
    wolfCurrentLoop &&
    next.loop === THREE.LoopRepeat &&
    next.isRunning() &&
    next.getEffectiveWeight() > 0.5
  ) {
    next.timeScale = THREE.MathUtils.lerp(next.timeScale, timeScaleVal, 0.35);
    return;
  }
  const prev = wolfActions[wolfCurrentAnim];
  next.enabled = true;
  next.reset();
  next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
  next.clampWhenFinished = !loop;
  next.timeScale = timeScaleVal;
  next.setEffectiveWeight(1);
  next.play();
  if (prev && prev !== next) {
    prev.crossFadeTo(next, fade, false);
  }
  wolfCurrentAnim = actual;
  wolfCurrentLoop = loop;
}

async function initAssets() {
  try {
    await Promise.all(manifest.map(([k, u]) => loadOne(k, u)));

    // Setup Nushi's Meshy Armored Wolf Player (untouched textures & rig!)
    const wolfGltf = assets.wolf;
    const wolfScene = wolfGltf.scene;
    // Measure raw height to normalize cleanly to heroic ~1.08m Dire Wolf height & ground at Y=0
    wolfScene.updateMatrixWorld(true);
    const wBox = new THREE.Box3().setFromObject(wolfScene);
    const wHeight = Math.max(0.2, wBox.max.y - wBox.min.y);
    const wScale = 1.08 / wHeight;
    wolfScene.scale.setScalar(wScale);
    wolfScene.position.y = -wBox.min.y * wScale;
    wolfVisual.add(wolfScene);

    wolfMixer = new THREE.AnimationMixer(wolfScene);
    for (const clip of wolfGltf.animations) {
      wolfActions[clip.name] = wolfMixer.clipAction(clip);
    }
    wolfAnimator = new WolfAnimator(wolfScene);

    // Locate SwordSocket or Meshy 'head' bone for holding Greatsword in Wolf's jaws!
    let headBone = null;
    wolfScene.traverse((o) => {
      if (!o.isBone) return;
      if (o.name === 'SwordSocket') swordSocketBone = o;
      if (!headBone && o.name.toLowerCase() === 'head') headBone = o;
    });

    swordMesh = assets.sword.scene;
    swordMesh.scale.setScalar(1.16);
    swordMesh.add(bladeBaseMarker);
    swordMesh.add(bladeTipMarker);

    if (swordSocketBone) {
      swordPivot.position.set(0, 0, 0);
      swordSocketBone.add(swordPivot);
    } else if (headBone) {
      // Mount Greatsword cleanly in Nushi's Meshy wolf jaws with procedural swing pivot!
      swordPivot.position.set(0, -0.045, 0.23);
      swordPivot.scale.setScalar(1.0 / wScale);
      headBone.add(swordPivot);
    } else {
      swordPivot.position.set(0, 0.85, 0.78);
      wolfVisual.add(swordPivot);
    }
    swordPivot.add(swordMesh);

    playWolfAnim('Idle', true);

    // Give AreaManager weapon prop templates
    areaManager.setWeaponTemplates({
      shell_railgun: assets.shell_railgun.scene,
      organic_rifle: assets.organic_rifle.scene,
    });
    areaManager.loadArea(1);

    loadSection.classList.add('hidden');
    modeButtons.classList.remove('hidden');
    gameMode = 'title';
  } catch (err) {
    console.error('Asset load error:', err);
    loadStatus.textContent = 'ASSET LOAD FAILED. PLEASE REFRESH.';
  }
}

// ============================================================
// ENEMY SPAWNING (Ninja, G11 Guard, Rocket Heavy Guard, Codename: Reaper)
// ============================================================
function spawnEnemy(archetype, angle, dist, explicitPos = null, startAggroed = true) {
  // archetype: 'ninja' | 'guard_g11' | 'guard_rocket' | 'sniper' | 'cyber_hound' | 'reaper_boss' | 'reaper_elite'
  const assetKey =
    archetype === 'ninja' ? 'ninja' :
    archetype === 'sniper' ? 'sniper' :
    archetype === 'cyber_hound' ? 'cyber_hound' :
    archetype.startsWith('reaper') ? 'reaper' : 'guard';

  const gltf = assets[assetKey];
  const root = new THREE.Group();
  const model = SkeletonUtils.clone(gltf.scene);

  const clonedMats = [];
  model.traverse((o) => {
    if (o.isMesh && o.material) {
      if (Array.isArray(o.material)) {
        o.material = o.material.map((m) => { const c = m.clone(); clonedMats.push(c); return c; });
      } else {
        o.material = o.material.clone();
        clonedMats.push(o.material);
      }
      o.castShadow = true;
      o.receiveShadow = true;
    }
  });

  const waveScale = playMode === 'endless' ? (1 + (endlessWave - 1) * 0.14) : 1.0;
  const cfgs = {
    ninja:        { targetH: 1.80, hp: Math.round(95 * waveScale),  speed: 7.8, dmg: 13, range: 2.6,  windup: 0.44, poise: 1.0,  ranged: false, score: 250 },
    guard_g11:    { targetH: 1.88, hp: Math.round(115 * waveScale), speed: 5.0, dmg: 14, range: 13.0, windup: 0.62, poise: 0.85, ranged: true,  score: 260 },
    guard_rocket: { targetH: 1.98, hp: Math.round(170 * waveScale), speed: 4.1, dmg: 24, range: 16.5, windup: 0.95, poise: 0.55, ranged: true,  score: 420 },
    sniper:       { targetH: 1.82, hp: Math.round(85 * waveScale),  speed: 4.8, dmg: 24, range: 21.0, windup: 1.25, poise: 1.0,  ranged: true,  score: 360 },
    cyber_hound:  { targetH: 1.18, hp: Math.round(110 * waveScale), speed: 9.4, dmg: 16, range: 5.2,  windup: 0.48, poise: 0.90, ranged: false, score: 340 },
    reaper_boss:  { targetH: 2.12, hp: Math.round(620 * waveScale), speed: 8.2, dmg: 22, range: 3.3,  windup: 0.52, poise: 0.35, ranged: false, score: 1500 },
    reaper_elite: { targetH: 1.96, hp: Math.round(320 * waveScale), speed: 7.8, dmg: 18, range: 3.0,  windup: 0.54, poise: 0.50, ranged: false, score: 850 },
  };
  const cfg = cfgs[archetype];

  // Auto-normalize scale & ground placement for Nushi's Mixamo rigs AND custom rigs
  model.updateMatrixWorld(true);
  const bbox = new THREE.Box3().setFromObject(model);
  const rawH = Math.max(0.3, bbox.max.y - bbox.min.y);
  const finalScale = cfg.targetH / rawH;
  model.scale.setScalar(finalScale);
  model.position.y = -bbox.min.y * finalScale;
  root.add(model);

  // Attach G11 or Rocket Launcher to Nushi's Mixamo Guard's RightHand bone!
  if (archetype === 'guard_g11' || archetype === 'guard_rocket') {
    const wKey = archetype === 'guard_rocket' ? 'rocket_launcher' : 'g11';
    const wClone = assets[wKey].scene.clone(true);
    let socket = null;
    model.traverse((o) => {
      if (!o.isBone) return;
      if (o.name === 'WeaponSocket' || o.name === 'mixamorig:RightHand') socket = o;
    });
    if (socket) {
      wClone.scale.setScalar((archetype === 'guard_rocket' ? 1.08 : 1.02) / finalScale);
      wClone.rotation.set(0, Math.PI * 0.5, 0);
      wClone.position.set(0, 0.08 / finalScale, 0.14 / finalScale);
      socket.add(wClone);
    } else {
      wClone.scale.setScalar(archetype === 'guard_rocket' ? 1.05 : 1.0);
      wClone.position.set(0.32, 1.15, 0.35);
      model.add(wClone);
    }
  }

  const mixer = new THREE.AnimationMixer(model);
  const actions = {};
  for (const clip of gltf.animations) {
    actions[clip.name] = mixer.clipAction(clip);
  }

  // Sniper Glowing Crimson 3D Laser Sight Beam!
  let laserBeam = null;
  if (archetype === 'sniper') {
    const lGeo = new THREE.CylinderGeometry(0.012, 0.012, 1, 6);
    lGeo.rotateX(Math.PI / 2);
    lGeo.translate(0, 0, 0.5);
    const lMat = new THREE.MeshBasicMaterial({ color: 0xff1122, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false });
    laserBeam = new THREE.Mesh(lGeo, lMat);
    laserBeam.position.set(0.28, 1.25, 0.45);
    root.add(laserBeam);
  }

  const telegraphMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.22, 0.36, 4),
    new THREE.MeshBasicMaterial({ color: 0xcc2626, transparent: true, opacity: 0, side: THREE.DoubleSide })
  );
  telegraphMesh.position.set(0, cfg.targetH + 0.25, 0);
  root.add(telegraphMesh);

  const rawPos = explicitPos ? new THREE.Vector3(explicitPos.x, 0, explicitPos.z) : new THREE.Vector3(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
  areaManager.constrainPosition(rawPos, 0.9);
  const px = rawPos.x;
  const pz = rawPos.z;
  root.position.set(px, 0, pz);
  scene.add(root);

  particles.spawnSmoke(new THREE.Vector3(px, 0.8, pz), 1.4);

  const enemy = {
    archetype,
    root,
    model,
    mixer,
    actions,
    curAnim: '',
    mats: clonedMats,
    telegraphMesh,
    laserBeam,
    pos: new THREE.Vector3(px, 0, pz),
    vel: new THREE.Vector3(),
    yaw: Math.atan2(player.pos.x - px, player.pos.z - pz),
    hp: cfg.hp,
    maxHp: cfg.hp,
    speed: cfg.speed,
    dmg: cfg.dmg,
    range: cfg.range,
    windupDuration: cfg.windup,
    poise: cfg.poise,
    ranged: cfg.ranged,
    scoreVal: cfg.score,
    scale: finalScale,
    state: 'chase',
    stateTimer: 0,
    attackCooldown: 0.8 + Math.random() * 1.1,
    hitFlash: 0,
    strafeDir: Math.random() < 0.5 ? 1 : -1,
    deadFallProgress: 0,
    hasDeathClip: Boolean(actions['Dead'] || actions['Death']),
    strikeDealt: false,
    flameTick: 0,
    severedSet: new Set(),
    curAnimLoop: true,
    severedBones: [],
    bloodStainCount: 0,
    aggroed: startAggroed,
  };
  initEnemyPhysics(enemy);
  playEnemyAnim(enemy, 'Idle', true);
  enemies.push(enemy);
}

function resolveEnemyClip(e, logicalName) {
  if (e.actions[logicalName]) return logicalName;
  if (logicalName === 'Hit') {
    const reactions = ['Face_Punch_Reaction', 'Face_Punch_Reaction_1', 'Face_Punch_Reaction_2'].filter((c) => e.actions[c]);
    if (reactions.length) return reactions[Math.floor(Math.random() * reactions.length)];
  }
  if (logicalName === 'Melee') {
    const melees = ['Roundhouse_Kick', 'Punch_Combo', 'Punch_Combo_1', 'Attack'].filter((c) => e.actions[c]);
    if (melees.length) return melees[Math.floor(Math.random() * melees.length)];
  }
  const map = {
    Idle:      ['Idle', 'Walking', 'Walk', 'Running', 'Run'],
    Run:       ['Running', 'Run', 'Walking', 'Walk'],
    Walk:      ['Walking', 'Walk', 'Running', 'Run'],
    WalkBack:  ['Walk_Backward_While_Shooting_inplace', 'Walking', 'Walk'],
    Attack:    ['Attack', 'Punch_Combo', 'Roundhouse_Kick', 'Walk_Forward_While_Shooting'],
    Shoot:     ['Walk_Forward_While_Shooting', 'Walk_Backward_While_Shooting_inplace', 'Attack'],
    Hit:       ['Hit', 'Face_Punch_Reaction', 'Face_Punch_Reaction_1', 'Face_Punch_Reaction_2'],
    Death:     ['Dead', 'Death'],
  };
  for (const cand of (map[logicalName] || [])) {
    if (e.actions[cand]) return cand;
  }
  return null;
}

function playEnemyAnim(e, name, loop = true, fade = 0.14) {
  const actual = resolveEnemyClip(e, name);
  if (!actual || !e.actions[actual]) return;
  const next = e.actions[actual];
  if (
    e.curAnim === actual &&
    loop &&
    e.curAnimLoop &&
    next.loop === THREE.LoopRepeat &&
    next.isRunning()
  ) {
    return;
  }
  const prev = e.actions[e.curAnim];
  next.enabled = true;
  next.reset();
  next.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, loop ? Infinity : 1);
  next.clampWhenFinished = !loop;
  next.timeScale = (name === 'Idle' && (actual === 'Walking' || actual === 'Walk')) ? 0.18 : 1.0;
  next.setEffectiveWeight(1);
  next.play();
  if (prev && prev !== next) prev.crossFadeTo(next, fade, false);
  e.curAnim = actual;
  e.curAnimLoop = loop;
}

// ============================================================
// AREA & WAVE DIRECTOR (3-AREA CAMPAIGN + SLAYER ENDLESS MODE)
// ============================================================
function showAreaTitleCard(sector, title, sub, duration = 2.8) {
  if (!showTextNotifications) {
    areaCard.classList.add('hidden');
    areaCardTimer = 0;
    return;
  }
  areaCardSector.textContent = sector;
  areaCardTitle.textContent = title;
  areaCardSub.textContent = sub;
  areaCard.classList.remove('hidden');
  areaCardTimer = duration;
}

function disposeEnemyRoot(root) {
  if (!root) return;
  root.traverse((o) => {
    if (o.isSkinnedMesh && o.skeleton && o.skeleton.dispose) {
      o.skeleton.dispose();
    }
  });
  scene.remove(root);
}

function enterArea(areaNum) {
  currentArea = areaNum;
  areaWave = 1;
  clearProjectiles();
  for (const e of enemies) disposeEnemyRoot(e.root);
  enemies.length = 0;
  gore.clearAll();
  lockedEnemy = null;

  areaManager.loadArea(areaNum);
  const sp = areaManager.getPlayerSpawn();
  player.pos.set(sp.x, sp.y, sp.z);
  player.vel.set(0, 0, 0);
  player.vy = 0;
  player.grounded = true;
  player.yaw = sp.yaw;
  if (areaNum > 1 && areaNum !== 4) player.hp = Math.min(player.maxHp, player.hp + 35);

  if (areaNum === 4) {
    areaHudLabel.textContent = 'STAGE 01: BURNING TOWN';
    showAreaTitleCard('STAGE 01', 'BURNING TOWN', 'LINEAR ASSAULT // ASHEN VILLAGE TO FOREST', 3.0);
    sound.playMusic('burning_town');
    sound.playAmbience('burning_town');
  } else if (areaNum === 1) {
    areaHudLabel.textContent = 'AREA 1: FOREST';
    showAreaTitleCard('SECTOR 01', 'MISTWOOD FOREST', 'HOSTILES: KUNOICHI NINJAS');
    sound.playMusic('forest');
    sound.playAmbience('forest');
  } else if (areaNum === 2) {
    areaHudLabel.textContent = 'AREA 2: MILITARY BASE';
    showAreaTitleCard('SECTOR 02', 'MILITARY COMPOUND', 'HOSTILES: SPEC-OPS GUARDS // SNIPERS // CYBER HOUNDS');
    sound.playMusic('base');
    sound.playAmbience('base');
  } else {
    areaHudLabel.textContent = 'AREA 3: INNER SANCTUM';
    showAreaTitleCard('SECTOR 03 // FINAL TARGET', 'CODENAME: REAPER', 'BOSS ENGAGEMENT — FULL ASSAULT DIVISION', 3.4);
    sound.playMusic('reaper');
    sound.playAmbience('reaper');
    sound.playSting('reaper_intro');
  }
  spawnCurrentWave();
}

function spawnCurrentWave() {
  const list = [];
  if (playMode === 'campaign') {
    if (currentArea === 4) {
      waveLabel.textContent = 'TOWN TO FOREST';
      const encounters = areaManager.getBurningTownEncounters();
      for (const enc of encounters) {
        spawnEnemy(enc.arch, 0, 0, { x: enc.x, z: enc.z }, enc.zone === 1);
      }
      return;
    } else if (currentArea === 1) {
      waveLabel.textContent = `WAVE ${areaWave}/2`;
      const cnt = areaWave === 1 ? 4 : 6;
      for (let i = 0; i < cnt; i++) list.push('ninja');
    } else if (currentArea === 2) {
      waveLabel.textContent = `WAVE ${areaWave}/2`;
      if (areaWave === 1) {
        list.push('guard_g11', 'guard_g11', 'sniper', 'cyber_hound', 'guard_rocket');
      } else {
        list.push('guard_g11', 'guard_g11', 'sniper', 'sniper', 'cyber_hound', 'cyber_hound', 'guard_rocket');
      }
    } else {
      waveLabel.textContent = 'FINAL BATTLE';
      list.push('reaper_boss', 'ninja', 'guard_g11', 'sniper', 'cyber_hound', 'guard_rocket');
    }
  } else {
    // SLAYER ENDLESS MODE: Stay locked on the chosen map without ever changing areas or restarting music!
    currentArea = endlessLockedArea;
    const names = { 1: 'MISTWOOD FOREST', 2: 'MILITARY BASE', 3: 'INNER SANCTUM', 4: 'BURNING TOWN' };
    const shortNames = { 1: 'FOREST', 2: 'BASE', 3: 'SANCTUM', 4: 'BURNING TOWN' };
    areaHudLabel.textContent = `ENDLESS: ${shortNames[currentArea] || 'ARENA'}`;
    if (endlessWave === 1) {
      showAreaTitleCard(`SLAYER ENDLESS // WAVE 1`, names[currentArea] || 'ARENA', 'LOCKED MAP // NONSTOP WAVES', 2.2);
    }
    waveLabel.textContent = `WAVE ${endlessWave}`;
    const nNinjas = 2 + Math.floor(endlessWave * 0.5);
    const nGuards = 2 + Math.floor(endlessWave * 0.45);
    for (let i = 0; i < nNinjas; i++) list.push('ninja');
    for (let i = 0; i < nGuards; i++) list.push(i % 3 === 0 ? 'guard_rocket' : 'guard_g11');
    list.push('sniper', 'cyber_hound');
    if (endlessWave >= 3) list.push('cyber_hound');
    if (endlessWave % 2 === 0) list.push('reaper_elite');
  }

  if (areaManager.isLinear) {
    list.forEach((arch, idx) => {
      const zOff = (idx % 2 === 0 ? -1 : 1) * (10 + (idx % 4) * 3.5);
      const sz = THREE.MathUtils.clamp(player.pos.z + zOff, -54, 50);
      const hw = Math.max(2.5, areaManager.getCorridorHalfWidth(sz) - 2.2);
      const sx = ((idx * 3.7) % (hw * 2)) - hw;
      spawnEnemy(arch, 0, 0, { x: sx, z: sz }, true);
    });
  } else {
    list.forEach((arch, idx) => {
      const a = (idx / list.length) * Math.PI * 2 + Math.random() * 0.3;
      const d = arch === 'reaper_boss' ? 14 : 13 + Math.random() * 8;
      spawnEnemy(arch, a, d);
    });
  }
}

// ============================================================
// PROJECTILES (G11 Ballistic Tracers & Heavy Rockets)
// ============================================================
function clearProjectiles() {
  for (const p of projectiles) scene.remove(p.mesh);
  projectiles.length = 0;
}

const PROJ_GEO_ROCKET = new THREE.CylinderGeometry(0.08, 0.08, 0.72, 8);
PROJ_GEO_ROCKET.rotateX(Math.PI / 2);
const PROJ_GEO_SNIPER = new THREE.BoxGeometry(0.045, 0.045, 1.85);
const PROJ_GEO_G11 = new THREE.BoxGeometry(0.06, 0.06, 0.75);
const PROJ_MAT_ROCKET = new THREE.MeshBasicMaterial({ color: 0xd97a2b });
const PROJ_MAT_SNIPER = new THREE.MeshBasicMaterial({ color: 0xff2233 });
const PROJ_MAT_G11 = new THREE.MeshBasicMaterial({ color: 0xf2d99b });

function spawnProjectile(origin, dir, isRocket, isSniper = false) {
  const geo = isRocket ? PROJ_GEO_ROCKET : isSniper ? PROJ_GEO_SNIPER : PROJ_GEO_G11;
  const mat = isRocket ? PROJ_MAT_ROCKET : isSniper ? PROJ_MAT_SNIPER : PROJ_MAT_G11;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(origin);
  mesh.lookAt(origin.clone().add(dir));
  scene.add(mesh);

  projectiles.push({
    mesh,
    pos: origin.clone(),
    dir: dir.clone().normalize(),
    speed: isRocket ? 15.5 : isSniper ? 48.0 : 27.0,
    dmg: isRocket ? 24 : isSniper ? 22 : 11,
    isRocket,
    life: 2.8,
  });
}

function updateProjectiles(dt) {
  for (let i = projectiles.length - 1; i >= 0; i--) {
    const p = projectiles[i];
    p.life -= dt;
    p.pos.addScaledVector(p.dir, p.speed * dt);
    p.mesh.position.copy(p.pos);

    if (p.isRocket && Math.random() < 0.45) {
      particles.spawnSmoke(p.pos, 0.75);
    }

    const hitWolf = p.pos.distanceTo(player.pos.clone().add(new THREE.Vector3(0, 0.9, 0))) < (p.isRocket ? 1.55 : 1.05);
    const outOfBounds = Math.hypot(p.pos.x, p.pos.z) > ARENA_RADIUS + 1.5 || p.life <= 0;

    if (hitWolf || outOfBounds) {
      if (p.isRocket) {
        particles.spawnExplosion(p.pos);
        sound.playHeavySlash(true);
        camTrauma = Math.min(1, camTrauma + 0.45);
        if (p.pos.distanceTo(player.pos) < 3.6) damagePlayer(p.dmg);
      } else if (hitWolf) {
        damagePlayer(p.dmg);
      }
      scene.remove(p.mesh);
      projectiles.splice(i, 1);
    }
  }
}

// ============================================================
// STYLE RANK, COMBAT, AND PLAYER ACTIONS
// ============================================================
function getStyleRankIndex(pts) {
  let idx = 0;
  for (let i = STYLE_RANKS.length - 1; i >= 0; i--) {
    if (pts >= STYLE_RANKS[i].threshold) { idx = i; break; }
  }
  return idx;
}

function addStyle(amount, moveTag) {
  let mult = 1.0;
  if (moveTag && moveTag === lastMoveTag) {
    repeatMoveCount++;
    mult = Math.max(0.3, 1.0 - repeatMoveCount * 0.22);
  } else if (moveTag) {
    lastMoveTag = moveTag;
    repeatMoveCount = 0;
    mult = 1.25;
  }
  stylePoints = Math.min(1600, stylePoints + amount * mult);
  const idx = getStyleRankIndex(stylePoints);
  if (idx > maxStyleIdx) maxStyleIdx = idx;
  styleLetterEl.classList.remove('pop');
  void styleLetterEl.offsetWidth;
  styleLetterEl.classList.add('pop');
}

function registerHitCombo(dmg, moveTag) {
  comboHits++;
  if (comboHits > maxCombo) maxCombo = comboHits;
  comboTimer = 3.8;
  score += Math.round(dmg * (1 + getStyleRankIndex(stylePoints) * 0.35));
  addStyle(42, moveTag);
}

function getAimDirection() {
  if (lockedEnemy && lockedEnemy.state !== 'dead') {
    const d = new THREE.Vector3().subVectors(lockedEnemy.pos, player.pos);
    d.y = 0;
    if (d.lengthSq() > 0.01) return d.normalize();
  }
  let best = null, bestDist = 7.5;
  for (const e of enemies) {
    if (e.state === 'dead') continue;
    const d = e.pos.distanceTo(player.pos);
    if (d < bestDist) { bestDist = d; best = e; }
  }
  if (best) {
    const d = new THREE.Vector3().subVectors(best.pos, player.pos);
    d.y = 0;
    if (d.lengthSq() > 0.01) return d.normalize();
  }
  return new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
}

function isEnemyExecutable(e) {
  if (!e || e.state === 'dead' || e.state === 'executed' || e.hp <= 0) return false;
  if (e.pos.y > 0.85) return false;
  const thresh = e.archetype === 'reaper_boss' ? EXEC_THRESHOLD_BOSS : EXEC_THRESHOLD_NORMAL;
  return (e.hp / e.maxHp) <= thresh;
}

function findExecutableEnemy() {
  if (player.exec) return null;
  const fwdX = Math.sin(player.yaw);
  const fwdZ = Math.cos(player.yaw);
  let best = null;
  let bestScore = Infinity;
  for (const e of enemies) {
    if (!isEnemyExecutable(e)) continue;
    const dx = e.pos.x - player.pos.x;
    const dz = e.pos.z - player.pos.z;
    const dist = Math.hypot(dx, dz);
    if (dist > EXEC_RANGE) continue;
    const dot = dist > 0.01 ? (dx / dist) * fwdX + (dz / dist) * fwdZ : 1;
    const score = dist - dot * 1.2;
    if (score < bestScore) {
      bestScore = score;
      best = e;
    }
  }
  return best;
}

function startExecution(target) {
  if (!target || player.exec) return false;
  const type = thrownSword.state === 'held' ? 'armed' : 'unarmed';
  const dir = new THREE.Vector3().subVectors(target.pos, player.pos);
  dir.y = 0;
  if (dir.lengthSq() < 0.001) dir.set(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  dir.normalize();

  const duration = type === 'armed' ? 0.86 : 0.92;
  const standOff = type === 'armed' ? 1.85 : 1.15;
  const targetStand = target.pos.clone().addScaledVector(dir, -standOff);

  player.attackType = null;
  player.dashTimer = 0;
  player.queuedLight = false;
  player.queuedHeavy = false;
  player.invulnTimer = Math.max(player.invulnTimer, duration + 0.42);
  player.yaw = Math.atan2(dir.x, dir.z);

  target.state = 'executed';
  target.vel.set(0, 0, 0);
  target.yaw = Math.atan2(-dir.x, -dir.z);
  target.root.rotation.y = target.yaw;
  if (target.laserBeam) target.laserBeam.material.opacity = 0;
  playEnemyAnim(target, 'Hit', false, 0.08);
  playWolfAnim('Exec', true, 1.0, 0.08);

  player.exec = {
    type,
    target,
    timer: 0,
    duration,
    beat1: false,
    beat2: false,
    startPos: player.pos.clone(),
    standPos: targetStand,
    dir,
  };

  sound.playSlash(type === 'armed' ? 4 : 2, true);
  camTrauma = Math.min(1, camTrauma + 0.22);
  return true;
}

function triggerExecute() {
  if (gameMode !== 'playing' || player.exec) return false;
  const target = findExecutableEnemy();
  if (!target) return false;
  sound.unlock();
  return startExecution(target);
}

function triggerJump() {
  if (gameMode !== 'playing' || player.exec) return;
  sound.unlock();
  if (!player.grounded) return;
  player.vy = 12.4;
  player.grounded = false;
  player.pos.y = Math.max(player.pos.y, 0.06);
  player.attackType = null;
  player.dashTimer = 0;
  wolfVisual.position.y = 0;
  wolfVisual.rotation.set(0, 0, 0);
  particles.spawnDust(player.pos, 1.1);
  sound.playDodge(false);
}

function triggerLightAttack() {
  if (gameMode !== 'playing' || player.exec) return;
  sound.unlock();
  if (thrownSword.state !== 'held') {
    const execTarget = findExecutableEnemy();
    if (execTarget) { startExecution(execTarget); return; }
    if (player.attackType && player.attackTimer < player.attackDuration * 0.6) {
      player.queuedLight = true; return;
    }
    startAttack('feral', 0.28);
    sound.playSlash(2, player.rageActive);
    return;
  }
  if (!player.grounded && player.pos.y > 0.25) {
    if (player.attackType && player.attackTimer < player.attackDuration * 0.55) {
      player.queuedLight = true; return;
    }
    player.vy = Math.max(player.vy, 3.2);
    startAttack('air_slash', 0.30);
    sound.playSlash(2, player.rageActive);
    return;
  }
  if (player.attackType && player.attackTimer < player.attackDuration * 0.6) {
    player.queuedLight = true; return;
  }
  const nextStep = player.comboWindow > 0 ? (player.comboStep % 4) + 1 : 1;
  player.comboStep = nextStep;
  const durations = { 1: 0.32, 2: 0.34, 3: 0.42, 4: 0.48 };
  startAttack('light' + nextStep, durations[nextStep]);
  sound.playSlash(nextStep, player.rageActive);
}

function triggerHeavyAttack() {
  if (gameMode !== 'playing' || player.exec) return;
  sound.unlock();
  if (thrownSword.state !== 'held') { triggerSwordThrowOrRecall(); return; }
  if (player.heavyComboStep === 0 || player.comboWindow <= 0) {
    const execTarget = findExecutableEnemy();
    if (execTarget) { startExecution(execTarget); return; }
  }
  if (player.attackType && player.attackTimer < player.attackDuration * 0.58) {
    player.queuedHeavy = true; return;
  }
  const nextHeavy = (player.comboWindow > 0 && player.heavyComboStep > 0) ? (player.heavyComboStep % 3) + 1 : 1;
  player.heavyComboStep = nextHeavy;
  const durations = { 1: 0.46, 2: 0.44, 3: 0.54 };
  startAttack('heavy' + nextHeavy, durations[nextHeavy]);
  sound.playHeavySlash(nextHeavy === 1 || nextHeavy === 3);
}

function triggerLaunchPress() {
  if (gameMode !== 'playing' || player.exec) return;
  sound.unlock();
  if (thrownSword.state !== 'held') { triggerSwordThrowOrRecall(); return; }
  player.launchHeld = true;
  player.launchHoldTime = 0;
  player.launchFollowed = false;
  if (player.attackType && player.attackTimer < player.attackDuration * 0.45 && player.attackType !== 'launcher') {
    return;
  }
  startAttack('launcher', 0.44);
  player.lastLaunchTime = elapsed;
  sound.playHeavySlash(false);
}

function triggerLaunchRelease() {
  player.launchHeld = false;
}

function startAttack(type, duration) {
  const speedBoost = player.rageActive ? 1.24 : 1.0;
  player.attackType = type;
  player.attackTimer = 0;
  player.attackDuration = duration / speedBoost;
  player.attackHitSet.clear();
  player.comboWindow = 0.85;
  player.queuedLight = false;
  player.queuedHeavy = false;

  const aim = getAimDirection();
  player.yaw = Math.atan2(aim.x, aim.z);
  const lunge = type === 'light3' ? 5.5 : type === 'slam' ? 9.5 : type === 'feral' ? 11.0 : 7.5;
  player.vel.x = aim.x * lunge;
  player.vel.z = aim.z * lunge;

  // Base clip loops cleanly under WolfAnimator's full-body procedural swing (never LoopOnce on dog_run!)
  if (type === 'feral') playWolfAnim('AttackFeral', true, speedBoost * 1.15, 0.08);
  else if (type === 'light1' || type === 'light3') playWolfAnim('Attack1', true, speedBoost * 1.1, 0.08);
  else if (type === 'light2') playWolfAnim('Attack2', true, speedBoost * 1.1, 0.08);
  else playWolfAnim('AttackHeavy', true, speedBoost * 1.05, 0.08);

  if (type !== 'feral') {
    const slashPos = player.pos.clone().add(new THREE.Vector3(aim.x * 1.8, 1.05, aim.z * 1.8));
    particles.spawnSlashArc('wolf', slashPos, player.yaw);
  }
}

function triggerDodge() {
  if (gameMode !== 'playing' || player.dashCooldown > 0 || player.exec) return;
  sound.unlock();
  const moveDir = getMoveInputVector();
  if (moveDir.lengthSq() > 0.05) {
    player.dashDir.copy(moveDir).normalize();
    player.yaw = Math.atan2(player.dashDir.x, player.dashDir.z);
  } else {
    player.dashDir.set(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  }
  player.dashTimer = 0.25;
  player.dashCooldown = 0.44;
  player.invulnTimer = 0.35;
  player.attackType = null;
  playWolfAnim('Dodge', true, 1.9, 0.07);
  particles.spawnSmoke(player.pos.clone().add(new THREE.Vector3(0, 0.7, 0)), 1.5);

  let perfect = false;
  for (const e of enemies) {
    if (e.state === 'windup' && e.pos.distanceTo(player.pos) < (e.ranged ? 14 : e.range + 3.0)) {
      perfect = true; break;
    }
  }
  if (!perfect) {
    for (const p of projectiles) {
      if (p.pos.distanceTo(player.pos) < 4.5) { perfect = true; break; }
    }
  }

  if (perfect) {
    slowMoTimer = 0.45;
    camTrauma = Math.min(1, camTrauma + 0.35);
    player.rage = Math.min(100, player.rage + 18);
    addStyle(240, 'perfect_dodge');
    score += 350;
    sound.playDodge(true);
    spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), 'PERFECT DODGE!', 'callout');
    flashScreen('perfect-dodge', 380);
  } else {
    sound.playDodge(false);
  }
}

function triggerSwordThrowOrRecall() {
  if (gameMode !== 'playing' || !swordMesh) return;
  sound.unlock();
  if (thrownSword.state === 'held') {
    const aim = getAimDirection();
    player.yaw = Math.atan2(aim.x, aim.z);
    player.attackType = null;
    const worldPos = new THREE.Vector3();
    swordPivot.getWorldPosition(worldPos);
    swordPivot.remove(swordMesh);
    swordMesh.position.set(0.6, 0, 0);
    swordMesh.rotation.set(0, 0, 0);
    thrownSword.group.add(swordMesh);
    thrownSword.pos.copy(worldPos);
    thrownSword.pos.y = 1.05;
    thrownSword.group.position.copy(thrownSword.pos);
    thrownSword.dir.copy(aim);
    thrownSword.distTraveled = 0;
    thrownSword.hoverTimer = 0;
    thrownSword.tickTimer = 0;
    thrownSword.hitSet.clear();
    thrownSword.state = 'outbound';
    if (showTextNotifications) swordStatusPill.classList.remove('hidden');
    if (wolfAnimator) wolfAnimator.triggerThrow();
    sound.playThrow(false);
    particles.spawnDust(worldPos, 1.4);
  } else if (thrownSword.state === 'outbound' || thrownSword.state === 'hovering') {
    thrownSword.state = 'returning';
    thrownSword.hitSet.clear();
    sound.playThrow(true);
    spawnCallout(thrownSword.pos.clone().add(new THREE.Vector3(0, 0.9, 0)), 'RECALL!', 'callout');
  }
}

function triggerWolfRage() {
  if (gameMode !== 'playing') return;
  sound.unlock();
  if (player.rageActive || player.rage < 100) return;
  player.rageActive = true;
  player.rageTimer = 11.0;
  player.invulnTimer = 0.7;
  camTrauma = Math.min(1, camTrauma + 0.6);
  sound.playRageHowl();
  screenFx.classList.add('rage-active');
  particles.spawnShockwave(player.pos, 9.0, 0xb52b2b, 0.45);
  particles.spawnRageFlame(player.pos.clone().add(new THREE.Vector3(0, 1.1, 0)));
  spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 2.0, 0)), 'WOLF RAGE!', 'rage');
  addStyle(180, 'rage_burst');
  for (const e of enemies) {
    if (e.state !== 'dead' && e.pos.distanceTo(player.pos) < 8.5) {
      damageEnemy(e, 34, 12, 4.5, 'rage_burst', true);
    }
  }
}

function toggleLockOn() {
  if (gameMode !== 'playing') return;
  if (lockedEnemy && lockedEnemy.state !== 'dead') {
    const alive = enemies.filter((e) => e.state !== 'dead' && e !== lockedEnemy);
    if (alive.length > 0) {
      alive.sort((a, b) => a.pos.distanceTo(player.pos) - b.pos.distanceTo(player.pos));
      lockedEnemy = alive[0];
    } else lockedEnemy = null;
    return;
  }
  const alive = enemies.filter((e) => e.state !== 'dead');
  if (alive.length === 0) { lockedEnemy = null; return; }
  alive.sort((a, b) => a.pos.distanceTo(player.pos) - b.pos.distanceTo(player.pos));
  lockedEnemy = alive[0];
}

function damageEnemy(e, baseDmg, knockback, launchVy, moveTag, isHeavy = false) {
  if (e.state === 'dead') return;
  const rageMult = player.rageActive ? 1.45 : 1.0;
  const cacheMult = player.cacheTimer > 0 ? 1.35 : 1.0;
  const airBonus = e.pos.y > 0.5 ? 1.25 : 1.0;
  const dmg = Math.round(baseDmg * rageMult * cacheMult * airBonus * (0.94 + Math.random() * 0.12));

  e.hp -= dmg;
  e.hitFlash = 0.075;

  if (player.rageActive) player.hp = Math.min(player.maxHp, player.hp + 4);
  else player.rage = Math.min(100, player.rage + (isHeavy ? 8 : 5));

  const push = new THREE.Vector3().subVectors(e.pos, player.pos);
  push.y = 0;
  if (push.lengthSq() < 0.001) push.set(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  push.normalize();

  e.vel.x = push.x * knockback * e.poise;
  e.vel.z = push.z * knockback * e.poise;

  applyEnemyHitImpulse(e, push, isHeavy, launchVy);

  if (launchVy > 0) {
    e.vel.y = Math.max(e.vel.y, launchVy * (e.archetype === 'reaper_boss' ? 0.65 : 1.0));
    e.state = 'stagger';
    e.stateTimer = 0.72;
    playEnemyAnim(e, 'Hit', false, 0.10);
  } else if (e.pos.y > 0.35) {
    e.vel.y = Math.max(e.vel.y, 4.6);
    e.state = 'stagger';
    e.stateTimer = 0.50;
  } else if (e.archetype !== 'reaper_boss' || isHeavy || e.state !== 'windup') {
    e.state = 'stagger';
    e.stateTimer = isHeavy ? 0.52 : 0.34;
    playEnemyAnim(e, 'Hit', false, 0.10);
  }

  hitstopTimer = Math.max(hitstopTimer, isHeavy ? 0.06 : 0.036);
  camTrauma = Math.min(1, camTrauma + (isHeavy ? 0.4 : 0.17));
  sound.playHit(isHeavy, player.rageActive);

  const hitPt = e.pos.clone().add(new THREE.Vector3(0, 1.15, 0));
  particles.burstHit(hitPt, isHeavy);
  gore.addCharacterBloodStain(e, hitPt);
  gore.spawnBloodSpray(hitPt, push, isHeavy ? 14 : 7, isHeavy ? 6.5 : 4.2);
  gore.addGroundBlood(e.pos.x + (Math.random() - 0.5) * 0.5, e.pos.z + (Math.random() - 0.5) * 0.5, isHeavy ? 1.15 : 0.72);
  if (player.pos.distanceTo(e.pos) < 6.0) gore.addScreenBlood(isHeavy ? 0.45 : 0.25, false);
  // Heavy sword hits can sever a limb mid-combat (no decapitation/severed text banner!)
  if (isHeavy && e.hp > 0 && Math.random() < 0.55) {
    gore.dismember(e, push, Math.random() < 0.5 ? 'armR' : 'armL');
  }
  if (player.cacheTimer > 0 && isHeavy) particles.spawnExplosion(e.pos);

  const popClass = player.rageActive ? 'rage' : isHeavy ? 'heavy' : '';
  if (!hideDamageNumbers) {
    floatingText.spawn(hitPt.clone().add(new THREE.Vector3(0, 0.35, 0)), isHeavy ? `${dmg}!` : String(dmg), popClass);
  }
  if (e.pos.y > 0.8) addStyle(35, 'air_juggle');

  registerHitCombo(dmg, moveTag);

  if (e.hp <= 0) {
    e.hp = 0;
    e.state = 'dead';
    e.vel.x = push.x * (isHeavy ? 9.5 : 6.2);
    e.vel.z = push.z * (isHeavy ? 9.5 : 6.2);
    e.vel.y = Math.max(e.vel.y, isHeavy ? 5.2 : 3.4);
    if (e.laserBeam) e.laserBeam.material.opacity = 0;
    const useDeadClip = startEnemyRagdoll(e, push, isHeavy, false);
    if (useDeadClip) {
      playEnemyAnim(e, 'Death', false, 0.14);
    }
    // Dismember head & limb on kill + big arterial & screen blood (no DECAPITATED/DISMEMBERED popup!)
    const partChoice = isHeavy ? 'head' : null;
    gore.dismember(e, push, partChoice);
    if (isHeavy) {
      gore.dismember(e, push, Math.random() < 0.5 ? 'armR' : 'legR');
    }
    if (player.pos.distanceTo(e.pos) < 9.5) gore.addScreenBlood(1.25, true);
    kills++;
    score += e.scoreVal;
    addStyle(95, 'kill_' + e.archetype);
    if (lockedEnemy === e) lockedEnemy = null;
    particles.burstHit(hitPt, true);

    // Keep corpses permanently on ground (cap at 40 for smooth iPhone Safari 60fps!)
    const deadList = enemies.filter((x) => x.state === 'dead');
    if (deadList.length > 40) {
      const oldest = deadList[0];
      scene.remove(oldest.root);
      const idx = enemies.indexOf(oldest);
      if (idx >= 0) enemies.splice(idx, 1);
    }
  }
}

function damagePlayer(amount) {
  if (player.invulnTimer > 0 || gameMode !== 'playing') return;
  player.hp = Math.max(0, player.hp - amount);
  player.invulnTimer = 0.55;
  camTrauma = Math.min(1, camTrauma + 0.5);
  stylePoints = Math.max(0, stylePoints - 220);
  comboHits = 0;
  if (wolfAnimator) wolfAnimator.triggerHit(Math.random() < 0.5 ? 1 : -1);
  sound.playPlayerHurt();
  flashScreen('hurt-flash', 250);
  if (!hideDamageNumbers) {
    floatingText.spawn(player.pos.clone().add(new THREE.Vector3(0, 1.5, 0)), `-${amount}`, 'rage');
  }
  if (player.hp <= 0) endGame(false);
}

function flashScreen(cls, ms) {
  screenFx.classList.add(cls);
  setTimeout(() => screenFx.classList.remove(cls), ms);
}

// ============================================================
// INPUT HANDLING (MAC SAFARI + IPHONE SAFARI)
// ============================================================
function getMoveInputVector() {
  let ix = 0, iz = 0;
  if (keys['KeyW'] || keys['ArrowUp']) iz -= 1;
  if (keys['KeyS'] || keys['ArrowDown']) iz += 1;
  if (keys['KeyA'] || keys['ArrowLeft']) ix -= 1;
  if (keys['KeyD'] || keys['ArrowRight']) ix += 1;
  if (Math.abs(touchMove.x) > 0.05 || Math.abs(touchMove.y) > 0.05) { ix = touchMove.x; iz = touchMove.y; }
  const out = new THREE.Vector3();
  if (ix !== 0 || iz !== 0) {
    const fwd = new THREE.Vector3(-Math.sin(camYaw), 0, -Math.cos(camYaw));
    const right = new THREE.Vector3(Math.cos(camYaw), 0, -Math.sin(camYaw));
    out.addScaledVector(fwd, -iz);
    out.addScaledVector(right, ix);
    if (out.lengthSq() > 1) out.normalize();
  }
  return out;
}

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'Escape') {
    e.preventDefault();
    if (gameMode === 'playing') pauseGame();
    else if (gameMode === 'paused') {
      if (!briefingOverlay.classList.contains('hidden')) closeBriefing();
      else resumeGame();
    } else if (gameMode === 'title') {
      if (!levelSelectOverlay.classList.contains('hidden')) openMainMenu();
      else if (endlessSelectOverlay && !endlessSelectOverlay.classList.contains('hidden')) openMainMenu();
      else if (!briefingOverlay.classList.contains('hidden')) closeBriefing();
    }
    return;
  }
  if (gameMode !== 'playing') return;
  if (e.code === 'KeyJ') triggerLightAttack();
  else if (e.code === 'KeyK') triggerHeavyAttack();
  else if ((e.code === 'KeyL' || e.code === 'KeyV') && !e.repeat) triggerLaunchPress();
  else if (e.code === 'Space' && !e.repeat) { e.preventDefault(); triggerJump(); }
  else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight' || e.code === 'KeyC') { e.preventDefault(); triggerDodge(); }
  else if (e.code === 'KeyE') triggerSwordThrowOrRecall();
  else if (e.code === 'KeyF') { if (!triggerExecute()) triggerSwordThrowOrRecall(); }
  else if (e.code === 'KeyR') triggerWolfRage();
  else if (e.code === 'Tab' || e.code === 'KeyQ') { e.preventDefault(); toggleLockOn(); }
});
window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
  if (e.code === 'KeyL' || e.code === 'KeyV') triggerLaunchRelease();
});

canvas.addEventListener('contextmenu', (e) => e.preventDefault());
canvas.addEventListener('mousedown', (e) => {
  if (gameMode !== 'playing') return;
  sound.unlock();
  if (!isPointerLocked && !isTouchDevice && canvas.requestPointerLock) {
    try { canvas.requestPointerLock(); } catch (_) {}
  }
  if (e.button === 0) { triggerLightAttack(); isDraggingOrbit = true; lastDragX = e.clientX; lastDragY = e.clientY; }
  else if (e.button === 2) triggerHeavyAttack();
});
window.addEventListener('mouseup', () => { isDraggingOrbit = false; });
window.addEventListener('mousemove', (e) => {
  if (gameMode !== 'playing') return;
  if (isPointerLocked) {
    camYaw -= e.movementX * 0.0028;
    camPitch = THREE.MathUtils.clamp(camPitch + e.movementY * 0.0022, 0.1, 0.85);
  } else if (isDraggingOrbit) {
    camYaw -= (e.clientX - lastDragX) * 0.005;
    camPitch = THREE.MathUtils.clamp(camPitch + (e.clientY - lastDragY) * 0.004, 0.1, 0.85);
    lastDragX = e.clientX; lastDragY = e.clientY;
  }
});
document.addEventListener('pointerlockchange', () => { isPointerLocked = document.pointerLockElement === canvas; });

if (isTouchDevice) {
  let joyId = null, camId = null, camX = 0, camY = 0;
  joystickZone.addEventListener('touchstart', (e) => { e.preventDefault(); sound.unlock(); joyId = e.changedTouches[0].identifier; updJoy(e.changedTouches[0]); }, { passive: false });
  joystickZone.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === joyId) updJoy(t); }, { passive: false });
  const endJ = (e) => { for (const t of e.changedTouches) if (t.identifier === joyId) { joyId = null; touchMove.x = 0; touchMove.y = 0; joystickKnob.style.transform = 'translate(0,0)'; } };
  joystickZone.addEventListener('touchend', endJ); joystickZone.addEventListener('touchcancel', endJ);
  function updJoy(t) {
    const r = joystickZone.getBoundingClientRect();
    let dx = t.clientX - (r.left + r.width / 2), dy = t.clientY - (r.top + r.height / 2);
    const l = Math.hypot(dx, dy); if (l > 44) { dx = dx / l * 44; dy = dy / l * 44; }
    joystickKnob.style.transform = `translate(${dx}px,${dy}px)`; touchMove.x = dx / 44; touchMove.y = dy / 44;
  }
  canvas.addEventListener('touchstart', (e) => { if (gameMode === 'playing' && camId === null) { camId = e.changedTouches[0].identifier; camX = e.changedTouches[0].clientX; camY = e.changedTouches[0].clientY; } }, { passive: true });
  canvas.addEventListener('touchmove', (e) => { for (const t of e.changedTouches) if (t.identifier === camId) { camYaw -= (t.clientX - camX) * 0.0065; camPitch = THREE.MathUtils.clamp(camPitch + (t.clientY - camY) * 0.005, 0.12, 0.82); camX = t.clientX; camY = t.clientY; } }, { passive: true });
  const endC = (e) => { for (const t of e.changedTouches) if (t.identifier === camId) camId = null; };
  canvas.addEventListener('touchend', endC); canvas.addEventListener('touchcancel', endC);
  const bt = (id, fn) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); el.classList.add('pressed'); fn(); }, { passive: false });
    const rel = () => el.classList.remove('pressed');
    el.addEventListener('touchend', rel); el.addEventListener('touchcancel', rel);
  };
  bt('btn-light', triggerLightAttack); bt('btn-heavy', triggerHeavyAttack); bt('btn-jump', triggerJump);
  bt('btn-dodge', triggerDodge); bt('btn-throw', triggerSwordThrowOrRecall); bt('btn-rage', triggerWolfRage); bt('btn-lock', toggleLockOn);
  const launchBtn = document.getElementById('btn-launch');
  if (launchBtn) {
    launchBtn.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); launchBtn.classList.add('pressed'); triggerLaunchPress(); }, { passive: false });
    const relL = () => { launchBtn.classList.remove('pressed'); triggerLaunchRelease(); };
    launchBtn.addEventListener('touchend', relL); launchBtn.addEventListener('touchcancel', relL);
  }
}

muteBtn.addEventListener('click', (e) => {
  e.stopPropagation(); sound.unlock(); sound.setMuted(!sound.muted);
  muteBtn.textContent = sound.muted ? 'SFX: OFF' : 'SFX: ON';
});

function hideAllMenuScreens() {
  titleOverlay.classList.add('hidden');
  levelSelectOverlay.classList.add('hidden');
  if (endlessSelectOverlay) { endlessSelectOverlay.classList.add('hidden'); endlessSelectOverlay.classList.remove('active'); }
  pauseOverlay.classList.add('hidden');
  briefingOverlay.classList.add('hidden');
  endOverlay.classList.add('hidden');
}

function openEndlessSelect() {
  gameMode = 'title';
  activeMenuView = 'level_select';
  hideAllMenuScreens();
  hud.classList.add('hidden');
  touchHud.classList.add('hidden');
  if (endlessSelectOverlay) { endlessSelectOverlay.classList.remove('hidden'); endlessSelectOverlay.classList.add('active'); }
  sound.playMusic('menu');
  sound.playAmbience(null);
}

function openMainMenu() {
  gameMode = 'title';
  activeMenuView = 'title';
  sound.playMusic('menu');
  sound.playAmbience(null);
  customShowcaseCam = null;
  if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  hud.classList.add('hidden');
  touchHud.classList.add('hidden');
  hideAllMenuScreens();
  titleOverlay.classList.remove('hidden');
}

function openLevelSelect() {
  gameMode = 'title';
  activeMenuView = 'level_select';
  customShowcaseCam = null;
  if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  hud.classList.add('hidden');
  touchHud.classList.add('hidden');
  hideAllMenuScreens();
  levelSelectOverlay.classList.remove('hidden');
}

function openBriefing(from = 'title') {
  briefingReturnTo = from;
  activeMenuView = 'briefing';
  hideAllMenuScreens();
  briefingOverlay.classList.remove('hidden');
}

function closeBriefing() {
  briefingOverlay.classList.add('hidden');
  if (briefingReturnTo === 'paused') {
    pauseOverlay.classList.remove('hidden');
  } else {
    activeMenuView = 'title';
    titleOverlay.classList.remove('hidden');
  }
}

function pauseGame() {
  if (gameMode !== 'playing') return;
  sound.playSting('pause');
  gameMode = 'paused';
  if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  hud.classList.add('hidden');
  touchHud.classList.add('hidden');
  if (pauseSectorBadge) {
    pauseSectorBadge.textContent = playMode === 'endless' ? `ENDLESS // WAVE ${endlessWave}` : `SECTOR 0${currentArea}`;
  }
  pauseOverlay.classList.remove('hidden');
}

function resumeGame() {
  if (gameMode !== 'paused') return;
  hideAllMenuScreens();
  hud.classList.remove('hidden');
  if (isTouchDevice) touchHud.classList.remove('hidden');
  gameMode = 'playing';
}

function startNewRun(mode, startArea = 1) {
  playMode = mode;
  customShowcaseCam = null;
  sound.unlock();
  hideAllMenuScreens();
  hud.classList.remove('hidden');
  if (isTouchDevice) touchHud.classList.remove('hidden');

  if (thrownSword.state !== 'held' && swordMesh) {
    thrownSword.group.remove(swordMesh);
    swordMesh.position.set(0, 0, 0); swordMesh.rotation.set(0, 0, 0);
    swordPivot.add(swordMesh);
    thrownSword.state = 'held';
    swordStatusPill.classList.add('hidden');
  }

  player.hp = player.maxHp;
  player.rage = 0; player.rageActive = false; player.rageTimer = 0;
  player.cacheTimer = 0;
  player.attackType = null; player.comboStep = 0; player.heavyComboStep = 0; player.vy = 0; player.grounded = true; player.footstepTimer = 0; player.launchHeld = false; player.launchFollowed = false; player.dashTimer = 0; player.exec = null; player.dashCooldown = 0; player.invulnTimer = 0.5;
  camYaw = 0; camPitch = 0.33;
  score = 0; kills = 0; comboHits = 0; maxCombo = 0; stylePoints = 0; maxStyleIdx = 0;
  endlessWave = 1; waveClearDelay = 0;
  screenFx.classList.remove('rage-active', 'perfect-dodge', 'hurt-flash');
  swordTrail.clear();
  gameMode = 'playing';

  if (mode === 'campaign') enterArea(startArea);
  else {
    endlessLockedArea = startArea || endlessLockedArea || 4;
    currentArea = endlessLockedArea;
    for (const e of enemies) disposeEnemyRoot(e.root);
    enemies.length = 0; clearProjectiles(); gore.clearAll();
    areaManager.loadArea(currentArea);
    const sp = areaManager.getPlayerSpawn();
    player.pos.set(sp.x, sp.y, sp.z); player.vel.set(0, 0, 0); player.vy = 0; player.grounded = true; player.yaw = sp.yaw;
    sound.playMusic('endless');
    sound.playAmbience(currentArea === 1 ? 'forest' : currentArea === 2 ? 'base' : currentArea === 3 ? 'reaper' : 'burning_town');
    spawnCurrentWave();
  }
}

startBtn.addEventListener('click', () => startNewRun('campaign', 1));
endlessTitleBtn.addEventListener('click', () => openEndlessSelect());
restartBtn.addEventListener('click', () => startNewRun(playMode, currentArea));
continueBtn.addEventListener('click', () => openEndlessSelect());
if (endlessBackBtn) endlessBackBtn.addEventListener('click', () => openMainMenu());
if (levelSelectBtn) levelSelectBtn.addEventListener('click', () => openLevelSelect());
if (levelBackBtn) levelBackBtn.addEventListener('click', () => openMainMenu());
if (controlsToggleBtn) controlsToggleBtn.addEventListener('click', () => openBriefing('title'));
if (briefingBackBtn) briefingBackBtn.addEventListener('click', () => closeBriefing());
if (menuBtn) menuBtn.addEventListener('click', (e) => { e.stopPropagation(); pauseGame(); });
if (pauseResumeBtn) pauseResumeBtn.addEventListener('click', () => resumeGame());
if (pauseRestartBtn) pauseRestartBtn.addEventListener('click', () => startNewRun(playMode, currentArea));
if (pauseLevelsBtn) pauseLevelsBtn.addEventListener('click', () => openLevelSelect());
if (pauseBriefingBtn) pauseBriefingBtn.addEventListener('click', () => openBriefing('paused'));
if (pauseDmgNumsBtn) pauseDmgNumsBtn.addEventListener('click', () => setHideDamageNumbers(!hideDamageNumbers));
if (pauseNotifsBtn) pauseNotifsBtn.addEventListener('click', () => setShowTextNotifications(!showTextNotifications));
if (pauseMenuBtn) pauseMenuBtn.addEventListener('click', () => openMainMenu());
if (endLevelBtn) endLevelBtn.addEventListener('click', () => openLevelSelect());

// Animated selection highlight tracking on console rails
document.querySelectorAll('.console-rail').forEach((rail) => {
  const items = Array.from(rail.querySelectorAll('.rail-item'));
  items.forEach((btn) => {
    btn.addEventListener('mouseenter', () => {
      items.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
    });
  });
});

// Mission Select sector cards + dynamic 3D rim color preview!
const sectorTintHex = { town: 0xff6b22, forest: 0x38b87c, base: 0xff8c2b, reaper: 0xff1e78, endless: 0xff1a2e };
const sectorCards = Array.from(document.querySelectorAll('#level-select-overlay .sector-card'));
sectorCards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    sectorCards.forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    const t = card.getAttribute('data-tint');
    if (t && sectorTintHex[t]) menuCrimsonRim.color.setHex(sectorTintHex[t]);
  });
  card.addEventListener('click', () => {
    const lv = card.getAttribute('data-level');
    if (lv === 'endless') openEndlessSelect();
    else startNewRun('campaign', Number(lv) || 1);
  });
});

const endlessMapCards = Array.from(document.querySelectorAll('.endless-map-card'));
endlessMapCards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    endlessMapCards.forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    const t = card.getAttribute('data-tint');
    if (t && sectorTintHex[t]) menuCrimsonRim.color.setHex(sectorTintHex[t]);
  });
  card.addEventListener('click', () => {
    const areaId = Number(card.getAttribute('data-endless-area')) || 4;
    startNewRun('endless', areaId);
  });
});

function endGame(victory) {
  gameMode = victory ? 'victory' : 'gameover';
  sound.playSting(victory ? 'victory' : 'gameover');
  if (document.pointerLockElement === canvas && document.exitPointerLock) document.exitPointerLock();
  endEyebrow.textContent = victory ? 'OPERATION COMPLETE // REAPER ELIMINATED' : 'MISSION FAILED';
  endTitle.innerHTML = victory ? 'TARGET <span>NEUTRALIZED</span>' : 'KILLED IN <span>ACTION</span>';
  statScore.textContent = score.toLocaleString();
  statStyle.textContent = STYLE_RANKS[maxStyleIdx].letter;
  statCombo.textContent = String(maxCombo);
  statKills.textContent = String(kills);
  statWave.textContent = playMode === 'endless' ? `W${endlessWave}` : `AREA ${currentArea}`;
  endOverlay.classList.remove('hidden');
}

// ============================================================
// UPDATE LOOPS
// ============================================================
function updatePlayer(dt) {
  if (player.invulnTimer > 0) player.invulnTimer -= dt;
  if (player.dashCooldown > 0) player.dashCooldown -= dt;
  if (player.comboWindow > 0) player.comboWindow -= dt;

  if (player.cacheTimer > 0) {
    player.cacheTimer -= dt;
    if (showTextNotifications) {
      cachePill.classList.remove('hidden');
      cachePill.textContent = `${player.cacheName} (${Math.ceil(player.cacheTimer)}s)`;
    }
    if (player.cacheTimer <= 0) cachePill.classList.add('hidden');
  }

  // Check weapon supply crate pickups (Shell Railgun / Organic Rifle)
  areaManager.collectDropsNear(player.pos, (drop) => {
    if (drop.kind === 'hp') {
      player.hp = Math.min(player.maxHp, player.hp + drop.amount);
      spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), '+' + drop.amount + ' HP', 'callout');
    } else {
      player.rage = Math.min(100, player.rage + drop.amount);
      spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 1.8, 0)), '+' + drop.amount + ' RAGE', 'callout');
    }
    sound.playCatch();
  });

  for (const pk of areaManager.pickups) {
    if (pk.active && Math.hypot(player.pos.x - pk.x, player.pos.z - pk.z) < 2.2) {
      pk.active = false;
      pk.respawnTimer = 22;
      player.cacheTimer = 12;
      player.cacheName = pk.label;
      player.rage = Math.min(100, player.rage + 25);
      sound.playCatch();
      spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 1.9, 0)), pk.label, 'callout');
    }
  }

  if (player.rageActive) {
    player.rageTimer -= dt;
    player.rage = Math.max(0, (player.rageTimer / 11.0) * 100);
    swordTrail.setColors(0xe8a86b, 0x9c1e1e);
    player.rageFlameTick -= dt;
    if (player.rageFlameTick <= 0) {
      player.rageFlameTick = 0.16;
      particles.spawnRageFlame(player.pos.clone().add(new THREE.Vector3((Math.random()-0.5)*0.8, 0.7, (Math.random()-0.5)*0.8)));
    }
    if (player.rageTimer <= 0) {
      player.rageActive = false; player.rage = 0;
      screenFx.classList.remove('rage-active');
    }
  } else {
    swordTrail.setColors(0xdbe8f5, 0x6e859c);
  }

  const moveVec = getMoveInputVector();
  const spdMult = player.rageActive ? 1.22 : 1.0;
  wolfMoveMag = 0;

  if (player.exec) {
    updateExecution(dt);
  } else if (player.dashTimer > 0) {
    player.dashTimer -= dt;
    player.pos.x += player.dashDir.x * 22.5 * spdMult * dt;
    player.pos.z += player.dashDir.z * 22.5 * spdMult * dt;
    playWolfAnim('Dodge', true, 1.9 * spdMult, 0.06);
  } else if (player.attackType) {
    player.attackTimer += dt;
    const t = Math.min(1, player.attackTimer / player.attackDuration);
    player.pos.x += player.vel.x * dt;
    player.pos.z += player.vel.z * dt;
    player.vel.multiplyScalar(Math.pow(0.06, dt));
    animateSwordSwing(player.attackType, t);
    checkAttackHitboxes(player.attackType, t);

    if (player.attackType === 'launcher' && player.launchHeld && !player.launchFollowed && t >= 0.26) {
      player.launchFollowed = true;
      player.vy = 13.4;
      player.grounded = false;
      player.pos.y = Math.max(player.pos.y, 0.32);
      particles.spawnShockwave(player.pos, 2.8, 0xffcc55, 0.26);
      const airTarget = enemies.find((e) => e.state !== 'dead' && (e.pos.y > 0.15 || e.vel.y > 3.0) && e.pos.distanceTo(player.pos) < 8.0);
      if (airTarget) {
        lockedEnemy = airTarget;
        const dx = airTarget.pos.x - player.pos.x;
        const dz = airTarget.pos.z - player.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 1.35) {
          player.vel.x = (dx / d) * Math.min(4.5, (d - 1.2) * 3.0);
          player.vel.z = (dz / d) * Math.min(4.5, (d - 1.2) * 3.0);
        } else {
          player.vel.x *= 0.25;
          player.vel.z *= 0.25;
        }
      }
      spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 1.9, 0)), 'AIR LAUNCH!', 'callout');
    }

    if (player.attackTimer >= player.attackDuration) {
      player.attackType = null;
      wolfVisual.position.y = 0;
      wolfVisual.rotation.set(0, 0, 0);
      if (player.queuedHeavy) triggerHeavyAttack();
      else if (player.queuedLight) triggerLightAttack();
    }
  } else {
    const rawMag = moveVec.length();
    if (rawMag > 0.08) {
      const prevX = player.pos.x;
      const prevZ = player.pos.z;
      const airMult = player.grounded ? 1.0 : 0.88;
      player.pos.x += moveVec.x * player.speed * spdMult * airMult * dt;
      player.pos.z += moveVec.z * player.speed * spdMult * airMult * dt;
      areaManager.constrainPosition(player.pos, 0.85);
      const actualSpeed = dt > 0.0001 ? Math.hypot(player.pos.x - prevX, player.pos.z - prevZ) / dt : player.speed * rawMag;
      const speedRatio = THREE.MathUtils.clamp(actualSpeed / player.speed, 0, 1.6);
      wolfMoveMag = player.grounded ? Math.min(1, speedRatio) : 0;
      player.yaw = lerpAngle(player.yaw, Math.atan2(moveVec.x, moveVec.z), Math.min(1, dt * 14));
      if (player.grounded) {
        const isWalk = rawMag < 0.45 && speedRatio < 0.5;
        if (isWalk) {
          playWolfAnim('Walk', true, THREE.MathUtils.clamp(speedRatio * 2.1, 0.65, 1.4), 0.12);
        } else {
          playWolfAnim('Run', true, THREE.MathUtils.clamp(speedRatio * 1.45, 0.85, 2.15), 0.10);
        }
        player.footstepTimer -= dt;
        if (player.footstepTimer <= 0 && speedRatio > 0.15) {
          sound.playFootstep(getGroundMaterial(player.pos), isWalk ? 'walk' : 'run');
          player.footstepTimer = isWalk ? 0.42 : 0.27;
        }
      }
    } else if (player.grounded) {
      player.footstepTimer = 0.06;
      const idleVarAct = wolfActions['dog_idle1'];
      const playingVar = wolfCurrentAnim === 'dog_idle1' && idleVarAct && idleVarAct.isRunning() && !wolfCurrentLoop;
      if (!playingVar) playWolfAnim('Idle', true, 1.0, 0.14);
    }
    if (thrownSword.state === 'held') {
      swordPivot.rotation.x = THREE.MathUtils.lerp(swordPivot.rotation.x, 0.08, dt * 12);
      swordPivot.rotation.y = THREE.MathUtils.lerp(swordPivot.rotation.y, 0.32, dt * 12);
      swordPivot.rotation.z = THREE.MathUtils.lerp(swordPivot.rotation.z, 0.12, dt * 12);
    }
  }

  if (!player.exec && (!player.grounded || player.pos.y > 0 || player.vy > 0)) {
    const grav = (player.attackType === 'air_slash') ? -14.0 : -28.0;
    player.vy += grav * dt;
    player.pos.y += player.vy * dt;
    if (player.pos.y <= 0) {
      player.pos.y = 0;
      player.vy = 0;
      player.grounded = true;
      particles.spawnDust(player.pos, 0.95);
      sound.playFootstep(getGroundMaterial(player.pos), 'land');
    }
  }

  areaManager.constrainPosition(player.pos, 0.85);
  playerGroup.position.copy(player.pos);
  playerGroup.rotation.y = player.yaw;
}

function updateExecution(dt) {
  const ex = player.exec;
  if (!ex) return;
  const target = ex.target;
  ex.timer += dt;
  const t = Math.min(1, ex.timer / ex.duration);

  const moveAlpha = Math.min(1, t / 0.24);
  const easedMove = 1 - Math.pow(1 - moveAlpha, 3);
  player.pos.lerpVectors(ex.startPos, ex.standPos, easedMove);
  player.yaw = Math.atan2(ex.dir.x, ex.dir.z);

  if (ex.type === 'armed') {
    if (t < 0.44) {
      const s1 = THREE.MathUtils.smoothstep(t, 0.18, 0.42);
      swordPivot.rotation.set(0.18, THREE.MathUtils.lerp(-1.55, 1.45, s1), -0.25);
    } else {
      const s2 = THREE.MathUtils.smoothstep(t, 0.46, 0.68);
      swordPivot.rotation.set(-0.12, THREE.MathUtils.lerp(1.75, -1.95, s2), 0.18);
    }
  } else {
    wolfVisual.position.y = t < 0.26 ? Math.sin((t / 0.26) * Math.PI) * 0.65 : (t < 0.64 ? 0.22 : Math.max(0, (1 - (t - 0.64) / 0.2) * 0.22));
  }

  const hitPt = target.pos.clone().add(new THREE.Vector3(0, 1.15, 0));

  if (!ex.beat1 && t >= (ex.type === 'armed' ? 0.34 : 0.30)) {
    ex.beat1 = true;
    target.hitFlash = 0.085;
    applyEnemyHitImpulse(target, ex.dir, true, 0);
    sound.playHit(true, true);
    particles.burstHit(hitPt, true);
    gore.addCharacterBloodStain(target, hitPt);
    gore.spawnBloodSpray(hitPt, ex.dir, 14, 6.2);
    gore.addGroundBlood(target.pos.x, target.pos.z, 1.15);
    gore.addScreenBlood(0.75, false);
    camTrauma = Math.min(1, camTrauma + 0.32);
    if (ex.type === 'armed') {
      const sp = player.pos.clone().addScaledVector(ex.dir, 1.6).add(new THREE.Vector3(0, 1.05, 0));
      particles.spawnSlashArc('wolf', sp, player.yaw);
    }
  }

  if (!ex.beat2 && t >= (ex.type === 'armed' ? 0.56 : 0.62)) {
    ex.beat2 = true;
    hitstopTimer = 0.065;
    slowMoTimer = 0.30;
    camTrauma = Math.min(1, camTrauma + 0.62);
    sound.playHeavySlash(true);
    sound.playHit(true, true);

    if (ex.type === 'armed') {
      const sp = player.pos.clone().addScaledVector(ex.dir, 1.8).add(new THREE.Vector3(0, 1.1, 0));
      particles.spawnSlashArc('wolf', sp, player.yaw);
      particles.spawnShockwave(target.pos.clone(), 4.2, 0xc91628, 0.32);
    }

    target.hp = 0;
    target.state = 'dead';
    target.vel.x = ex.dir.x * (ex.type === 'armed' ? 10.5 : 7.5);
    target.vel.z = ex.dir.z * (ex.type === 'armed' ? 10.5 : 7.5);
    target.vel.y = ex.type === 'armed' ? 4.8 : 3.6;
    if (target.laserBeam) target.laserBeam.material.opacity = 0;

    startEnemyRagdoll(target, ex.dir, true, true);
    gore.dismember(target, ex.dir, 'head');
    if (ex.type === 'armed') {
      gore.dismember(target, ex.dir, Math.random() < 0.5 ? 'armR' : 'armL');
    }
    gore.spawnBloodSpray(hitPt, ex.dir, 22, 7.8);
    gore.addGroundBlood(target.pos.x, target.pos.z, 1.65, true);
    gore.addScreenBlood(1.35, true);
    particles.burstHit(hitPt, true);

    player.hp = Math.min(player.maxHp, player.hp + 15);
    if (!player.rageActive) player.rage = Math.min(100, player.rage + 22);
    kills++;
    score += target.scoreVal + 300;
    addStyle(420, ex.type === 'armed' ? 'armed_execution' : 'unarmed_execution');
    comboHits++;
    maxCombo = Math.max(maxCombo, comboHits);
    comboTimer = 3.8;
    if (lockedEnemy === target) lockedEnemy = null;

    const deadList = enemies.filter((x) => x.state === 'dead');
    if (deadList.length > 40) {
      const oldest = deadList[0];
      scene.remove(oldest.root);
      const idx = enemies.indexOf(oldest);
      if (idx >= 0) enemies.splice(idx, 1);
    }
  }

  if (ex.timer >= ex.duration) {
    player.exec = null;
    wolfVisual.position.y = 0;
    wolfVisual.rotation.set(0, 0, 0);
  }
}

function animateSwordSwing(type, t) {
  const e = 1 - Math.pow(1 - t, 3);
  if (type === 'light1' || type === 'air_slash') {
    swordPivot.rotation.set(0.05, THREE.MathUtils.lerp(-1.45, 1.85, e), 0.08);
    wolfVisual.rotation.y = THREE.MathUtils.lerp(-0.3, 0.4, e);
  } else if (type === 'light2') {
    swordPivot.rotation.set(-0.22, THREE.MathUtils.lerp(1.75, -1.65, e), -0.32);
    wolfVisual.rotation.y = THREE.MathUtils.lerp(0.4, -0.35, e);
  } else if (type === 'light3') {
    wolfVisual.rotation.y = t * Math.PI * 2;
    swordPivot.rotation.set(0, 0.2, 0.02);
  } else if (type === 'light4') {
    wolfVisual.position.y = Math.sin(t * Math.PI) * 0.85;
    swordPivot.rotation.set(0, -1.55, THREE.MathUtils.lerp(1.35, -1.05, e));
  } else if (type === 'heavy1') {
    // Overhead Sword Slam Down: blade raises HIGH overhead (rz=-1.28) then slams LOW to the ground in front (rz=+0.74)
    const raise = t < 0.34 ? (t / 0.34) : 1.0;
    const drop = t < 0.34 ? 0 : Math.min(1, (t - 0.34) / 0.28);
    wolfVisual.position.y = t < 0.34 ? Math.sin(raise * Math.PI * 0.5) * 0.52 : Math.max(0, (1 - drop) * 0.52);
    wolfVisual.rotation.y = 0;
    swordPivot.rotation.set(0.0, 1.48, t < 0.34 ? THREE.MathUtils.lerp(-0.25, -1.28, raise) : THREE.MathUtils.lerp(-1.28, 0.74, drop));
  } else if (type === 'heavy2') {
    // Sword Uppercut: dips low (rz=+0.72) then rips violently SKYWARD in front (rz=-1.22)
    const dip = t < 0.22 ? (t / 0.22) : 1.0;
    const up = t < 0.22 ? 0 : Math.min(1, (t - 0.22) / 0.44);
    const upEase = 1 - Math.pow(1 - up, 3);
    wolfVisual.position.y = t < 0.22 ? 0 : Math.sin(up * Math.PI) * 0.22;
    wolfVisual.rotation.y = THREE.MathUtils.lerp(-0.18, 0.24, upEase);
    swordPivot.rotation.set(0.0, 1.48, t < 0.22 ? THREE.MathUtils.lerp(0.25, 0.72, dip) : THREE.MathUtils.lerp(0.72, -1.22, upEase));
  } else if (type === 'heavy3') {
    // Full 360-Degree Spin Attack: wolf upright, blade extended straight out horizontally at full reach
    wolfVisual.position.y = Math.sin(t * Math.PI) * 0.08;
    wolfVisual.rotation.y = t * Math.PI * 2.0;
    swordPivot.rotation.set(0.0, 0.10, 0.02);
  } else if (type === 'launcher') {
    // Dedicated Launch Uppercut: rips blade straight skyward in front
    const dip = t < 0.20 ? (t / 0.20) : 1.0;
    const up = t < 0.20 ? 0 : Math.min(1, (t - 0.20) / 0.45);
    const upEase = 1 - Math.pow(1 - up, 3);
    wolfVisual.position.y = t < 0.20 ? 0 : Math.sin(up * Math.PI) * 0.20;
    wolfVisual.rotation.y = 0;
    swordPivot.rotation.set(0.0, 1.48, t < 0.20 ? THREE.MathUtils.lerp(0.20, 0.68, dip) : THREE.MathUtils.lerp(0.68, -1.24, upEase));
  } else if (type === 'slam') {
    wolfVisual.position.y = t < 0.45 ? Math.sin((t / 0.45) * Math.PI * 0.5) * 2.1 : Math.max(0, (1 - (t - 0.45) / 0.35) * 2.1);
    swordPivot.rotation.set(0, -1.55, t < 0.45 ? 1.55 : -1.15);
  }
}

function checkAttackHitboxes(type, t) {
  const active = (type === 'slam' || type === 'heavy1') ? (t >= 0.52 && t <= 0.85) : (t >= 0.20 && t <= 0.80);
  if (!active) return;
  if ((type === 'slam' || type === 'light4' || type === 'heavy1' || type === 'heavy3') && !player.attackHitSet.has('_vfx') && t >= (type === 'heavy3' ? 0.35 : 0.58)) {
    player.attackHitSet.add('_vfx');
    const fwd = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
    const slamPos = type === 'heavy3' ? player.pos.clone() : player.pos.clone().addScaledVector(fwd, 2.0);
    const rad = type === 'heavy3' ? 5.8 : type === 'heavy1' ? 4.8 : type === 'slam' ? 6.8 : 4.2;
    particles.spawnShockwave(slamPos, rad, type === 'heavy3' ? 0xe03232 : 0xd8a657, 0.38);
    camTrauma = Math.min(1, camTrauma + (type === 'heavy3' ? 0.48 : 0.35));
  }
  const fwd = new THREE.Vector3(Math.sin(player.yaw), 0, Math.cos(player.yaw));
  const spec = {
    light1:    { range: 4.3, arc: -0.25, dmg: 26, kb: 5.5,  launch: 0,    heavy: false },
    light2:    { range: 4.4, arc: -0.2,  dmg: 30, kb: 6.0,  launch: 0,    heavy: false },
    light3:    { range: 4.7, arc: -1.1,  dmg: 34, kb: 8.5,  launch: 2.2,  heavy: false },
    light4:    { range: 4.8, arc: -0.1,  dmg: 46, kb: 12,   launch: 3.5,  heavy: true  },
    air_slash: { range: 4.5, arc: -0.3,  dmg: 32, kb: 4.5,  launch: 3.8,  heavy: false },
    heavy1:    { range: 5.0, arc: -0.15, dmg: 52, kb: 10.5, launch: 2.0,  heavy: true  },
    heavy2:    { range: 4.8, arc: -0.15, dmg: 56, kb: 6.0,  launch: 7.2,  heavy: true  },
    heavy3:    { range: 5.8, arc: -1.1,  dmg: 72, kb: 14.5, launch: 4.5,  heavy: true  },
    launcher:  { range: 4.9, arc: -0.15, dmg: 38, kb: 1.3,  launch: 13.8, heavy: true  },
    slam:      { range: 6.4, arc: -1.1,  dmg: 68, kb: 14,   launch: 5.5,  heavy: true  },
    feral:     { range: 3.0, arc: 0.1,   dmg: 22, kb: 5.0,  launch: 0,    heavy: false },
  }[type];

  for (const e of enemies) {
    if (e.state === 'dead' || player.attackHitSet.has(e)) continue;
    const toE = new THREE.Vector3().subVectors(e.pos, player.pos);
    const flatDist = Math.hypot(toE.x, toE.z);
    if (flatDist > spec.range) continue;
    if (spec.arc > -1.0 && flatDist > 0.6) {
      if ((toE.x / flatDist) * fwd.x + (toE.z / flatDist) * fwd.z < spec.arc) continue;
    }
    player.attackHitSet.add(e);
    damageEnemy(e, spec.dmg, spec.kb, spec.launch, type, spec.heavy);
  }

  // Hit breakable town objects (barrels, crates, carts, stalls, fences, clay pots) once per swing
  if (!player.attackHitSet.has('_props')) {
    player.attackHitSet.add('_props');
    areaManager.hitBreakablesInArc(player.pos, fwd, spec.range + 0.35, spec.arc, spec.dmg, onPropBroken);
  }
}

function onPropBroken(b) {
  sound.playPropBreak(b.isClay ? 'clay' : b.kind);
  particles.burstPropBreak(new THREE.Vector3(b.pos.x, 0.72, b.pos.z), b.isClay);
  camTrauma = Math.min(1, camTrauma + (b.kind === 'stall' || b.kind === 'cart' ? 0.16 : 0.08));
}

function updateThrownSword(dt) {
  if (thrownSword.state === 'held') return;
  thrownSword.group.rotation.y += 26 * dt;
  if (thrownSword.state === 'outbound') {
    const step = 31 * dt;
    thrownSword.pos.addScaledVector(thrownSword.dir, step);
    thrownSword.distTraveled += step;
    areaManager.hitBreakablesInRadius(thrownSword.pos, 2.2, 42, onPropBroken);
    for (const e of enemies) {
      if (e.state === 'dead' || thrownSword.hitSet.has(e)) continue;
      if (Math.hypot(e.pos.x - thrownSword.pos.x, e.pos.z - thrownSword.pos.z) < 2.4) {
        thrownSword.hitSet.add(e);
        damageEnemy(e, 38, 7, 2.5, 'sword_throw', true);
      }
    }
    if (thrownSword.distTraveled >= 15.5 || Math.hypot(thrownSword.pos.x, thrownSword.pos.z) >= ARENA_RADIUS - 1.2) {
      thrownSword.state = 'hovering'; thrownSword.hoverTimer = 3.0; thrownSword.tickTimer = 0;
    }
  } else if (thrownSword.state === 'hovering') {
    thrownSword.hoverTimer -= dt; thrownSword.tickTimer -= dt;
    if (thrownSword.tickTimer <= 0) {
      thrownSword.tickTimer = 0.24;
      for (const e of enemies) {
        if (e.state !== 'dead' && Math.hypot(e.pos.x - thrownSword.pos.x, e.pos.z - thrownSword.pos.z) < 2.7) {
          damageEnemy(e, 14, 2.5, 1.5, 'sword_shred', false);
        }
      }
    }
    if (thrownSword.hoverTimer <= 0) { thrownSword.state = 'returning'; thrownSword.hitSet.clear(); sound.playThrow(true); }
  } else if (thrownSword.state === 'returning') {
    const target = new THREE.Vector3();
    swordPivot.getWorldPosition(target);
    const toWolf = new THREE.Vector3().subVectors(target, thrownSword.pos);
    const dist = toWolf.length();
    const step = 39 * dt;
    for (const e of enemies) {
      if (e.state === 'dead' || thrownSword.hitSet.has(e)) continue;
      if (Math.hypot(e.pos.x - thrownSword.pos.x, e.pos.z - thrownSword.pos.z) < 2.6) {
        thrownSword.hitSet.add(e);
        damageEnemy(e, 48, 10, 4.0, 'sword_recall', true);
      }
    }
    if (dist <= step + 0.85) {
      thrownSword.group.remove(swordMesh);
      swordMesh.position.set(0, 0, 0); swordMesh.rotation.set(0, 0, 0);
      swordPivot.add(swordMesh);
      thrownSword.state = 'held';
      swordStatusPill.classList.add('hidden');
      if (wolfAnimator) wolfAnimator.triggerRecall();
      sound.playCatch();
      camTrauma = Math.min(1, camTrauma + 0.25);
    } else {
      toWolf.normalize();
      thrownSword.pos.addScaledVector(toWolf, step);
    }
  }
  thrownSword.group.position.copy(thrownSword.pos);
}

function updateEnemies(dt) {
  let activeBoss = null;
  let aliveCount = 0;

  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];

    if (e.state === 'dead') {
      const rag = e.phys && e.phys.ragdoll;
      if (rag && !rag.settled) {
        if (rag.useDeadClip) e.mixer.update(dt);
        updateDeadEnemyRagdoll(e, dt, ARENA_RADIUS, gore);
        gore.enforceSeveredBones(e);
      }
      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        for (const m of e.mats) if (m.emissive) { m.emissive.setHex(0x000000); m.emissiveIntensity = 0; }
      }
      continue;
    }

    const flatDistPre = Math.hypot(player.pos.x - e.pos.x, player.pos.z - e.pos.z);
    if (!e.aggroed && flatDistPre > 36) {
      if (e.root.visible) e.root.visible = false;
      aliveCount++;
      continue;
    }
    if (!e.root.visible) e.root.visible = true;

    e.mixer.update(dt);
    updateLiveEnemyPhysics(e, dt);
    gore.enforceSeveredBones(e);

    if (e.hitFlash > 0) {
      e.hitFlash -= dt;
      const fAmt = Math.max(0, Math.min(1, e.hitFlash / 0.085));
      for (const m of e.mats) if (m.emissive) { m.emissive.setHex(0x661a12); m.emissiveIntensity = 0.55 * fAmt; }
    } else if (e.state === 'windup') {
      const p = 0.5 + 0.5 * Math.sin(elapsed * 24);
      for (const m of e.mats) if (m.emissive) { m.emissive.setHex(0x991818); m.emissiveIntensity = p; }
      e.telegraphMesh.material.opacity = 0.9;
      e.telegraphMesh.lookAt(camera.position);
    } else if (isEnemyExecutable(e)) {
      const p = 0.25 + 0.25 * Math.sin(elapsed * 9);
      for (const m of e.mats) if (m.emissive) { m.emissive.setHex(0x88101c); m.emissiveIntensity = p; }
      e.telegraphMesh.material.opacity = 0;
    } else {
      for (const m of e.mats) if (m.emissive) { m.emissive.setHex(0x000000); m.emissiveIntensity = 0; }
      e.telegraphMesh.material.opacity = 0;
    }

    if (e.state === 'executed') {
      aliveCount++;
      e.root.position.copy(e.pos);
      continue;
    }

    aliveCount++;
    if (e.aggroed && (e.archetype === 'reaper_boss' || (e.archetype === 'reaper_elite' && !activeBoss))) {
      activeBoss = e;
      e.flameTick -= dt;
      if (e.flameTick <= 0) {
        e.flameTick = 0.28;
        particles.spawnRageFlame(e.pos.clone().add(new THREE.Vector3((Math.random()-0.5)*0.7, 0.8, (Math.random()-0.5)*0.7)));
      }
    }

    if (e.pos.y > 0 || e.vel.y > 0) {
      e.vel.y -= 23 * dt;
      e.pos.y += e.vel.y * dt;
      if (e.pos.y <= 0) { e.pos.y = 0; e.vel.y = 0; }
    }

    e.pos.x += e.vel.x * dt;
    e.pos.z += e.vel.z * dt;
    if (e.pos.y > 0.25 || (e.vel.x * e.vel.x + e.vel.z * e.vel.z) > 28) {
      areaManager.hitBreakablesInRadius(e.pos, 1.35, 42, onPropBroken);
    }
    const damp = e.pos.y > 0.1 ? 0.35 : 0.04;
    e.vel.x *= Math.pow(damp, dt); e.vel.z *= Math.pow(damp, dt);

    for (let j = i - 1; j >= 0; j--) {
      const o = enemies[j];
      if (o.state === 'dead') continue;
      const dx = e.pos.x - o.pos.x, dz = e.pos.z - o.pos.z, d2 = dx*dx + dz*dz;
      if (d2 > 0.0001 && d2 < 2.1) {
        const d = Math.sqrt(d2), push = (1.45 - d) * 0.5;
        e.pos.x += (dx/d)*push; e.pos.z += (dz/d)*push;
        o.pos.x -= (dx/d)*push; o.pos.z -= (dz/d)*push;
      }
    }

    if (e.attackCooldown > 0) e.attackCooldown -= dt;

    const toP = new THREE.Vector3().subVectors(player.pos, e.pos);
    const flatDist = Math.hypot(toP.x, toP.z);
    const dirX = flatDist > 0.01 ? toP.x / flatDist : 0;
    const dirZ = flatDist > 0.01 ? toP.z / flatDist : 1;

    if (!e.aggroed) {
      if (flatDist < 22.0 || e.hp < e.maxHp) {
        e.aggroed = true;
      } else {
        e.yaw = lerpAngle(e.yaw, Math.atan2(dirX, dirZ), Math.min(1, dt * 3));
        playEnemyAnim(e, 'Idle', true);
        e.root.position.copy(e.pos);
        e.root.rotation.y = e.yaw;
        continue;
      }
    }

    if (e.state === 'stagger') {
      e.stateTimer -= dt;
      if (e.stateTimer <= 0 && e.pos.y <= 0.05) e.state = 'chase';
    } else if (e.state === 'chase') {
      e.yaw = lerpAngle(e.yaw, Math.atan2(dirX, dirZ), Math.min(1, dt * 8));
      if (e.laserBeam) e.laserBeam.material.opacity = 0;
      const idealDist = e.ranged ? e.range * 0.78 : e.range * 0.85;
      if (e.archetype === 'sniper' && flatDist < 8.5) {
        // Sniper kites backward to maintain long-range firing lane!
        e.pos.x -= dirX * e.speed * 0.9 * dt;
        e.pos.z -= dirZ * e.speed * 0.9 * dt;
        playEnemyAnim(e, 'Walk', true);
      } else if (flatDist > idealDist) {
        const strafe = e.archetype === 'ninja' || e.archetype.startsWith('reaper') || e.archetype === 'cyber_hound' ? 0.45 : 0.2;
        const mx = dirX + (-dirZ) * e.strafeDir * strafe;
        const mz = dirZ + (dirX) * e.strafeDir * strafe;
        const mLen = Math.hypot(mx, mz) || 1;
        e.pos.x += (mx / mLen) * e.speed * dt;
        e.pos.z += (mz / mLen) * e.speed * dt;
        playEnemyAnim(e, 'Run', true);
      } else if (e.attackCooldown <= 0) {
        e.state = 'windup';
        e.stateTimer = e.windupDuration;
        e.strikeDealt = false;
        sound.playGuardAlert();
        playEnemyAnim(e, 'Idle', true);
      } else {
        playEnemyAnim(e, 'Idle', true);
      }
    } else if (e.state === 'windup') {
      e.yaw = lerpAngle(e.yaw, Math.atan2(dirX, dirZ), Math.min(1, dt * 7));
      e.stateTimer -= dt;
      if (e.laserBeam) {
        // Aim glowing red laser sight straight at the wolf during sniper lock-on!
        const aimDist = Math.max(2, flatDist);
        e.laserBeam.scale.set(1, 1, aimDist);
        e.laserBeam.material.opacity = 0.55 + 0.4 * Math.sin(elapsed * 32);
      }
      if (e.stateTimer <= 0) {
        e.state = 'strike';
        e.stateTimer = 0.28;
        if (e.laserBeam) e.laserBeam.material.opacity = 0;
        if (e.ranged && flatDist < 3.0 && (e.archetype === 'guard_g11' || e.archetype === 'guard_rocket')) {
          playEnemyAnim(e, 'Melee', false, 0.10);
        } else {
          playEnemyAnim(e, e.ranged ? 'Shoot' : 'Attack', false, 0.10);
        }
        if (!e.ranged) {
          const lunge = e.archetype === 'cyber_hound' ? 19 : e.archetype === 'reaper_boss' ? 14 : 11;
          e.vel.x = dirX * lunge; e.vel.z = dirZ * lunge;
          const sp = e.pos.clone().add(new THREE.Vector3(dirX * 1.4, 1.1, dirZ * 1.4));
          particles.spawnSlashArc(e.archetype.startsWith('reaper') ? 'reaper' : 'ninja', sp, e.yaw);
        } else {
          const muzzle = e.pos.clone().add(new THREE.Vector3(dirX * 0.8, 1.32, dirZ * 0.8));
          const aimV = new THREE.Vector3(dirX, -0.02, dirZ).normalize();
          spawnProjectile(muzzle, aimV, e.archetype === 'guard_rocket', e.archetype === 'sniper');
          sound.playEnemyShot(e.archetype === 'sniper' ? 'sniper' : e.archetype === 'guard_rocket' ? 'rocket' : 'g11');
          e.strikeDealt = true;
        }
      }
    } else if (e.state === 'strike') {
      e.stateTimer -= dt;
      if (!e.strikeDealt && e.stateTimer < 0.16) {
        e.strikeDealt = true;
        if (flatDist < e.range + 0.85) damagePlayer(e.dmg);
      }
      if (e.stateTimer <= 0) { e.state = 'recover'; e.stateTimer = 0.45; }
    } else if (e.state === 'recover') {
      e.stateTimer -= dt;
      if (e.stateTimer <= 0) {
        e.state = 'chase';
        e.attackCooldown = e.ranged ? (e.archetype === 'guard_rocket' ? 2.4 : 1.5) : (e.archetype === 'reaper_boss' ? 0.85 : 1.15);
      }
    }

    areaManager.constrainPosition(e.pos, 0.85);
    e.root.position.copy(e.pos);
    e.root.rotation.y = e.yaw;
  }

  // Keep at most 8 settled corpses in the scene so long fights / Endless stay 60-120 fps
  let settledDead = 0;
  for (let i = enemies.length - 1; i >= 0; i--) {
    const e = enemies[i];
    if (e.state === 'dead' && e.phys && e.phys.ragdoll && e.phys.ragdoll.settled) {
      settledDead++;
      if (settledDead > 8) {
        disposeEnemyRoot(e.root);
        enemies.splice(i, 1);
      }
    }
  }

  enemiesLeftEl.textContent = `${aliveCount} ${aliveCount === 1 ? 'HOSTILE' : 'HOSTILES'}`;

  if (activeBoss) {
    bossBar.classList.remove('hidden');
    bossNameEl.textContent = 'CODENAME: REAPER';
    bossHpText.textContent = `${Math.ceil(activeBoss.hp)} / ${activeBoss.maxHp}`;
    bossFill.style.width = Math.max(0, (activeBoss.hp / activeBoss.maxHp) * 100) + '%';
  } else {
    bossBar.classList.add('hidden');
  }

  // Wave / Area Progression Check!
  if (aliveCount === 0 && gameMode === 'playing') {
    waveClearDelay += dt;
    if (waveClearDelay >= 1.5) {
      waveClearDelay = 0;
      if (playMode === 'campaign') {
        if (currentArea === 4) endGame(true);
        else if (currentArea === 1 && areaWave < 2) { areaWave = 2; spawnCurrentWave(); }
        else if (currentArea === 1) enterArea(2);
        else if (currentArea === 2 && areaWave < 2) { areaWave = 2; spawnCurrentWave(); }
        else if (currentArea === 2) enterArea(3);
        else endGame(true);
      } else {
        endlessWave++;
        player.hp = Math.min(player.maxHp, player.hp + 18);
        spawnCurrentWave();
      }
    }
  }
}

function updateCamera(dt) {
  if (lockedEnemy) {
    if (lockedEnemy.state === 'dead') lockedEnemy = null;
    else {
      const dx = lockedEnemy.pos.x - player.pos.x, dz = lockedEnemy.pos.z - player.pos.z;
      camYaw = lerpAngle(camYaw, Math.atan2(-dx, -dz), 1 - Math.exp(-6.5 * dt));
    }
  }
  const isLandMob = window.innerHeight <= 500 && window.innerWidth > window.innerHeight;
  const baseDist = isLandMob ? 5.8 : 5.4;
  const dist = player.rageActive ? baseDist + 0.7 : baseDist;
  const targetLook = player.pos.clone().add(new THREE.Vector3(0, 1.15, 0));
  if (lockedEnemy) targetLook.lerp(lockedEnemy.pos.clone().add(new THREE.Vector3(0, 1.25, 0)), 0.28);
  camTarget.lerp(targetLook, 1 - Math.exp(-11 * dt));

  const horiz = Math.cos(camPitch) * dist;
  let desiredPos = new THREE.Vector3(
    camTarget.x + Math.sin(camYaw) * horiz,
    camTarget.y + Math.sin(camPitch) * dist + 1.0,
    camTarget.z + Math.cos(camYaw) * horiz
  );
  if (player.exec && player.exec.target) {
    const mid = player.pos.clone().lerp(player.exec.target.pos, 0.5).add(new THREE.Vector3(0, 1.05, 0));
    const side = new THREE.Vector3(-player.exec.dir.z, 0, player.exec.dir.x);
    desiredPos = mid.clone().addScaledVector(side, 3.1).addScaledVector(player.exec.dir, -1.1).add(new THREE.Vector3(0, 0.72, 0));
    camTarget.lerp(mid, Math.min(1, dt * 16));
  }
  if (camTrauma > 0) {
    camTrauma = Math.max(0, camTrauma - dt * 2.2);
    const sh = camTrauma * camTrauma * 0.42;
    desiredPos.x += (Math.random() - 0.5) * sh;
    desiredPos.y += (Math.random() - 0.5) * sh;
    desiredPos.z += (Math.random() - 0.5) * sh;
  }
  camera.position.lerp(desiredPos, 1 - Math.exp(-14 * dt));
  camera.lookAt(camTarget);

  if (lockedEnemy && gameMode === 'playing') {
    const p = lockedEnemy.pos.clone().add(new THREE.Vector3(0, 1.25 * lockedEnemy.scale, 0)).project(camera);
    if (p.z < 1) {
      lockReticle.classList.remove('hidden');
      lockReticle.style.left = ((p.x * 0.5 + 0.5) * window.innerWidth) + 'px';
      lockReticle.style.top = ((-p.y * 0.5 + 0.5) * window.innerHeight) + 'px';
    } else lockReticle.classList.add('hidden');
  } else lockReticle.classList.add('hidden');

  const execTarget = gameMode === 'playing' ? findExecutableEnemy() : null;
  const btnHeavy = document.getElementById('btn-heavy');
  const btnLight = document.getElementById('btn-light');
  const armed = thrownSword.state === 'held';
  if (execTarget && execPrompt && showTextNotifications) {
    const ep = execTarget.pos.clone().add(new THREE.Vector3(0, 1.55 * execTarget.scale, 0)).project(camera);
    if (ep.z < 1) {
      execPrompt.classList.remove('hidden');
      execPrompt.style.left = ((ep.x * 0.5 + 0.5) * window.innerWidth) + 'px';
      execPrompt.style.top = ((-ep.y * 0.5 + 0.5) * window.innerHeight) + 'px';
      if (execTagKey) execTagKey.textContent = isTouchDevice ? (armed ? 'HEAVY' : 'SLASH') : (armed ? 'F / RMB' : 'F / LMB');
      if (execTagLabel) execTagLabel.textContent = armed ? 'EXECUTE' : 'MAUL';
    } else {
      execPrompt.classList.add('hidden');
    }
    if (btnHeavy) {
      btnHeavy.classList.toggle('exec-ready', armed);
      const sp = btnHeavy.querySelector('span');
      if (sp) sp.textContent = armed ? 'EXEC' : 'HEAVY';
    }
    if (btnLight) {
      btnLight.classList.toggle('exec-ready', !armed);
      const sp = btnLight.querySelector('span');
      if (sp) sp.textContent = !armed ? 'MAUL' : 'SLASH';
    }
  } else {
    if (execPrompt) execPrompt.classList.add('hidden');
    if (btnHeavy) {
      btnHeavy.classList.remove('exec-ready');
      const sp = btnHeavy.querySelector('span');
      if (sp) sp.textContent = 'HEAVY';
    }
    if (btnLight) {
      btnLight.classList.remove('exec-ready');
      const sp = btnLight.querySelector('span');
      if (sp) sp.textContent = 'SLASH';
    }
  }
}

function updateHUD(dt) {
  const hpPct = (player.hp / player.maxHp) * 100;
  hpFill.style.width = hpPct + '%';
  hpTrail.style.width = hpPct + '%';
  hpText.textContent = `${Math.ceil(player.hp)} / ${player.maxHp}`;

  // Low-HP Nushi Blood Screen Border!
  bloodBorder.style.opacity = hpPct < 45 ? String(Math.min(0.85, (45 - hpPct) / 45)) : '0';

  rageFill.style.width = player.rage + '%';
  const rageTouchBtn = document.getElementById('btn-rage');
  if (rageTouchBtn) rageTouchBtn.classList.toggle('ready', player.rage >= 100 || player.rageActive);
  rageText.textContent = Math.floor(player.rage) + '%';
  if (player.rageActive) { rageLabel.textContent = 'WOLF RAGE ACTIVE'; rageLabel.classList.add('rage-ready'); }
  else if (player.rage >= 100) { rageLabel.textContent = 'PRESS R // WOLF RAGE'; rageLabel.classList.add('rage-ready'); }
  else { rageLabel.textContent = 'BLOODLUST // RAGE'; rageLabel.classList.remove('rage-ready'); }

  scoreValEl.textContent = score.toLocaleString();

  if (areaCardTimer > 0) {
    areaCardTimer -= dt;
    if (areaCardTimer <= 0) areaCard.classList.add('hidden');
  }

  if (comboTimer > 0) { comboTimer -= dt; if (comboTimer <= 0) comboHits = 0; }
  if (stylePoints > 0) stylePoints = Math.max(0, stylePoints - (comboHits > 0 ? 28 : 85) * dt);

  if (stylePoints > 5 || comboHits > 0) {
    styleBox.classList.remove('hidden');
    const idx = getStyleRankIndex(stylePoints);
    const rank = STYLE_RANKS[idx];
    const nextT = idx < STYLE_RANKS.length - 1 ? STYLE_RANKS[idx + 1].threshold : 1600;
    styleLetterEl.textContent = rank.letter;
    styleLetterEl.className = `style-letter rank-${rank.letter}`;
    styleWordEl.textContent = rank.word;
    styleMeterFill.style.width = Math.min(100, ((stylePoints - rank.threshold) / (nextT - rank.threshold)) * 100) + '%';
    comboCountEl.textContent = `${comboHits} HITS`;
  } else styleBox.classList.add('hidden');
}

function lerpAngle(a, b, t) {
  let diff = ((b - a + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return a + diff * t;
}

// ============================================================
// MAIN RENDER LOOP
// ============================================================
const baseWorldPos = new THREE.Vector3();
const tipWorldPos = new THREE.Vector3();
let lastTime = performance.now();
let perfVisible = new URLSearchParams(window.location.search).get('perf') === '1';
let perfEl = null;
let perfFrames = 0;
let perfAccum = 0;
let perfFps = 60;
let perfAvgMs = 16.6;

function ensurePerfEl() {
  if (perfEl) return perfEl;
  perfEl = document.createElement('div');
  perfEl.id = 'perf-readout';
  perfEl.style.cssText = 'position:fixed;top:6px;left:6px;z-index:9999;padding:3px 7px;background:rgba(10,12,16,0.72);color:#9ef5a8;font:600 11px/1.3 monospace;border-radius:4px;pointer-events:none;display:none;';
  document.body.appendChild(perfEl);
  return perfEl;
}
if (perfVisible) ensurePerfEl().style.display = 'block';

// Reset frame clock cleanly when returning from iOS Safari backgrounding / app switch
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) lastTime = performance.now();
});
window.addEventListener('pageshow', () => {
  lastTime = performance.now();
});

function animate(now) {
  requestAnimationFrame(animate);
  const deltaMs = Math.max(0.1, now - lastTime);
  const rawDt = Math.min(0.05, deltaMs / 1000);
  lastTime = now;

  perfFrames++;
  perfAccum += deltaMs;
  if (perfAccum >= 400) {
    perfAvgMs = perfAccum / perfFrames;
    perfFps = 1000 / perfAvgMs;
    if (perfVisible) {
      const el = ensurePerfEl();
      el.style.display = 'block';
      el.textContent = `${perfFps.toFixed(0)} FPS (${perfAvgMs.toFixed(1)}ms) | DC:${renderer.info.render.calls} TRI:${(renderer.info.render.triangles/1000).toFixed(1)}k`;
    }
    perfFrames = 0;
    perfAccum = 0;
  }

  if (hitstopTimer > 0) { hitstopTimer -= rawDt; renderer.render(scene, camera); return; }
  if (slowMoTimer > 0) { slowMoTimer -= rawDt; timeScale = 0.25; }
  else timeScale = THREE.MathUtils.lerp(timeScale, 1.0, 1 - Math.exp(-10 * rawDt));

  const dt = rawDt * timeScale;
  elapsed += dt;

  if (gameMode === 'paused') {
    renderer.render(scene, camera);
    return;
  }

  areaManager.update(dt, elapsed, gameMode === 'playing' ? player.pos : null);
  if (wolfMixer) wolfMixer.update(dt);
  if (wolfAnimator && gameMode === 'playing') {
    let lookOffset = 0;
    const focus = lockedEnemy || enemies.find((e) => e.state !== 'dead' && e.pos.distanceTo(player.pos) < 10);
    if (focus) {
      const targetYaw = Math.atan2(focus.pos.x - player.pos.x, focus.pos.z - player.pos.z);
      lookOffset = targetYaw - player.yaw;
      while (lookOffset > Math.PI) lookOffset -= Math.PI * 2;
      while (lookOffset < -Math.PI) lookOffset += Math.PI * 2;
    }
    let dashLocalX = 0;
    if (player.dashTimer > 0) {
      dashLocalX = player.dashDir.x * Math.cos(player.yaw) - player.dashDir.z * Math.sin(player.yaw);
    }
    wolfAnimator.apply({
      dt,
      elapsed,
      yaw: player.yaw,
      moveMag: wolfMoveMag,
      isDashing: player.dashTimer > 0,
      dashDirLocalX: dashLocalX,
      attackType: player.attackType,
      attackT: player.attackType && player.attackDuration > 0 ? Math.min(1, player.attackTimer / player.attackDuration) : 0,
      execType: player.exec ? player.exec.type : null,
      execT: player.exec ? Math.min(1, player.exec.timer / player.exec.duration) : 0,
      lookTargetYawOffset: lookOffset,
      rageActive: player.rageActive,
      isAirborne: !player.grounded && player.pos.y > 0.08,
      vy: player.vy,
      playIdleVariation: () => {
        if (wolfActions['dog_idle1']) playWolfAnim('IdleVar', false, 1.0, 0.25);
      },
    });
  }

  if (gameMode === 'playing') {
    menuKeyLight.visible = false;
    menuCrimsonRim.visible = false;
    playerFillLight.intensity = 7.2;
    playerFillLight.position.set(player.pos.x + 1.2, player.pos.y + 3.4, player.pos.z + 2.4);
    areaManager.updateShadowFocus(player.pos);

    updatePlayer(dt);
    updateThrownSword(dt);
    updateEnemies(dt);
    updateProjectiles(dt);
    if (customShowcaseCam) {
      camera.position.copy(customShowcaseCam.pos);
      camera.lookAt(customShowcaseCam.look);
    } else {
      updateCamera(rawDt);
    }
    updateHUD(rawDt);
    if (swordMesh) {
      bladeBaseMarker.getWorldPosition(baseWorldPos);
      bladeTipMarker.getWorldPosition(tipWorldPos);
      swordTrail.update(baseWorldPos, tipWorldPos, Boolean(player.attackType && player.attackType !== 'feral') || thrownSword.state !== 'held', dt);
    }
  } else {
    // LIVE 3D HERO SHOWCASE STAGE (Nushi's Armored Wolf + Greatsword posed on right-center!)
    menuKeyLight.visible = true;
    menuCrimsonRim.visible = true;
    playerFillLight.intensity = 3.5;
    menuKeyLight.intensity = 28;
    menuCrimsonRim.intensity = 20;
    if (activeMenuView === 'title') menuCrimsonRim.color.setHex(0xff1a2e);

    playerGroup.position.set(0.85, 0, 5.0);
    playerGroup.rotation.y = -0.58 + Math.sin(elapsed * 0.35) * 0.14;
    if (swordMesh && thrownSword.state === 'held') {
      swordPivot.rotation.set(0.06, 0.24, 0.08 + Math.sin(elapsed * 1.4) * 0.03);
    }

    // Smooth camera transition between Main Menu (hero right-framed) and Mission Select (sweeping wide)
    const sway = Math.sin(elapsed * 0.42);
    const desiredCamPos = activeMenuView === 'level_select'
      ? new THREE.Vector3(0.4 + sway * 1.1, 2.35, 9.2)
      : new THREE.Vector3(-0.35 + sway * 0.45, 1.38 + Math.cos(elapsed * 0.55) * 0.08, 8.15);
    const desiredLook = activeMenuView === 'level_select'
      ? new THREE.Vector3(0.5, 0.65, 5.0)
      : new THREE.Vector3(-0.35, 0.88, 5.0);

    camera.position.lerp(desiredCamPos, Math.min(1, rawDt * 4.5));
    camTarget.lerp(desiredLook, Math.min(1, rawDt * 4.5));
    camera.lookAt(camTarget);
    menuKeyLight.target.position.set(0.85, 0.85, 5.0);
    playerFillLight.position.set(1.8, 2.6, 7.2);
  }

  gore.update(dt, areaManager.isLinear ? 0 : ARENA_RADIUS);
  particles.update(dt);
  floatingText.update(rawDt, camera);
  renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileViewport() ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Verification hook for headless browser screenshots
window.__WOLF_DEBUG__ = {
  isReady: () => gameMode !== 'loading',
  togglePerf: (show) => {
    perfVisible = show !== undefined ? Boolean(show) : !perfVisible;
    ensurePerfEl().style.display = perfVisible ? 'block' : 'none';
    return perfVisible;
  },
  getPerfStats: () => {
    let pointLights = 0;
    let shadowCasters = 0;
    let meshes = 0;
    scene.traverse((o) => {
      if (o.isPointLight && o.visible && o.intensity > 0) pointLights++;
      if (o.isMesh && o.visible) {
        meshes++;
        if (o.castShadow) shadowCasters++;
      }
    });
    return {
      fps: +perfFps.toFixed(1),
      avgMs: +perfAvgMs.toFixed(2),
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      programs: renderer.info.programs ? renderer.info.programs.length : 0,
      pixelRatio: renderer.getPixelRatio(),
      pointLights,
      shadowCasters,
      visibleMeshes: meshes,
    };
  },
  getBreakablesDebug: () => areaManager.getBreakablesDebug(),
  startCampaign: () => startNewRun('campaign'),
  startEndless: () => startNewRun('endless'),
  jumpArea: (n) => {
    if (gameMode !== 'playing') startNewRun('campaign');
    enterArea(n);
    areaCardTimer = 0.01;
    areaCard.classList.add('hidden');
  },
  startBurningTown: () => startNewRun('campaign', 4),
  openEndlessSelect: () => openEndlessSelect(),
  startEndlessOnArea: (areaNum) => startNewRun('endless', areaNum),
  getCurrentArea: () => currentArea,
  getEndlessWave: () => endlessWave,
  advanceEndlessWave: () => {
    for (const e of enemies) { e.state = 'dead'; disposeEnemyRoot(e.root); }
    enemies.length = 0;
    endlessWave++;
    spawnCurrentWave();
    return { area: currentArea, wave: endlessWave, enemyCount: enemies.length };
  },
  teleportPlayer: (x, y, z, yaw = Math.PI) => {
    player.pos.set(x, y, z);
    player.vel.set(0, 0, 0);
    player.vy = 0;
    player.grounded = y <= 0.01;
    player.yaw = yaw;
    playerGroup.position.copy(player.pos);
    playerGroup.rotation.y = player.yaw;
    camYaw = Math.PI - yaw;
  },
  getPlayerState: () => ({
    x: +player.pos.x.toFixed(2),
    y: +player.pos.y.toFixed(2),
    z: +player.pos.z.toFixed(2),
    vy: +player.vy.toFixed(2),
    grounded: player.grounded,
    attackType: player.attackType,
    heavyComboStep: player.heavyComboStep,
    launchHeld: player.launchHeld,
    launchFollowed: player.launchFollowed,
  }),
  getAudioDebug: () => sound.getDebugState(),
  triggerSlash: () => triggerLightAttack(),
  triggerHeavy: () => triggerHeavyAttack(),
  triggerJump: () => triggerJump(),
  triggerLaunchPress: () => triggerLaunchPress(),
  triggerLaunchRelease: () => triggerLaunchRelease(),
  triggerDodge: () => triggerDodge(),
  triggerThrow: () => triggerSwordThrowOrRecall(),
  triggerExecute: () => triggerExecute(),
  setKey: (code, down) => { keys[code] = Boolean(down); },
  setHideDamageNumbers: (v) => setHideDamageNumbers(v),
  getHideDamageNumbers: () => hideDamageNumbers,
  setTextNotifications: (v) => setShowTextNotifications(v),
  getTextNotifications: () => showTextNotifications,
  spawnTestCallout: (text) => spawnCallout(player.pos.clone().add(new THREE.Vector3(0, 1.9, 0)), text, 'callout'),
  closePause: () => resumeGame(),
  getElapsed: () => elapsed,
  getFloatingTexts: () => Array.from(floatingLayer.children).map((el) => el.textContent),
  getAnimDebug: () => {
    const act = wolfActions[wolfCurrentAnim];
    const footL = wolfAnimator && (wolfAnimator.bones['frontFoot.L'] || wolfAnimator.bones['frontFootL']);
    const head = wolfAnimator && wolfAnimator.bones['head'];
    const hips = wolfAnimator && wolfAnimator.bones['hips'];
    const fp = new THREE.Vector3();
    if (footL) footL.getWorldPosition(fp);
    return {
      clip: wolfCurrentAnim,
      loop: wolfCurrentLoop,
      isRunning: act ? act.isRunning() : false,
      time: act ? +act.time.toFixed(4) : 0,
      timeScale: act ? +act.timeScale.toFixed(3) : 0,
      attackType: player.attackType,
      execType: player.exec ? player.exec.type : null,
      pos: player.pos.toArray().map((v) => +v.toFixed(3)),
      footLY: +fp.y.toFixed(4),
      footLZ: +fp.z.toFixed(4),
      headRotY: head ? +head.rotation.y.toFixed(3) : 0,
      hipsRotX: hips ? +hips.rotation.x.toFixed(3) : 0,
    };
  },
  stageLowHpEnemy: (archType, hpRatio = 0.2) => {
    const target = enemies.find((e) => e.state !== 'dead' && (!archType || e.archetype === archType)) || enemies.find((e) => e.state !== 'dead');
    if (!target) return false;
    player.pos.set(0, 0, 5.5);
    player.yaw = Math.PI;
    target.pos.set(0, 0, 2.8);
    target.yaw = 0;
    target.root.position.copy(target.pos);
    target.root.rotation.y = target.yaw;
    target.state = 'chase';
    target.attackCooldown = 4.0;
    target.hp = Math.max(1, Math.round(target.maxHp * hpRatio));
    return { arch: target.archetype, hp: target.hp, maxHp: target.maxHp, executable: isEnemyExecutable(target) };
  },
  stageLaunchTest: () => {
    const target = enemies.find((e) => e.state !== 'dead' && e.archetype === 'ninja') || enemies.find((e) => e.state !== 'dead');
    if (!target) return false;
    player.pos.set(0, 0, 5.6);
    player.vy = 0;
    player.grounded = true;
    player.yaw = Math.PI;
    playerGroup.position.copy(player.pos);
    playerGroup.rotation.y = player.yaw;
    // Move other nearby enemies back so the 1v1 launch-hold is unobstructed
    for (const e of enemies) {
      if (e === target || e.state === 'dead') continue;
      if (Math.abs(e.pos.z - 4.0) < 12) {
        e.pos.z = -18;
        e.root.position.copy(e.pos);
      }
    }
    target.pos.set(0, 0, 3.3);
    target.vel.set(0, 0, 0);
    target.yaw = 0;
    target.root.position.copy(target.pos);
    target.hp = target.maxHp;
    target.state = 'chase';
    target.attackCooldown = 5.0;
    lockedEnemy = target;
    return true;
  },
  getRagdollInfo: () => enemies.map((e) => ({
    arch: e.archetype,
    state: e.state,
    y: +e.pos.y.toFixed(3),
    rotX: +e.model.rotation.x.toFixed(3),
    rotZ: +e.model.rotation.z.toFixed(3),
    hitEnergy: e.phys ? +e.phys.hitEnergy.toFixed(3) : 0,
    airPitch: e.phys ? +e.phys.airPitch.toFixed(3) : 0,
    settled: e.phys && e.phys.ragdoll ? e.phys.ragdoll.settled : false,
  })),
  openLevelSelect: () => openLevelSelect(),
  openMainMenu: () => openMainMenu(),
  openPause: () => pauseGame(),
  openBriefing: () => openBriefing('title'),
  showTouchHud: () => { touchHud.classList.remove('hidden'); },
  hideTouchHud: () => { touchHud.classList.add('hidden'); },
  getState: () => ({
    gameMode,
    wolfAnims: Object.keys(wolfActions),
    wolfCurAnim: wolfCurrentAnim,
    hasSword: Boolean(swordMesh),
    enemyCount: enemies.length,
    deadCount: enemies.filter((e) => e.state === 'dead').length,
    severedParts: gore.severedParts.length,
    groundBlood: gore.groundDecals.length,
    screenSplats: gore.screenSplats.length,
    enemiesInfo: enemies.slice(0, 6).map((e) => ({
      arch: e.archetype,
      state: e.state,
      curAnim: e.curAnim,
      clips: Object.keys(e.actions),
      severed: Array.from(e.severedSet || []),
    })),
  }),
  stageCloseCombat: (archType) => {
    const target = enemies.find((e) => e.state !== 'dead' && (!archType || e.archetype === archType)) || enemies[0];
    if (!target) return;
    player.pos.set(0, 0, 5.5);
    player.yaw = Math.PI;
    target.pos.set(0.35, 0, 3.0);
    target.yaw = 0;
    target.root.position.copy(target.pos);
    target.root.rotation.y = target.yaw;
    target.state = 'chase';
    playEnemyAnim(target, target.ranged ? 'Shoot' : 'Attack', true);
    customShowcaseCam = {
      pos: new THREE.Vector3(2.3, 1.55, 6.2),
      look: new THREE.Vector3(0.15, 0.95, 4.1),
    };
  },
  resetCam: () => { customShowcaseCam = null; },
  demoDismemberment: () => {
    const alive = enemies.filter((e) => e.state !== 'dead');
    player.pos.set(0, 0, 6.0);
    player.yaw = Math.PI;
    for (let k = 0; k < Math.min(2, alive.length); k++) {
      const target = alive[k];
      target.pos.set(k === 0 ? -1.1 : 1.1, 0, 3.6);
      target.root.position.copy(target.pos);
      damageEnemy(target, 999, 4.5, 3.2, 'heavy_finish', true);
    }
    gore.addScreenBlood(1.2, true);
    gore.addScreenBlood(1.0, true);
  },

  goreInfo: () => {
    const box = new THREE.Box3();
    return {
      parts: gore.severedParts.map((pt) => {
        pt.mesh.updateMatrixWorld(true);
        box.setFromObject(pt.mesh);
        const sz = box.getSize(new THREE.Vector3());
        return { real: pt.realPiece, settled: pt.settled, pos: pt.pos.toArray().map((v) => +v.toFixed(2)), minY: +box.min.y.toFixed(3), size: sz.toArray().map((v) => +v.toFixed(2)), kids: pt.mesh.children.length };
      }),
      dead: enemies.filter((e) => e.state === 'dead').map((e) => {
        e.root.updateMatrixWorld(true);
        box.setFromObject(e.root);
        const sz = box.getSize(new THREE.Vector3());
        return { arch: e.archetype, anim: e.curAnim, minY: +box.min.y.toFixed(2), size: sz.toArray().map((v) => +v.toFixed(2)), pos: e.pos.toArray().map((v) => +v.toFixed(2)) };
      }),
    };
  },
  closeGoreCam: () => {
    const d = enemies.filter((e) => e.state === 'dead');
    const c = new THREE.Vector3();
    d.forEach((e) => c.add(e.pos));
    if (d.length) c.divideScalar(d.length);
    customShowcaseCam = { pos: new THREE.Vector3(c.x + 0.6, 2.3, c.z + 4.6), look: new THREE.Vector3(c.x, 0.2, c.z - 0.3) };
  },

  camAt: (x, y, z, lx, ly, lz) => { customShowcaseCam = { pos: new THREE.Vector3(x, y, z), look: new THREE.Vector3(lx, ly, lz) }; },
  frameGoreScene: () => {
    customShowcaseCam = {
      pos: new THREE.Vector3(0.2, 2.55, 8.1),
      look: new THREE.Vector3(0.0, 0.35, 2.8),
    };
  },
};

initAssets();
requestAnimationFrame(animate);
