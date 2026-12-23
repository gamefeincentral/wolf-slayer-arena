# Pending requests from Nushi (not yet delivered to the build worker)

## 1:38 PM - New enemy: Sniper
"lets do sniper give then tight silver grey suis black helmets like gaurds and one red eye scanner and a ammo vest and pouches"
- Tight silver-grey suit
- Black helmet like the guards' helmets
- One red eye scanner
- Ammo vest and pouches
- Give her a sniper rifle, a laser-sight aim, and long-range behavior. Early-2000s DOA / MGS / Ninja Gaiden style.

## Enemy quality fixes (review of 13:36 previews)
- Ninja: needs the full off-white helmet with the red forehead circle and the face visible in the opening; dark navy suit with dark red shoulders/arms/side panels; remove smearing and white streaks on legs.
- Reaper: black bob with bangs, magenta eyes, glossy black suit with clean magenta flame patterns, magenta boots/gloves; remove white streaks.
- Guard: currently a striped mannequin with no hands. Needs the guard's armor, harness, pouches, and red visor from Nushi's guard pictures.
- Render each side by side with its reference.

## Weapons (review of 13:37 weapons_vs_reference.png)
- Textures are soft/stretched; G11 should be black, not light grey; rocket launcher sight unit is messy; organic rifle silhouette differs from ref.

## 1:41 PM - Weapons approved, new enemy: Cyber Hound
"weapons look good cyber hound" + 9 images saved in /workspace/assets/refs/cyber_hound/ (1.jpg..9.jpg: side, front, 3/4, top, underside, back views).
- Nushi approved the first weapon models.
- Cyber hound: a quadruped mechanical wolf/hound. Black angular armor plates, red glowing eyes, a toothed jaw, gold/amber belly plates, blade-like spikes along the back and legs, serrated blades on the legs, missile/rocket pods on the shoulders and hips, silver clawed feet, and a long silver cable tail ending in a claw/prong.
- Build it in Blender to match these refs, project the refs as the skin, rig it (idle, run, lunge/attack, hit, death), and add it as an enemy. Show it side by side with the reference.

## 1:46 PM - Sniper references delivered
"sniper op" + 8 images saved in /workspace/assets/refs/sniper/ (1.jpg..8.jpg: front x2, side, 3/4 x2, top, back, back 3/4).
- Female sniper. Black full helmet with one glowing red eye lens on her left side, dark mechanical face plate. Tight suit: silver-grey torso and legs, dark red shoulders/upper arms/side panels, dark red lower calves, dark red knee pads with gold rivets, dark grey hands and bare feet. White/off-white forearm guards. Olive-drab chest rig holding magazines, harness straps over shoulders, olive belt with pouches, olive thigh rigs with pouches on both outer thighs.
- Model her in Blender to match these refs, project them as the skin, rig her (idle, walk, aim/shoot, hit, death), give her a sniper rifle with a red laser sight and long-range behavior. Early-2000s style. Show her side by side with the reference.

