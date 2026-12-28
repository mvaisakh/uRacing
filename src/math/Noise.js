/**
 * Seeded 2D value noise and Fractal Brownian Motion (fBM) helpers
 * for procedural surface textures in ThreeRenderer.
 */

function hash2D(ix, iy, seed = 1337) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}

function fade(t) {
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

/**
 * Periodically wrapped 2D value noise in [0, 1].
 * Using integer periodX / periodY makes textures tile seamlessly.
 */
export function tileableNoise2D(x, y, periodX, periodY, seed = 1337) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const fx = fade(x - x0);
  const fy = fade(y - y0);

  const ix0 = ((x0 % periodX) + periodX) % periodX;
  const iy0 = ((y0 % periodY) + periodY) % periodY;
  const ix1 = (ix0 + 1) % periodX;
  const iy1 = (iy0 + 1) % periodY;

  const v00 = hash2D(ix0, iy0, seed);
  const v10 = hash2D(ix1, iy0, seed);
  const v01 = hash2D(ix0, iy1, seed);
  const v11 = hash2D(ix1, iy1, seed);

  return lerp(lerp(v00, v10, fx), lerp(v01, v11, fx), fy);
}

/**
 * Tileable multi-octave Fractal Brownian Motion in [0, 1].
 */
export function tileableFbm2D(u, v, baseFreq = 4, octaves = 4, seed = 1337) {
  let value = 0;
  let amplitude = 0.5;
  let freq = baseFreq;
  let norm = 0;

  for (let i = 0; i < octaves; i++) {
    value += tileableNoise2D(u * freq, v * freq, freq, freq, seed + i * 97) * amplitude;
    norm += amplitude;
    amplitude *= 0.5;
    freq *= 2;
  }

  return norm > 0 ? value / norm : 0;
}

function hexToRgb(hex) {
  return {
    r: (hex >> 16) & 0xff,
    g: (hex >> 8) & 0xff,
    b: hex & 0xff
  };
}

function clampByte(n) {
  return n < 0 ? 0 : n > 255 ? 255 : n | 0;
}

/**
 * Generates a tileable HTMLCanvasElement filled with theme-appropriate procedural noise.
 * Supported styles: 'wood', 'grass', 'carpet', 'mat', 'sand', 'mud', 'track'.
 */
export function createNoiseCanvas({
  size = 256,
  baseColor = 0xffffff,
  altColor = 0xdddddd,
  style = 'track',
  seed = 42,
  contrast = 1.0
} = {}) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;

  const c1 = hexToRgb(baseColor);
  const c2 = hexToRgb(altColor);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      let t = 0.5;

      if (style === 'wood') {
        const warp = tileableFbm2D(u, v, 4, 3, seed) * 0.18;
        const ring = Math.sin((v * 10 + warp) * Math.PI * 2) * 0.5 + 0.5;
        const fiber = tileableFbm2D(u, v, 16, 2, seed + 17);
        t = ring * 0.65 + fiber * 0.35;
      } else if (style === 'grass') {
        const macro = tileableFbm2D(u, v, 4, 3, seed);
        const micro = tileableNoise2D(u * 32, v * 32, 32, 32, seed + 31);
        t = macro * 0.55 + micro * 0.45;
      } else if (style === 'carpet') {
        const weave = ((x + y) & 2) ? 0.62 : 0.38;
        const fuzz = tileableFbm2D(u, v, 12, 3, seed);
        t = weave * 0.45 + fuzz * 0.55;
      } else if (style === 'mat') {
        const fine = tileableFbm2D(u, v, 8, 3, seed);
        t = 0.35 + fine * 0.3;
      } else if (style === 'sand') {
        const rippleWarp = tileableFbm2D(u, v, 4, 2, seed) * 0.12;
        const ripple = Math.sin((v * 8 + rippleWarp) * Math.PI * 2) * 0.5 + 0.5;
        const grain = tileableNoise2D(u * 32, v * 32, 32, 32, seed + 53);
        t = ripple * 0.65 + grain * 0.35;
      } else if (style === 'mud') {
        const clump = tileableFbm2D(u, v, 6, 4, seed);
        const grit = tileableNoise2D(u * 24, v * 24, 24, 24, seed + 71);
        t = clump * 0.7 + grit * 0.3;
      } else {
        // 'track' micro-grain (asphalt / molded plastic track surface)
        const macro = tileableFbm2D(u, v, 6, 3, seed);
        const grit = tileableNoise2D(u * 24, v * 24, 24, 24, seed + 19);
        t = macro * 0.45 + grit * 0.55;
      }

      // Apply contrast around 0.5
      t = 0.5 + (t - 0.5) * contrast;
      if (t < 0) t = 0;
      if (t > 1) t = 1;

      const idx = (y * size + x) * 4;
      data[idx] = clampByte(lerp(c1.r, c2.r, t));
      data[idx + 1] = clampByte(lerp(c1.g, c2.g, t));
      data[idx + 2] = clampByte(lerp(c1.b, c2.b, t));
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

