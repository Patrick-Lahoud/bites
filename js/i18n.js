// Language on the device and with the account.
// English is the default. French uses fr-CA and a source-to-French dictionary
// loaded only when French is on. Lesson code, code output and Python names are
// never touched: only display text goes through tr() or the DOM pass.

export const LANG_KEY = "bytelette.lang.v1";
export const LANG_EN = "en";
export const LANG_FR = "fr-CA";
export const LANGS = [LANG_EN, LANG_FR];

const STORE_KEY = "bytelette.v2";
const SESSION_KEY = "bytelette.session.v1";
const PENDING_KEY = "bytelette.pending.v1";

let lang = LANG_EN;
let dict = null;
let dictPromise = null;
let started = false;
let observer = null;
let scheduled = 0;
let translating = false;

export function normLang(value) {
  return value === LANG_FR ? LANG_FR : LANG_EN;
}

function storage() {
  try {
    return typeof localStorage !== "undefined" ? localStorage : null;
  } catch {
    return null;
  }
}

export function getLang() {
  return lang;
}

export function readStoredLang() {
  const ls = storage();
  if (!ls) return LANG_EN;
  try {
    return normLang(ls.getItem(LANG_KEY));
  } catch {
    return LANG_EN;
  }
}

function applyDocumentLang() {
  if (typeof document !== "undefined") {
    document.documentElement.lang = lang === LANG_FR ? "fr-CA" : "en";
  }
}

function loadDictionary() {
  if (dict) return Promise.resolve(dict);
  if (!dictPromise) {
    dictPromise = import("./locale-fr.js?v=226")
      .then((mod) => {
        dict = mod && mod.FR && typeof mod.FR === "object" ? mod.FR : {};
        return dict;
      })
      .catch(() => {
        dict = {};
        return dict;
      });
  }
  return dictPromise;
}

// Exact source text, then a few sentence shapes that carry live numbers.
export function tr(text) {
  if (lang !== LANG_FR || !dict || typeof text !== "string" || !text) return text;
  if (text === "Bytelette" || text === "Byte for Byte") return text;
  const hit = dict[text];
  if (typeof hit === "string" && hit) return hit;
  return text;
}

function trCore(core) {
  if (lang !== LANG_FR || !dict || !core) return core;
  if (core === "Bytelette" || core === "Byte for Byte") return core;
  const hit = dict[core];
  if (typeof hit === "string" && hit) return hit;
  let m;
  if ((m = /^Lesson (\d+) of (\d+)$/.exec(core))) return `Leçon ${m[1]} sur ${m[2]}`;
  if ((m = /^Lesson (\d+)$/.exec(core))) return `Leçon ${m[1]}`;
  if ((m = /^Unit (\d+)$/.exec(core))) return `Unité ${m[1]}`;
  if ((m = /^(\d+) units?$/.exec(core))) return `${m[1]} ${Number(m[1]) === 1 ? "unité" : "unités"}`;
  if ((m = /^Showing the latest (\d+) of (\d+) played days\.$/.exec(core))) return `Affichage des ${m[1]} derniers jours joués sur ${m[2]}.`;
  if ((m = /^← Back to (.+)$/.exec(core))) return `← Retour à ${m[1]}`;
  if ((m = /^(\d+) entr(?:y|ies) in (.+)\.$/.exec(core))) return `${m[1]} ${Number(m[1]) === 1 ? "entrée" : "entrées"} dans ${m[2]}.`;
  if ((m = /^(\d+) days?$/.exec(core))) return `${m[1]} ${Number(m[1]) === 1 ? "jour" : "jours"}`;
  if ((m = /^No imports needed\. Max (\d+) characters\.$/.exec(core))) return `Aucune importation nécessaire. Maximum ${m[1]} caractères.`;
  if ((m = /^You can import: (.+)\. Max (\d+) characters\.$/.exec(core))) return `Vous pouvez importer : ${m[1]}. Maximum ${m[2]} caractères.`;
  if ((m = /^You can import: (.+)\.$/.exec(core))) return `Vous pouvez importer : ${m[1]}.`;
  if ((m = /^All (\d+) checks passed\.$/.exec(core))) return `Les ${m[1]} vérifications sont réussies.`;
  if ((m = /^You used (.+)\.$/.exec(core))) return `Vous avez utilisé ${m[1]}.`;
  if ((m = /^About (\d+)% of players would use your method\. That is rare, so you scored high\.$/.exec(core))) return `Environ ${m[1]} % des joueurs utiliseraient votre méthode. C'est rare, alors vous avez obtenu un score élevé.`;
  if ((m = /^About (\d+)% of players would use your method\. That is fairly rare, so you scored well\.$/.exec(core))) return `Environ ${m[1]} % des joueurs utiliseraient votre méthode. C'est assez rare, alors vous avez bien scoré.`;
  if ((m = /^About (\d+)% of players would use your method\. That is common, so there is room to score higher\.$/.exec(core))) return `Environ ${m[1]} % des joueurs utiliseraient votre méthode. C'est courant, alors il reste de la place pour améliorer votre score.`;
  if ((m = /^Step (\d+) of (\d+)$/.exec(core))) return `Étape ${m[1]} sur ${m[2]}`;
  if ((m = /^Task (\d+) of (\d+)$/.exec(core))) return `Tâche ${m[1]} sur ${m[2]}`;
  if ((m = /^Placed at Unit (\d+): (.+)$/.exec(core))) return `Placé à l'unité ${m[1]} : ${m[2]}`;
  if ((m = /^(\d+) of (\d+) entries?$/.exec(core))) return `${m[1]} sur ${m[2]} entrées`;
  if ((m = /^Show (\d+) more(?: units)?$/.exec(core))) return `Afficher ${m[1]} de plus`;
  if ((m = /^(\d+) days? in a row\.$/.exec(core))) return `${m[1]} ${Number(m[1]) === 1 ? "jour" : "jours"} de suite.`;
  if ((m = /^Day streak: (\d+)\. Finish a lesson today to start a streak\.$/.exec(core))) return "Série de jours : 0. Terminez une leçon aujourd'hui pour commencer une série.";
  if ((m = /^Showing the latest (\d+) of (\d+) played days\.$/.exec(core))) return `Affichage des ${m[1]} derniers jours joués sur ${m[2]}.`;
  return core;
}

