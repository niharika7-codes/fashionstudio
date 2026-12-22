import * as THREE from 'three';

function createSeededRandom(seed = 42) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function configureTexture(canvas, repeatX = 1, repeatY = 1, isColor = true) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  return tex;
}

/**
 * Calacatta pearl-white marble with soft taupe-gold veins and tile seams.
 */
export function createMarbleTextures() {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d');

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rctx = roughCanvas.getContext('2d');

  const rand = createSeededRandom(108);

  // Warm pearl-cream base
  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  baseGrad.addColorStop(0, '#f8f4ee');
  baseGrad.addColorStop(0.5, '#f2ece3');
  baseGrad.addColorStop(1, '#faf6f0');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  rctx.fillStyle = '#262626'; // glossy marble (~0.15 roughness)
  rctx.fillRect(0, 0, size, size);

  // Subtle mineral clouds
  for (let i = 0; i < 45; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 60 + rand() * 190;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, rad);
    const warm = rand() > 0.4;
    grad.addColorStop(0, warm ? 'rgba(218, 203, 182, 0.14)' : 'rgba(255, 252, 247, 0.22)');
    grad.addColorStop(1, 'rgba(242, 236, 227, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flowing marble veins
  const drawVein = (startX, startY, angle, thickness, color, alpha, steps = 85) => {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = alpha;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    rctx.save();
    rctx.strokeStyle = '#606060';
    rctx.globalAlpha = alpha * 0.65;
    rctx.lineCap = 'round';

    let x = startX;
    let y = startY;
    let a = angle;

    for (let i = 0; i < steps; i++) {
      const nx = x + Math.cos(a) * (10 + rand() * 14);
      const ny = y + Math.sin(a) * (10 + rand() * 14);
      const w = thickness * (0.4 + Math.abs(Math.sin(i * 0.12)) * 0.9);
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      rctx.lineWidth = w * 1.2;
      rctx.beginPath();
      rctx.moveTo(x, y);
      rctx.lineTo(nx, ny);
      rctx.stroke();

      if (rand() > 0.92 && thickness > 1.4) {
        drawVein(nx, ny, a + (rand() - 0.5) * 1.1, thickness * 0.45, color, alpha * 0.7, 22);
      }

      a += (rand() - 0.5) * 0.34;
      x = nx;
      y = ny;
    }
    ctx.restore();
    rctx.restore();
  };

  for (let i = 0; i < 16; i++) {
    const startX = rand() * size;
    const startY = rand() * size;
    const angle = 0.35 + (rand() - 0.5) * 0.6;
    drawVein(startX, startY, angle, 2.0 + rand() * 3.5, '#c6b49d', 0.28 + rand() * 0.22);
  }
  // Fine champagne-gold accent veins
  for (let i = 0; i < 10; i++) {
    drawVein(rand() * size, rand() * size, 0.4 + (rand() - 0.5) * 0.7, 1.0 + rand() * 1.4, '#c7a465', 0.28 + rand() * 0.18, 60);
  }

  // Subtle tile grout lines (2x2 large luxury slabs)
  ctx.strokeStyle = 'rgba(180, 165, 145, 0.35)';
  ctx.lineWidth = 3;
  rctx.strokeStyle = '#999999';
  rctx.lineWidth = 4;
  for (const pos of [0, size / 2]) {
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, size);
    ctx.moveTo(0, pos);
    ctx.lineTo(size, pos);
    ctx.stroke();

    rctx.beginPath();
    rctx.moveTo(pos, 0);
    rctx.lineTo(pos, size);
    rctx.moveTo(0, pos);
    rctx.lineTo(size, pos);
    rctx.stroke();
  }

  return {
    map: configureTexture(colorCanvas, 5, 4, true),
    roughnessMap: configureTexture(roughCanvas, 5, 4, false),
  };
}

/**
 * Cream Venetian plaster texture for walls and ceiling.
 */
export function createPlasterTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createSeededRandom(211);

  ctx.fillStyle = '#f3ece2';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 160; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 20 + rand() * 70;
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    const light = rand() > 0.45;
    grad.addColorStop(0, light ? 'rgba(255, 252, 246, 0.14)' : 'rgba(218, 204, 186, 0.11)');
    grad.addColorStop(1, 'rgba(243, 236, 226, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  return configureTexture(canvas, 3, 2, true);
}

