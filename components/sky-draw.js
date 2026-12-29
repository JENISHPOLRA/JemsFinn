// Dolomites skydive: two camera angles over Tre Cime
import { terrain } from "./sky-terrain";
const cache = {};
function tools(g) {
  let s = 41; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const fill = f => { g.fillStyle = f; g.fill(); };
  const grad = (y0, y1, ...cols) => { const q = g.createLinearGradient(0, y0, 0, y1); cols.forEach((v, i) => q.addColorStop(i / (cols.length - 1), v)); return q; };
  const path = p => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); };
  const poly = (p, f) => { path(p); g.closePath(); fill(f); };
  const line = (p, col, w) => { path(p); g.strokeStyle = col; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.stroke(); };
  const oval = (x, y, rx, ry, f, a = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, a, 0, 7); fill(f); };
  const puff = (x, y, R, a) => { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, `rgba(255,255,255,${a})`); q.addColorStop(1, "rgba(255,255,255,0)"); oval(x, y, R, R, q); };
  const pine = (x, y, h) => { poly([[x, y - h], [x + h * .3, y], [x - h * .3, y]], r() > .5 ? "#27462f" : "#345a37"); poly([[x, y - h], [x + h * .3, y], [x, y]], "rgba(0,0,0,.22)"); };
  return { r, fill, grad, poly, line, oval, puff, pine };
}
export function drawSky(c, W, H, t, shot, photo) {
  if (shot === undefined) shot = Math.floor(t / 7) % 2;
  const key = `${shot}:${W}`;
  if (!cache[key]) { const k = document.createElement("canvas"); k.width = W; k.height = H; terrain(k, W, H, !shot); cache[key] = k; }
  const g = c.getContext("2d"); g.setTransform(c.width / W, 0, 0, c.height / H, 0, 0);
  const { r, fill, grad, poly, line, oval, puff } = tools(g);
  const p = (t % 7) / 7, z = 1.02 + p * (shot ? .06 : .22), bob = Math.sin(t * 2) * 8;
  // your own photo, when there is one, replaces the simulated side view
  if (shot && photo) { const k = Math.max(W / photo.width, H / photo.height) * z; g.drawImage(photo, (W - photo.width * k) / 2, (H - photo.height * k) / 2, photo.width * k, photo.height * k); }
  else g.drawImage(cache[key], -(W * (z - 1)) / 2, -(H * (z - 1)) * .4, W * z, H * z);
  for (let i = 0; i < 2; i++) { const x = r() * W, y = ((r() * 900 - t * (shot ? 90 : 160)) % 900 + 900) % 900 - 90; for (let j = 0; j < 6; j++) puff(x + j * 34, y + (r() - .5) * 34, 40 + r() * 35, .2); }
  for (let i = 0; i < (shot ? 0 : 34); i++) { const x = r() * W, y = H - ((r() * H + t * 900) % (H + 120)); line([[x, y], [x, y + 40 + r() * 60]], "rgba(255,255,255,.22)", 1.5); }
  const f = Math.sin(t * 13) * 4;
  const limb = (pts, w, col) => { line(pts, "#14171c", w + 4); line(pts, col, w); line(pts.map(([x, y]) => [x - w * .15, y - w * .2]), "rgba(255,255,255,.2)", w * .28); };
  if (!shot) { // top view: spread arms and legs, shadow far below
    const x = W * .4 + Math.sin(t) * 30;
    oval(x + 120, 440, 26, 14, "rgba(10,20,15,.3)");
    g.save(); g.translate(x, 260 + bob); g.rotate(Math.sin(t * .7) * .2); g.scale(1.05, 1.05);
    [-1, 1].forEach(d => {
      limb([[d * 18, 38], [d * 46, 90], [d * 62 + f, 136]], 26, "#23344f"); oval(d * 65 + f, 147, 13, 19, "#111", -d * .5);
      limb([[d * 28, -36], [d * 80, -46], [d * 96 + f, -96]], 20, "#c8332b"); oval(d * 98 + f, -108, 10, 13, "#1b1b1b");
    });
    poly([[-34, -52], [34, -52], [25, 46], [-25, 46]], grad(-52, 46, "#e8503f", "#9d221d"));
    g.beginPath(); g.roundRect(-27, -44, 54, 76, 14); fill(grad(-44, 32, "#48505c", "#14171c"));
    line([[-16, -30], [-16, 18]], "#e8a02c", 5); oval(0, -76, 24, 27, "#ecece8"); oval(-8, -84, 7, 10, "#fff", .5);
  } else { // under the open parachute, seen from behind
    const k = Math.min(1, W / 620);
    g.save(); g.translate(W / 2 + Math.sin(t * .8) * 30 * k, 90 + p * 25 + bob * .4); g.scale(k, k); g.rotate(Math.sin(t * .8) * .05);
    const top = x => (x * x) / 900, low = x => top(x) + 46 - (x * x) / 2600;
    for (let x = -240; x <= 240; x += 48) { line([[x, low(x)], [x * .45, 150], [Math.sign(x || 1) * 24, 252]], "rgba(22,28,36,.75)", 1.2); line([[x + 20, low(x + 20) - 8], [x * .45, 150]], "rgba(22,28,36,.45)", .8); }
    for (let i = 0; i < 12; i++) {
      const x = -264 + i * 44, m = x + 22, n = x + 44, col = i < 2 || i > 9 ? "#1d3557" : i % 2 ? "#e63946" : "#f1f1ec";
      g.beginPath(); g.moveTo(x, top(x)); g.quadraticCurveTo(m, top(m) - 13, n, top(n)); g.lineTo(n, low(n)); g.quadraticCurveTo(m, low(m) - 9, x, low(x)); g.closePath();
      fill(col); const q = g.createLinearGradient(x, 0, n, 0); q.addColorStop(0, "rgba(0,0,0,.3)"); q.addColorStop(.45, "rgba(255,255,255,.22)"); q.addColorStop(1, "rgba(0,0,0,.25)"); fill(q);
      oval(m, low(m) - 4, 15, 4, "rgba(10,15,25,.55)");
    }
    g.translate(0, 265); g.rotate(Math.sin(t * 1.4) * .04);
    // tapered, shaded limb
    const part = (x1, y1, x2, y2, w1, w2, col) => {
      const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a + 1.5708), d = Math.sin(a + 1.5708);
      poly([[x1 + c * w1, y1 + d * w1], [x2 + c * w2, y2 + d * w2], [x2 - c * w2, y2 - d * w2], [x1 - c * w1, y1 - d * w1]], col);
      oval(x1, y1, w1, w1, col); oval(x2, y2, w2, w2, col);
      line([[x1 - w1 * .4, y1], [x2 - w2 * .4, y2]], "rgba(255,255,255,.16)", w2 * .7); line([[x1 + w1 * .5, y1], [x2 + w2 * .5, y2]], "rgba(0,0,0,.25)", w2 * .7);
    };
    const sw = Math.sin(t * 1.7) * 3;
    [-1, 1].forEach(d => {
      part(d * 9, 44, d * 17 + sw, 86, 10, 7, "#2b3445"); part(d * 17 + sw, 86, d * 15 + sw, 124, 7, 5, "#242c3b");
      oval(d * 16 + sw, 130, 6, 10, "#14110f"); line([[d * 11 + sw, 137], [d * 21 + sw, 137]], "#6b5a48", 3);
      part(d * 17, -6, d * 36, -16, 8, 6, "#c4362c"); part(d * 36, -16, d * 27, -44, 6, 4, "#b52f27"); oval(d * 26, -49, 4.5, 6, "#1b1b1b");
      line([[d * 24, -13], [d * 8, 46]], "#161a20", 4);
    });
    poly([[-20, -12], [-9, -17], [9, -17], [20, -12], [13, 46], [-13, 46]], grad(-17, 46, "#d8433a", "#8f231d"));
    g.beginPath(); g.roundRect(-13, -9, 26, 44, 9); fill(grad(-9, 35, "#4a525f", "#12151a"));
    line([[-6, -3], [-6, 27]], "#e8a02c", 2.5); line([[-13, 40], [13, 40]], "#161a20", 6);
    oval(0, -20, 5, 6, "#a8724e"); oval(0, -31, 11, 12, grad(-43, -19, "#ffffff", "#9aa3ad")); line([[-10, -29], [10, -29]], "#1d3557", 3);
  }
  g.restore();
}
