import { Vector3 } from 'three';
import { CarState, WeatherType } from './types';

// ============================================================
// TRANSMISSION & ENGINE CONSTANTS
// ============================================================

// Transmission gear ratios (typical 6-speed sports car)
export const GEAR_RATIOS: Record<number, number> = {
  [-1]: -3.4, // Reverse
  [0]: 0.0,   // Neutral
  [1]: 3.6,   // 1st
  [2]: 2.2,   // 2nd
  [3]: 1.5,   // 3rd
  [4]: 1.1,   // 4th
  [5]: 0.85,  // 5th
  [6]: 0.68,  // 6th
};

export const FINAL_DRIVE = 3.8;
export const WHEEL_RADIUS = 0.42; // m

// Engine RPM bands
export const IDLE_RPM = 850;
export const REDLINE_RPM = 8000;
export const MAX_RPM = 8500;
export const STALL_RPM = 450;          // below this with load → engine dies
export const BOG_RPM = 1100;           // below this with load → bog shudder warning
export const CRANK_RPM = 250;          // starter motor spin speed

// Clutch behaviour
// 0 = fully released (engaged), 1 = fully depressed (disengaged)
export const CLUTCH_BITING_START = 0.35;  // pedal release past 65% → grab begins
export const CLUTCH_BITING_END = 0.70;    // pedal release past 30% → fully engaged
export const CLUTCH_SLIP_TORQUE_LIMIT = 280; // Nm max torque through slipping clutch (slips above this)

// Flywheel inertia — higher = RPM changes slower
export const FLYWHEEL_INERTIA = 0.22; // kg·m²

// Engine braking (Nm) when throttle released, gear engaged
export const ENGINE_BRAKING_TORQUE = 75;

// Starter motor torque (Nm) cranking
export const STARTER_TORQUE = 90;

// Reverse lockout — cannot engage reverse above this speed
export const REVERSE_LOCKOUT_SPEED_KMH = 8;

// Per-gear realistic speed windows (km/h) — used for bog/stall detection
// Outside these windows (without clutch) the engine will bog/stall.
export const GEAR_SPEED_RANGES: Record<number, { min: number; max: number }> = {
  [-1]: { min: 0, max: 30 },   // Reverse
  [0]:  { min: 0, max: Infinity }, // Neutral — no constraint
  [1]:  { min: 0, max: 35 },
  [2]:  { min: 8, max: 65 },
  [3]:  { min: 20, max: 105 },
  [4]:  { min: 35, max: 150 },
  [5]:  { min: 55, max: 195 },
  [6]:  { min: 75, max: 260 },
};

// Analog input ramp speeds (units per second)
// Tuned for realistic pedal feel: press is slow & controllable,
// release is faster (you can lift off the pedal quickly).
export const INPUT_RAMP = {
  THROTTLE_UP: 1.6,      // 0 → 1 in ~0.63s (gradual press like real pedal)
  THROTTLE_DOWN: 4.5,    // release faster (lift foot quickly)
  BRAKE_UP: 2.2,         // 0 → 1 in ~0.45s (gradual brake press)
  BRAKE_DOWN: 5.5,       // release brake fast
  CLUTCH_UP: 3.2,        // clutch releases slower (need control)
  CLUTCH_DOWN: 5.0,      // clutch presses faster
};

export interface TrackCheckpoint {
  position: Vector3;
  width: number;
  rotationY: number;
}

