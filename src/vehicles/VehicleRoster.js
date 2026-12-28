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
  }
};
