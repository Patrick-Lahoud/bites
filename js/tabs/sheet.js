// Reference sheet drawer. Loaded only when the sheet opens.

import { CATEGORIES, loadCategory, loadUnitMeta } from "../course-meta.js?v=221";
import { playSound } from "../sound.js?v=221";
import { tourAction } from "../tour.js?v=221";
import { state, activeCat, findCat, openCats, isDone, isActiveItem, esc, isMounted, trapModal } from "../app.js?v=221";

const drawer = document.getElementById("drawer");
const drawerBody = document.getElementById("drawer-body");
const scrim = document.getElementById("scrim");

let sheetTab = null;
let sheetSeq = 0;
let sheetOpener = null;
let sheetTrap = null;

// One short plain line per entry. Build 137 can set ref.name and ref.line (or
// ref.summary) directly; older items fall back to the first sentence of text.
function compactRefLine(ref) {
  if (!ref) return "";
  const rawText = String(ref.line || ref.summary || ref.text || "")
    .replace(/\s+/g, " ")
    .trim();
  if (!rawText) return "";
  const first = ref.line || ref.summary ? rawText : (rawText.match(/^.*?[.!?](?=\s|$)/) || [rawText])[0];
  let line = first.replace(/[.!?]+$/, "").trim();
  if (line.length > 96) {
    const cut = line.slice(0, 95);
    const space = cut.lastIndexOf(" ");
    line = `${cut.slice(0, space > 40 ? space : 95).trimEnd()}…`;
  }
  return line;
}

function renderSheet() {
  const cats = openCats();
  if (!sheetTab || !cats.some((c) => c.id === sheetTab)) sheetTab = (cats[0] || CATEGORIES[0]).id;
  const cat = cats.find((c) => c.id === sheetTab) || cats[0];
  const catLabel = cat.tab || cat.name;

  const tabs = cats
    .map(
      (c) =>
        `<button class="sheet-tab${c.id === sheetTab ? " on" : ""}" id="sheet-tab-${c.id}" aria-controls="sheet-panel" data-tab="${c.id}" type="button" role="tab" data-no-sound aria-selected="${
          c.id === sheetTab
        }" tabindex="${c.id === sheetTab ? "0" : "-1"}">${esc(c.tab || c.name)}</button>`
    )
    .join("");

  // Lessons add a reference entry. A project unit may also give its challenges
  // and exit ticket a reference entry, so every item has one. The lesson the
  // learner is working on shows its entry during the task, before it is done.
  // Newest first (B-062): the item being worked on sits at the top, then the
  // most recently finished item, then older ones. Build 209 sorts by the real
  // finish time saved in state.activity: after a sync, the completed list can
  // hold items from another device after a new one, so array order alone put
  // a new entry below them. Old items with no time fall back to list order.
  const doneIndex = new Map((state.completed || []).map((key, i) => [key, i]));
  const activity = state.activity && typeof state.activity === "object" ? state.activity : {};
  const doneTime = (key) => {
    const event = activity[key];
    const t = event && Date.parse(event.at);
    return Number.isFinite(t) ? t : -1;
  };
  const items = cat.items
    .filter((it) => it.ref && (isDone(cat.id, it.id) || isActiveItem(cat.id, it.id)))
    .sort((a, b) => {
      const aCurrent = !isDone(cat.id, a.id) && isActiveItem(cat.id, a.id);
      const bCurrent = !isDone(cat.id, b.id) && isActiveItem(cat.id, b.id);
      if (aCurrent !== bCurrent) return aCurrent ? -1 : 1;
      const aKey = `${cat.id}:${a.id}`;
      const bKey = `${cat.id}:${b.id}`;
      const aTime = doneTime(aKey);
      const bTime = doneTime(bKey);
      if (aTime !== bTime) return bTime - aTime;
      const aAt = doneIndex.has(aKey) ? doneIndex.get(aKey) : -1;
      const bAt = doneIndex.has(bKey) ? doneIndex.get(bKey) : -1;
      if (aAt !== bAt) return bAt - aAt;
      return b.id - a.id;
    });

  const panelAttrs = `id="sheet-panel" role="tabpanel" aria-labelledby="sheet-tab-${sheetTab}"`;
  const body = items.length
    ? `<ul class="sheet-list" ${panelAttrs}>${items
        .map((it) => {
          const name = it.ref.name || it.ref.title || "";
          const current = !isDone(cat.id, it.id) && isActiveItem(cat.id, it.id);
          return `<li class="sheet-item${current ? " sheet-item--current" : ""}"${current ? ' aria-current="true"' : ""}><span class="sheet-name">${esc(name)}</span><span class="sheet-line">${esc(
            compactRefLine(it.ref)
          )}</span></li>`;
        })
        .join("")}</ul>`
    : `<p class="sheet-empty" ${panelAttrs}>Nothing here yet. Finish a lesson in ${esc(catLabel)} and it lands here.</p>`;

  const sub = document.getElementById("sheet-sub");
  if (sub) {
    sub.textContent = items.length
      ? `${items.length} ${items.length === 1 ? "entry" : "entries"} in ${catLabel}.`
      : `${catLabel}. No entries yet.`;
  }

  drawerBody.innerHTML = `<div class="sheet-tabs" role="tablist" aria-label="Units">${tabs}</div>${body}`;

  function focusSheetTab(tab) {
    if (!tab) return;
    tab.focus();
    if (tab.scrollIntoView) tab.scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  async function switchTab(id, focusAfter) {
    const target = findCat(id);
    if (!target) return;
    const changed = sheetTab !== id;
    sheetTab = id;
    const seq = ++sheetSeq;
    if (!target.loaded) {
      try {
        await loadCategory(id);
      } catch (err) {
        if (seq !== sheetSeq || drawer.hidden) return;
        renderSheetLoadError(target);
        return;
      }
      if (seq !== sheetSeq || drawer.hidden) return;
    }
    renderSheet();
    if (changed) playSound("tab");
    if (focusAfter) focusSheetTab([...drawerBody.querySelectorAll(".sheet-tab")].find((tab) => tab.dataset.tab === sheetTab));
  }

  drawerBody.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      switchTab(button.dataset.tab, true);
    });
    button.addEventListener("keydown", (event) => {
      const all = [...drawerBody.querySelectorAll(".sheet-tab")];
      const at = all.indexOf(button);
      let next = null;
      if (event.key === "ArrowRight") next = all[(at + 1) % all.length];
      else if (event.key === "ArrowLeft") next = all[(at - 1 + all.length) % all.length];
      else if (event.key === "Home") next = all[0];
      else if (event.key === "End") next = all[all.length - 1];
      if (!next) return;
      event.preventDefault();
      event.stopPropagation();
      switchTab(next.dataset.tab, true);
    });
  });
}