// Procedural Spline points to generate our winding track
export const TRACK_POINTS = [
  new Vector3(0, 0, 0),
  new Vector3(0, 0, -100),
  new Vector3(30, 0, -180),
  new Vector3(100, 0, -220),
  new Vector3(180, 0, -220),
  new Vector3(240, 0, -160),
  new Vector3(240, 0, -80),
  new Vector3(170, 0, -30),
  new Vector3(120, 0, 10),
  new Vector3(120, 0, 90),
  new Vector3(180, 0, 150),
  new Vector3(270, 0, 160),
  new Vector3(350, 0, 100),
  new Vector3(350, 0, -20),
  new Vector3(400, 0, -100),
  new Vector3(480, 0, -140),
  new Vector3(560, 0, -100),
  new Vector3(580, 0, 0),
  new Vector3(530, 0, 80),
  new Vector3(450, 0, 160),
  new Vector3(450, 0, 240),
  new Vector3(500, 0, 310),
  new Vector3(580, 0, 310),
  new Vector3(650, 0, 240),
  new Vector3(650, 0, 100),
  new Vector3(720, 0, 20),
  new Vector3(800, 0, 0),
  new Vector3(880, 0, -50),
  new Vector3(950, 0, -120),
  new Vector3(950, 0, -200),
  new Vector3(880, 0, -260),
  new Vector3(760, 0, -260),
  new Vector3(680, 0, -320),
  new Vector3(640, 0, -400),
  new Vector3(680, 0, -480),
  new Vector3(780, 0, -500),
  new Vector3(900, 0, -480),
  new Vector3(1000, 0, -420),
  new Vector3(1050, 0, -320),
  new Vector3(1050, 0, -100),
  new Vector3(1120, 0, 0),
  new Vector3(1200, 0, 30),
  new Vector3(1300, 0, 30),
  new Vector3(1400, 0, -20),
  new Vector3(1450, 0, -100),
  new Vector3(1450, 0, -200),
  new Vector3(1380, 0, -280),
  new Vector3(1280, 0, -320),
  new Vector3(1150, 0, -320),
];

// Physical obstacles located around the track to challenge the driver
export interface ObstacleData {
  id: string;
  position: Vector3;
  type: 'barrel' | 'barrier' | 'cone' | 'container';
  radius: number;
  height: number;
  color: string;
}

export function generateObstacles(): ObstacleData[] {
  const obstacles: ObstacleData[] = [];

  // Place obstacles carefully at sharp curves or sides of the track to challenge steering
  const placements = [
    { p: new Vector3(25, 0, -140), type: 'cone', col: '#ff5500' },
    { p: new Vector3(35, 0, -145), type: 'cone', col: '#ff5500' },
    { p: new Vector3(45, 0, -150), type: 'cone', col: '#ff5500' },

    // Sharp curve 1 barrels
    { p: new Vector3(260, 0, -120), type: 'barrel', col: '#cc1111' },
    { p: new Vector3(255, 0, -100), type: 'barrel', col: '#cc1111' },

    // Middle straight shipping containers
    { p: new Vector3(105, 0, 50), type: 'container', col: '#2244aa' },

    // Chicanes S-turn obstacles
    { p: new Vector3(210, 0, 150), type: 'barrier', col: '#dddddd' },
    { p: new Vector3(320, 0, 130), type: 'barrier', col: '#dddddd' },
    { p: new Vector3(370, 0, 40), type: 'barrel', col: '#ffaa00' },

    // Lake loop barricades
    { p: new Vector3(430, 0, 120), type: 'cone', col: '#ff5500' },
    { p: new Vector3(430, 0, 200), type: 'cone', col: '#ff5500' },
    { p: new Vector3(550, 0, 270), type: 'container', col: '#33aa33' },

    // Long hairpins
    { p: new Vector3(920, 0, -90), type: 'barrel', col: '#cc1111' },
    { p: new Vector3(910, 0, -230), type: 'barrier', col: '#cc1111' },
    { p: new Vector3(720, 0, -290), type: 'barrier', col: '#ffaa00' },

    // Final chicane before exit
    { p: new Vector3(1020, 0, -210), type: 'cone', col: '#ff5500' },
    { p: new Vector3(1080, 0, -50), type: 'barrel', col: '#cc1111' },
    { p: new Vector3(1350, 0, 0), type: 'container', col: '#aa22aa' },
    { p: new Vector3(1420, 0, -150), type: 'barrier', col: '#dddddd' },
  ];

  placements.forEach((pl, idx) => {
    let r = 1.0;
    let h = 1.2;
    // Sizes trimmed down from earlier version — the old barrier/container
    // radii made them feel like solid walls blocking the road. Now they're
    // real obstacles to steer around, not dead-ends.
    if (pl.type === 'cone') { r = 0.5; h = 0.8; }
    else if (pl.type === 'barrier') { r = 1.1; h = 0.9; }
    else if (pl.type === 'container') { r = 2.0; h = 2.6; }

    obstacles.push({
      id: `obs_${idx}`,
      position: pl.p,
      type: pl.type as any,
      radius: r,
      height: h,
      color: pl.col,
    });
  });

  return obstacles;
}

