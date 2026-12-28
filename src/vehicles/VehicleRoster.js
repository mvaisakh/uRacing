/**
 * Vehicle Roster — 10 standalone vehicles (no trailers/carriages)
 * Each car is matched directly to its mesh in CarModelsData.js (car_01..car_10)
 * with stats balanced around realistic power-to-weight ratios.
 */
export const VEHICLE_ROSTER = {
  // --- LIGHTWEIGHT SPORTS & COUPES (High Power-to-Weight) ---
  "apex_coupe": {
    "id": "apex_coupe",
    "name": "Apex Featherweight Coupe",
    "era": "Lightweight Sports Coupe",
    "description": "Low-slung two-door coupe with an aggressive power-to-weight ratio and razor-sharp turn-in.",
    "modelId": "car_01",
    "cost": 0,
    "color": "#e74c3c",
    "accentColor": "#ffffff",
    "stripeColor": null,
    "stats": {
      "topSpeed": 475,
      "acceleration": 510,
      "braking": 530,
      "weight": 0.98,
      "steerRate": 3.55,
      "grip": 0.92,
      "driftFactor": 0.96,
      "offroad": 0.32,
      "torque": 420
    }
  },
  "track_gt": {
    "id": "track_gt",
    "name": "Veloce Track GT",
    "era": "Track-Tuned GT Coupe",
    "description": "Featherweight GT built for corner exit speed, strong braking, and balanced drifting.",
    "modelId": "car_02",
    "cost": 550,
    "color": "#f39c12",
    "accentColor": "#2c3e50",
    "stripeColor": null,
    "stats": {
      "topSpeed": 490,
      "acceleration": 535,
      "braking": 560,
      "weight": 0.95,
      "steerRate": 3.70,
      "grip": 0.95,
      "driftFactor": 0.97,
      "offroad": 0.28,
      "torque": 430
    }
  },
  "street_hatch": {
    "id": "street_hatch",
    "name": "Pocket Rocket Hatch",
    "era": "Hot Hatchback",
    "description": "Nimble turbo hatchback with snappy mid-range punch and playful drift control.",
    "modelId": "car_03",
    "cost": 750,
    "color": "#3498db",
    "accentColor": "#ecf0f1",
    "stripeColor": null,
    "stats": {
      "topSpeed": 455,
      "acceleration": 485,
      "braking": 510,
      "weight": 1.05,
      "steerRate": 3.45,
      "grip": 0.91,
      "driftFactor": 0.95,
      "offroad": 0.42,
      "torque": 405
    }
  },
  "rally_hatch": {
    "id": "rally_hatch",
    "name": "Baja Compact Rally",
    "era": "AWD Rally Hatch",
    "description": "Compact all-wheel-drive hatchback tuned for quick dirt launches and tight hairpins.",
    "modelId": "car_04",
    "cost": 1050,
    "color": "#2ecc71",
    "accentColor": "#f1c40f",
    "stripeColor": null,
    "stats": {
      "topSpeed": 460,
      "acceleration": 505,
      "braking": 525,
      "weight": 1.12,
      "steerRate": 3.50,
      "grip": 0.94,
      "driftFactor": 0.95,
      "offroad": 0.78,
      "torque": 460
    }
  },

  // --- SEDANS & TOURERS (Balanced Power-to-Weight) ---
  "classic_sedan": {
    "id": "classic_sedan",
    "name": "Classic Street Sedan",
    "era": "4-Door Touring Saloon",
    "description": "Dependable mid-size saloon with smooth power delivery and forgiving handling.",
    "modelId": "car_05",
    "cost": 1200,
    "color": "#27ae60",
    "accentColor": "#ffffff",
    "stripeColor": null,
    "stats": {
      "topSpeed": 445,
      "acceleration": 440,
      "braking": 480,
      "weight": 1.28,
      "steerRate": 3.10,
      "grip": 0.88,
      "driftFactor": 0.93,
      "offroad": 0.48,
      "torque": 430
    }
  },
  "touring_saloon": {
    "id": "touring_saloon",
    "name": "Euro Touring Saloon",
    "era": "Sport Executive Sedan",
    "description": "Balanced sport saloon combining crisp highway pace with composed weight transfer.",
    "modelId": "car_06",
    "cost": 1450,
    "color": "#2980b9",
    "accentColor": "#00cec9",
    "stripeColor": null,
    "stats": {
      "topSpeed": 465,
      "acceleration": 465,
      "braking": 510,
      "weight": 1.32,
      "steerRate": 3.15,
      "grip": 0.90,
      "driftFactor": 0.93,
      "offroad": 0.44,
      "torque": 465
    }
  },
  "executive_sedan": {
    "id": "executive_sedan",
    "name": "Crown V8 Executive",
    "era": "Full-Size Luxury Sedan",
    "description": "Heavy V8 saloon built for high top speed and rock-steady momentum on fast straights.",
    "modelId": "car_07",
    "cost": 1700,
    "color": "#34495e",
    "accentColor": "#ecf0f1",
    "stripeColor": null,
    "stats": {
      "topSpeed": 480,
      "acceleration": 445,
      "braking": 495,
      "weight": 1.48,
      "steerRate": 2.90,
      "grip": 0.89,
      "driftFactor": 0.92,
      "offroad": 0.46,
      "torque": 510
    }
  },

  // --- CROSSOVERS, SUVS & UTILITY (High Torque, Heavier Mass) ---
  "sport_wagon": {
    "id": "sport_wagon",
    "name": "Nordic Sport Crossover",
    "era": "All-Surface Crossover",
    "description": "Versatile crossover with wide stance, strong mid-range pull, and confident mixed-surface grip.",
    "modelId": "car_08",
    "cost": 1950,
    "color": "#9b59b6",
    "accentColor": "#ecf0f1",
    "stripeColor": null,
    "stats": {
      "topSpeed": 440,
      "acceleration": 430,
      "braking": 475,
      "weight": 1.56,
      "steerRate": 2.95,
      "grip": 0.90,
      "driftFactor": 0.91,
      "offroad": 0.68,
      "torque": 520
    }
  },
  "compact_suv": {
    "id": "compact_suv",
    "name": "Trailblazer Compact SUV",
    "era": "Off-Road SUV",
    "description": "High-clearance SUV engineered for mud, sand, and steep climbs with commanding torque.",
    "modelId": "car_09",
    "cost": 2250,
    "color": "#16a085",
    "accentColor": "#f1c40f",
    "stripeColor": null,
    "stats": {
      "topSpeed": 420,
      "acceleration": 410,
      "braking": 460,
      "weight": 1.72,
      "steerRate": 2.75,
      "grip": 0.91,
      "driftFactor": 0.90,
      "offroad": 0.86,
      "torque": 555
    }
  },
  "heavy_utility": {
    "id": "heavy_utility",
    "name": "Ironclad Utility Rig",
    "era": "Heavy Duty Utility",
    "description": "Massive low-end torque and unbeatable stability through rough terrain and collisions.",
    "modelId": "car_10",
    "cost": 2600,
    "color": "#d35400",
    "accentColor": "#ffffff",
    "stripeColor": null,
    "stats": {
      "topSpeed": 405,
      "acceleration": 385,
      "braking": 445,
      "weight": 1.98,
      "steerRate": 2.55,
      "grip": 0.89,
      "driftFactor": 0.88,
      "offroad": 0.90,
      "torque": 610
    }
  },

  // --- 10 FINAL CARS PACK (Named Real Vehicles with Base-Color Textures) ---
  "temerario": {
    "id": "temerario",
    "name": "Lamborghini Temerario",
    "era": "V8 Hybrid Supercar",
    "description": "Razor-edged exotic supercar with ferocious power-to-weight acceleration and top-end velocity.",
    "modelId": "fbx_temerario",
    "cost": 3500,
    "color": "#2ecc71",
    "accentColor": "#111111",
    "stripeColor": null,
    "stats": {
      "topSpeed": 525,
      "acceleration": 565,
      "braking": 595,
      "weight": 0.96,
      "steerRate": 3.85,
      "grip": 0.97,
      "driftFactor": 0.97,
      "offroad": 0.22,
      "torque": 490
    }
  },
  "shelby_gt350": {
    "id": "shelby_gt350",
    "name": "Shelby GT350",
    "era": "Track Muscle Coupe",
    "description": "High-revving flat-plane V8 track icon built for sweeping corners and roaring straightaways.",
    "modelId": "fbx_shelby",
    "cost": 2800,
    "color": "#2980b9",
    "accentColor": "#ffffff",
    "stripeColor": null,
    "stats": {
      "topSpeed": 505,
      "acceleration": 530,
      "braking": 560,
      "weight": 1.18,
      "steerRate": 3.55,
      "grip": 0.94,
      "driftFactor": 0.96,
      "offroad": 0.30,
      "torque": 510
    }
  },
  "vantage": {
    "id": "vantage",
    "name": "Aston Martin Vantage",
    "era": "British Grand Tourer",
    "description": "Poised twin-turbo grand tourer pairing surgical balance with effortless mid-range surge.",
    "modelId": "fbx_vantage",
    "cost": 3100,
    "color": "#1abc9c",
    "accentColor": "#ecf0f1",
    "stripeColor": null,
    "stats": {
      "topSpeed": 512,
      "acceleration": 540,
      "braking": 575,
      "weight": 1.12,
      "steerRate": 3.65,
      "grip": 0.95,
      "driftFactor": 0.96,
      "offroad": 0.26,
      "torque": 495
    }
  },
  "ford_mustang": {
    "id": "ford_mustang",
    "name": "Ford Mustang",
    "era": "Classic American Muscle",
    "description": "Tire-shredding muscle coupe delivering deep low-end torque and crowd-pleasing power slides.",
    "modelId": "fbx_mustang",
    "cost": 2100,
    "color": "#e74c3c",
    "accentColor": "#ffffff",
    "stripeColor": null,
    "stats": {
      "topSpeed": 488,
      "acceleration": 505,
      "braking": 515,
      "weight": 1.30,
      "steerRate": 3.30,
      "grip": 0.90,
      "driftFactor": 0.97,
      "offroad": 0.34,
      "torque": 525
    }
  },
  "gmc_sierra_ev": {
    "id": "gmc_sierra_ev",
    "name": "GMC Sierra EV 2024",
    "era": "Electric Heavy Pickup",
    "description": "Instant electric torque wrapped in a massive chassis that dominates mud, sand, and collisions.",
    "modelId": "fbx_sierra",
    "cost": 2400,
    "color": "#7f8c8d",
    "accentColor": "#00cec9",
    "stripeColor": null,
    "stats": {
      "topSpeed": 430,
      "acceleration": 475,
      "braking": 470,
      "weight": 2.15,
      "steerRate": 2.55,
      "grip": 0.90,
      "driftFactor": 0.88,
      "offroad": 0.94,
      "torque": 660
    }
  },
  "honda_crv": {
    "id": "honda_crv",
    "name": "Honda CR-V",
    "era": "Compact AWD SUV",
    "description": "Nimble all-weather crossover with dependable traction across both tabletop asphalt and dirt.",
    "modelId": "fbx_crv",
    "cost": 1350,
    "color": "#3498db",
    "accentColor": "#dfe6e9",
    "stripeColor": null,
    "stats": {
      "topSpeed": 425,
      "acceleration": 425,
      "braking": 475,
      "weight": 1.52,
      "steerRate": 2.95,
      "grip": 0.91,
      "driftFactor": 0.91,
      "offroad": 0.78,
      "torque": 470
    }
  },
  "dodge_monaco": {
    "id": "dodge_monaco",
    "name": "Dodge Monaco",
    "era": "Vintage Full-Size Sedan",
    "description": "Long-hood classic cruiser with heavy V8 momentum and effortless straight-line stability.",
    "modelId": "fbx_monaco",
    "cost": 1100,
    "color": "#34495e",
    "accentColor": "#bdc3c7",
    "stripeColor": null,
    "stats": {
      "topSpeed": 450,
      "acceleration": 420,
      "braking": 455,
      "weight": 1.62,
      "steerRate": 2.78,
      "grip": 0.86,
      "driftFactor": 0.93,
      "offroad": 0.45,
      "torque": 515
    }
  },
  "ny_taxi": {
    "id": "ny_taxi",
    "name": "New York Taxi 2005",
    "era": "Iconic Yellow Cab",
    "description": "Battle-tested city cab built to shrug off bumps while hustling through tight corners.",
    "modelId": "fbx_taxi",
    "cost": 900,
    "color": "#f1c40f",
    "accentColor": "#2d3436",
    "stripeColor": null,
    "stats": {
      "topSpeed": 438,
      "acceleration": 415,
      "braking": 470,
      "weight": 1.58,
      "steerRate": 2.92,
      "grip": 0.88,
      "driftFactor": 0.92,
      "offroad": 0.46,
      "torque": 480
    }
  },
  "prius": {
    "id": "prius",
    "name": "Toyota Prius",
    "era": "Lightweight Hybrid Hatch",
    "description": "Featherweight eco-hatch with snappy electric launch and ultra-predictable cornering grip.",
    "modelId": "fbx_prius",
    "cost": 450,
    "color": "#95a5a6",
    "accentColor": "#55efc4",
    "stripeColor": null,
    "stats": {
      "topSpeed": 418,
      "acceleration": 440,
      "braking": 495,
      "weight": 1.08,
      "steerRate": 3.35,
      "grip": 0.91,
      "driftFactor": 0.93,
      "offroad": 0.40,
      "torque": 395
    }
  },
  "sonic_aveo": {
    "id": "sonic_aveo",
    "name": "Chevrolet Sonic Aveo",
    "era": "Subcompact Street Hatch",
    "description": "Tiny urban hatchback with eager turn-in and great agility on technical desktop circuits.",
    "modelId": "fbx_sonic",
    "cost": 300,
    "color": "#e67e22",
    "accentColor": "#2c3e50",
    "stripeColor": null,
    "stats": {
      "topSpeed": 428,
      "acceleration": 450,
      "braking": 485,
      "weight": 1.02,
      "steerRate": 3.48,
      "grip": 0.90,
      "driftFactor": 0.94,
      "offroad": 0.38,
      "torque": 385
    }
  }
};