/**
 * Generates a seamlessly tileable tangent-space normal map HTMLCanvasElement
 * from a source canvas (using luminance as height).
 */
export function createNormalCanvas(sourceCanvas, strength = 1.5) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  const srcCtx = sourceCanvas.getContext('2d');
  const srcData = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;

  const lumAt = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    const i = (wy * w + wx) * 4;
    return (0.299 * srcData[i] + 0.587 * srcData[i + 1] + 0.114 * srcData[i + 2]) / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = (lumAt(x + 1, y) - lumAt(x - 1, y)) * strength;
      const dy = (lumAt(x, y + 1) - lumAt(x, y - 1)) * strength;

      let nx = -dx;
      let ny = -dy;
      let nz = 1.0;
      const len = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1.0;
      nx /= len;
      ny /= len;
      nz /= len;

      const idx = (y * w + x) * 4;
      dst[idx] = clampByte((nx * 0.5 + 0.5) * 255);
      dst[idx + 1] = clampByte((ny * 0.5 + 0.5) * 255);
      dst[idx + 2] = clampByte((nz * 0.5 + 0.5) * 255);
      dst[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}

/**
 * Generates a seamlessly tileable Ambient Occlusion (AO) HTMLCanvasElement
 * from a source canvas by darkening crevices relative to local neighborhood height.
 */
export function createAOCanvas(sourceCanvas, intensity = 0.65) {
  const w = sourceCanvas.width;
  const h = sourceCanvas.height;

  const srcCtx = sourceCanvas.getContext('2d');
  const srcData = srcCtx.getImageData(0, 0, w, h).data;

  const outCanvas = document.createElement('canvas');
  outCanvas.width = w;
  outCanvas.height = h;
  const outCtx = outCanvas.getContext('2d');
  const outImg = outCtx.createImageData(w, h);
  const dst = outImg.data;

  const lumAt = (x, y) => {
    const wx = ((x % w) + w) % w;
    const wy = ((y % h) + h) % h;
    const i = (wy * w + wx) * 4;
    return (0.299 * srcData[i] + 0.587 * srcData[i + 1] + 0.114 * srcData[i + 2]) / 255;
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const center = lumAt(x, y);
      const neighbors = (
        lumAt(x - 1, y) +
        lumAt(x + 1, y) +
        lumAt(x, y - 1) +
        lumAt(x, y + 1) +
        lumAt(x - 2, y - 2) +
        lumAt(x + 2, y - 2) +
        lumAt(x - 2, y + 2) +
        lumAt(x + 2, y + 2)
      ) / 8;

      // Positive when neighbors are higher than center (crevice)
      const crevice = Math.max(0, neighbors - center);
      // Combine crevice darkening with subtle base height occlusion
      let ao = 1.0 - crevice * 2.4 * intensity - (1.0 - center) * 0.28 * intensity;
      if (ao < 0.2) ao = 0.2;
      if (ao > 1.0) ao = 1.0;

      const v = clampByte(ao * 255);
      const idx = (y * w + x) * 4;
      dst[idx] = v;
      dst[idx + 1] = v;
      dst[idx + 2] = v;
      dst[idx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  return outCanvas;
}