// Checkpoints derived from spline nodes for completion tracking
export function getCheckpoints(): TrackCheckpoint[] {
  const checkpoints: TrackCheckpoint[] = [];
  // Take a selection of points to make active checkpoints
  const checkpointIndices = [5, 10, 18, 26, 34, 42, TRACK_POINTS.length - 1];

  checkpointIndices.forEach((nodeIdx, idx) => {
    const pt = TRACK_POINTS[nodeIdx];
    const nextPt = TRACK_POINTS[nodeIdx === TRACK_POINTS.length - 1 ? nodeIdx - 1 : nodeIdx + 1];

    // Calculate heading direction
    const direction = new Vector3().subVectors(nextPt, pt).normalize();
    const angle = Math.atan2(direction.x, direction.z);

    checkpoints.push({
      position: pt.clone(),
      width: 26,
      rotationY: angle,
    });
  });

  return checkpoints;
}

// ============================================================
// PHYSICS CONFIGURATION — tuned for realistic sports car
// ============================================================
export const PHYSICS = {
  GRAVITY: 9.81,
  MASS: 1400,            // Car weight (kg)
  DRAG: 0.35,            // Aerodynamic drag coefficient
  ROLLING_RESISTANCE: 15.0, // Friction at low speeds (N)
  MAX_STEER: 0.52,       // ~30 degrees max steer angle
  STEER_SPEED: 2.8,      // Radians per second steer speed
  STEER_RETURN: 4.5,     // Speed steering centers back (base)
  STEER_RETURN_SPEED_GAIN: 0.04, // Self-centering strengthens with speed (caster effect)
  BRAKE_FORCE: 16000,    // Foot brake max force (N)
  HANDBRAKE_FORCE: 24000,// Handbrake force (N) — rear only
  ENGINE_TORQUE: 390,    // Max Nm engine output (peak)
  ENGINE_TORQUE_PEAK_RPM: 4500, // RPM at which torque peaks
};

// ============================================================
// REALISTIC ENGINE TORQUE CURVE
// Smooth bell with plateau — better than single sine peak
// Returns 0..1 multiplier on ENGINE_TORQUE
// ============================================================
export function getTorqueMultiplier(rpm: number): number {
  if (rpm <= 0) return 0;
  if (rpm < IDLE_RPM) {
    // Cranking zone — very low torque, ramps up to idle
    return Math.max(0, rpm / IDLE_RPM) * 0.4;
  }
  // Normalised 0..1 across idle..redline
  const x = Math.min(1, (rpm - IDLE_RPM) / (REDLINE_RPM - IDLE_RPM));
  // Bell curve with slight plateau: combines ease-in ramp + Gaussian peak
  const plateau = 0.85 + 0.15 * Math.sin(Math.PI * x); // broad plateau
  const ramp = Math.min(1, x / 0.18);                  // smooth low-end ramp
  return Math.min(1, ramp * plateau);
}