const SKIP_SELECTOR =
  "pre, code, textarea, script, style, svg, noscript, [data-no-i18n], .notranslate, .brand-text, .account-name, .account-mail, .email-chip b, .username, .unit-group-num, .unit-count, .daily-history-answer, .code, .out";

function insideSkipped(node) {
  const el = node && node.nodeType === 1 ? node : node && node.parentElement;
  if (!el || typeof el.closest !== "function") return false;
  return !!el.closest(SKIP_SELECTOR);
}

function translateTextNode(node) {
  const raw = node.nodeValue;
  if (!raw || !raw.trim()) return;
  const core = raw.trim();
  if (core.length > 500 && !/[.?!]/.test(core)) return;
  const next = trCore(core);
  if (next === core) return;
  const lead = raw.slice(0, raw.indexOf(core));
  const tail = raw.slice(raw.indexOf(core) + core.length);
  if (node.nodeValue !== lead + next + tail) node.nodeValue = lead + next + tail;
}

function translateAttrs(el) {
  if (!el || el.nodeType !== 1 || insideSkipped(el)) return;
  for (const name of ["aria-label", "title", "placeholder", "alt"]) {
    if (!el.hasAttribute || !el.hasAttribute(name)) continue;
    const value = el.getAttribute(name);
    const core = value.trim();
    if (!core) continue;
    const next = trCore(core);
    if (next !== core) el.setAttribute(name, value.replace(core, next));
  }
  if (el.hasAttribute && el.hasAttribute("data-lang-switch")) paintLangSwitch(el);
}

function paintLangSwitch(el) {
  if (!el) return;
  const label = lang === LANG_FR ? "English" : "Français";
  if (el.textContent.trim() !== label) el.textContent = label;
  const aria = lang === LANG_FR ? "Changer la langue pour l'anglais" : "Switch language to French (Canada)";
  if (el.getAttribute("aria-label") !== aria) el.setAttribute("aria-label", aria);
}

function translateTree(root) {
  if (lang !== LANG_FR || !root || typeof document === "undefined" || translating) return;
  translating = true;
  try {
    if (root.nodeType === 3) {
      if (!insideSkipped(root)) translateTextNode(root);
      return;
    }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;
    if (root.nodeType === 1) translateAttrs(root);
    if (root.querySelectorAll) root.querySelectorAll("[aria-label],[title],[placeholder],[alt],[data-lang-switch]").forEach(translateAttrs);
    if (typeof document.createTreeWalker === "function") {
      const walker = document.createTreeWalker(root, 4, null);
      const nodes = [];
      let node;
      while ((node = walker.nextNode())) nodes.push(node);
      for (const text of nodes) {
        if (!insideSkipped(text)) translateTextNode(text);
      }
    }
    if (root === document.body || root === document) {
      const title = document.title;
      if (title) {
        const next = trCore(title);
        if (next !== title) document.title = next;
      }
      const desc = document.querySelector && document.querySelector('meta[name="description"]');
      if (desc) {
        const content = desc.getAttribute("content") || "";
        const next = trCore(content);
        if (next !== content) desc.setAttribute("content", next);
      }
    }
  } finally {
    translating = false;
  }
}

function scheduleTranslate(nodes) {
  if (lang !== LANG_FR) return;
  if (scheduled) clearTimeout(scheduled);
  scheduled = setTimeout(() => {
    scheduled = 0;
    if (nodes && nodes.length) {
      for (const node of nodes) {
        if (node && node.isConnected !== false) translateTree(node);
      }
    } else if (typeof document !== "undefined") {
      translateTree(document.body);
    }
  });
}

