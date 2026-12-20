// Motion: one set of timings and one spring for the whole app.
// Nothing here runs when the visitor asks for less motion.

export const T = { fast: 140, normal: 280, slow: 520 };

// The one spring. CSS uses it; the small script below uses the same feel.
export const SPRING = "cubic-bezier(.34, 1.56, .64, 1)";

export function reduceMotion() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// A real spring, integrated per frame. Used for small pushes and reward pops.
export function springValue({
  from = 0,
  to = 1,
  stiffness = 190,
  damping = 16,
  mass = 1,
  onUpdate,
  onDone
}) {
  let x = from;
  let v = 0;
  let last = performance.now();
  let raf = 0;
  let stopped = false;

  function frame(now) {
    if (stopped) return;
    const dt = Math.min(0.032, (now - last) / 1000);
    last = now;
    const force = -stiffness * (x - to) - damping * v;
    v += (force / mass) * dt;
    x += v * dt;
    if (onUpdate) onUpdate(x, v);
    if (Math.abs(v) < 0.02 && Math.abs(x - to) < 0.002) {
      if (onUpdate) onUpdate(to, 0);
      if (onDone) onDone();
      return;
    }
    raf = requestAnimationFrame(frame);
  }

  raf = requestAnimationFrame(frame);

  return {
    stop() {
      stopped = true;
      cancelAnimationFrame(raf);
    },
    set(next) {
      to = next;
    },
    get value() {
      return x;
    }
  };
}

// A number that counts up once, the first time it is seen.
export function countUp(el, to, { ms = 900, suffix = "" } = {}) {
  if (!el) return;
  if (reduceMotion()) {
    el.textContent = `${to}${suffix}`;
    return;
  }
  const start = performance.now();
  function step(now) {
    const p = Math.min(1, (now - start) / ms);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = `${Math.round(to * eased)}${suffix}`;
    if (p < 1) requestAnimationFrame(step);
  }
  el.textContent = `0${suffix}`;
  requestAnimationFrame(step);
}

// Gives each child a turn number, so CSS can stagger the pop-in.
export function stagger(host, selector = "[data-pop]") {
  if (!host) return;
  host.querySelectorAll(selector).forEach((node, i) => {
    node.style.setProperty("--i", String(i));
  });
}

// Runs a callback once, when the element first comes into view.
export function onceInView(el, run, margin = "120px") {
  if (!el) return () => {};
  if (!("IntersectionObserver" in window)) {
    run();
    return () => {};
  }
  let done = false;
  const io = new IntersectionObserver(
    (entries) => {
      if (done) return;
      if (entries.some((e) => e.isIntersecting)) {
        done = true;
        io.disconnect();
        run();
      }
    },
    { rootMargin: margin }
  );
  io.observe(el);
  return () => io.disconnect();
}

// Colours come from the design tokens in css/styles.css, so a theme change
// reaches the canvas too.
export function cssToken(name, fallback = "") {
  try {
    if (typeof document === "undefined" || !document.documentElement) return fallback;
    const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return value || fallback;
  } catch {
    return fallback;
  }
}

const CONFETTI_FALLBACK = ["#f2a93b", "#ffd89b", "#8ed49a", "#f7f0e7", "#e09a2c"];
const CHALLENGE_FALLBACK = ["#ff8a54", "#f6ac3c", "#ffd08a", "#ffb37a", "#fff0d6"];
const CONFETTI = CONFETTI_FALLBACK.map((color, i) => cssToken(`--confetti-${i + 1}`, color));
const CHALLENGE_CONFETTI = CHALLENGE_FALLBACK.map((color, i) => cssToken(`--challenge-paper-${i + 1}`, color));

// A short burst of paper. Skipped when motion is reduced.
export function burst(x = window.innerWidth / 2, y = window.innerHeight * 0.4, count = 80, palette = CONFETTI) {
  if (reduceMotion()) return;
  const canvas = document.createElement("canvas");
  canvas.className = "burst-canvas";
  document.body.appendChild(canvas);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const pieces = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 4 + Math.random() * 6,
      spin: (Math.random() - 0.5) * 0.4,
      rot: Math.random() * Math.PI,
      color: palette[Math.floor(Math.random() * palette.length)],
      life: 1
    };
  });

  const start = performance.now();
  function frame(now) {
    const p = (now - start) / 1600;
    ctx.clearRect(0, 0, w, h);
    for (const piece of pieces) {
      piece.vy += 0.22;
      piece.vx *= 0.99;
      piece.x += piece.vx;
      piece.y += piece.vy;
      piece.rot += piece.spin;
      piece.life = Math.max(0, 1 - p);
      ctx.save();
      ctx.globalAlpha = piece.life;
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.rot);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 4, piece.size, piece.size / 2);
      ctx.restore();
    }
    if (p < 1) requestAnimationFrame(frame);
    else canvas.remove();
  }
  requestAnimationFrame(frame);
}

// Warm paper for challenge takeovers.
export const CHALLENGE_PAPER = CHALLENGE_CONFETTI;