// ============================================================
// CLUTCH ENGAGEMENT MODEL
// pedalPosition: 0 = fully released (engaged), 1 = fully depressed (disengaged)
// Returns 0..1 — fraction of torque that can be transmitted
// 0 at pedal >= CLUTCH_BITING_END (fully depressed side)
// 1 at pedal <= CLUTCH_BITING_START (fully released side)
// Smooth lerp between — this is the actual "biting point" feel.
// ============================================================
export function getClutchEngagement(pedalPosition: number): number {
  // pedalPosition 0 = foot off (engaged), 1 = foot down (disengaged)
  // NOTE: this used to check `>= CLUTCH_BITING_START` first, which (since
  // START < END) made the clutch snap instantly from 0% to 100% engaged
  // the moment the pedal crossed 0.35, instead of biting gradually across
  // the 0.35–0.70 range. That instant full-lock is what caused the engine
  // to stall right as the clutch was released — the wheels got full torque
  // before the engine had any RPM to give. Fixed to bite smoothly.
  if (pedalPosition >= CLUTCH_BITING_END) return 0;             // disengaged
  if (pedalPosition <= CLUTCH_BITING_START) return 1;           // fully engaged
  // Smooth lerp between biting start (just starting to grab) and biting end (fully disengaged)
  const t = (CLUTCH_BITING_END - pedalPosition) / (CLUTCH_BITING_END - CLUTCH_BITING_START);
  // Ease curve for natural feel
  return t * t * (3 - 2 * t); // smoothstep
}

// ============================================================
// Compute engine RPM from wheel speed and gear (locked clutch)
// ============================================================
export function wheelSpeedToEngineRpm(forwardVelocityMs: number, gear: number): number {
  const ratio = GEAR_RATIOS[gear];
  if (ratio === 0) return IDLE_RPM;
  // wheel rotational speed (rad/s) = v / r
  // engine rpm = wheel_rpm * |ratio| * FINAL_DRIVE * 60 / (2π)
  const wheelRadPerSec = Math.abs(forwardVelocityMs) / WHEEL_RADIUS;
  const engineRadPerSec = wheelRadPerSec * Math.abs(ratio) * FINAL_DRIVE;
  return (engineRadPerSec * 60) / (2 * Math.PI);
}

// ============================================================
// Compute wheel-equivalent RPM for a given engine RPM and gear
// (inverse of above — used to compute target wheel speed from engine)
// ============================================================
export function engineRpmToWheelSpeedMs(engineRpm: number, gear: number): number {
  const ratio = GEAR_RATIOS[gear];
  if (ratio === 0) return 0;
  const engineRadPerSec = (engineRpm * 2 * Math.PI) / 60;
  const wheelRadPerSec = engineRadPerSec / (Math.abs(ratio) * FINAL_DRIVE);
  return wheelRadPerSec * WHEEL_RADIUS;
}

// Weather attributes affecting physics
export function getWeatherModifier(weather: WeatherType) {
  switch (weather) {
    case 'RAINY':
      return {
        grip: 0.62,
        drag: 0.40,
        brakeFactor: 0.70,
        weatherEffectColor: '#3a4a66',
        visibility: 90,
        ambientLight: 0.35,
        sunIntensity: 0.35,
      };
    case 'FOGGY':
      return {
        grip: 0.88,
        drag: 0.36,
        brakeFactor: 0.90,
        weatherEffectColor: '#9aa0a8',
        visibility: 35,
        ambientLight: 0.45,
        sunIntensity: 0.30,
      };
    case 'SNOWY':
      return {
        grip: 0.45,           // very slippery
        drag: 0.42,
        brakeFactor: 0.55,    // longer braking distance
        weatherEffectColor: '#c8d2dc',
        visibility: 120,
        ambientLight: 0.55,
        sunIntensity: 0.45,
      };
    case 'NIGHT':
      return {
        grip: 1.0,
        drag: 0.35,
        brakeFactor: 1.0,
        weatherEffectColor: '#050810',
        visibility: 60,       // headlights extend further
        ambientLight: 0.10,
        sunIntensity: 0.05,
      };
    case 'SUNNY':
    default:
      return {
        grip: 1.0,
        drag: 0.35,
        brakeFactor: 1.0,
        weatherEffectColor: '#88aaff',
        visibility: 300,
        ambientLight: 0.6,
        sunIntensity: 1.2,
      };
  }
}

// ============================================================
// NEW: Realistic open-world constants
// ============================================================

// Fuel system — tank holds 60L, consumption depends on RPM/throttle
export const FUEL_TANK_CAPACITY_L = 60;
export const FUEL_CONSUMPTION_RATE = 0.0008;   // L/s baseline idle
export const FUEL_CONSUMPTION_THROTTLE = 0.012; // additional L/s at full throttle
export const FUEL_CONSUMPTION_RPM_FACTOR = 0.00006; // per RPM
export const FUEL_LOW_THRESHOLD = 15;          // % below which warning
export const FUEL_REFUEL_RATE = 8;             // %/s at pump
export const FUEL_REFUEL_RADIUS = 6;           // m to be considered at pump

