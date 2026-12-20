// The Units tab: every unit, with its progress and the next lesson.
// Loaded only when the Units tab opens.

import { CATEGORIES, loadUnitMeta } from "../course-meta.js?v=212";
import { UNIT_DETAILS } from "../units-details.js?v=212";
import {
  view,
  isDone,
  catDone,
  catTotal,
  categoryComplete,
  categoryUnlocked,
  currentCatId,
  findCat,
  setActive,
  isCurrent,
  ICON,
  esc,
  sentenceCase
} from "../app.js?v=212";

function nextLine(cat, meta) {
  const total = catTotal(cat);
  if (!total) return "";
  if (categoryComplete(cat)) return "Every item is done.";
  const next = meta && meta.items
    ? meta.items.find((it) => !isDone(cat.id, it.id)) || meta.items[meta.items.length - 1] || null
    : null;
  return next ? `Next: <b>${esc(sentenceCase(next.title))}</b>` : "Open to see the next lesson.";
}

const MORE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';

export async function render(hash, token) {
  setActive(null);

  const currentId = currentCatId();
  const currentCat = findCat(currentId) || CATEGORIES[0];
  let currentMeta = null;
  try {
    currentMeta = await loadUnitMeta(currentCat.id);
  } catch (err) {
    currentMeta = null;
  }
  if (!isCurrent(token)) return null;

  const completeCount = CATEGORIES.filter(categoryComplete).length;
  const wideQuery = window.matchMedia("(min-width: 720px)");
  const peekCount = () => (wideQuery.matches ? 5 : 2);
  // The current unit comes first, then the rest in path order.
  const ordered = [currentCat, ...CATEGORIES.filter((cat) => cat.id !== currentCat.id)];

  const rowAttr = (cur = false) => ` class="unit-row${cur ? " is-current" : ""}" data-unit-row hidden`;

  const cards = ordered.map((cat) => {
    const index = CATEGORIES.indexOf(cat);
    const open = categoryUnlocked(cat);
    const done = catDone(cat);
    const total = catTotal(cat);
    const pct = total ? Math.round((done / total) * 100) : 0;
    const complete = categoryComplete(cat);
    const cur = cat.id === currentCat.id;
    const detail = UNIT_DETAILS[cat.id] || {};
    const blurb = detail.blurb || detail.tagline || "";

    if (!open) {
      const prev = CATEGORIES[index - 1];
      return `
        <li${rowAttr()}>
          <div class="unit-card is-locked">
            <span class="unit-top">
              <span class="unit-id"><span class="unit-no">Unit ${index + 1}</span><span class="unit-name">${esc(cat.name)}</span></span>
              <span class="chip">${ICON.lock} Locked</span>
            </span>
            <span class="unit-blurb">${esc(blurb)}</span>
            <span class="unit-lock">${ICON.lock} Finish the ${esc((prev || cat).name)} exit ticket to open this unit.</span>
          </div>
        </li>`;
    }

    if (!total) {
      return `
        <li${rowAttr()}>
          <div class="unit-card is-soon">
            <span class="unit-top">
              <span class="unit-id"><span class="unit-no">Unit ${index + 1}</span><span class="unit-name">${esc(cat.name)}</span></span>
              <span class="chip">Coming</span>
            </span>
            <span class="unit-blurb">${esc(blurb)}</span>
            <span class="unit-lock">${ICON.check} New lessons are on the way.</span>
          </div>
        </li>`;
    }

    const needsMeta = !complete && !cur;
    const nextLineHtml = nextLine(cat, cur ? currentMeta : null);
    const chip = complete
      ? `<span class="chip chip--ok">${ICON.check} Complete</span>`
      : cur
      ? '<span class="chip chip--accent">Current</span>'
      : '<span class="chip">Open</span>';

    return `
      <li${rowAttr(cur)}>
        <button class="unit-card is-open${cur ? " is-current" : ""}" data-cat="${cat.id}" type="button" data-no-sound${cur ? ' aria-current="true"' : ""}>
          <span class="unit-top">
            <span class="unit-id"><span class="unit-no">Unit ${index + 1}</span><span class="unit-name">${esc(cat.name)}</span></span>
            ${chip}
          </span>
          <span class="unit-blurb">${esc(blurb)}</span>
          <span class="unit-progress">
            <span class="meter"><i style="width:${pct}%"></i></span>
            <span class="unit-count">${done} / ${total}</span>
          </span>
          <span class="unit-foot">
            <span class="unit-next" data-next-for="${cat.id}" data-loaded="${needsMeta ? "false" : "true"}">${nextLineHtml}</span>
            <span class="unit-go">Open ${ICON.arrow}</span>
          </span>
        </button>
      </li>`;
  }).join("");

  view.innerHTML = `
    <section class="screen units-screen">
      <header class="screen-head">
        <p class="kicker">${completeCount > 0 ? `${completeCount} ${completeCount === 1 ? "unit" : "units"} complete` : "Start with one small unit"}</p>
        <h1 class="page-title">Units</h1>
        <p class="page-lead">Showing <b>${esc(currentCat.name)}</b>. Finish a lesson to open the next one. Pass the exit ticket to open the next unit.</p>
      </header>
      <ul class="unit-grid" id="unit-list">${cards}</ul>
      <div class="units-more-wrap">
        <button class="btn btn--soft units-more" type="button" aria-controls="unit-list" aria-expanded="false" data-units-more>
          <span data-more-label>Show more</span>${MORE_ICON}
        </button>
      </div>
    </section>
  `;

  const list = view.querySelector("#unit-list");
  const more = view.querySelector("[data-units-more]");
  const rows = [...view.querySelectorAll("[data-unit-row]")];
  let expanded = false;

  async function fillLines(scope) {
    const lines = scope
      .map((row) => row.querySelector('[data-next-for][data-loaded="false"]'))
      .filter(Boolean);
    if (!lines.length) return;
    const loaded = await Promise.all(
      lines.map(async (line) => {
        const id = line.dataset.nextFor;
        try {
          return [id, await loadUnitMeta(id)];
        } catch (err) {
          return [id, null];
        }
      })
    );
    if (!view.contains(more)) return;
    for (const [id, meta] of loaded) {
      const line = view.querySelector(`[data-next-for="${id}"]`);
      const cat = findCat(id);
      if (!line || !cat) continue;
      if (meta) {
        line.innerHTML = nextLine(cat, meta);
        line.dataset.loaded = "true";
      } else {
        line.textContent = "Connect once to see the next lesson.";
      }
    }
  }

  function visibleLimit() {
    return expanded ? rows.length : Math.min(rows.length, 1 + peekCount());
  }

  function applyRows() {
    const limit = visibleLimit();
    rows.forEach((row, i) => {
      row.hidden = i >= limit;
    });
    const canExpand = rows.length > 1 + peekCount();
    if (more) {
      more.hidden = !canExpand && !expanded;
      more.setAttribute("aria-expanded", String(expanded));
      const label = more.querySelector("[data-more-label]");
      if (label) label.textContent = expanded ? "Show less" : "Show more";
    }
    if (!expanded && list) list.scrollTop = 0;
  }

  applyRows();
  fillLines(rows.filter((row) => !row.hidden));

  if (more) {
    more.addEventListener("click", () => {
      expanded = !expanded;
      applyRows();
      if (expanded) fillLines(rows.filter((row) => !row.hidden));
    });
  }

  const onWideChange = () => {
    applyRows();
    fillLines(rows.filter((row) => !row.hidden));
  };
  if (typeof wideQuery.addEventListener === "function") wideQuery.addEventListener("change", onWideChange);
  else if (typeof wideQuery.addListener === "function") wideQuery.addListener(onWideChange);

  view.querySelectorAll("[data-cat]").forEach((button) => {
    button.addEventListener("click", () => {
      location.hash = `#/category/${button.dataset.cat}`;
    });
  });

  return () => {
    if (typeof wideQuery.removeEventListener === "function") wideQuery.removeEventListener("change", onWideChange);
    else if (typeof wideQuery.removeListener === "function") wideQuery.removeListener(onWideChange);
  };
}
