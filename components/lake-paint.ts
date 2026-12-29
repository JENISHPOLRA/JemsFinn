/** Repeatable random numbers, so the mountains keep the same shape on every visit. */
function seeded(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

export function paintLake(canvas: HTMLCanvasElement, w: number, h: number, withFlags = true) {
  const ratio = Math.min(window.devicePixelRatio, 2);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const c = canvas.getContext("2d");
  if (!c) return;
  c.scale(ratio, ratio);
  const random = seeded(350);
  const water = h * 0.38;
  const shore = h * 0.52;

  const fill = (y0: number, y1: number, stops: string[]) => {
    const g = c.createLinearGradient(0, y0, 0, y1);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    return g;
  };

  c.fillStyle = fill(0, water, ["#6fa8d8", "#a9cdea", "#e4f0f7"]);
  c.fillRect(0, 0, w, water);

  // soft clouds
  for (let cloud = 0; cloud < 7; cloud++) {
    const x = random() * w;
    const y = h * (0.05 + random() * 0.22);
    for (let i = 0; i < 26; i++) {
      const px = x + (random() - 0.5) * 260;
      const py = y + (random() - 0.5) * 34;
      const r = 18 + random() * 38;
      const g = c.createRadialGradient(px, py, 0, px, py, r);
      g.addColorStop(0, "rgba(255,255,255,0.28)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g;
      c.fillRect(px - r, py - r, r * 2, r * 2);
    }
  }

  // a jagged ridge: keep splitting each edge and nudging the middle
  const ridge = (peaks: number[], rough: number) => {
    let points = peaks.map((p, i) => [(i / (peaks.length - 1)) * w, water - p * h * 0.72]);
    for (let step = 0, d = rough * h; step < 6; step++, d *= 0.55) {
      points = points.flatMap((p, i) => {
        const q = points[i + 1];
        return q ? [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2 + (random() - 0.5) * d]] : [p];
      });
    }
    return points;
  };

  const mountain = (points: number[][], colors: string[], snowLine: number) => {
    const top = Math.min(...points.map((p) => p[1]));
    const path = new Path2D();
    path.moveTo(0, water);
    points.forEach(([x, y]) => path.lineTo(x, y));
    path.lineTo(w, water);
    path.closePath();
    c.fillStyle = fill(top, water, colors);
    c.fill(path);
    c.save();
    c.clip(path);
    // gullies and lit slopes running down from the ridge
    points.forEach(([x, y], i) => {
      if (i % 2) return;
      const lean = (random() - 0.5) * 120;
      const length = 30 + random() * (water - y);
      const snow = y < water - snowLine * h * 0.72;
      c.fillStyle = random() > 0.5 ? "rgba(255,232,200,0.13)" : "rgba(60,38,30,0.14)";
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + lean, y + length);
      c.lineTo(x + lean + 8 + random() * 26, y + length);
      c.fill();
      if (snow) {
        c.fillStyle = "rgba(255,255,255,0.88)";
        c.beginPath();
        c.moveTo(x - 7, y);
        c.lineTo(x + 9, y - 1);
        c.lineTo(x + lean * 0.3, y + 14 + random() * 42);
        c.fill();
      }
    });
    c.restore();
    return path;
  };

  const layers: [number[], string[], number, number][] = [
    [[0.2, 0.31, 0.22, 0.36, 0.25, 0.33, 0.23], ["#8496ad", "#b9c4d0"], 0.26, 0.09],
    [[0.24, 0.13, 0.22, 0.11, 0.18, 0.27, 0.16], ["#a9836a", "#c3a184"], 0.23, 0.08],
    [[0.11, 0.17, 0.04, 0.015, 0.05, 0.1, 0.19], ["#8a624a", "#b89270"], 1, 0.05],
  ];
  const ranges = layers.map(([peaks, colors, snow, rough]) => {
    const points = ridge(peaks, rough);
    mountain(points, colors, snow);
    return { points, color: colors[0] };
  });

  // Pangong: pale at the far bank, turquoise, then deep blue
  c.fillStyle = fill(water, shore, ["#a8dce0", "#35b4c2", "#10809f", "#0b5478"]);
  c.fillRect(0, water, w, h - water);
  c.save();
  c.globalAlpha = 0.22;
  ranges.forEach(({ points, color }) => {
    c.beginPath();
    c.moveTo(0, water);
    points.forEach(([x, y]) => c.lineTo(x, water + (water - y) * 0.55));
    c.lineTo(w, water);
    c.fillStyle = color;
    c.fill();
  });
  c.restore();
  for (let i = 0; i < 420; i++) {
    const depth = random();
    const y = water + depth * (shore - water);
    c.fillStyle = `rgba(255,255,255,${0.08 + random() * 0.22})`;
    c.fillRect(random() * w, y, 6 + depth * 50 * random(), 0.6 + depth);
  }

  // pebble shore
  const edge = (x: number) => shore + Math.sin(x / 170) * h * 0.012 + (x / w - 0.5) * h * 0.03;
  c.beginPath();
  c.moveTo(0, h);
  for (let x = 0; x <= w + 20; x += 20) c.lineTo(x, edge(x));
  c.lineTo(w, h);
  c.fillStyle = fill(shore, h, ["#cdb694", "#a68a6b"]);
  c.fill();
  for (let i = 0; i < 1300; i++) {
    const x = random() * w;
    const y = edge(x) + random() * (h - edge(x));
    const size = 0.8 + ((y - shore) / (h - shore)) * random() * 6;
    c.fillStyle = ["#8f775d", "#e0cfb2", "#77675a", "#b39b7c"][i % 4];
    c.beginPath();
    c.ellipse(x, y, size * 1.5, size, 0, 0, Math.PI * 2);
    c.fill();
  }

  if (!withFlags) return;

  // prayer flags
  const flags = ["#2b63b8", "#f7f7f2", "#c8362f", "#2f8a4b", "#e8b722"];
  const count = Math.round(Math.min(w * 0.42, 520) / 28);
  const at = (t: number) => [w - (1 - t) * count * 28, h * 0.1 + Math.sin(t * Math.PI) * 40 + t * h * 0.05];
  c.strokeStyle = "#5c4a3c";
  c.beginPath();
  for (let i = 0; i <= count; i++) c.lineTo(at(i / count)[0], at(i / count)[1]);
  c.stroke();
  for (let i = 0; i < count; i++) {
    const [x, y] = at(i / count);
    c.fillStyle = flags[i % 5];
    c.beginPath();
    c.moveTo(x + 3, y);
    c.lineTo(x + 25, y + 2);
    c.lineTo(x + 22 + random() * 4, y + 25);
    c.lineTo(x + 5, y + 22 + random() * 4);
    c.fill();
  }
}
