// ============================================================
// textures.ts — Procedural canvas-based textures for the
// realistic open-world simulator. All textures are generated
// at runtime from <canvas> elements, so no asset files needed.
// ============================================================
import * as THREE from 'three';

// ------------------------------------------------------------
// ASPHALT — neutral gray base + visible stone speckle + subtle cracks
// (Lighter than before to avoid looking like a "black wall")
// ------------------------------------------------------------
export function makeAsphaltTexture(repeat = 30, withLanes = false): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d')!;

  // Base neutral gray asphalt (lighter than before)
  ctx.fillStyle = '#3a3a40';
  ctx.fillRect(0, 0, 512, 512);

  // Speckle noise (visible stones — varied colors)
  const img = ctx.getImageData(0, 0, 512, 512);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 36;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);

  // Larger aggregates (lighter specks for texture)
  for (let i = 0; i < 220; i++) {
    const shade = 60 + Math.random() * 80;
    ctx.fillStyle = `rgba(${shade},${shade},${shade + 6},0.6)`;
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 512, 0.8 + Math.random() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle cracks (thinner, fewer, more transparent)
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = Math.random() * 512;
    ctx.moveTo(x, y);
    for (let s = 0; s < 4; s++) {
      x += (Math.random() - 0.5) * 60;
      y += (Math.random() - 0.5) * 60;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Optional lane markings
  if (withLanes) {
    ctx.fillStyle = '#f3f3e8';
    ctx.fillRect(20, 0, 6, 512);
    ctx.fillRect(486, 0, 6, 512);
    for (let y = 0; y < 512; y += 64) {
      ctx.fillRect(250, y, 12, 36);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------
// GRASS — vibrant green with noise + darker patches
// ------------------------------------------------------------
export function makeGrassTexture(repeat = 32, snowy = false): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d')!;

  // Vibrant grass base
  ctx.fillStyle = snowy ? '#e8eef2' : '#3a6a25';
  ctx.fillRect(0, 0, 512, 512);

  // Per-pixel noise for grass blade variation
  const img = ctx.getImageData(0, 0, 512, 512);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    if (snowy) {
      const n = (Math.random() - 0.5) * 14;
      d[i] = Math.max(0, Math.min(255, d[i] + n));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
    } else {
      const n = (Math.random() - 0.5) * 35;
      d[i] = Math.max(0, Math.min(255, d[i] + n * 0.5));
      d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
      d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.2));
    }
  }
  ctx.putImageData(img, 0, 0);

  // Random darker patches (variation)
  ctx.fillStyle = snowy ? 'rgba(200,210,220,0.5)' : 'rgba(30,55,18,0.4)';
  for (let i = 0; i < 18; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 15 + Math.random() * 45;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // Lighter highlights (sun-lit blades)
  ctx.fillStyle = snowy ? 'rgba(255,255,255,0.4)' : 'rgba(120,180,80,0.3)';
  for (let i = 0; i < 12; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 8 + Math.random() * 30;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------
// BUILDING FACADE — better window grid, lit windows at night
// Window count scales with building size for proper look.
// ------------------------------------------------------------
export function makeBuildingTexture(baseColor: string, floors: number, windowsPerFloor: number, lit = false): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d')!;

  // Base wall color
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 256, 256);

  // Subtle noise for surface variation
  const img = ctx.getImageData(0, 0, 256, 256);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 18;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);

  // Vertical concrete pillars (subtle darker stripes for realism)
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let i = 0; i < 256; i += 64) {
    ctx.fillRect(i, 0, 6, 256);
  }
  // Horizontal floor slabs
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  const slabH = 256 / Math.max(1, floors);
  for (let f = 0; f <= floors; f++) {
    ctx.fillRect(0, Math.floor(f * slabH) - 2, 256, 3);
  }

  // Window grid
  const margin = 10;
  const usableW = 256 - margin * 2;
  const usableH = 256 - margin * 2;
  const winW = usableW / windowsPerFloor * 0.7;
  const winH = usableH / floors * 0.7;
  const stepX = usableW / windowsPerFloor;
  const stepY = usableH / floors;

  for (let f = 0; f < floors; f++) {
    for (let w = 0; w < windowsPerFloor; w++) {
      const x = margin + w * stepX + (stepX - winW) / 2;
      const y = margin + f * stepY + (stepY - winH) / 2;
      // Window frame (darker border)
      ctx.fillStyle = '#0d0d12';
      ctx.fillRect(x - 1.5, y - 1.5, winW + 3, winH + 3);
      // Glass — randomly lit at night
      const isLit = lit && Math.random() < 0.6;
      if (isLit) {
        const grad = ctx.createLinearGradient(x, y, x, y + winH);
        grad.addColorStop(0, '#fff5b0');
        grad.addColorStop(0.6, '#f4cf5a');
        grad.addColorStop(1, '#c8a040');
        ctx.fillStyle = grad;
      } else {
        // Reflective glass — slight blue tint
        const grad = ctx.createLinearGradient(x, y, x, y + winH);
        grad.addColorStop(0, '#3a4a55');
        grad.addColorStop(1, '#1a2530');
        ctx.fillStyle = grad;
      }
      ctx.fillRect(x, y, winW, winH);
      // Window reflection highlight (top stripe)
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(x, y, winW, winH * 0.28);
      // Window cross divider (thin)
      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      ctx.fillRect(x + winW / 2 - 0.5, y, 1, winH);
      ctx.fillRect(x, y + winH / 2 - 0.5, winW, 1);
    }
  }

  // Ground floor darker (commercial/lobby look)
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.fillRect(0, 0, 256, 18);

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------
// SKY GRADIENT — vertical gradient as background texture
// ------------------------------------------------------------
export function makeSkyTexture(topColor: string, bottomColor: string): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 32; c.height = 512;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, topColor);
  grad.addColorStop(0.55, bottomColor);
  grad.addColorStop(1, bottomColor);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------