## 1:51 PM - Nushi review of current models
"wolf loooks decent but face is more foxish and he looks kinda skinny human models are trash af they look like kids toys or some shit instead of real models then for the reaper u have her head with two face skins on it no way iu think these are good especially to our wolf model"
- Wolf: decent overall, but the face reads fox-like (fix muzzle/head shape to match the wolf refs) and the body looks skinny (give it the reference's fuller, muscular build).
- Human models (ninja, guard, Reaper): look like cheap kids' toys, not real game models. Need proper adult human proportions, anatomy, hands, and detail, early-2000s DOA/MGS/Ninja Gaiden quality, matching the reference photos.
- Reaper: her head has two face skins on it. Fix the UVs so there is exactly one face.

## 1:56 PM - Wolf eyes
"better but make sure u fix his eyes and they aint bulging out or anything if u can use the eyes from the model in the pictures i sen t"
- Wolf eyes must not bulge; seat flush; match/use the eyes from Nushi's reference pictures.

## 2:02 PM - Wolf head regression
"ewwww he look like some damn zombie dog or some shit bro"
- The 13:58/14:01 wolf head is pale, grey, dead-eyed and smeared. Go back to the 13:54 version he called "better", then fix only the eyes. Don't deploy a worse head.

## 2:02 PM - Suit texture on tail
"then u have texture of the suit on his tail come on bro i need u to push the limit and make a good dog model hes the star"
- Tail must be fully fur (grey-brown, bushy) like the refs, no suit texture. Wolf is the star: top priority, push quality.

## 2:08 PM - Top half of wolf head
"doing better but top half of head aint cutting it do u need another refrence pic or something why is this so hard for u"
- Top of head (skull, forehead, brow, ears, around eyes) pale/flat/smeared. Use top view and head close-ups from the reference sheet.
- 14:08 renders were broken (shredded mesh); revert.

## 2:54 PM - Nushi supplied his own models: USE THESE
Nushi answered: "Yes, use my wolf, ninja and guard models in the game".
Files (copied) in /workspace/assets/refs/nushi_glb_1451/:
- dog_meshy.glb: Nushi's wolf (Meshy, rigged creature skeleton, anims dog_idle, dog_idle1, dog_walk, dog_run, dog_dog_squat, dog_dog_over). Use as the PLAYER. Retarget/attach the buster greatsword and sword attacks; reuse its own anims for idle/walk/run.
- human_a.glb: the ninja (Mixamo rig, anims Running, Walking, Attack). Use for the ninja enemy.
- human_b.glb: the guard (Mixamo rig, anims Running, Walking, Dead, Face_Punch_Reaction x3, Punch_Combo x6, Roundhouse_Kick, Walk_Backward_While_Shooting_inplace, Walk_Forward_While_Shooting). Use for the guard enemy, with its G11.
Previews: /workspace/assets/refs/nushi_glb_1451/sheet_crops.png
Do NOT overwrite, retexture, or remodel these three. Keep original textures. Stop further rebuilds of the wolf, ninja and guard. Back up the current game models first. Scale, orient and place them correctly, make sure animations play in game, keep Reaper, sniper, cyber hound work separate. Show in-game screenshots with these models before/after deploying.

## 2:55 PM - Dismemberment + mobile version
"add disemberment for head and limbs blood splatter stays \bodies stay physics remain in tact make a mobile version with fluid combat and ui and controls i want it gritty dark minimalist glassmorphic buttons"
- Dismemberment: heads and limbs can be severed on kills/heavy hits (works on Nushi's ninja and guard models, and other enemies where possible).
- Blood splatter stays (decals persist on ground/characters).
- Bodies stay (corpses and severed parts remain, don't despawn quickly).
- Physics remain intact (severed parts and bodies use physics: fall, tumble, settle).
- Mobile version: touch controls, fluid combat, mobile UI. Style: gritty, dark, minimalist, glassmorphic buttons.
- Must still work on iPhone Safari (Nushi uses Apple devices).

## 2:58 PM - Screen blood + menus
"add a feature too where we can get blood on our screen from all the slaying add proper main menu consoloe level menu i want vibe y2k ninjagaiden chrome black reds dont make it dull make it look cool and fresh"
- Screen blood: blood splashes onto the camera/screen when slaying nearby enemies (use Nushi's blood screen border / blood images in /workspace/assets/refs/fx_batch2/ if suitable); fades over time.
- Proper main menu and a console-quality level select menu (forest, military base, CODENAME: REAPER, slayer endless mode).
- Style: Y2K, Ninja Gaiden vibe, chrome, black, reds. Not dull; cool and fresh. Should fit the mobile glassmorphic buttons request too.

## 3:14 PM - Menus look like an overlay
"Yeah menu look ass bro looks like a overlay I need real game menus"
- The 15:10 main menu and mission select read as a flat HTML panel over the scene. Build real game menus: full-screen designed menu screens (not a small box floating over gameplay), with a 3D background scene such as the wolf with the sword posed/lit, animated camera, chrome Y2K Ninja Gaiden styling, black and reds, menu item highlight animations, transitions between screens. Same for level select and pause.

## 3:15 PM - HUD
"Also make game hud look clean and optimized not just random button placement I want it to look and feel premium"
- HUD: clean, deliberate layout, aligned and consistent spacing, not scattered buttons. Premium look and feel. Match Y2K Ninja Gaiden chrome/black/red and mobile glassmorphic style. Desktop HUD and mobile HUD both; mobile touch buttons arranged ergonomically for thumbs.

## 3:17 PM - Landscape mobile
"Ok make sure game is perfect being played at landscape mode because that's how I will play it"
- Mobile is played in LANDSCAPE. Design and test everything for landscape iPhone (e.g. 852x393 / 932x430, and older 844x390): gameplay camera framing, HUD, touch controls (joystick left thumb, actions right thumb, respect safe areas/notch), menus, level select, pause. Portrait can show a rotate prompt. Previous mobile screenshot was portrait; redo in landscape.