/**
 * Subtle brushed champagne gold grain texture.
 */
export function createBrushedGoldTexture() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createSeededRandom(307);

  ctx.fillStyle = '#d4b47c';
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const alpha = 0.03 + rand() * 0.07;
    ctx.fillStyle = rand() > 0.5 ? `rgba(255, 244, 214, ${alpha})` : `rgba(145, 112, 62, ${alpha})`;
    ctx.fillRect(0, y, size, 1);
  }

  return configureTexture(canvas, 2, 2, true);
}

/**
 * Warm ivory-walnut wood grain texture for design tables & stools.
 */
export function createWoodTexture() {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const rand = createSeededRandom(419);

  ctx.fillStyle = '#c8b093';
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 120; i++) {
    const y = rand() * size;
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(150, 120, 88, 0.18)' : 'rgba(232, 215, 192, 0.2)';
    ctx.lineWidth = 1 + rand() * 3.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(
      size * 0.3,
      y + (rand() - 0.5) * 14,
      size * 0.7,
      y + (rand() - 0.5) * 14,
      size,
      y + (rand() - 0.5) * 8
    );
    ctx.stroke();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Fine woven textile bump/roughness pattern for couture fabrics.
 */
export function createFabricTexture(baseHex = '#eadfd2') {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, size, size);

  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for (let y = 0; y < size; y += 4) {
    ctx.fillRect(0, y, size, 1);
  }
  ctx.fillStyle = 'rgba(60,40,20,0.05)';
  for (let x = 0; x < size; x += 4) {
    ctx.fillRect(x, 0, 1, size);
  }

  return configureTexture(canvas, 4, 4, true);
}

/**
 * Cream silk rug with champagne-gold geometric border.
 */