function installObserver() {
  if (started || typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  started = true;
  document.addEventListener("click", (event) => {
    const target = event.target && event.target.closest ? event.target.closest("[data-set-lang],[data-lang-switch]") : null;
    if (!target) return;
    event.preventDefault();
    const next = target.hasAttribute("data-set-lang") ? target.getAttribute("data-set-lang") : lang === LANG_FR ? LANG_EN : LANG_FR;
    switchLang(next);
  });
  observer = new MutationObserver((records) => {
    if (lang !== LANG_FR || translating) return;
    const added = [];
    for (const rec of records) {
      if (rec.type === "characterData") added.push(rec.target);
      else if (rec.type === "attributes") added.push(rec.target);
      else for (const node of rec.addedNodes) added.push(node);
    }
    if (added.length) scheduleTranslate(added);
  });
  observer.observe(document.documentElement, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["aria-label", "title", "placeholder", "alt", "data-lang-switch"]
  });
}

// Translate the current screen now (used after a route or tab render).
export function retranslate() {
  if (lang === LANG_FR) scheduleTranslate();
}

// Bring the page in line with the saved language. Call before the first screen.
export async function initI18n() {
  lang = readStoredLang();
  if (lang === LANG_FR) await loadDictionary();
  applyDocumentLang();
  installObserver();
  if (typeof document !== "undefined") {
    if (lang === LANG_FR) translateTree(document.body);
    document.querySelectorAll("[data-lang-switch]").forEach(paintLangSwitch);
  }
  return lang;
}

function rememberPref(next) {
  const ls = storage();
  if (!ls) return;
  try {
    const raw = JSON.parse(ls.getItem(STORE_KEY) || "{}");
    const data = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
    const prefs = data.prefs && typeof data.prefs === "object" ? data.prefs : {};
    data.prefs = {
      sound: prefs.sound !== false,
      volume: Number.isFinite(Number(prefs.volume)) ? Math.max(0, Math.min(100, Math.round(Number(prefs.volume)))) : 70,
      lang: next,
      updatedAt: Date.now()
    };
    ls.setItem(STORE_KEY, JSON.stringify(data));
    let signed = false;
    try {
      signed = !!ls.getItem(SESSION_KEY);
    } catch {
      signed = false;
    }
    if (signed) ls.setItem(PENDING_KEY, "1");
  } catch {
    /* storage can be blocked; the switch still works for this page */
  }
}

// Change the language on this device and remember it in the account prefs.
// The page reloads so every screen and cached unit redraws in the new language.
export function switchLang(next, { storePref = true, reload = true } = {}) {
  const value = normLang(next);
  const ls = storage();
  try {
    if (ls) ls.setItem(LANG_KEY, value);
  } catch {
    /* storage can be full or blocked */
  }
  if (storePref) rememberPref(value);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("bytelette:langset", { detail: value }));
  }
  if (reload && typeof location !== "undefined" && typeof location.reload === "function") {
    location.reload();
  } else {
    lang = value;
    if (lang === LANG_FR) loadDictionary().then(() => scheduleTranslate());
  }
}

export function langLabel(value = lang) {
  return normLang(value) === LANG_FR ? "Français" : "English";
}

// Copy one lesson item's display fields, never its code, output, expected text
// or grading rules. Used after a unit module loads, so English banks stay raw.
export function localizeItem(item) {
  if (lang !== LANG_FR || !item || typeof item !== "object") return item;
  const out = { ...item };
  for (const key of ["title", "task", "hint", "intro"]) {
    if (typeof item[key] === "string") out[key] = trCore(item[key]);
  }
  if (item.ref && typeof item.ref === "object") {
    out.ref = { ...item.ref };
    for (const key of ["title", "text", "line", "name", "summary"]) {
      if (typeof item.ref[key] === "string") out.ref[key] = trCore(item.ref[key]);
    }
  }
  if (item.lesson && typeof item.lesson === "object") {
    out.lesson = { ...item.lesson };
    for (const key of ["lead", "tip"]) {
      if (typeof item.lesson[key] === "string") out.lesson[key] = trCore(item.lesson[key]);
    }
    if (Array.isArray(item.lesson.steps)) out.lesson.steps = item.lesson.steps.map((s) => trCore(s));
  }
  if (item.require && typeof item.require === "object") {
    out.require = { ...item.require };
    if (typeof item.require.message === "string") out.require.message = trCore(item.require.message);
    if (item.require.safe && typeof item.require.safe === "object") {
      out.require.safe = { ...item.require.safe };
      if (typeof item.require.safe.message === "string") out.require.safe.message = trCore(item.require.safe.message);
    }
  }
  if (Array.isArray(item.steps)) out.steps = item.steps.map((s) => trCore(s));
  return out;
}

export function localizeMeta(meta) {
  if (lang !== LANG_FR || !meta || typeof meta !== "object") return meta;
  return {
    ...meta,
    tagline: trCore(meta.tagline || ""),
    blurb: trCore(meta.blurb || ""),
    items: Array.isArray(meta.items)
      ? meta.items.map((it) => ({ ...it, title: trCore(it.title || "") }))
      : meta.items
  };
}

export function localizeCategories(cats) {
  if (lang !== LANG_FR || !Array.isArray(cats)) return cats;
  for (const cat of cats) {
    if (typeof cat.name === "string") cat.name = trCore(cat.name);
    if (typeof cat.tab === "string") cat.tab = trCore(cat.tab);
  }
  return cats;
}
