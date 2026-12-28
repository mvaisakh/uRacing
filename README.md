# μRacing (Micro Racing)

A high-octane 3D miniature tabletop racing game channeling the die-cast toy aesthetic and fluid arcade mechanics of classic micro racers.

Built with Three.js WebGL and Vanilla ES Modules, deployable directly to **GitHub Pages** or any static web host.

---

## 🏎️ Vehicle Roster (20 Standalone Vehicles)

All vehicles use high-detail standalone 3D models (10 extracted OBJ meshes + 10 textured FBX vehicles from the Final Cars pack) balanced around realistic power-to-weight ratios:

### 🏁 10 Final Cars Pack (Textured Real Vehicles)
| Vehicle | Class / Style | Top Speed | Price | Weight | Torque | Off-Road |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Lamborghini Temerario** | V8 Hybrid Supercar | **525** | **3,500** | 0.96 | 490 | 0.22 |
| **Aston Martin Vantage** | British Grand Tourer | 512 | 3,100 | 1.12 | 495 | 0.26 |
| **Shelby GT350** | Track Muscle Coupe | 505 | 2,800 | 1.18 | 510 | 0.30 |
| **Ford Mustang** | Classic American Muscle | 488 | 2,100 | 1.30 | 525 | 0.34 |
| **Dodge Monaco** | Vintage Full-Size Sedan | 450 | 1,100 | 1.62 | 515 | 0.45 |
| **New York Taxi 2005** | Iconic Yellow Cab | 438 | 900 | 1.58 | 480 | 0.46 |
| **GMC Sierra EV 2024** | Electric Heavy Pickup | 430 | 2,400 | 2.15 | **660** | **0.94** |
| **Chevrolet Sonic Aveo** | Subcompact Street Hatch | 428 | 300 | 1.02 | 385 | 0.38 |
| **Honda CR-V** | Compact AWD SUV | 425 | 1,350 | 1.52 | 470 | 0.78 |
| **Toyota Prius** | Lightweight Hybrid Hatch | 418 | 450 | 1.08 | 395 | 0.40 |

### 🚗 Core Die-Cast Lineup (car_01–car_10)
| Vehicle | Class / Style | Top Speed | Price | Weight | Torque | Off-Road |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Veloce Track GT** | Track-Tuned GT Coupe | 490 | 550 | 0.95 | 430 | 0.28 |
| **Crown V8 Executive** | Full-Size Luxury Sedan | 480 | 1,700 | 1.48 | 510 | 0.46 |
| **Apex Featherweight Coupe** | Lightweight Sports Coupe | 475 | Free | 0.98 | 420 | 0.32 |
| **Euro Touring Saloon** | Sport Executive Sedan | 465 | 1,450 | 1.32 | 465 | 0.44 |
| **Baja Compact Rally** | AWD Rally Hatch | 460 | 1,050 | 1.12 | 460 | 0.78 |
| **Pocket Rocket Hatch** | Hot Hatchback | 455 | 750 | 1.05 | 405 | 0.42 |
| **Classic Street Sedan** | 4-Door Touring Saloon | 445 | 1,200 | 1.28 | 430 | 0.48 |
| **Nordic Sport Crossover** | All-Surface Crossover | 440 | 1,950 | 1.56 | 520 | 0.68 |
| **Trailblazer Compact SUV** | Off-Road SUV | 420 | 2,250 | 1.72 | 555 | 0.86 |
| **Ironclad Utility Rig** | Heavy Duty Utility | 405 | 2,600 | 1.98 | 610 | 0.90 |

---

## 🏁 Miniature Diorama Circuits (10 Tracks)

1. **Kitchen Countertop GP** - Race across varnished oak countertops between soda cans, coffee mugs, and cooking utensils.
2. **Workshop Workbench Derby** - Drift through a carpenter's workshop around paint cans, motor oil canisters, and bolts.
3. **Garden Patio Sprint** - Outdoor patio garden course weaving past terracotta flower pots, river stone clusters, and garden vegetables.
4. **Playroom Carpet Speedway** - Nursery carpet track bordered by giant wooden building blocks, crayons, and toys.
5. **Breakfast Table Oval** - High-speed banked oval circuit on a dining table lined with tableware and breakfast items.
6. **Architect Desk Loop** - Technical drafting circuit navigating around anglepoise lamps, sticky note stacks, pencil cups, and sharpeners.
7. **μRacing 360 Inversion Speedway** - High-stakes stunt track featuring a **full vertical 360° inversion loop** with neon pre-boost acceleration strip.
8. **μRacing Skyway & Canyon Jump** - Elevated industrial skyway bridge with kicker launch ramp spanning a **deep canyon gap**, equipped with auto-boost recovery on missed jumps.
9. **Sandbox Quarry Dunes (Off-Road)** - Sandy desert quarry terrain with sand dunes, plastic dig buckets, and rock quarries. High off-road clearance and torque allow SUVs to blast through dunes while low-slung supercars suffer reduced traction.
10. **Mud Trench Forest Derby (Off-Road)** - Heavy muddy garden trench circuit with damp soil trenches, deep ruts, and slippery mud pits. High-torque 4WD trucks power through mud while supercars bog down.

