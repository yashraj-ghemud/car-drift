import * as THREE from 'three';
import { TRACK_POINTS } from './physics';

export const ROAD_HALF_WIDTH = 14;

export const trackCurve = new THREE.CatmullRomCurve3(TRACK_POINTS, true);

// Points along the road as it is really drawn, bends included.
const samples = trackCurve.getSpacedPoints(900);

export function distanceToRoad(x: number, z: number): number {
  let best = Infinity;
  for (const p of samples) {
    const d = (p.x - x) ** 2 + (p.z - z) ** 2;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

/**
 * A strip that follows the track and always lies flat. ExtrudeGeometry is no use here: its
 * Frenet frames roll the profile, which stood the road up on its edge.
 * `from` and `to` are [offset from the centre line, height]. One texture repeat covers `tile` metres.
 */
export function roadStrip(from: [number, number], to: [number, number], tile = ROAD_HALF_WIDTH * 2): THREE.BufferGeometry {
  const steps = 1200;
  const length = trackCurve.getLength();
  const positions: number[] = [];
  const uvs: number[] = [];
  const index: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = trackCurve.getPointAt(t % 1);
    const dir = trackCurve.getTangentAt(t % 1);
    const flat = Math.hypot(dir.x, dir.z) || 1;
    const sideX = dir.z / flat;
    const sideZ = -dir.x / flat;
    [from, to].forEach(([offset, height], side) => {
      positions.push(p.x + sideX * offset, height, p.z + sideZ * offset);
      uvs.push(side, (t * length) / tile);
    });
    if (i < steps) {
      const a = i * 2;
      index.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(index);
  geometry.computeVertexNormals();
  return geometry;
}