// Engine temperature
export const ENGINE_TEMP_AMBIENT = 22;         // °C cold start
export const ENGINE_TEMP_OPTIMAL = 90;
export const ENGINE_TEMP_OVERHEAT = 110;
export const ENGINE_TEMP_CRITICAL = 125;
export const ENGINE_TEMP_WARMUP_RATE = 4.5;    // °C/s at idle (warms up)
export const ENGINE_TEMP_LOAD_RATE = 14;       // additional °C/s at full throttle/redline
export const ENGINE_TEMP_COOL_RATE = 8;        // °C/s cooling when engine off / wind
export const ENGINE_TEMP_RADIATOR_FACTOR = 0.4; // speed-based cooling factor

// Pedestrian & NPC tuning
// Trimmed down from the original counts — fewer cars/pedestrians to dodge
// makes the open world feel relaxed to cruise through instead of a
// constant obstacle course.
export const NPC_CAR_COUNT = 16;
export const NPC_CAR_TARGET_SPEED_KMH = 55;
export const NPC_CAR_GAP_DISTANCE = 18;        // m they try to keep from car ahead
export const NPC_SPAWN_RADIUS = 250;
export const NPC_DESPAWN_RADIUS = 350;

export const PEDESTRIAN_COUNT = 22;
export const PEDESTRIAN_SPEED = 1.4;           // m/s walking
export const PEDESTRIAN_HIT_RADIUS = 1.5;      // m
export const PEDESTRIAN_SPAWN_RADIUS = 120;

// Ambient world entities
export const CLOUD_COUNT = 18;
export const BIRD_COUNT = 14;
export const MOUNTAIN_COUNT = 12;
export const LAKE_POSITIONS = [
  { x: -380, z: 380, rx: 90, rz: 60 },
  { x: 1480, z: 380, rx: 110, rz: 80 },
  { x: -200, z: -480, rx: 80, rz: 50 },
];
export const PARK_POSITIONS = [
  { x: 320, z: 180, r: 35 },
  { x: 880, z: 60, r: 28 },
  { x: 1280, z: -40, r: 32 },
];

// Traffic light cycle (s)
export const TRAFFIC_LIGHT_GREEN_TIME = 12;
export const TRAFFIC_LIGHT_YELLOW_TIME = 3;
export const TRAFFIC_LIGHT_RED_TIME = 15;
export const TRAFFIC_LIGHT_DETECTION_RADIUS = 30;

// Day/night cycle (visual only — accelerated)
export const DAY_DURATION_SEC = 240; // 4 minutes per full day cycle

// Fuel station positions
export const FUEL_STATIONS = [
  { position: { x: 200, z: -100 }, rotationY: 0 },
  { position: { x: 700, z: -100 }, rotationY: Math.PI },
  { position: { x: 1000, z: -300 }, rotationY: 0 },
];

// Traffic light positions at "intersections" (every ~6th spline node)
export const TRAFFIC_LIGHT_POSITIONS = [
  { x: 240, z: -160 },
  { x: 580, z: 0 },
  { x: 950, z: -120 },
  { x: 1200, z: 30 },
];

// Speed limit sign positions (km/h)
export const SPEED_LIMIT_SIGNS = [
  { position: { x: 50, z: 0 }, limit: 50, rotationY: 0 },
  { position: { x: 250, z: -180 }, limit: 80, rotationY: Math.PI / 4 },
  { position: { x: 600, z: -50 }, limit: 100, rotationY: 0 },
  { position: { x: 950, z: -200 }, limit: 50, rotationY: Math.PI },
  { position: { x: 1200, z: 30 }, limit: 30, rotationY: -Math.PI / 2 },
  { position: { x: 1450, z: -200 }, limit: 80, rotationY: Math.PI / 2 },
];