---

## 💥 Arcade Power-Ups & Weapons

Engage in intense combat racing using trackside crystal pickups, random roulette selection, and tactical weapon deployment:

* **🚀 Bottle Rocket:** Fires a forward-thrusting homing missile that detonates on impact, causing structural damage and blast spinout.
* **🛢️ Mineral Oil Slick:** Drops a slick puddle behind your vehicle that causes pursuing rivals to lose all grip and spin out in a 360° skid.
* **⚡ EMP Shockwave:** Emits an electromagnetic pulse wave that knocks out rival engines within a 200px radius.
* **🛡️ Kinetic Barrier Shield:** Generates an impenetrable spherical energy dome that protects against missiles, shocks, and collisions.
* **🔥 Turbo Capacitor Boost:** Overcharges propulsion thrusters for 3.0s of hyper-speed acceleration.
* **🧲 Tractor Magnet:** Locks onto the car ahead, violently pulling your vehicle forward into their draft slipstream.

---

## 🎮 Controls & Interface

### ⌨️ Keyboard & Desktop
* **Accelerate:** `W` or `Up Arrow`
* **Brake / Reverse:** `S` or `Down Arrow`
* **Steer:** `A` / `D` or `Left` / `Right Arrow`
* **Handbrake / Drift:** `Space`
* **Nitrous Boost:** `Shift`
* **Use Power-Up / Item:** `Key E`
* **Quick Restart:** `R`
* **Garage / Showroom:** `Escape`
* **Showroom Carousel:** `A` / `D` or `Left` / `Right Arrow` (or click carousel buttons / node pills)
* **Confirm / Buy / Start Race:** `Enter`

### 📱 Touch & Mobile Friendly
* **On-Screen Virtual Controls:** Virtual steering buttons, throttle, brake, drift, boost, and a dedicated **[✨ USE ITEM]** button.
* **Touch-Enabled UI:** Clickable and touch-navigable showroom cards, carousel chevrons, track selector cards, and action buttons.

---

## ⚙️ Physics, AI & Engine Features

* **Real-Time 3D Mesh Denting Deformation:** High-speed impacts against barriers, props, or opponents dynamically deform the vehicle's 3D mesh vertices toward the car's centroid.
* **Vehicle Structural Health & Armor Ratings:** Each vehicle starts with 100 HP. Heavier vehicles, 4WD SUVs, and haulers feature superior armor mitigation. Damaged vehicles emit progressive engine smoke (< 50% HP) and sparks (< 25% HP).
* **Off-Road Surfaces & Torque Hauling:** Dynamic surface friction evaluation (asphalt, sand, mud, dirt). High-torque 4x4s power through mud and rough sand dunes with pulling force multipliers.
* **Autonomous Combat AI:** Smart AI drivers collect power-up pods and autonomously deploy rockets, shields, and oil slicks against player and rival cars.
* **3D Seamless Ribbon Track:** Closed-loop ribbon geometry with continuous Frenet frames, start-finish checker gantries, and zero mesh seam discontinuity.
* **Inversion Stunts & Gap Jumps:** Loop physics with centrifugal adhesion, pre-boost pads, and safety recovery checkpoints with auto-boost respawn.
* **Studio Garage Showroom:** 3-point studio lighting, PCF soft shadow mapping, rotating showcase turntable, and LED stat gauges calibrated for all vehicle tiers.
* **Web Audio Sound Synthesizer:** Real-time FM engine revs, dynamic drift tire screech, nitrous whoosh, and die-cast metal impact crashes.
* **Procedural PBR Rendering Pipeline:** Tileable 2D fBM noise, normal, and ambient occlusion maps (`src/math/Noise.js`), car-following soft directional shadows (`PCFSoftShadowMap`), ACES filmic tone mapping, subtle track subsurface sheen, Fresnel car rim lighting, and outdoor planar Fresnel reflections with animated water caustics.
* **3D Interior Room Environments:** Real-scale indoor rooms loaded via `GLTFLoader`/`FBXLoader` (`study_duplex`, `pink_room`, `modern_interior`, `loft_room`) paired with a transparent `ShadowMaterial` ground plane so tracks feel like miniature die-cast setups inside real rooms.

---

## 📖 Developer Architecture & Contributing

Interested in contributing or learning how μRacing works under the hood?

Check out our comprehensive **[Architecture & Contributor Guide](docs/CONTRIBUTING.md)** covering:
- **System Architecture**: Flow of game loops, state orchestration, and WebGL/Canvas synchronization.
- **Physics Engine**: Bicycle kinematics, tire lateral slip, and dual-circle collision resolution.
- **Track Geometry**: Catmull-Rom spline sampling, 3D ribbon generation, and 360° inversion loops.
- **Autonomous AI**: Path prediction, peer separation forces, and stuck detection.
- **How-To Guides**: Step-by-step instructions for adding new vehicles and circuits.
