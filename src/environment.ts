// ============================================================
// environment.ts — Procedural world generator for the
// realistic open-world simulator. Generates buildings, trees,
// street lamps, road signs, NPCs, pedestrians, birds, clouds,
// mountains, lakes, parks, fuel stations, and traffic lights
// around the track spline.
// ============================================================
import * as THREE from 'three';
import {
  BuildingData,
  TreeData,
  StreetLampData,
  RoadSignData,
  BirdData,
  NPCCar,
  Pedestrian,
  CloudData,
  MountainData,
  LakeData,
  ParkData,
} from './types';
import {
  TRACK_POINTS, FUEL_STATIONS, TRAFFIC_LIGHT_POSITIONS, SPEED_LIMIT_SIGNS,
  LAKE_POSITIONS, PARK_POSITIONS,
} from './physics';
import { distanceToRoad } from './road';

// ============================================================
// BUILDINGS — placed off-road in clusters (mini city + suburb)
// ============================================================
export function generateBuildings(): BuildingData[] {
  const buildings: BuildingData[] = [];
  const palette = [0x8a8d91, 0xa9a9b3, 0x6c707a, 0xb0a995, 0x7a8a9c, 0xc8b89a, 0x556b7a];

  // City cluster near midpoint of track
  const cityCenter = { x: 580, z: -80 };
  for (let i = 0; i < 70; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 40 + Math.random() * 110;
    const x = cityCenter.x + Math.cos(angle) * radius;
    const z = cityCenter.z + Math.sin(angle) * radius;
    // Avoid placing on track
    if (isOnTrack(x, z, 18)) continue;
    const type: BuildingData['type'] = Math.random() < 0.3 ? 'tower' : Math.random() < 0.5 ? 'office' : Math.random() < 0.5 ? 'shop' : 'house';
    const heightMap = { tower: 24 + Math.random() * 28, office: 12 + Math.random() * 12, shop: 5 + Math.random() * 3, house: 4 + Math.random() * 2 };
    buildings.push({
      position: { x, z },
      width: 6 + Math.random() * 10,
      depth: 6 + Math.random() * 10,
      height: heightMap[type],
      color: palette[Math.floor(Math.random() * palette.length)],
      hasWindows: type !== 'house',
      type,
    });
  }

  // Suburb cluster near start
  const suburbCenter = { x: 100, z: -50 };
  for (let i = 0; i < 40; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 25 + Math.random() * 70;
    const x = suburbCenter.x + Math.cos(angle) * radius;
    const z = suburbCenter.z + Math.sin(angle) * radius;
    if (isOnTrack(x, z, 18)) continue;
    buildings.push({
      position: { x, z },
      width: 5 + Math.random() * 4,
      depth: 5 + Math.random() * 4,
      height: 3.5 + Math.random() * 2.5,
      color: [0xb0a995, 0xc8b89a, 0xa9a9b3, 0x9c8a7a][Math.floor(Math.random() * 4)],
      hasWindows: true,
      type: 'house',
    });
  }

  // Industrial block near end
  const industrialCenter = { x: 1100, z: -150 };
  for (let i = 0; i < 28; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 30 + Math.random() * 70;
    const x = industrialCenter.x + Math.cos(angle) * radius;
    const z = industrialCenter.z + Math.sin(angle) * radius;
    if (isOnTrack(x, z, 18)) continue;
    buildings.push({
      position: { x, z },
      width: 10 + Math.random() * 10,
      depth: 10 + Math.random() * 10,
      height: 6 + Math.random() * 8,
      color: 0x6c707a,
      hasWindows: false,
      type: 'shop',
    });
  }

  // Downtown skyline (taller towers, far cluster)
  const downtown = { x: 1400, z: 200 };
  for (let i = 0; i < 22; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 40 + Math.random() * 90;
    const x = downtown.x + Math.cos(angle) * radius;
    const z = downtown.z + Math.sin(angle) * radius;
    if (isOnTrack(x, z, 18)) continue;
    buildings.push({
      position: { x, z },
      width: 8 + Math.random() * 8,
      depth: 8 + Math.random() * 8,
      height: 30 + Math.random() * 40,
      color: palette[Math.floor(Math.random() * palette.length)],
      hasWindows: true,
      type: 'tower',
    });
  }

  return buildings;
}

