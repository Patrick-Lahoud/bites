// The landing page. A real page, with live demos that run on their own.
// It has one job: make someone press Start now.

import { UNITS } from "./units.js?v=218";
import { brandMarkSvg } from "./brand.js?v=218";
import { countUp, reduceMotion, onceInView, cssToken } from "./motion.js?v=218";
import { preload, runPython } from "./python.js?v=218";

const esc = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- a tiny highlighter, for the demos only ---------- */

const KEYWORDS = new Set([
  "for", "in", "if", "else", "def", "return", "while", "print", "range", "len", "sum",
  "class", "import", "from", "as", "True", "False", "None", "and", "or", "not", "break"
]);

function hl(src) {
  const parts = String(src).match(/(".*?"|'.*?'|#[^\n]*|[A-Za-z_]+|\d+(?:\.\d+)?|\s+|.)/g) || [];
  return parts
    .map((part) => {
      if (/^["']/.test(part)) return `<span class="tok-str">${esc(part)}</span>`;
      if (/^#/.test(part)) return `<span class="tok-com">${esc(part)}</span>`;
      if (/^\d/.test(part)) return `<span class="tok-num">${esc(part)}</span>`;
      if (KEYWORDS.has(part)) return `<span class="tok-key">${esc(part)}</span>`;
      return esc(part);
    })
    .join("");
}

/* ---------- unit groups for the drop-down list ---------- */

const UNIT_GROUPS = [
  { name: "Basics", from: 1, to: 9 },
  { name: "Data and first models", from: 10, to: 18 },
  { name: "Python skills", from: 19, to: 25 },
  { name: "Building models", from: 26, to: 30 },
  { name: "Text and search", from: 31, to: 38 },
  { name: "Python in depth", from: 39, to: 48 },
  { name: "Real data projects", from: 49, to: 60 },
  { name: "Models in practice", from: 61, to: 77 }
];

/* ---------- three runnable demos ---------- */

const TURTLE_CODE = `import json, math

class Turtle:
    def __init__(self):
        self.x = self.y = self.a = 0.0
        self.strokes, self.pen = [], None
    def down(self):
        self.pen = [(round(self.x, 1), round(self.y, 1))]
        self.strokes.append(self.pen)
    def up(self):
        self.pen = None
    def left(self, deg):
        self.a += deg
    def forward(self, d):
        self.x += math.cos(math.radians(self.a)) * d
        self.y += math.sin(math.radians(self.a)) * d
        if self.pen is not None:
            self.pen.append((round(self.x, 1), round(self.y, 1)))

t = Turtle()
for petal in range(16):
    t.x, t.y, t.a = 0.0, 0.0, petal * 22.5
    t.down()
    for step in range(40):
        t.forward(2.0 + step * 0.3)
        t.left(5.5)
    t.up()
t.x, t.y, t.a = 0.0, 0.0, 90.0
t.down()
for step in range(36):
    t.forward(8.5)
    t.left(10)
t.up()
print("T", json.dumps(t.strokes))
print("strokes:", len(t.strokes), "pen points:", sum(len(s) for s in t.strokes))`;

const MODEL_CODE = `import json, math

pts = []
for i in range(80):
    x = -1.6 + 3.2 * i / 79
    y = 1.9 * x + 0.5 + 0.24 * math.sin(i * 2.1) + 0.1 * math.cos(i * 0.6)
    pts.append((round(x, 3), round(y, 3)))

w = b = 0.0
for epoch in range(141):
    errs = [w * x + b - y for x, y in pts]
    loss = sum(e * e for e in errs) / len(pts)
    acc = 100 * sum(abs(e) < 0.36 for e in errs) / len(pts)
    print("E", json.dumps([epoch, round(loss, 4), round(acc, 1), round(w, 3), round(b, 3)]))
    if epoch == 140:
        break
    w -= 0.02 * 2 * sum(e * x for e, (x, y) in zip(errs, pts)) / len(pts)
    b -= 0.02 * 2 * sum(errs) / len(pts)
print("P", json.dumps(pts))
print("final loss:", round(loss, 4), "accuracy:", round(acc, 1), "%")
print("best fit: y =", round(w, 2), "x +", round(b, 2))`;

const RAY_CODE = `import json, math

W, H = 192, 108
balls = [(-0.86, 0.12, 0.05, 0.68, (1.0, 0.64, 0.22)),
         (0.74, -0.2, 0.55, 0.54, (0.28, 0.78, 0.55))]
sun = (-2.2, 3.0, -2.8)

def hit(ox, oy, oz, dx, dy, dz):
    best, obj = 9.0, None
    if dy < -0.001:
        t = (-0.62 - oy) / dy
        if t > 0.01:
            best, obj = t, "floor"
    for i, (cx, cy, cz, r, c) in enumerate(balls):
        fx, fy, fz = ox - cx, oy - cy, oz - cz
        b = fx * dx + fy * dy + fz * dz
        d = b * b - (fx * fx + fy * fy + fz * fz - r * r)
        if d > 0:
            t = -b - math.sqrt(d)
            if 0.01 < t < best:
                best, obj = t, i
    return best, obj

def shade(ox, oy, oz, dx, dy, dz, bounce):
    t, obj = hit(ox, oy, oz, dx, dy, dz)
    if obj is None:
        f = max(0.0, min(1.0, dy * 0.5 + 0.5))
        glow = math.exp(-abs(dy) * 11)
        beam = max(0.0, dx * -0.48 + dy * 0.2 + dz * 0.86)
        halo = 0.32 * beam ** 7 + 0.85 * beam ** 36
        return [0.018 + 0.03 * f + 0.28 * glow + halo,
                0.05 + 0.1 * f + 0.15 * glow + 0.64 * halo,
                0.11 + 0.17 * f + 0.04 * glow + 0.26 * halo]
    px, py, pz = ox + dx * t, oy + dy * t, oz + dz * t
    if obj == "floor":
        nx, ny, nz = 0.0, 1.0, 0.0
        k = (math.floor(px * 1.3) + math.floor(pz * 1.3)) & 1
        col = [0.62, 0.43, 0.23] if k else [0.15, 0.4, 0.3]
        col = [v * 0.9 * math.exp(-t * 0.2) for v in col]
        sx, sy, sz = sun[0] - px, sun[1] - py, sun[2] - pz
        sl = math.sqrt(sx * sx + sy * sy + sz * sz)
        st, so = hit(px, py + 0.002, pz, sx / sl, sy / sl, sz / sl)
        if so is not None and so != "floor":
            col = [v * 0.28 for v in col]
    else:
        cx, cy, cz, r, c = balls[obj]
        nx, ny, nz = px - cx, py - cy, pz - cz
        nl = math.sqrt(nx * nx + ny * ny + nz * nz)
        nx, ny, nz = nx / nl, ny / nl, nz / nl
        lx, ly, lz = sun[0] - px, sun[1] - py, sun[2] - pz
        ll = math.sqrt(lx * lx + ly * ly + lz * lz)
        light = max(0.0, (nx * lx + ny * ly + nz * lz) / ll)
        rim = max(0.0, 1.0 - max(0.0, -(nx * dx + ny * dy + nz * dz))) ** 3
        col = [min(1.0, c[i] * (0.15 + 0.92 * light) + 0.9 * light ** 24 + (0.22 + 0.16 * c[i]) * rim) for i in range(3)]
    if bounce:
        dot = dx * nx + dy * ny + dz * nz
        rx, ry, rz = dx - 2 * dot * nx, dy - 2 * dot * ny, dz - 2 * dot * nz
        mx, my, mz = px + nx * 0.003, py + ny * 0.003, pz + nz * 0.003
        mirror = shade(mx, my, mz, rx, ry, rz, bounce - 1)
        col = [col[i] * 0.64 + mirror[i] * 0.36 for i in range(3)]
    return col

rows = []
for py in range(H):
    row = ""
    for px in range(W):
        sx, sy = ((px + 0.5) / W * 2 - 1) * W / H, 1 - (py + 0.5) / H * 2
        ll = math.sqrt(sx * sx + sy * sy + 1.69)
        r, g, b = shade(0.0, 0.45, -2.9, sx / ll, sy / ll, 1.3 / ll, 1)
        row += "%02x%02x%02x" % (int(min(1.0, r) * 255), int(min(1.0, g) * 255), int(min(1.0, b) * 255))
    rows.append(row)
print("R", json.dumps(rows))
print("pixels:", W * H, "rays traced")`;

const DEMOS = {
  turtle: {
    name: "Turtle drawing",
    alt: "A turtle drawing a glowing 16-petal mandala in amber and green, line by line.",
    activeText: "Drawing…",
    outLine: "strokes: 17 pen points: 693",
    code: TURTLE_CODE
  },
  model: {
    name: "Model training",
    alt: "A scatter of 80 points with a best-fit line moving into place while the loss falls and accuracy rises.",
    activeText: "Training…",
    outLine: "final loss: 0.0336 accuracy: 100.0 %",
    code: MODEL_CODE
  },
  ray: {
    name: "Ray tracer",
    alt: "A tiny ray tracer drawing glowing amber and green spheres with reflections and shadows on a checkered floor.",
    activeText: "Rendering…",
    outLine: "pixels: 20736 rays traced",
    code: RAY_CODE
  }
};

const DEMO_KEYS = ["turtle", "model", "ray"];

/* ---------- demo canvas helpers ---------- */

function setupCanvas(canvas) {
  const box = canvas.getBoundingClientRect();
  const w = Math.max(1, Math.round(box.width || canvas.clientWidth || 320));
  const h = Math.max(1, Math.round(box.height || canvas.clientHeight || 240));
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function linesOf(output) {
  return String(output || "").split("\n");
}

function parseTurtle(output) {
  const strokes = [];
  const human = [];
  for (const line of linesOf(output)) {
    if (line.startsWith("T ")) {
      try {
        const data = JSON.parse(line.slice(2));
        if (Array.isArray(data)) strokes.push(...data.filter((s) => Array.isArray(s) && s.length));
      } catch (err) {
        /* skip a broken data line */
      }
    } else if (line.trim()) {
      human.push(line);
    }
  }
  return { strokes, human: human.join("\n") };
}

function parseModel(output) {
  const points = [];
  const epochs = [];
  const human = [];
  for (const line of linesOf(output)) {
    if (line.startsWith("P ")) {
      try {
        const data = JSON.parse(line.slice(2));
        if (Array.isArray(data)) points.push(...data);
      } catch (err) {
        /* skip a broken data line */
      }
    } else if (line.startsWith("E ")) {
      try {
        const data = JSON.parse(line.slice(2));
        if (Array.isArray(data) && data.length >= 5) epochs.push(data);
      } catch (err) {
        /* skip a broken data line */
      }
    } else if (line.trim()) {
      human.push(line);
    }
  }
  return { points, epochs, human: human.join("\n") };
}

function parseRay(output) {
  const rows = [];
  const human = [];
  for (const line of linesOf(output)) {
    if (line.startsWith("R ")) {
      try {
        const data = JSON.parse(line.slice(2));
        if (Array.isArray(data)) rows.push(...data.filter((r) => typeof r === "string"));
      } catch (err) {
        /* skip a broken data line */
      }
    } else if (line.trim()) {
      human.push(line);
    }
  }
  return { rows, human: human.join("\n") };
}

// Canvas colours come from the CSS tokens in css/styles.css. No colour literals.
const T = {
  bgTop: cssToken("--land-top"),
  bgBottom: cssToken("--land-bottom"),
  glowAccent: cssToken("--glow-accent"),
  glowAccent0: cssToken("--glow-accent-0"),
  glowLeaf: cssToken("--glow-leaf"),
  glowLeaf0: cssToken("--glow-leaf-0"),
  accent: cssToken("--accent"),
  accent2: cssToken("--accent-2"),
  leaf2: cssToken("--leaf-2"),
  leafBright: cssToken("--leaf-bright"),
  paper: cssToken("--paper"),
  hair: cssToken("--hair"),
  hair2: cssToken("--hair-2"),
  tipBg: cssToken("--tip-bg"),
  tipLine: cssToken("--tip-line"),
  tipInk: cssToken("--tip-ink"),
  accentWash: cssToken("--accent-wash"),
  stateOk: cssToken("--state-ok"),
  stateOkLine: cssToken("--state-ok-line"),
  stateWarn: cssToken("--state-warn"),
  stateWarnLine: cssToken("--state-warn-line"),
  shadowCanvas: cssToken("--shadow-canvas"),
  scan0: cssToken("--scan-0"),
  scan1: cssToken("--scan-1"),
  scan2: cssToken("--scan-2")
};

function backdrop(ctx, w, h) {
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, T.bgTop);
  bg.addColorStop(1, T.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  const glowA = ctx.createRadialGradient(w * 0.2, h * 0.15, 0, w * 0.2, h * 0.15, Math.max(w, h) * 0.7);
  glowA.addColorStop(0, T.glowAccent);
  glowA.addColorStop(1, T.glowAccent0);
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, w, h);
  const glowB = ctx.createRadialGradient(w * 0.85, h * 0.9, 0, w * 0.85, h * 0.9, Math.max(w, h) * 0.7);
  glowB.addColorStop(0, T.glowLeaf);
  glowB.addColorStop(1, T.glowLeaf0);
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, w, h);
}

/* ---------- turtle demo: draws the real Python path ---------- */

function playTurtle(canvas, data, metric) {
  const { ctx, w, h } = setupCanvas(canvas);
  const strokes = data.strokes;
  const totalPoints = strokes.reduce((n, s) => n + s.length, 0);
  if (!strokes.length || !totalPoints) return { stop() {}, done(cb) { cb(); } };

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const s of strokes) {
    for (const [x, y] of s) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    }
  }
  const pad = Math.max(18, Math.min(w, h) * 0.09);
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const scale = Math.min((w - pad * 2) / spanX, (h - pad * 2) / spanY);
  const midX = (minX + maxX) / 2;
  const midY = (minY + maxY) / 2;
  const tx = (x) => w / 2 + (x - midX) * scale;
  const ty = (y) => h / 2 - (y - midY) * scale;
  const colors = [T.accent, T.leafBright];

  function shownCounts(shown) {
    let points = 0;
    let done = 0;
    for (const s of strokes) {
      const take = Math.max(0, Math.min(s.length, shown - points));
      points += take;
      if (take >= s.length) done += 1;
      if (take < s.length) break;
    }
    return { points, done };
  }

  function drawAt(p) {
    ctx.clearRect(0, 0, w, h);
    backdrop(ctx, w, h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    let left = p * totalPoints;
    let marker = null;
    for (let si = 0; si < strokes.length && left > 0; si += 1) {
      const s = strokes[si];
      const take = Math.min(s.length, left);
      if (take >= 1) {
        const whole = Math.floor(take);
        const frac = take - whole;
        ctx.beginPath();
        ctx.moveTo(tx(s[0][0]), ty(s[0][1]));
        for (let i = 1; i < whole; i += 1) ctx.lineTo(tx(s[i][0]), ty(s[i][1]));
        let tip = s[whole - 1];
        if (whole < s.length) {
          const a = s[whole - 1];
          const b = s[whole];
          const fx = a[0] + (b[0] - a[0]) * frac;
          const fy = a[1] + (b[1] - a[1]) * frac;
          ctx.lineTo(tx(fx), ty(fy));
          tip = [fx, fy];
          if (p < 1) {
            marker = {
              x: tx(fx),
              y: ty(fy),
              dx: (b[0] - a[0]) * scale,
              dy: -(b[1] - a[1]) * scale
            };
          }
        } else if (whole > 1) {
          const a = s[whole - 2];
          const b = s[whole - 1];
          tip = b;
          if (p < 1) {
            marker = {
              x: tx(b[0]),
              y: ty(b[1]),
              dx: (b[0] - a[0]) * scale,
              dy: -(b[1] - a[1]) * scale
            };
          }
        }
        const color = colors[si % colors.length];
        ctx.strokeStyle = color;
        ctx.lineWidth = Math.max(1.8, Math.min(3, scale * 0.55));
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.shadowBlur = 0;
        if (p >= 1) {
          ctx.fillStyle = color;
          ctx.beginPath();
          ctx.arc(tx(tip[0]), ty(tip[1]), 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      left -= s.length;
    }

    if (marker && p < 1) {
      const ang = Math.atan2(marker.dy, marker.dx);
      ctx.save();
      ctx.translate(marker.x, marker.y);
      ctx.shadowColor = T.leaf2;
      ctx.shadowBlur = 14;
      ctx.fillStyle = T.paper;
      ctx.strokeStyle = T.leafBright;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(4.5, 4.5);
      ctx.lineTo(4.5, -4.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    const shown = shownCounts(Math.min(totalPoints, Math.ceil(p * totalPoints)));
    if (metric.strokes) metric.strokes.textContent = `${shown.done} / ${strokes.length}`;
    if (metric.points) metric.points.textContent = `${shown.points} / ${totalPoints}`;
  }

  if (reduceMotion()) {
    drawAt(1);
    return { stop() {}, done(cb) { cb(); } };
  }

  const DURATION = 4200;
  const start = performance.now();
  let raf = 0;
  let stopped = false;
  let finished = false;
  let doneCb = () => {};

  function tick(now) {
    if (stopped) return;
    const p = Math.max(0, Math.min(1, (now - start) / DURATION));
    drawAt(p);
    if (p < 1) {
      raf = requestAnimationFrame(tick);
    } else if (!finished) {
      finished = true;
      doneCb();
    }
  }

  drawAt(0);
  raf = requestAnimationFrame(tick);

  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
    },
    done(cb) {
      doneCb = cb;
      if (finished) cb();
    }
  };
}

/* ---------- model demo: scatter, moving line, loss chart ---------- */

function playModel(canvas, data, metric) {
  const { ctx, w, h } = setupCanvas(canvas);
  const pts = data.points;
  const epochs = data.epochs;
  if (!pts.length || !epochs.length) return { stop() {}, done(cb) { cb(); } };

  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const xMin = Math.min(...xs) - 0.1;
  const xMax = Math.max(...xs) + 0.1;
  const yMin = Math.min(...ys) - 0.45;
  const yMax = Math.max(...ys) + 0.45;
  const maxLoss = Math.max(...epochs.map((e) => e[1]), 0.001);
  const lastEpoch = Math.max(1, epochs[epochs.length - 1][0]);

  const narrow = w < 500;
  let plot;
  let chart;
  let bar;
  if (narrow) {
    plot = { x: 18, y: 12, w: w - 36, h: Math.max(60, Math.round(h * 0.54)) };
    const bottomY = plot.y + plot.h + 10;
    const bottomH = Math.max(56, h - bottomY - 12);
    const chartW = Math.max(84, Math.min(170, Math.round((w - 52) * 0.54)));
    chart = { x: 18, y: bottomY, w: chartW, h: bottomH };
    const bx = chart.x + chart.w + 10;
    bar = { x: bx, y: bottomY, w: Math.max(76, w - bx - 18), h: bottomH, narrow: true };
  } else {
    const chartW = Math.max(150, Math.min(230, Math.round(w * 0.3)));
    chart = { x: w - chartW - 16, y: 16, w: chartW, h: h - 62 };
    plot = { x: 24, y: 20, w: Math.max(120, w - 24 - chartW - 42), h: h - 66 };
    bar = { x: 24, y: h - 34, w: w - 48, h: 9, narrow: false };
  }
  const mapX = (x) => plot.x + ((x - xMin) / (xMax - xMin)) * plot.w;
  const mapY = (y) => plot.y + (1 - (y - yMin) / (yMax - yMin)) * plot.h;

  function stateAt(p) {
    const pos = Math.max(0, Math.min(epochs.length - 1, p * (epochs.length - 1)));
    const i = Math.min(epochs.length - 1, Math.floor(pos));
    const j = Math.min(epochs.length - 1, i + 1);
    const f = pos - i;
    const a = epochs[i];
    const b = epochs[j];
    return {
      epoch: a[0] + (b[0] - a[0]) * f,
      loss: a[1] + (b[1] - a[1]) * f,
      acc: a[2] + (b[2] - a[2]) * f,
      w: a[3] + (b[3] - a[3]) * f,
      b: a[4] + (b[4] - a[4]) * f
    };
  }

  function drawGrid() {
    ctx.lineWidth = 1;
    ctx.strokeStyle = T.hair;
    for (let i = 0; i <= 4; i += 1) {
      const y = plot.y + (plot.h / 4) * i;
      ctx.beginPath();
      ctx.moveTo(plot.x, y);
      ctx.lineTo(plot.x + plot.w, y);
      ctx.stroke();
      const x = plot.x + (plot.w / 4) * i;
      ctx.beginPath();
      ctx.moveTo(x, plot.y);
      ctx.lineTo(x, plot.y + plot.h);
      ctx.stroke();
    }
    ctx.strokeStyle = T.hair2;
    ctx.beginPath();
    ctx.moveTo(plot.x, plot.y);
    ctx.lineTo(plot.x, plot.y + plot.h);
    ctx.lineTo(plot.x + plot.w, plot.y + plot.h);
    ctx.stroke();
  }

  function drawChart(s) {
    const x = chart.x;
    const y = chart.y;
    const cw = chart.w;
    const ch = chart.h;
    ctx.save();
    ctx.fillStyle = T.tipBg;
    ctx.strokeStyle = T.tipLine;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(x, y, cw, ch, 10);
    ctx.fill();
    ctx.stroke();

    const inner = { x: x + 10, y: y + 26, w: cw - 20, h: Math.max(10, ch - 38) };
    const lx = (ep) => inner.x + (ep / lastEpoch) * inner.w;
    const ly = (loss) => inner.y + (1 - Math.min(1, loss / maxLoss)) * inner.h;

    ctx.fillStyle = T.accent2;
    ctx.font = "700 13px Nunito, system-ui, sans-serif";
    ctx.textBaseline = "top";
    ctx.fillText("loss", x + 10, y + 7);

    const cutoff = Math.min(epochs.length - 1, Math.floor(s.epoch));
    ctx.beginPath();
    ctx.moveTo(lx(epochs[0][0]), ly(epochs[0][1]));
    for (let i = 1; i <= cutoff; i += 1) ctx.lineTo(lx(epochs[i][0]), ly(epochs[i][1]));
    ctx.lineTo(lx(s.epoch), ly(s.loss));
    ctx.lineTo(lx(s.epoch), inner.y + inner.h);
    ctx.lineTo(lx(0), inner.y + inner.h);
    ctx.closePath();
    ctx.fillStyle = T.accentWash;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(lx(epochs[0][0]), ly(epochs[0][1]));
    for (let i = 1; i <= cutoff; i += 1) ctx.lineTo(lx(epochs[i][0]), ly(epochs[i][1]));
    ctx.lineTo(lx(s.epoch), ly(s.loss));
    ctx.strokeStyle = T.accent;
    ctx.lineWidth = 2.2;
    ctx.lineJoin = "round";
    ctx.shadowColor = T.accent;
    ctx.shadowBlur = 6;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.arc(lx(s.epoch), ly(s.loss), 3.4, 0, Math.PI * 2);
    ctx.fillStyle = T.accent2;
    ctx.fill();
    ctx.restore();
  }

  function drawBar(s) {
    const bx = bar.x;
    const bw = bar.w;
    const pct = Math.max(0, Math.min(100, s.acc));
    ctx.save();
    if (bar.narrow) {
      ctx.fillStyle = T.tipBg;
      ctx.strokeStyle = T.tipLine;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(bx, bar.y, bw, bar.h, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = T.paper;
      ctx.font = "700 13px Nunito, system-ui, sans-serif";
      ctx.textBaseline = "top";
      ctx.fillText("accuracy", bx + 9, bar.y + 7);
      ctx.fillStyle = T.leaf2;
      ctx.font = "800 15px Nunito, system-ui, sans-serif";
      ctx.fillText(`${pct.toFixed(1)}%`, bx + 9, bar.y + 23);
      const trackX = bx + 9;
      const trackY = bar.y + bar.h - 15;
      const trackW = Math.max(20, bw - 18);
      ctx.fillStyle = T.tipInk;
      ctx.beginPath();
      ctx.roundRect(trackX, trackY, trackW, 8, 4);
      ctx.fill();
      if (pct > 0) {
        const grad = ctx.createLinearGradient(trackX, 0, trackX + trackW, 0);
        grad.addColorStop(0, T.accent);
        grad.addColorStop(1, T.leafBright);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(trackX, trackY, Math.max(8, (pct / 100) * trackW), 8, 4);
        ctx.fill();
      }
      ctx.restore();
      return;
    }
    const by = bar.y;
    ctx.fillStyle = T.paper;
    ctx.font = "800 13px Nunito, system-ui, sans-serif";
    ctx.textBaseline = "middle";
    ctx.fillText("accuracy", bx, by - 8);
    ctx.textAlign = "right";
    ctx.fillStyle = T.leaf2;
    ctx.fillText(`${pct.toFixed(1)}%`, bx + bw, by - 8);
    ctx.textAlign = "left";
    ctx.fillStyle = T.tipInk;
    ctx.beginPath();
    ctx.roundRect(bx, by, bw, 9, 5);
    ctx.fill();
    if (pct > 0) {
      const grad = ctx.createLinearGradient(bx, 0, bx + bw, 0);
      grad.addColorStop(0, T.accent);
      grad.addColorStop(1, T.leafBright);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(bx, by, Math.max(9, (pct / 100) * bw), 9, 5);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawAt(p) {
    const s = stateAt(p);
    ctx.clearRect(0, 0, w, h);
    backdrop(ctx, w, h);
    drawGrid();

    // residuals and scatter points
    for (const [px, py] of pts) {
      const guess = s.w * px + s.b;
      const err = guess - py;
      if (Math.abs(err) > 0.06) {
        ctx.beginPath();
        ctx.moveTo(mapX(px), mapY(py));
        ctx.lineTo(mapX(px), mapY(guess));
        ctx.strokeStyle = Math.abs(err) < 0.36 ? T.stateOkLine : T.stateWarnLine;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(mapX(px), mapY(py), 3.3, 0, Math.PI * 2);
      ctx.fillStyle = Math.abs(err) < 0.36 ? T.stateOk : T.stateWarn;
      ctx.fill();
    }

    // best-fit line
    const x1 = xMin;
    const x2 = xMax;
    const y1 = s.w * x1 + s.b;
    const y2 = s.w * x2 + s.b;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(mapX(x1), mapY(y1));
    ctx.lineTo(mapX(x2), mapY(y2));
    ctx.strokeStyle = T.leaf2;
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.shadowColor = T.leafBright;
    ctx.shadowBlur = 11;
    ctx.stroke();
    ctx.restore();

    drawChart(s);
    drawBar(s);

    if (metric.epoch) metric.epoch.textContent = `${Math.round(s.epoch)} / ${epochs[epochs.length - 1][0]}`;
    if (metric.loss) metric.loss.textContent = s.loss.toFixed(4);
    if (metric.accuracy) metric.accuracy.textContent = `${s.acc.toFixed(1)}%`;
    if (metric.line) metric.line.textContent = `y = ${s.w.toFixed(2)}x + ${s.b.toFixed(2)}`;
  }

  if (reduceMotion()) {
    drawAt(1);
    return { stop() {}, done(cb) { cb(); } };
  }

  const DURATION = 4600;
  const start = performance.now();
  let raf = 0;
  let stopped = false;
  let finished = false;
  let doneCb = () => {};

  function tick(now) {
    if (stopped) return;
    const p = Math.max(0, Math.min(1, (now - start) / DURATION));
    drawAt(p);
    if (p < 1) {
      raf = requestAnimationFrame(tick);
    } else if (!finished) {
      finished = true;
      doneCb();
    }
  }

  drawAt(0);
  raf = requestAnimationFrame(tick);

  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
    },
    done(cb) {
      doneCb = cb;
      if (finished) cb();
    }
  };
}

/* ---------- ray tracer demo: paints the pixels row by row ---------- */

function playRay(canvas, data, metric) {
  const { ctx, w, h } = setupCanvas(canvas);
  const rows = data.rows;
  if (!rows.length) return { stop() {}, done(cb) { cb(); } };
  const H = rows.length;
  const W = Math.floor(rows[0].length / 6);
  if (!W) return { stop() {}, done(cb) { cb(); } };
  const total = W * H;

  const rgb = new Uint8Array(total * 3);
  let k = 0;
  for (let y = 0; y < H; y += 1) {
    const row = rows[y] || "";
    for (let x = 0; x < W; x += 1) {
      const hex = row.slice(x * 6, x * 6 + 6);
      if (hex.length === 6) {
        rgb[k] = parseInt(hex.slice(0, 2), 16);
        rgb[k + 1] = parseInt(hex.slice(2, 4), 16);
        rgb[k + 2] = parseInt(hex.slice(4, 6), 16);
      }
      k += 3;
    }
  }

  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const octx = off.getContext("2d");
  const img = octx.createImageData(W, H);
  let painted = 0;

  if (metric.size) metric.size.textContent = `${W} × ${H}`;

  function drawAt(p) {
    const shown = Math.min(total, Math.floor(p * total));
    if (shown < painted) {
      img.data.fill(0);
      painted = 0;
    }
    for (let i = painted; i < shown; i += 1) {
      const o = i * 4;
      img.data[o] = rgb[i * 3];
      img.data[o + 1] = rgb[i * 3 + 1];
      img.data[o + 2] = rgb[i * 3 + 2];
      img.data[o + 3] = 255;
    }
    painted = shown;
    octx.putImageData(img, 0, 0);

    ctx.clearRect(0, 0, w, h);
    backdrop(ctx, w, h);

    const scale = Math.min(w / W, h / H);
    const dw = W * scale;
    const dh = H * scale;
    const dx = (w - dw) / 2;
    const dy = (h - dh) / 2;
    ctx.save();
    ctx.shadowColor = T.shadowCanvas;
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 8;
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, W, H, dx, dy, dw, dh);
    ctx.restore();

    if (p < 1 && shown > 0) {
      const row = Math.min(H - 1, Math.floor(shown / W));
      const yLine = dy + row * scale;
      const band = ctx.createLinearGradient(0, yLine - 16, 0, yLine);
      band.addColorStop(0, T.scan0);
      band.addColorStop(1, T.scan1);
      ctx.fillStyle = band;
      ctx.fillRect(dx, yLine - 16, dw, 16);
      ctx.fillStyle = T.scan2;
      ctx.fillRect(dx, yLine, dw, Math.max(1.5, scale * 0.25));
    }

    if (metric.rays) metric.rays.textContent = `${shown.toLocaleString("en-US")} / ${total.toLocaleString("en-US")}`;
  }

  if (reduceMotion()) {
    drawAt(1);
    return { stop() {}, done(cb) { cb(); } };
  }

  const DURATION = 3600;
  const start = performance.now();
  let raf = 0;
  let stopped = false;
  let finished = false;
  let doneCb = () => {};

  function tick(now) {
    if (stopped) return;
    const p = Math.max(0, Math.min(1, (now - start) / DURATION));
    drawAt(p);
    if (p < 1) {
      raf = requestAnimationFrame(tick);
    } else if (!finished) {
      finished = true;
      doneCb();
    }
  }

  drawAt(0);
  raf = requestAnimationFrame(tick);

  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
    },
    done(cb) {
      doneCb = cb;
      if (finished) cb();
    }
  };
}

/* ---------- the page ---------- */

export function renderLanding(host) {
  let pythonWarm = false;
  function warmPython() {
    if (pythonWarm) return;
    pythonWarm = true;
    try {
      preload().catch(() => {});
    } catch {
      /* the demo run will surface any load error */
    }
  }

  const groups = UNIT_GROUPS.map((group, gi) => {
    const units = UNITS.map((cat, i) => ({ cat, n: i + 1 })).filter(({ n }) => n >= group.from && n <= group.to);
    return { ...group, gi, units };
  });

  const unitGroups = groups
    .map(
      (group) => `<section class="unit-group">
        <button class="unit-group-toggle" type="button" aria-expanded="false" aria-controls="unit-group-${group.gi}" data-group-toggle="${group.gi}">
          <span class="unit-group-title">${esc(group.name)}</span>
          <span class="unit-group-count">${group.units.length} ${group.units.length === 1 ? "unit" : "units"}</span>
          <span class="unit-group-chevron" aria-hidden="true">${SVG_CHEVRON}</span>
        </button>
        <div class="unit-group-panel" id="unit-group-${group.gi}" aria-hidden="true" inert>
          <ul class="unit-group-list">
            ${group.units
              .map(
                ({ cat, n }) => `<li><a class="unit-group-link" href="#/start">
                  <span class="unit-group-num">${String(n).padStart(2, "0")}</span>
                  <span class="unit-group-name">${esc(cat.name)}</span>
                </a></li>`
              )
              .join("")}
          </ul>
        </div>
      </section>`
    )
    .join("");

  const DEMO_LABELS = { turtle: "Turtle drawing", model: "Model training", ray: "Ray tracer" };
  const demoCards = DEMO_KEYS.map((key, i) => {
    const demo = DEMOS[key];
    const on = i === 0;
    const poster = key === "turtle"
      ? `<div class="demo-poster" data-poster="turtle">
          <div class="demo-stage"><img class="demo-poster-img" src="assets/landing/turtle-poster.svg?v=218" width="730" height="548" alt="${esc(demo.alt)}" decoding="async" /></div>
        </div>`
      : "";
    return `<article class="demo demo--${key}" id="demo-panel-${key}" role="tabpanel" aria-labelledby="demo-tab-${key}" data-demo="${key}"${on ? "" : " hidden"}>
      <div class="demo-head">
        <div class="demo-title">
          <span class="demo-dot" aria-hidden="true"></span>
          <h3 class="demo-name">${esc(DEMO_LABELS[key] || demo.name)}</h3>
        </div>
        <div class="demo-controls">
          <span class="demo-status" data-status="${key}" role="status"></span>
          <button class="btn btn--primary btn--sm demo-run" type="button" data-run="${key}" aria-label="Run the ${esc(demo.name.toLowerCase())} demo">Run</button>
        </div>
      </div>
      <div class="demo-body">
        <div class="demo-pane demo-pane--code">
          <div class="demo-pane-head"><span>Python</span></div>
          <pre class="demo-code" data-code="${key}" tabindex="0" role="group" aria-label="${esc(demo.name)} Python code"></pre>
          <div class="demo-outline"><span class="demo-outline-mark" aria-hidden="true">›</span><code data-outline="${key}">${esc(demo.outLine)}</code></div>
        </div>
        <div class="demo-pane demo-pane--preview">
          <div class="demo-pane-head"><span>Output</span><span>Real output · press Run to replay</span></div>
          ${poster}
          <div class="demo-placeholder" data-placeholder="${key}" aria-hidden="true"${key === "turtle" ? " hidden" : ""}>
            <span class="demo-ghost"></span><span class="demo-ghost"></span><span class="demo-ghost"></span>
          </div>
          <div class="demo-preview" data-preview="${key}" hidden>
            <div class="demo-stage"><canvas class="demo-canvas" data-canvas="${key}" role="img" aria-label="${esc(demo.alt)}"></canvas></div>
          </div>
        </div>
      </div>
    </article>`;
  }).join("");

  const TRY_CODE = 'greeting = "hello"\nprint(greeting)\nprint(3 + 4)';

  host.innerHTML = `
  <div class="land">
    <header class="land-top">
      <a class="brand" href="#/">
        <span class="brand-mark" aria-hidden="true">${brandMarkSvg("landtop")}</span>
        <span class="brand-text">Bytelette</span>
      </a>
      <div class="land-top-actions">
        <a class="btn btn--ghost" href="#/login">Sign in</a>
        <a class="btn btn--primary" href="#/start">Start</a>
      </div>
    </header>

    <section class="hero">
      <div class="hero-art" aria-hidden="true">
        <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
          <defs><mask id="hero-art-bite"><rect width="64" height="64" fill="white"/><circle cx="54" cy="11" r="13" fill="black"/></mask></defs>
          <g mask="url(#hero-art-bite)" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="5" y="7" width="52" height="51" rx="16"/></g>
          <circle cx="22" cy="25" r="4.2" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <circle cx="35.5" cy="20.5" r="3.3" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <circle cx="22.5" cy="41" r="4" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <rect x="34.5" y="42" width="26" height="18" rx="9" fill="none" stroke="currentColor" stroke-width="1.4"/>
          <path d="M41.2 47.3l4 3.3-4 3.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M49.6 53h5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
        </svg>
      </div>
      <h1 class="hero-title"><span class="hero-line">Learn to code,</span> <span class="hero-line">one little byte at a time.</span></h1>
      <div class="hero-copy">
        <p class="hero-kicker"><span class="hero-kicker-dot" aria-hidden="true"></span>Free to try · No signup needed</p>
        <p class="hero-lead">Short, friendly Python lessons for people who never wrote code. Read four small slides. Solve one tiny task. It all runs right here in your browser.</p>
        <div class="hero-actions">
          <a class="btn btn--primary btn--lg" href="#/start">Start now</a>
          <a class="btn btn--soft btn--lg" href="#/login">I have an account</a>
        </div>
        <p class="hero-note">No card. No install. Your first lesson takes about five minutes.</p>
        <ul class="hero-facts">
          <li>${SVG_CHECK} 77 units, one path</li>
          <li>${SVG_CHECK} No install</li>
          <li>${SVG_CHECK} Progress saved</li>
        </ul>
      </div>

      <div class="hero-try">
        <div class="hero-cookie" aria-hidden="true">${brandMarkSvg("hero")}</div>
        <div class="try-card" data-try>
          <div class="try-top">
            <span class="try-step">Lesson 1 · Print</span>
            <span class="try-state" data-try-state>Ready</span>
          </div>
          <div class="try-progress" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i></div>
          <p class="try-title">Your first line of code.</p>
          <pre class="try-code" aria-label="Python code"><code>${hl(TRY_CODE)}</code></pre>
          <button class="btn btn--primary btn--lg try-run" type="button" data-try-run>Run the code</button>
          <div class="try-out-wrap">
            <span class="try-out-label">Output</span>
            <pre class="try-out" data-try-out aria-live="polite"><span class="try-out-hint">Press Run. Python runs on this page.</span></pre>
          </div>
        </div>
        <p class="try-note">Real Python. It loads once, about 20 MB, then runs on your device.</p>
      </div>
    </section>

    <section class="band band--green" id="how">
      <div class="band-head">
        <h2>One lesson, four small steps.</h2>
        <p>Short enough for a coffee break. Small enough to finish.</p>
      </div>
      <ol class="steps">
        <li class="step"><span class="step-no">1</span><div class="step-copy"><h3>Read</h3><p>Four short slides. One idea on each, in plain words.</p></div></li>
        <li class="step"><span class="step-no">2</span><div class="step-copy"><h3>Try</h3><p>Type the example yourself. It runs in the page, not on a server.</p></div></li>
        <li class="step"><span class="step-no">3</span><div class="step-copy"><h3>Check</h3><p>One tiny task. If it is wrong, you get a hint, not a red wall.</p></div></li>
        <li class="step"><span class="step-no">4</span><div class="step-copy"><h3>Keep</h3><p>A tick on your path, and a new entry in your reference sheet.</p></div></li>
      </ol>
    </section>

    <section class="band daily-band" id="daily">
      <div class="daily-call">
        <div class="daily-call-copy">
          <p class="daily-call-kicker">Byte for Byte · Daily game</p>
          <h2>One small task a day. Rare code scores higher.</h2>
          <p>Read the task. Write code that works. Check your code. If few players use your method, you get a higher score.</p>
          <div class="daily-call-actions">
            <a class="btn btn--primary btn--lg" href="#/daily">Play today's Byte for Byte</a>
            <span class="daily-call-fact">Same task for everyone · New at midnight your time</span>
          </div>
        </div>
        <div class="daily-call-preview" aria-hidden="true">
          <div class="daily-call-preview-head"><span>Sample approach spread</span><span>Sample data, not live</span></div>
          <p class="daily-call-preview-q">Write a Python function that returns the sum of a list of numbers.</p>
          <div class="daily-mini-row"><code>sum(items)</code><span class="daily-mini-bar"><i style="width:38%"></i></span><b>38%</b></div>
          <div class="daily-mini-row"><code>for loop</code><span class="daily-mini-bar"><i style="width:18%"></i></span><b>18%</b></div>
          <div class="daily-mini-row"><code>sum(generator)</code><span class="daily-mini-bar"><i style="width:12%"></i></span><b>12%</b></div>
          <div class="daily-mini-row"><code>functools.reduce</code><span class="daily-mini-bar"><i style="width:7%"></i></span><b>7%</b></div>
          <div class="daily-mini-row is-rare"><code>math.fsum</code><span class="daily-mini-bar"><i style="width:4%"></i></span><b>4%</b></div>
          <p class="daily-call-preview-note">Example numbers only. Real scores come from players each day.</p>
          <div class="daily-streak">
            <span class="daily-streak-label">Sample streak</span>
            <span class="daily-streak-dots" aria-hidden="true"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i></span>
            <b>4 / 7</b>
          </div>
        </div>
      </div>
    </section>

    <section class="band band--demos" id="demos">
      <div class="band-head band-head--row">
        <div>
          <h2>Watch code draw.</h2>
          <p>Three real programs. Pick one, press Run, and watch what Python makes.</p>
        </div>
        <div class="demo-tabs" role="tablist" aria-label="Code demos">
          <button class="demo-tab on" type="button" role="tab" id="demo-tab-turtle" aria-controls="demo-panel-turtle" aria-selected="true" data-demo-tab="turtle">Turtle</button>
          <button class="demo-tab" type="button" role="tab" id="demo-tab-model" aria-controls="demo-panel-model" aria-selected="false" tabindex="-1" data-demo-tab="model">Model training</button>
          <button class="demo-tab" type="button" role="tab" id="demo-tab-ray" aria-controls="demo-panel-ray" aria-selected="false" tabindex="-1" data-demo-tab="ray">Ray tracer</button>
        </div>
      </div>
      <div class="demo-grid">${demoCards}</div>
    </section>

    <section class="band" id="units">
      <div class="band-head">
        <h2>Start anywhere.</h2>
        <p>Start at the top, or jump to a group that fits. Tap a group to see its units.</p>
      </div>
      <div class="unit-groups">${unitGroups}</div>
    </section>

    <section class="land-cta">
      <span class="cta-cookie" aria-hidden="true">${brandMarkSvg("cta")}</span>
      <h2>Start with one lesson.</h2>
      <p>Five minutes. You keep the progress.</p>
      <a class="btn btn--primary btn--lg" href="#/start">Start now</a>
    </section>

    <footer class="land-foot">
      <span class="brand">
        <span class="brand-mark" aria-hidden="true">${brandMarkSvg("landfoot")}</span>
        <span class="brand-text">Bytelette</span>
      </span>
      <span class="land-tag">Learn to code, one byte at a time.</span>
      <span class="land-fine">No install. Runs in your browser. · <a href="#/login">Sign in</a> · <a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · <span data-build></span></span>
    </footer>
  </div>`;

  const stopHero = startTryLesson(host);

  // The code is already on show; Run types it out again and replays the output.
  DEMO_KEYS.forEach((key) => {
    const codeEl = host.querySelector(`[data-code="${key}"]`);
    if (!codeEl) return;
    codeEl.innerHTML = fullCodeHtml(DEMOS[key].code);
    codeEl.classList.add("is-written");
  });

  /* ---------- demo tabs: one big stage at a time ---------- */

  let activeDemo = DEMO_KEYS[0];

  function showDemo(key) {
    if (!DEMOS[key]) return;
    activeDemo = key;
    host.querySelectorAll("[data-demo-tab]").forEach((tab) => {
      const on = tab.dataset.demoTab === key;
      tab.classList.toggle("on", on);
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
    });
    host.querySelectorAll("[data-demo]").forEach((card) => {
      card.hidden = card.dataset.demo !== key;
    });
  }

  host.querySelectorAll("[data-demo-tab]").forEach((tab) => {
    tab.addEventListener("click", () => showDemo(tab.dataset.demoTab));
    tab.addEventListener("keydown", (event) => {
      const all = [...host.querySelectorAll("[data-demo-tab]")];
      const at = all.indexOf(tab);
      let next = null;
      if (event.key === "ArrowRight") next = all[(at + 1) % all.length];
      else if (event.key === "ArrowLeft") next = all[(at - 1 + all.length) % all.length];
      else if (event.key === "Home") next = all[0];
      else if (event.key === "End") next = all[all.length - 1];
      if (!next) return;
      event.preventDefault();
      showDemo(next.dataset.demoTab);
      next.focus();
    });
  });

  /* unit drop-downs */

  function setGroup(toggle, open) {
    const group = toggle.closest(".unit-group");
    const panel = host.querySelector(`#${toggle.getAttribute("aria-controls")}`);
    if (!group || !panel) return;
    toggle.setAttribute("aria-expanded", String(open));
    group.classList.toggle("is-open", open);
    panel.inert = !open;
    panel.setAttribute("aria-hidden", String(!open));
  }

  host.querySelectorAll("[data-group-toggle]").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      setGroup(toggle, toggle.getAttribute("aria-expanded") !== "true");
    });
  });

  /* demos */

  let alive = true;
  const active = {};
  const tokens = {};
  const typingRaf = {};
  const typingDone = {};

  function stopDemo(key) {
    if (active[key]) {
      active[key].stop();
      delete active[key];
    }
  }

  function cancelTyping(key) {
    if (typingRaf[key]) cancelAnimationFrame(typingRaf[key]);
    delete typingRaf[key];
    if (typingDone[key]) {
      const done = typingDone[key];
      delete typingDone[key];
      done();
    }
  }

  function fullCodeHtml(code) {
    return code
      .split("\n")
      .map((line, i) => `<span class="demo-line" style="--ln:${i}">${hl(line)}</span>`)
      .join("\n");
  }

  // Render the whole code block, with lines not typed yet hidden so the pane
  // never jumps. The line being written gets the caret and a soft highlight.
  function typedCodeHtml(code, visibleCount, activeLine) {
    let left = visibleCount;
    return code
      .split("\n")
      .map((line, i) => {
        if (left <= 0) {
          return `<span class="demo-line is-waiting" style="--ln:${i}">${hl(line) || " "}</span>`;
        }
        const shown = line.slice(0, left);
        const typingHere = activeLine && left <= line.length;
        left -= line.length;
        if (left > 0) left -= 1;
        return `<span class="demo-line${typingHere ? " is-active" : ""}" style="--ln:${i}">${hl(shown)}${
          typingHere ? '<span class="demo-caret" aria-hidden="true"></span>' : ""
        }</span>`;
      })
      .join("\n");
  }

  // Type the code out, then resolve. With reduced motion the code is already
  // written, so the finished preview can show without any typing animation.
  function typeCode(key) {
    const demo = DEMOS[key];
    const codeEl = host.querySelector(`[data-code="${key}"]`);
    return new Promise((resolve) => {
      cancelTyping(key);
      const finish = () => {
        delete typingRaf[key];
        delete typingDone[key];
        if (codeEl && codeEl.isConnected) {
          codeEl.innerHTML = fullCodeHtml(demo.code);
          codeEl.classList.add("is-written");
        }
        resolve();
      };
      typingDone[key] = finish;
      if (!codeEl) {
        finish();
        return;
      }
      codeEl.classList.remove("is-written", "is-run");
      if (reduceMotion()) {
        finish();
        return;
      }
      const total = demo.code.length;
      const duration = Math.min(1350, Math.max(800, total * 0.85));
      const start = performance.now();
      // All lines keep their space from the first frame, so scroll the window
      // to keep the line being written in view. On a phone this is the
      // difference between watching code appear and watching a blank pane.
      const followLine = () => {
        const active = codeEl.querySelector(".demo-line.is-active");
        if (!active) return;
        const box = codeEl.getBoundingClientRect();
        const line = active.getBoundingClientRect();
        const top = line.top - box.top + codeEl.scrollTop;
        if (line.bottom > box.bottom - 10 || line.top < box.top) {
          codeEl.scrollTop = Math.max(0, top - codeEl.clientHeight * 0.45);
        }
      };
      codeEl.scrollTop = 0;
      codeEl.innerHTML = typedCodeHtml(demo.code, 0, true);
      const frame = (now) => {
        if (!alive) return;
        delete typingRaf[key];
        const p = Math.min(1, (now - start) / duration);
        if (p >= 1) {
          finish();
          return;
        }
        codeEl.innerHTML = typedCodeHtml(demo.code, Math.max(1, Math.floor(p * total)), true);
        followLine();
        typingRaf[key] = requestAnimationFrame(frame);
      };
      typingRaf[key] = requestAnimationFrame(frame);
    });
  }

  let cheerTimer = 0;
  function cheerCookie() {
    const cookie = host.querySelector(".hero-cookie");
    if (!cookie) return;
    cookie.classList.remove("is-cheer");
    void cookie.offsetWidth;
    cookie.classList.add("is-cheer");
    clearTimeout(cheerTimer);
    cheerTimer = setTimeout(() => cookie.classList.remove("is-cheer"), 1200);
  }

  function showDemoError(key, label, message) {
    const status = host.querySelector(`[data-status="${key}"]`);
    const poster = host.querySelector(`[data-poster="${key}"]`);
    const placeholder = host.querySelector(`[data-placeholder="${key}"]`);
    const preview = host.querySelector(`[data-preview="${key}"]`);
    const codeEl = host.querySelector(`[data-code="${key}"]`);
    if (status) {
      status.classList.remove("is-done");
      status.textContent = `${label}: ${message}`;
    }
    if (poster) poster.hidden = false;
    if (placeholder) placeholder.hidden = Boolean(poster);
    if (preview) {
      preview.hidden = true;
      preview.classList.remove("is-error");
    }
    if (codeEl) codeEl.classList.add("is-written");
  }

  async function runDemo(key) {
    const demo = DEMOS[key];
    const button = host.querySelector(`[data-run="${key}"]`);
    const status = host.querySelector(`[data-status="${key}"]`);
    const canvas = host.querySelector(`[data-canvas="${key}"]`);
    const card = host.querySelector(`[data-demo="${key}"]`);
    const poster = host.querySelector(`[data-poster="${key}"]`);
    const placeholder = host.querySelector(`[data-placeholder="${key}"]`);
    const preview = host.querySelector(`[data-preview="${key}"]`);
    const codeEl = host.querySelector(`[data-code="${key}"]`);
    if (!demo || !button || !status || !canvas || !card || !placeholder || !preview || !codeEl) return;

    tokens[key] = (tokens[key] || 0) + 1;
    const token = tokens[key];
    cancelTyping(key);
    stopDemo(key);

    button.disabled = true;
    status.classList.remove("is-done");
    status.textContent = "";
    const outline = host.querySelector(`[data-outline="${key}"]`);
    if (outline) outline.textContent = demo.outLine;
    card.removeAttribute("aria-busy");
    card.setAttribute("aria-busy", "true");
    card.classList.remove("is-running", "is-done");
    preview.hidden = true;
    preview.classList.remove("is-error");
    if (poster) poster.hidden = true;
    placeholder.hidden = false;
    codeEl.classList.remove("is-run");

    // Type the code while Python computes in parallel. Both start right now.
    const typed = typeCode(key);
    let result;
    try {
      result = await runPython(demo.code);
    } catch (err) {
      result = { error: String((err && err.message) || err || "Python did not run.") };
    }
    await typed;
    if (!alive || !canvas.isConnected || tokens[key] !== token) return;

    button.disabled = false;
    card.removeAttribute("aria-busy");

    if (result.timeout) {
      showDemoError(key, "Stopped", "That took too long, so it was stopped. Press Run to try again.");
      return;
    }
    if (result.loadError) {
      showDemoError(key, "Needs the network", "Python needs the network the first time. Connect, then press Run again.");
      return;
    }
    if (result.error) {
      showDemoError(key, "Error", result.error);
      return;
    }

    // Only now, when the demo is actually running, reveal the preview pane.
    placeholder.hidden = true;
    preview.hidden = false;
    card.classList.add("is-running");
    codeEl.classList.add("is-run");
    // Start the run highlight from line one, even if typing scrolled to the end.
    codeEl.scrollTop = 0;

    let parsed;
    let player;
    if (key === "turtle") {
      parsed = parseTurtle(result.output);
      player = playTurtle(canvas, parsed, {});
    } else if (key === "model") {
      parsed = parseModel(result.output);
      player = playModel(canvas, parsed, {});
    } else {
      parsed = parseRay(result.output);
      player = playRay(canvas, parsed, {});
    }

    if (outline && parsed && parsed.human) outline.textContent = parsed.human.trim().replace(/\n+/g, " · ");
    status.textContent = demo.activeText;
    active[key] = player;
    player.done(() => {
      if (!alive || tokens[key] !== token) return;
      card.classList.remove("is-running");
      card.classList.add("is-done");
      codeEl.classList.remove("is-run");
      status.textContent = "Done";
      status.classList.add("is-done");
      cheerCookie();
    });
  }

  host.querySelectorAll("[data-run]").forEach((button) => {
    button.addEventListener("click", () => runDemo(button.dataset.run));
  });

  // Wait until the demo area is about one screen away before loading Python.
  // Never start on page load: keep the margin inside the gap to the section.
  // Only the visible demo starts, so its canvas is laid out before it draws.
  const cleanups = [];
  const screen = Math.max(600, Math.round(window.innerHeight || 800));
  const demoSection = host.querySelector("#demos");
  if (demoSection) {
    const gap = Math.round(demoSection.getBoundingClientRect().top + window.scrollY - window.innerHeight);
    const margin = gap > 0 ? Math.max(0, Math.min(screen, gap - 150)) : screen;
    cleanups.push(onceInView(demoSection, warmPython, `${margin}px 0px ${margin}px 0px`));
    cleanups.push(onceInView(demoSection, warmPython, "160px 0px 160px 0px"));
  }

  return () => {
    alive = false;
    clearTimeout(cheerTimer);
    stopHero();
    cleanups.forEach((stop) => {
      if (typeof stop === "function") stop();
    });
    DEMO_KEYS.forEach(cancelTyping);
    DEMO_KEYS.forEach(stopDemo);
  };
}

const SVG_CHECK =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12.5l5 5L19.5 6.5"/></svg>';
const SVG_CHEVRON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

/* ---------- the first lesson in the hero: a real run of real Python ---------- */

function startTryLesson(host) {
  const card = host.querySelector("[data-try]");
  const runBtn = host.querySelector("[data-try-run]");
  const outEl = host.querySelector("[data-try-out]");
  const stateEl = host.querySelector("[data-try-state]");
  if (!card || !runBtn || !outEl || !stateEl) return () => {};

  const CODE = 'greeting = "hello"\nprint(greeting)\nprint(3 + 4)';
  let alive = true;
  let busy = false;
  let warmed = false;

  const warm = () => {
    if (warmed) return;
    warmed = true;
    try {
      preload().catch(() => {});
    } catch (err) {
      /* the run will show any load error */
    }
  };

  let observer = null;
  if ("IntersectionObserver" in window) {
    observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          warm();
          observer.disconnect();
          observer = null;
        }
      },
      { rootMargin: "320px 0px 320px 0px" }
    );
    observer.observe(card);
  } else {
    warm();
  }

  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  function setState(text, tone) {
    stateEl.textContent = text;
    if (tone) stateEl.dataset.tone = tone;
    else delete stateEl.dataset.tone;
  }

  function showHint(text) {
    outEl.innerHTML = `<span class="try-out-hint">${esc(text)}</span>`;
  }

  async function run() {
    if (busy) return;
    busy = true;
    warm();
    runBtn.disabled = true;
    card.classList.remove("is-done", "is-error");
    outEl.textContent = "";
    setState("Loading Python…", "wait");
    showHint("Python loads once, about 20 MB. This can take a few seconds.");

    let result;
    try {
      result = await runPython(CODE);
    } catch (err) {
      result = { output: "", error: String((err && err.message) || err || "Python did not run.") };
    }
    if (!alive) return;
    busy = false;
    runBtn.disabled = false;

    if (result.loadError) {
      card.classList.add("is-error");
      setState("Needs the network", "bad");
      showHint("Python needs the network the first time. Connect, then press Run again.");
      return;
    }
    if (result.timeout) {
      card.classList.add("is-error");
      setState("Stopped", "bad");
      showHint("That took too long, so it was stopped. Press Run to try again.");
      return;
    }
    if (result.error) {
      card.classList.add("is-error");
      setState("Error", "bad");
      outEl.textContent = String(result.error);
      return;
    }

    outEl.textContent = "";
    const lines = String(result.output || "").replace(/\n+$/, "").split("\n");
    if (reduceMotion()) {
      outEl.textContent = lines.join("\n");
    } else {
      for (let i = 0; i < lines.length; i += 1) {
        if (!alive) return;
        await wait(i === 0 ? 90 : 240);
        if (!alive) return;
        outEl.textContent += `${i ? "\n" : ""}${lines[i]}`;
      }
    }
    card.classList.add("is-done");
    setState("Lesson done", "ok");
    runBtn.textContent = "Run again";
  }

  runBtn.addEventListener("click", run);

  return () => {
    alive = false;
    if (observer) observer.disconnect();
  };
}
