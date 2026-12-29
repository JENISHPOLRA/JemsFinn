// Procedural Dolomites: fractal terrain with sunlight, haze, forest, snow and a lake
let s = 9; const N = new Float32Array(65536).map(() => (s = (s * 16807) % 2147483647) / 2147483647);
const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  const n = (p, q) => N[((q & 255) << 8) | (p & 255)];
  return (n(i, j) * (1 - a) + n(i + 1, j) * a) * (1 - b) + (n(i, j + 1) * (1 - a) + n(i + 1, j + 1) * a) * b;
};
const fbm = (x, y, o = 5) => { let v = 0, a = .5; for (let k = 0; k < o; k++) { v += a * noise(x, y); x = x * 2.03 + 17; y = y * 2.03 + 9; a *= .5; } return v; };
const step = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const WATER = 62, PEAKS = [[-520, 2750, 230, 800], [10, 2550, 290, 1120], [540, 2700, 220, 850]];

function height(x, z) {
  let h = fbm(x / 420, z / 420) * 260 - 20;
  const rough = fbm(x / 90, z / 90, 4);
  for (const [px, pz, R, top] of PEAKS) {
    const d = Math.hypot(x - px, (z - pz) * 1.2) + (rough - .5) * 230;
    h += top * step(R, R * .5, d) * (.8 + .4 * fbm(x / 70, z / 130, 4)) + 190 * Math.max(0, 1 - d / (R * 2.1));
  }
  if (z > 3600) h += step(3600, 4600, z) * Math.pow(1 - Math.abs(fbm(x / 900, z / 900) * 2 - 1), 3) * 850;
  h -= 190 * step(1, .35, Math.hypot(x / 420, (z - 880) / 340) + (rough - .5) * .35);
  return h;
}
function color(x, z, h) {
  const gx = height(x + 6, z) - height(x - 6, z), gz = height(x, z + 6) - height(x, z - 6);
  const slope = Math.hypot(gx, gz) / 12, len = Math.hypot(gx, 12, gz);
  const light = .42 + .8 * Math.max(0, (gx * .75 + 12 * .55 - gz * .35) / len);
  const fine = fbm(x / 14, z / 14, 3), streak = noise(x / 9, h / 90);
  let c = mix([92, 112, 52], [148, 146, 82], fbm(x / 160, z / 160, 3));
  const forest = step(.42, .55, fbm(x / 210 + 5, z / 210, 4)) * step(430, 300, h) * step(1.3, .7, slope);
  c = mix(c, mix([22, 46, 34], [62, 88, 50], noise(x / 7, z / 7)), forest);
  const rock = Math.max(step(.8, 1.5, slope), step(330, 470, h));
  c = mix(c, mix([150, 128, 112], [224, 201, 172], streak * .7 + fine * .4), rock);
  c = mix(c, [242, 246, 250], step(520, 640, h) * step(1.5, .7, slope) * step(.38, .55, fine));
  if (h < WATER + 9) c = [196, 184, 150];
  return c.map(v => v * light * (.86 + fine * .28));
}
const sky = (y, x) => {
  const base = mix([52, 112, 180], [198, 220, 238], Math.max(0, Math.min(1, y / 330)));
  const cloud = step(.5, .78, fbm(x / 190, y / 70, 6)) * step(360, 220, y);
  return mix(base, mix([205, 214, 228], [255, 255, 255], fbm(x / 60, y / 40, 3)), cloud * .92);
};
export function terrain(canvas, W, H, fromAbove) {
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext("2d"), img = g.createImageData(W, H), D = img.data;
  const put = (x, y, c) => { const i = (y * W + x) * 4; D[i] = c[0]; D[i + 1] = c[1]; D[i + 2] = c[2]; D[i + 3] = 255; };
  if (fromAbove) {
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const wx = (x - W / 2) * 2.6, wz = 1900 + (H / 2 - y) * 2.6, h = height(wx, wz);
      put(x, y, h < WATER ? mix([66, 170, 172], [12, 84, 104], step(0, 90, WATER - h)) : color(wx, wz, h));
    }
  } else {
    const horizon = 300, f = 620, cam = 430;
    for (let x = 0; x < W; x++) {
      let low = H;
      for (let z = 260; z < 7000 && low > 0; z += 1.5 + z * .0045) {
        const wx = ((x - W / 2) * z) / f, h = height(wx, z), wet = h < WATER;
        const y = Math.max(0, Math.floor(horizon + ((cam - (wet ? WATER : h)) * f) / z));
        if (y >= low) continue;
        let c = wet ? mix(sky(2 * horizon - y + noise(x / 26, y / 2) * 14, x), [14, 104, 118], .55) : color(wx, z, h);
        c = mix(c, [176, 199, 224], step(900, 7000, z) * .82);
        for (let v = y; v < low; v++) put(x, v, c);
        low = y;
      }
      for (let y = 0; y < low; y++) put(x, y, sky(y, x));
    }
  }
  g.putImageData(img, 0, 0);
}
