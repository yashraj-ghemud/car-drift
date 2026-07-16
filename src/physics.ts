import { Vector3 } from 'three';
import { CarState, WeatherType } from './types';

// Transmission gear ratios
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
export const IDLE_RPM = 1000;
export const REDLINE_RPM = 8000;
export const MAX_RPM = 8500;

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
    if (pl.type === 'cone') { r = 0.5; h = 0.8; }
    else if (pl.type === 'barrier') { r = 1.8; h = 1.0; }
    else if (pl.type === 'container') { r = 3.5; h = 3.0; }
    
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

// Physics configuration constants
export const PHYSICS = {
  GRAVITY: 9.81,
  MASS: 1400,          // Car weight (kg)
  DRAG: 0.35,          // Aerodynamic drag
  ROLLING_RESISTANCE: 15.0, // Friction at low speeds
  MAX_STEER: 0.52,     // ~30 degrees max steer angle
  STEER_SPEED: 2.8,    // Radians per second steer speed
  STEER_RETURN: 4.5,   // Speed steering centers back
  BRAKE_FORCE: 16000,  // Handbrake & standard brake strength
  ENGINE_TORQUE: 390,  // Max Nm engine output
};

// Weather attributes affecting physics
export function getWeatherModifier(weather: WeatherType) {
  switch (weather) {
    case 'RAINY':
      return {
        grip: 0.62,
        drag: 0.40,
        brakeFactor: 0.70,
        weatherEffectColor: '#445588',
        visibility: 90,
      };
    case 'FOGGY':
      return {
        grip: 0.88,
        drag: 0.36,
        brakeFactor: 0.90,
        weatherEffectColor: '#666666',
        visibility: 35,
      };
    case 'SUNNY':
    default:
      return {
        grip: 1.0,
        drag: 0.35,
        brakeFactor: 1.0,
        weatherEffectColor: '#88aaff',
        visibility: 300,
      };
  }
}