// Real-world fuel consumption display (km/L) at current rpm/throttle
export function getInstantFuelEconomy(rpm: number, throttle: number, speedKmh: number): number {
  if (speedKmh < 5) return 0;
  // Rough model: optimal around 2500-3500 rpm
  const rpmPenalty = Math.abs(rpm - 3000) / 5000;
  const throttlePenalty = throttle * 0.5;
  const baseEconomy = 14; // km/L baseline
  return Math.max(2, baseEconomy * (1 - rpmPenalty) * (1 - throttlePenalty) * (speedKmh / 80));
}

// Engine temperature delta per second given inputs
export function getEngineTempDelta(
  currentTemp: number,
  rpm: number,
  throttle: number,
  speedKmh: number,
  isEngineOn: boolean,
  dt: number
): number {
  if (!isEngineOn) {
    // Cool down toward ambient
    return (ENGINE_TEMP_AMBIENT - currentTemp) * 0.05 * dt;
  }
  // Heat from RPM/load
  const rpmFactor = rpm / REDLINE_RPM;
  const heatGain = ENGINE_TEMP_WARMUP_RATE * (0.3 + rpmFactor * 0.7) + throttle * ENGINE_TEMP_LOAD_RATE * rpmFactor;
  // Cooling from radiator (faster at speed) — only effective once warm
  const coolingFactor = 1 + (speedKmh / 80) * ENGINE_TEMP_RADIATOR_FACTOR;
  const heatLoss = (currentTemp > ENGINE_TEMP_OPTIMAL)
    ? (currentTemp - ENGINE_TEMP_OPTIMAL) * 0.4 * coolingFactor
    : 0;
  return (heatGain - heatLoss) * dt;
}

// ============================================================
// NPC AI — simple spline-following with gap-keeping
// ============================================================
export function updateNPCCar(
  npc: { splineProgress: number; direction: 1 | -1; speed: number; position: any; heading: number },
  carAhead: { position: any } | null,
  trafficLight: { state: string; position: any } | null,
  splineCurve: any,
  dt: number
) {
  const targetSpeed = NPC_CAR_TARGET_SPEED_KMH / 3.6;

  // Gap-keeping — slow down if car ahead is close
  let effectiveSpeed = targetSpeed;
  if (carAhead) {
    const distAhead = Math.hypot(
      npc.position.x - carAhead.position.x,
      npc.position.z - carAhead.position.z
    );
    if (distAhead < NPC_CAR_GAP_DISTANCE) {
      effectiveSpeed *= Math.max(0, (distAhead - 4) / NPC_CAR_GAP_DISTANCE);
    }
  }

  // Stop at red light
  if (trafficLight) {
    const distToLight = Math.hypot(
      npc.position.x - trafficLight.position.x,
      npc.position.z - trafficLight.position.z
    );
    if (distToLight < TRAFFIC_LIGHT_DETECTION_RADIUS && distToLight > 5) {
      if (trafficLight.state === 'RED') effectiveSpeed = 0;
      else if (trafficLight.state === 'YELLOW') effectiveSpeed *= 0.4;
    }
  }

  // Smoothly approach target speed
  npc.speed += (effectiveSpeed - npc.speed) * Math.min(1, dt * 2.0);

  // Advance along spline
  const splineLength = splineCurve.getLength();
  const progressDelta = (npc.speed * dt) / splineLength;
  npc.splineProgress += progressDelta * npc.direction;
  if (npc.splineProgress > 1) npc.splineProgress -= 1;
  if (npc.splineProgress < 0) npc.splineProgress += 1;

  // Update position from spline
  const p = new Vector3();
  splineCurve.getPointAt(npc.splineProgress, p);
  npc.position.x = p.x;
  npc.position.z = p.z;

  // Heading — look at next point
  const next = new Vector3();
  const lookAhead = (npc.splineProgress + 0.005 * npc.direction + 1) % 1;
  splineCurve.getPointAt(lookAhead, next);
  const dx = next.x - p.x;
  const dz = next.z - p.z;
  npc.heading = Math.atan2(dx, dz);
}