// ============================================================
// TREES — placed along track sides & forest patches
// ============================================================
export function generateTrees(): TreeData[] {
  const trees: TreeData[] = [];
  // Forest patches
  const patches = [
    { x: 300, z: 100, count: 60 },
    { x: 800, z: 80, count: 70 },
    { x: 1300, z: -200, count: 50 },
    { x: 200, z: -350, count: 60 },
    { x: 700, z: -400, count: 45 },
    { x: -200, z: 100, count: 50 },
    { x: 1500, z: -400, count: 40 },
  ];
  patches.forEach(patch => {
    for (let i = 0; i < patch.count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 5 + Math.random() * 40;
      const x = patch.x + Math.cos(angle) * radius;
      const z = patch.z + Math.sin(angle) * radius;
      if (isOnTrack(x, z, 16)) continue;
      const types: TreeData['type'][] = ['pine', 'oak', 'palm'];
      trees.push({
        position: { x, z },
        scale: 0.7 + Math.random() * 0.8,
        type: types[Math.floor(Math.random() * types.length)],
      });
    }
  });
  // Roadside trees
  TRACK_POINTS.forEach((pt, idx) => {
    if (idx % 3 !== 0) return;
    const next = TRACK_POINTS[(idx + 1) % TRACK_POINTS.length];
    const dx = next.x - pt.x;
    const dz = next.z - pt.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return;
    const nx = -dz / len; // normal
    const nz = dx / len;
    for (const side of [-1, 1]) {
      const offset = 18 + Math.random() * 4;
      trees.push({
        position: { x: pt.x + nx * offset * side, z: pt.z + nz * offset * side },
        scale: 0.6 + Math.random() * 0.6,
        type: Math.random() < 0.5 ? 'oak' : 'pine',
      });
    }
  });
  return trees;
}

// ============================================================
// STREET LAMPS — placed along track every N nodes
// ============================================================
export function generateStreetLamps(): StreetLampData[] {
  const lamps: StreetLampData[] = [];
  TRACK_POINTS.forEach((pt, idx) => {
    if (idx % 2 !== 0) return;
    const next = TRACK_POINTS[(idx + 1) % TRACK_POINTS.length];
    const dx = next.x - pt.x;
    const dz = next.z - pt.z;
    const len = Math.hypot(dx, dz);
    if (len < 0.01) return;
    const nx = -dz / len;
    const nz = dx / len;
    const angle = Math.atan2(dx, dz);
    for (const side of [-1, 1]) {
      const offset = 15;
      lamps.push({
        position: { x: pt.x + nx * offset * side, z: pt.z + nz * offset * side },
        rotationY: angle + (side === 1 ? 0 : Math.PI),
      });
    }
  });
  return lamps;
}

// ============================================================
// ROAD SIGNS — speed limit / stop / yield / curve
// ============================================================
export function generateRoadSigns(): RoadSignData[] {
  const signs: RoadSignData[] = [];
  // Place speed limit signs near defined positions, rotated to face the road
  SPEED_LIMIT_SIGNS.forEach(s => {
    // pick sign type based on limit
    let type: RoadSignData['type'] = 'speedLimit50';
    if (s.limit <= 30) type = 'speedLimit30';
    else if (s.limit <= 50) type = 'speedLimit50';
    else if (s.limit <= 80) type = 'speedLimit80';
    else type = 'speedLimit100';

    // Offset slightly off the road so the sign is on the side
    const next = TRACK_POINTS[0];
    const dx = next.x - s.position.x;
    const dz = next.z - s.position.z;
    const len = Math.hypot(dx, dz) || 1;
    signs.push({
      position: { x: s.position.x + (-dz / len) * 16, z: s.position.z + (dx / len) * 16 },
      rotationY: s.rotationY,
      type,
    });
  });

  // Add a STOP sign near the start
  signs.push({
    position: { x: 8, z: -8 },
    rotationY: 0,
    type: 'stop',
  });
  // Add a YIELD near a merge
  signs.push({
    position: { x: 240, z: -80 },
    rotationY: Math.PI / 4,
    type: 'yield',
  });
  // Curve ahead at sharp bend
  signs.push({
    position: { x: 100, z: -220 },
    rotationY: Math.PI / 3,
    type: 'curveAhead',
  });

  return signs;
}

// ============================================================
// NPC CARS — spawn at random spline positions, going both ways
// ============================================================
export function spawnNPCCars(splineCurve: THREE.CatmullRomCurve3, count: number): NPCCar[] {
  const npcs: NPCCar[] = [];
  const colors = [0x3b82f6, 0xef4444, 0xf59e0b, 0x10b981, 0x8b5cf6, 0xec4899, 0x06b6d4, 0x6b7280, 0x1f2937, 0xfef3c7];
  const bodyTypes: NPCCar['bodyType'][] = ['sedan', 'suv', 'hatch', 'truck'];

  for (let i = 0; i < count; i++) {
    const progress = i / count;
    const direction: 1 | -1 = Math.random() < 0.5 ? 1 : -1;
    const p = new THREE.Vector3();
    splineCurve.getPointAt(progress, p);
    npcs.push({
      id: `npc_${i}`,
      position: { x: p.x, y: 0.4, z: p.z },
      heading: 0,
      speed: 10 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      splineProgress: progress,
      direction,
      bodyType: bodyTypes[Math.floor(Math.random() * bodyTypes.length)],
      isAlive: true,
    });
  }
  return npcs;
}

