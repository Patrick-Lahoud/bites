// The Path tab: the unit trail and the lesson path for one unit.
// Loaded only when the path or a unit opens.

import { CATEGORIES, loadCategory } from "../course-meta.js?v=223";
import { reduceMotion } from "../motion.js?v=223";
import {
  view,
  state,
  saveState,
  isDone,
  itemUnlocked,
  catDone,
  catTotal,
  categoryComplete,
  categoryUnlocked,
  findCat,
  currentCatId,
  setActive,
  showUnitLoadError,
  isCurrent,
  ICON,
  esc,
  sentenceCase,
  pad
} from "../app.js?v=223";

let trailObserver = null;

// A lesson keeps its number on the path, done or not. A challenge is a star
// and the exit ticket is a flag. Colour says what is finished.
function nodeMarkup(item) {
  if (item.kind === "exit") return `<span class="node">${ICON.flag}</span>`;
  if (item.kind === "challenge") return `<span class="node">${ICON.star}</span>`;
  return `<span class="node">${pad(item.id)}</span>`;
}

// The trail moves left and right, like a path, not a list.
const WIND = [0, 34, 62, 78, 62, 34, 0, -34, -62, -78, -62, -34];

function pathRow(cat, item, index) {
  const done = isDone(cat.id, item.id);
  const unlocked = itemUnlocked(cat, item);
  const current =
    unlocked && !done && !cat.items.some((it) => it.id < item.id && !isDone(cat.id, it.id));
  const stateName = done ? "done" : current ? "current" : unlocked ? "open" : "locked";
  const kind = item.kind === "exit" ? "Exit ticket" : item.kind === "challenge" ? "Challenge" : "";
  const kindIcon = item.kind === "exit" ? ICON.flag : ICON.star;
  // Once a level is done, its tag (Challenge, Exit ticket) stays out of the
  // way. The name, the number or star, and the done colour stay. Fresh levels
  // still show their tag.
  const kindChip = done
    ? ""
    : current && !kind
    ? '<span class="node-kind node-kind--go">Start</span>'
    : kind
    ? `<span class="node-kind">${kindIcon} ${kind}</span>`
    : "";

  return `
    <li class="trail-item is-${stateName}${item.kind === "challenge" ? " is-challenge" : ""}" style="--x:${WIND[index % WIND.length]}px">
      <button class="path-row" data-item="${item.id}" ${unlocked ? "" : "disabled"} type="button" data-no-sound aria-label="${esc(
        sentenceCase(item.title)
      )}${kind ? `, ${kind.toLowerCase()}` : ""}${unlocked ? "" : ", locked"}">
        <span class="node-wrap">
          ${current ? '<span class="halo" aria-hidden="true"></span>' : ""}
          ${nodeMarkup(item)}
        </span>
        <span class="path-meta">
          <span class="node-label${current ? " is-current" : ""}">${esc(sentenceCase(item.title))}</span>
          ${kindChip}
        </span>
      </button>
    </li>`;
}

/* ---------- the curved line under the nodes ---------- */

function drawTrail(section) {
  if (!section || !section.isConnected) return;
  const wrap = section.querySelector(".trail-wrap");
  const svg = section.querySelector(".trail-line");
  if (!wrap || !svg) return;
  const nodes = [...section.querySelectorAll(".node")];
  if (nodes.length < 2) return;
  const box = wrap.getBoundingClientRect();
  if (!box.width || !box.height) return;

  svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
  svg.setAttribute("width", String(Math.round(box.width)));
  svg.setAttribute("height", String(Math.round(box.height)));

  const points = nodes.map((node) => {
    const r = node.getBoundingClientRect();
    return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
  });

  let d = `M${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
  for (let i = 1; i < points.length; i += 1) {
    const a = points[i - 1];
    const b = points[i];
    const mid = (a.y + b.y) / 2;
    d += ` C${a.x.toFixed(1)} ${mid.toFixed(1)} ${b.x.toFixed(1)} ${mid.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }

  const done = nodes.filter((node) => node.closest(".trail-item").classList.contains("is-done")).length;
  const ratio = Math.min(1, (done + 0.45) / Math.max(1, nodes.length - 1));

  const base = document.createElementNS("http://www.w3.org/2000/svg", "path");
  base.setAttribute("d", d);
  base.setAttribute("class", "trail-base");
  const gain = document.createElementNS("http://www.w3.org/2000/svg", "path");
  gain.setAttribute("d", d);
  gain.setAttribute("class", "trail-gain");

  svg.replaceChildren(base, gain);
  const length = gain.getTotalLength();
  const target = Math.ceil(length * (1 - ratio));
  gain.style.strokeDasharray = String(Math.ceil(length));
  if (reduceMotion()) {
    gain.style.strokeDashoffset = String(target);
  } else {
    gain.style.strokeDashoffset = String(Math.ceil(length));
    requestAnimationFrame(() => {
      if (gain.isConnected) gain.style.strokeDashoffset = String(target);
    });
  }
}

