export type WeatherType = 'SUNNY' | 'RAINY' | 'FOGGY' | 'SNOWY' | 'NIGHT';

export type TimeOfDay = 'DAWN' | 'DAY' | 'DUSK' | 'NIGHT';

export interface CarState {
  isEngineOn: boolean;
  speedKmh: number;
  rpm: number;
  gear: number; // -1 = Reverse, 0 = Neutral, 1-6 = Gears
  clutchPressed: boolean;
  /** Analog clutch pedal position 0 (fully released) → 1 (fully depressed). */
  clutchPosition: number;
  /** Analog throttle input 0..1 (after ramp smoothing). */
  throttleInput: number;
  /** Analog brake input 0..1 (after ramp smoothing). */
  brakeInput: number;
  handbrakeActive: boolean;
  steeringAngle: number; // current front wheel steer angle in radians
  damage: number; // 0 to 100%
  isDrifting: boolean;
  isStalled: boolean;
  /** Engine is bogging (lugging at low RPM under load) — shudder warning. */
  isBogging: boolean;
  /** Gear grinding — tried to shift without clutch in manual mode. */
  isGrinding: boolean;
  /** Engine is cranking (starter motor running). */
  isCranking: boolean;

  // ============================================================
  // NEW: Realistic open-world vehicle systems
  // ============================================================
  /** Fuel level 0..100 (percentage). */
  fuel: number;
  /** Engine coolant temperature in °C (cold ~20, optimal ~90, overheat >110). */
  engineTemp: number;
  /** Headlights on/off. */
  headlightsOn: boolean;
  /** High-beam on/off (only meaningful when headlightsOn). */
  highBeamOn: boolean;
  /** Turn signal state: 'OFF' | 'LEFT' | 'RIGHT' | 'HAZARD'. */
  turnSignal: 'OFF' | 'LEFT' | 'RIGHT' | 'HAZARD';
  /** Seatbelt buckled. */
  seatbeltOn: boolean;
  /** Driver door closed. */
  doorClosed: boolean;
  /** Horn pressed. */
  hornActive: boolean;
  /** Wipers on/off (only meaningful in rain). */
  wipersOn: boolean;
  /** ABS active (anti-lock brakes pulsing). */
  absActive: boolean;
  /** TCS active (traction control cutting power). */
  tcsActive: boolean;
  /** Reverse lights on (when in R gear). */
  reverseLightsOn: boolean;
  /** Total distance traveled in km. */
  odometer: number;
  /** Current trip distance in km. */
  tripMeter: number;
  /** Engine overheating flag. */
  isOverheating: boolean;
  /** Low fuel warning flag. */
  isLowFuel: boolean;
  /** Door open warning flag. */
  isDoorOpen: boolean;
  /** Seatbelt warning flag. */
  isSeatbeltOff: boolean;
  /** Speed-limit-exceeded warning flag. */
  isSpeeding: boolean;
  /** Current speed limit (km/h) read from nearest sign. */
  currentSpeedLimit: number;
  /** Handbrake engaged indicator (separate from active state). */
  handbrakeEngaged: boolean;
}

export interface GameStats {
  timer: number;
  bestTime: number | null;
  checkpointIdx: number;
  totalCheckpoints: number;
  isFinished: boolean;
  isStarted: boolean;
  showTutorial: boolean;
  weather: WeatherType;
  cameraView: 'CHASE' | 'COCKPIT' | 'BUMPER' | 'DRONE';
  clutchInputActive: boolean; // whether manual clutch is required or automated
  /** Time of day selection (affects lighting & traffic). */
  timeOfDay: TimeOfDay;
  /** NPC traffic enabled (real-world traffic). */
  npcTrafficEnabled: boolean;
  /** Pedestrians enabled (real-world people). */
  pedestriansEnabled: boolean;
  /** Number of pedestrians hit (safety score). */
  pedestriansHit: number;
  /** Number of NPC collisions. */
  npcCollisions: number;
  /** Number of traffic lights run (red-light violations). */
  redLightsRun: number;
  /** Player name (for HUD). */
  playerName: string;
}

export interface TrackPoint {
  x: number;
  z: number;
  width: number;
}

// ============================================================
// NEW: Traffic light & NPC types
// ============================================================
export interface TrafficLightState {
  position: { x: number; z: number };
  state: 'RED' | 'YELLOW' | 'GREEN';
  /** Time until next state change (seconds). */
  timer: number;
}

export interface NPCCar {
  id: string;
  position: { x: number; y: number; z: number };
  heading: number; // radians
  speed: number; // m/s
  color: number;
  /** Track progress 0..1 along the spline. */
  splineProgress: number;
  /** Direction +1 forward or -1 backward. */
  direction: 1 | -1;
  bodyType: 'sedan' | 'suv' | 'hatch' | 'truck';
  isAlive: boolean;
}

export interface Pedestrian {
  id: string;
  position: { x: number; y: number; z: number };
  heading: number;
  speed: number;
  walkPhase: number;
  isAlive: boolean;
  color: number;
}

export interface BuildingData {
  position: { x: number; z: number };
  width: number;
  depth: number;
  height: number;
  color: number;
  hasWindows: boolean;
  type: 'office' | 'house' | 'shop' | 'tower';
}

export interface TreeData {
  position: { x: number; z: number };
  scale: number;
  type: 'pine' | 'oak' | 'palm';
}

export interface StreetLampData {
  position: { x: number; z: number };
  rotationY: number;
}

export interface RoadSignData {
  position: { x: number; z: number };
  rotationY: number;
  type: 'speedLimit30' | 'speedLimit50' | 'speedLimit80' | 'speedLimit100' | 'stop' | 'yield' | 'noEntry' | 'curveAhead';
}

export interface BirdData {
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  wingPhase: number;
}

export interface FuelStationData {
  position: { x: number; z: number };
  rotationY: number;
  isPlayerNear: boolean;
}

export interface CloudData {
  position: { x: number; y: number; z: number };
  scale: number;
  /** Drift velocity. */
  velocity: { x: number; z: number };
}

export interface MountainData {
  position: { x: number; z: number };
  height: number;
  radius: number;
  /** Snow cap on peak. */
  hasSnowCap: boolean;
}

export interface LakeData {
  position: { x: number; z: number };
  rx: number; // x-radius
  rz: number; // z-radius
}

export interface ParkData {
  position: { x: number; z: number };
  radius: number;
}