function renderSheetLoadError(cat) {
  const sub = document.getElementById("sheet-sub");
  if (sub) sub.textContent = `${cat.tab || cat.name}. Not saved on this device yet.`;
  drawerBody.innerHTML = `<p class="sheet-empty">This unit is not saved on this device yet. Connect to the internet and open it once.</p>`;
}

// The active unit wins, so the sheet opens on the lesson or unit you are in.
// With no active unit, open a tab that actually has entries; otherwise use
// the newest open unit. Only units with saved work need their small metadata.
async function sheetDefaultTab() {
  const cats = openCats();
  if (activeCat && cats.some((c) => c.id === activeCat.id)) return activeCat.id;
  const candidates = cats.filter((c) => state.completed.some((key) => key.startsWith(`${c.id}:`)));
  const withEntries = [];
  if (candidates.length) {
    const metas = await Promise.all(
      candidates.map(async (c) => {
        if (c.loaded && c.items) return [c.id, { items: c.items }];
        if (c.meta) return [c.id, c.meta];
        try {
          return [c.id, await loadUnitMeta(c.id)];
        } catch (err) {
          return [c.id, null];
        }
      })
    );
    for (const [id, meta] of metas) {
      if (meta && meta.items && meta.items.some((it) => it.ref && isDone(id, it.id))) withEntries.push(findCat(id));
    }
  }
  if (withEntries.length) {
    const remembered = withEntries.find((c) => c.id === state.lastCat);
    return (remembered || withEntries[withEntries.length - 1]).id;
  }
  if (cats.length) return cats[cats.length - 1].id;
  return CATEGORIES[0].id;
}

function showDrawer() {
  drawer.hidden = false;
  scrim.hidden = false;
  drawerBody.scrollTop = 0;
  if (sheetTrap) sheetTrap.release();
  sheetTrap = trapModal(drawer);
  document.getElementById("drawer-close").focus();
  playSound("open");
  tourAction("sheet-open");
}

export async function openSheet() {
  const opener = document.activeElement;
  sheetOpener = opener && opener !== document.body && typeof opener.focus === "function" ? opener : null;
  const seq = ++sheetSeq;
  let targetId = null;
  try {
    targetId = await sheetDefaultTab();
  } catch (err) {
    targetId = null;
  }
  if (seq !== sheetSeq || !isMounted()) return;
  if (!targetId) targetId = (openCats()[0] || CATEGORIES[0]).id;
  const target = findCat(targetId);
  if (!target) return;
  if (!target.loaded) {
    try {
      await loadCategory(targetId);
    } catch (err) {
      if (seq !== sheetSeq || !isMounted()) return;
      sheetTab = targetId;
      renderSheetLoadError(target);
      showDrawer();
      return;
    }
    if (seq !== sheetSeq || !isMounted()) return;
  }
  sheetTab = targetId;
  renderSheet();
  showDrawer();
}

export function closeSheet() {
  sheetSeq += 1;
  if (sheetTrap) {
    sheetTrap.release();
    sheetTrap = null;
  }
  if (drawer.hidden) return;
  drawer.hidden = true;
  scrim.hidden = true;
  playSound("close");
  const opener = sheetOpener;
  sheetOpener = null;
  if (opener && opener.isConnected && typeof opener.focus === "function") opener.focus();
}

document.getElementById("drawer-close").addEventListener("click", closeSheet);
scrim.addEventListener("click", closeSheet);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSheet();
});