function watchTrail(section) {
  if (trailObserver) trailObserver.disconnect();
  if (!section || !("ResizeObserver" in window)) return;
  trailObserver = new ResizeObserver(() => drawTrail(section));
  trailObserver.observe(section.querySelector(".trail-wrap"));
}

/* ---------- the path page ---------- */



async function renderPath(token) {
  setActive(null);
  await renderCategory(currentCatId(), token);
}

async function renderCategory(catId, token) {
  const cat = findCat(catId);
  if (!cat || !categoryUnlocked(cat)) {
    location.hash = "#/categories";
    return;
  }

  try {
    await loadCategory(cat.id);
  } catch (err) {
    if (isCurrent(token)) showUnitLoadError();
    return;
  }
  if (!isCurrent(token)) return;

  setActive(cat, null);
  if (state.lastCat !== cat.id) {
    state.lastCat = cat.id;
    saveState();
  }

  const done = catDone(cat);
  const total = catTotal(cat);
  const complete = categoryComplete(cat);
  const index = CATEGORIES.indexOf(cat);
  const pct = total ? Math.round((done / total) * 100) : 0;
  const nextCat = CATEGORIES[index + 1];

  let sub;
  if (!total) sub = "Nothing here yet.";
  else if (complete) sub = nextCat ? "Unit complete. The next unit is open." : "Unit complete. That is every unit for now.";
  else sub = cat.tagline || "Your saved lessons.";

  const nextUnit =
    complete && nextCat
      ? `<a class="next-unit" href="#/category/${nextCat.id}">
           <span class="next-unit-kicker">Next unit</span>
           <span class="next-unit-name">${esc(nextCat.name)}</span>
           <span class="next-unit-go" aria-hidden="true">→</span>
         </a>`
      : "";

  view.innerHTML = `
    <section class="screen path-page">
      <a class="daily-strip" href="#/daily">
        <span class="daily-strip-icon" aria-hidden="true">${ICON.star}</span>
        <span class="daily-strip-copy">
          <span class="daily-strip-kicker">Byte for Byte · Daily game</span>
          <span class="daily-strip-title">One small Python task a day. Rare code scores higher.</span>
        </span>
        <span class="daily-strip-go">Play today's Byte for Byte <span aria-hidden="true">→</span></span>
      </a>
      <div class="unit-hero">
        <div class="unit-hero-top">
          <div>
            <p class="kicker">Unit ${index + 1}</p>
            <h1>${esc(cat.name)}</h1>
            <p class="unit-hero-sub">${esc(sub)}</p>
          </div>
          <div class="unit-hero-side">
            <span class="chip ${complete ? "chip--ok" : "chip--accent"}">${complete ? `${ICON.check} Complete` : `${pct}%`}</span>
            <span class="unit-count">${done} / ${total}</span>
            <a class="btn btn--soft btn--sm path-units-btn" href="#/categories">Units</a>
          </div>
        </div>
        <div class="meter"><i style="width:${pct}%"></i></div>
      </div>

      <div class="trail-wrap">
        <svg class="trail-line" aria-hidden="true"></svg>
        <ol class="trail">${cat.items.map((it, i) => pathRow(cat, it, i)).join("")}</ol>
      </div>

      ${complete ? `<p class="unit-done">${ICON.check} Every item in this unit is done.</p>` : ""}
      ${nextUnit}
      <a class="btn btn--soft unit-all" href="#/categories">${ICON.grid} All units</a>
    </section>`;

  view.querySelectorAll("[data-item]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = `#/lesson/${cat.id}/${button.dataset.item}`;
    });
  });

  // A short stagger: long trails still fill in fast.
  view.querySelectorAll(".trail-item").forEach((node, i) => {
    node.style.setProperty("--i", String(Math.min(i, 12)));
  });
  requestAnimationFrame(() => drawTrail(view.querySelector(".path-page")));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => drawTrail(view.querySelector(".path-page")));
  }
  watchTrail(view.querySelector(".path-page"));
}



export async function render(hash, token) {
  if (hash === "#/path") {
    await renderPath(token);
  } else {
    const match = hash.match(/^#\/category\/([a-z-]+)$/);
    if (!match) return null;
    await renderCategory(match[1], token);
  }
  if (!isCurrent(token)) return null;
  return () => {
    if (trailObserver) {
      trailObserver.disconnect();
      trailObserver = null;
    }
  };
}