// CONCRETE / SIDEWALK texture (for fuel station pads & curbs)
// ------------------------------------------------------------
export function makeConcreteTexture(repeat = 4): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#9a9a9a';
  ctx.fillRect(0, 0, 256, 256);
  const img = ctx.getImageData(0, 0, 256, 256);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 24;
    d[i] = Math.max(0, Math.min(255, d[i] + n));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n));
  }
  ctx.putImageData(img, 0, 0);
  // Expansion joints
  ctx.strokeStyle = 'rgba(40,40,40,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 256); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(256, i); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------
// WATER texture (for lakes)
// ------------------------------------------------------------
export function makeWaterTexture(repeat = 6): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d')!;
  // Base water color (deeper blue)
  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, '#1f5a7a');
  grad.addColorStop(1, '#2d6b8c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  // Ripple lines (lighter)
  ctx.strokeStyle = 'rgba(160,210,240,0.45)';
  ctx.lineWidth = 1;
  for (let y = 0; y < 256; y += 8) {
    ctx.beginPath();
    for (let x = 0; x < 256; x += 4) {
      const yy = y + Math.sin((x + y) * 0.05) * 2.5;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // Sparkle highlights
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  for (let i = 0; i < 25; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, 0.8, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.needsUpdate = true;
  return tex;
}

// ------------------------------------------------------------
// SAND / DIRT texture (for off-road patches)
// ------------------------------------------------------------
export function makeDirtTexture(repeat = 12): THREE.Texture {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#7b5a35';
  ctx.fillRect(0, 0, 256, 256);
  const img = ctx.getImageData(0, 0, 256, 256);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 32;
    d[i] = Math.max(0, Math.min(255, d[i] + n * 0.8));
    d[i + 1] = Math.max(0, Math.min(255, d[i + 1] + n * 0.6));
    d[i + 2] = Math.max(0, Math.min(255, d[i + 2] + n * 0.3));
  }
  ctx.putImageData(img, 0, 0);
  // Pebbles
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(60,40,20,${0.3 + Math.random() * 0.4})`;
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 2, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.needsUpdate = true;
  return tex;
}
