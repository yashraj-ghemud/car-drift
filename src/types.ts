export type WeatherType = 'SUNNY' | 'RAINY' | 'FOGGY';

export interface CarState {
  isEngineOn: boolean;
  speedKmh: number;
  rpm: number;
  gear: number; // -1 = Reverse, 0 = Neutral, 1-6 = Gears
  clutchPressed: boolean;
  handbrakeActive: boolean;
  steeringAngle: number; // current front wheel steer angle in radians
  damage: number; // 0 to 100%
  isDrifting: boolean;
  isStalled: boolean;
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
  cameraView: 'CHASE' | 'COCKPIT' | 'BUMPER';
  clutchInputActive: boolean; // whether manual clutch is required or automated
}

export interface TrackPoint {
  x: number;
  z: number;
  width: number;
}