export function createRugTexture() {
  const w = 1024;
  const h = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#efe7db';
  ctx.fillRect(0, 0, w, h);

  // Soft center sheen
  const grad = ctx.createRadialGradient(w / 2, h / 2, 80, w / 2, h / 2, 520);
  grad.addColorStop(0, 'rgba(255, 251, 245, 0.5)');
  grad.addColorStop(1, 'rgba(215, 198, 174, 0.25)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Outer double gold borders
  ctx.strokeStyle = '#c9a66b';
  ctx.lineWidth = 10;
  ctx.strokeRect(42, 42, w - 84, h - 84);
  ctx.lineWidth = 3;
  ctx.strokeRect(66, 66, w - 132, h - 132);

  // Delicate Art-Deco corner flourishes
  const corners = [
    [66, 66, 1, 1],
    [w - 66, 66, -1, 1],
    [66, h - 66, 1, -1],
    [w - 66, h - 66, -1, -1],
  ];
  ctx.strokeStyle = '#b99352';
  ctx.lineWidth = 3;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 70);
    ctx.lineTo(cx + dx * 70, cy);
    ctx.stroke();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Circular luxury carpet texture beneath the central showcase platform.
 */
export function createRoundRugTexture() {
  const size = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const c = size / 2;

  ctx.fillStyle = '#f1e9dd';
  ctx.fillRect(0, 0, size, size);

  const grad = ctx.createRadialGradient(c, c, 40, c, c, c);
  grad.addColorStop(0, '#faf5ed');
  grad.addColorStop(0.7, '#ece2d3');
  grad.addColorStop(1, '#dfd2bf');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(c, c, c, 0, Math.PI * 2);
  ctx.fill();

  // Concentric champagne-gold inlaid rings
  const rings = [
    [470, 8, '#c8a363'],
    [445, 2.5, '#b68e4d'],
    [350, 3, 'rgba(198,162,99,0.55)'],
  ];
  for (const [r, lw, color] of rings) {
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Subtle compass sunburst lines
  ctx.strokeStyle = 'rgba(198, 162, 99, 0.25)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(c + Math.cos(a) * 355, c + Math.sin(a) * 355);
    ctx.lineTo(c + Math.cos(a) * 442, c + Math.sin(a) * 442);
    ctx.stroke();
  }

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Framed haute-couture fashion croquis illustration for walls & design tables.
 */
export function createFashionSketchTexture(variant = 0) {
  const w = 512;
  const h = 680;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  // Cream archival cotton paper
  ctx.fillStyle = '#f8f2e8';
  ctx.fillRect(0, 0, w, h);

  // Subtle paper vignette
  const grad = ctx.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, 460);
  grad.addColorStop(0, 'rgba(255,252,247,0.3)');
  grad.addColorStop(1, 'rgba(205,188,164,0.35)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Inner passe-partout frame line
  ctx.strokeStyle = '#c8a66a';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, w - 64, h - 64);

  const palettes = [
    { gown: '#d8b4a0', shade: '#a67b66', label: 'SILHOUETTE NO. 01' },
    { gown: '#c9a66b', shade: '#8d6c38', label: 'NOCTURNE GALA' },
    { gown: '#7b9389', shade: '#4c625a', label: 'ATELIER COUTURE' },
    { gown: '#3b3533', shade: '#1f1b19', label: 'MAISON LUMIÈRE' },
  ];
  const p = palettes[variant % palettes.length];

  // Soft watercolor wash behind dress
  const wash = ctx.createRadialGradient(w / 2, 340, 20, w / 2, 340, 180);
  wash.addColorStop(0, p.gown + '66');
  wash.addColorStop(1, 'rgba(248,242,232,0)');
  ctx.fillStyle = wash;
  ctx.beginPath();
  ctx.arc(w / 2, 340, 180, 0, Math.PI * 2);
  ctx.fill();

  // Croquis silhouette
  ctx.strokeStyle = '#2d2520';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Head & neck
  ctx.beginPath();
  ctx.ellipse(w / 2, 136, 16, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w / 2 - 5, 158);
  ctx.lineTo(w / 2 - 6, 182);
  ctx.moveTo(w / 2 + 5, 158);
  ctx.lineTo(w / 2 + 6, 182);
  ctx.stroke();

  // Gown shape
  ctx.fillStyle = p.gown;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 36, 192);
  ctx.quadraticCurveTo(w / 2, 178, w / 2 + 36, 192);
  ctx.quadraticCurveTo(w / 2 + 24, 250, w / 2 + 18, 286);
  if (variant % 2 === 0) {
    // Sweeping ballgown skirt
    ctx.bezierCurveTo(w / 2 + 95, 390, w / 2 + 135, 515, w / 2 + 115, 562);
    ctx.quadraticCurveTo(w / 2, 588, w / 2 - 115, 562);
    ctx.bezierCurveTo(w / 2 - 135, 515, w / 2 - 95, 390, w / 2 - 18, 286);
  } else {
    // Draped column couture gown with side train
    ctx.bezierCurveTo(w / 2 + 52, 345, w / 2 + 78, 520, w / 2 + 95, 570);
    ctx.quadraticCurveTo(w / 2 + 10, 560, w / 2 - 54, 570);
    ctx.bezierCurveTo(w / 2 - 48, 430, w / 2 - 38, 330, w / 2 - 18, 286);
  }
  ctx.quadraticCurveTo(w / 2 - 24, 250, w / 2 - 36, 192);
  ctx.closePath();
  ctx.globalAlpha = 0.85;
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.stroke();

  // Fabric drape fold lines
  ctx.strokeStyle = p.shade;
  ctx.lineWidth = 1.6;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(w / 2 + i * 5, 290);
    ctx.quadraticCurveTo(w / 2 + i * 24, 420, w / 2 + i * 28, 555);
    ctx.stroke();
  }

  // Waist gold belt line
  ctx.strokeStyle = '#d4af6e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(w / 2 - 19, 286);
  ctx.lineTo(w / 2 + 19, 286);
  ctx.stroke();

  // Title calligraphy note
  ctx.fillStyle = '#4a3d33';
  ctx.font = '600 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(p.label, w / 2, 622);

  return configureTexture(canvas, 1, 1, true);
}

/**
 * Elegant gold-on-cream atelier wall plaque texture.
 */
export function createAtelierSignTexture() {
  const w = 1024;
  const h = 256;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f6f0e6';
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = '#c8a363';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, w - 36, h - 36);
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, w - 60, h - 60);

  ctx.fillStyle = '#9c7838';
  ctx.font = '600 62px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('BEYOND THE RUNWAY', w / 2, h / 2 - 14);

  ctx.fillStyle = '#6c5a46';
  ctx.font = '500 22px system-ui, sans-serif';
  ctx.letterSpacing = '6px';
  ctx.fillText('MAISON DE COUTURE  ·  PARIS  ·  EST. 2026', w / 2, h / 2 + 46);

  return configureTexture(canvas, 1, 1, true);
}