// ============================================================
// PEDESTRIANS — spawn near buildings & crosswalks
// ============================================================
export function spawnPedestrians(count: number): Pedestrian[] {
  const peds: Pedestrian[] = [];
  const colors = [0xfde68a, 0xfca5a5, 0xbfdbfe, 0xbbf7d0, 0xfbcfe8, 0xe9d5ff, 0xfed7aa];
  // Spawn near building clusters and roadsides
  const spawnPoints = [
    { x: 100, z: -50 },
    { x: 580, z: -80 },
    { x: 1100, z: -150 },
    { x: 250, z: -180 },
    { x: 950, z: -200 },
    { x: 1450, z: -200 },
  ];
  for (let i = 0; i < count; i++) {
    const sp = spawnPoints[i % spawnPoints.length];
    const angle = Math.random() * Math.PI * 2;
    const radius = 5 + Math.random() * 25;
    peds.push({
      id: `ped_${i}`,
      position: { x: sp.x + Math.cos(angle) * radius, y: 0, z: sp.z + Math.sin(angle) * radius },
      heading: Math.random() * Math.PI * 2,
      speed: 1.0 + Math.random() * 0.8,
      walkPhase: Math.random() * Math.PI * 2,
      isAlive: true,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }
  return peds;
}

// ============================================================
// BIRDS — ambient flying birds
// ============================================================
export function spawnBirds(count: number): BirdData[] {
  const birds: BirdData[] = [];
  for (let i = 0; i < count; i++) {
    birds.push({
      position: {
        x: (Math.random() - 0.5) * 800,
        y: 30 + Math.random() * 20,
        z: (Math.random() - 0.5) * 600,
      },
      velocity: {
        x: (Math.random() - 0.5) * 6,
        y: 0,
        z: (Math.random() - 0.5) * 6,
      },
      wingPhase: Math.random() * Math.PI * 2,
    });
  }
  return birds;
}

// Extra clearance so props never clip the road surface, bends included.
function isOnTrack(x: number, z: number, threshold: number): boolean {
  return distanceToRoad(x, z) < threshold + 6;
}

// ============================================================
// Helper — get nearest speed limit for given car position
// ============================================================
export function getNearestSpeedLimit(carX: number, carZ: number): number {
  let nearest = 50;
  let minDist = Infinity;
  SPEED_LIMIT_SIGNS.forEach(s => {
    const d = Math.hypot(s.position.x - carX, s.position.z - carZ);
    if (d < minDist) {
      minDist = d;
      nearest = s.limit;
    }
  });
  return nearest;
}

// ============================================================
// Helper — get nearest traffic light states for car position
// ============================================================
export function getNearestTrafficLight(carX: number, carZ: number): { position: { x: number; z: number }; index: number } | null {
  let nearest: { position: { x: number; z: number }; index: number } | null = null;
  let minDist = Infinity;
  TRAFFIC_LIGHT_POSITIONS.forEach((tl, idx) => {
    const d = Math.hypot(tl.x - carX, tl.z - carZ);
    if (d < minDist) {
      minDist = d;
      nearest = { position: { x: tl.x, z: tl.z }, index: idx };
    }
  });
  return nearest;
}

// ============================================================
// Helper — check if player is near a fuel station
// ============================================================
export function getNearestFuelStation(carX: number, carZ: number): { position: { x: number; z: number }; rotationY: number; distance: number } | null {
  let nearest: { position: { x: number; z: number }; rotationY: number; distance: number } | null = null;
  let minDist = Infinity;
  FUEL_STATIONS.forEach(fs => {
    const d = Math.hypot(fs.position.x - carX, fs.position.z - carZ);
    if (d < minDist) {
      minDist = d;
      nearest = { position: fs.position, rotationY: fs.rotationY, distance: d };
    }
  });
  return nearest;
}

// ============================================================
// CLOUDS — slow drifting volumetric puffs in the sky
// ============================================================
export function generateClouds(count: number): CloudData[] {
  const clouds: CloudData[] = [];
  for (let i = 0; i < count; i++) {
    clouds.push({
      position: {
        x: (Math.random() - 0.5) * 2400,
        y: 120 + Math.random() * 80,
        z: (Math.random() - 0.5) * 2000,
      },
      scale: 18 + Math.random() * 30,
      velocity: {
        x: 0.6 + Math.random() * 1.4,
        z: (Math.random() - 0.5) * 0.4,
      },
    });
  }
  return clouds;
}

// ============================================================
// MOUNTAINS — distant backdrop ring of tall peaks
// ============================================================
export function generateMountains(count: number): MountainData[] {
  const mountains: MountainData[] = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.2;
    const radius = 1300 + Math.random() * 400;
    mountains.push({
      position: {
        x: 600 + Math.cos(angle) * radius,
        z: -150 + Math.sin(angle) * radius,
      },
      height: 80 + Math.random() * 120,
      radius: 110 + Math.random() * 90,
      hasSnowCap: Math.random() < 0.6,
    });
  }
  return mountains;
}

// ============================================================
// LAKES — flat reflective water bodies
// ============================================================
export function getLakes(): LakeData[] {
  return LAKE_POSITIONS.map(l => ({ position: { x: l.x, z: l.z }, rx: l.rx, rz: l.rz }));
}

// ============================================================
// PARKS — grass clearings with extra trees (decorative)
// ============================================================
export function getParks(): ParkData[] {
  return PARK_POSITIONS.map(p => ({ position: { x: p.x, z: p.z }, radius: p.r }));
}
