// The app name lives here and nowhere else.
// Change APP_NAME and the wordmark, the page title and the footer follow.
export const APP_NAME = "Bytelette";

// Build stamp. Bump this, and the ?v= numbers in index.html, with every release.
// The service worker uses it as the cache key, so nobody keeps an old copy.
export const APP_BUILD = "220";

// One line that describes the app. Used in the page description.
export const APP_DESCRIPTION =
  "short lessons for people who never wrote code. read four small slides, then solve one tiny task.";

// The theme colour starts from --bg in css/styles.css. Call after styles load.
export function applyThemeColor(doc = document) {
  try {
    const meta = doc.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const bg = getComputedStyle(doc.documentElement).getPropertyValue("--bg").trim();
    if (bg) meta.setAttribute("content", bg);
  } catch {
    /* no DOM (a test runner): leave the meta tag alone */
  }
}

// The logo mark: an amber cookie with a rounded bite, three dark chips, and a
// leaf-green terminal tab carrying a dark >_ prompt. No tile behind it, so it
// sits cleanly on any dark surface. Colours come from the --brand-* tokens in
// css/styles.css. Pass a unique suffix when a page has more than one copy so
// the gradient and mask ids stay unique.
export function brandMarkSvg(uid = "a") {
  return `<svg class="brand-cookie" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="bc-${uid}" x1="0.1" y1="0" x2="0.85" y2="1">
        <stop offset="0" stop-color="var(--brand-grad-1)"/>
        <stop offset="0.55" stop-color="var(--brand-grad-2)"/>
        <stop offset="1" stop-color="var(--brand-grad-3)"/>
      </linearGradient>
      <mask id="bm-${uid}">
        <rect x="5" y="7" width="52" height="51" rx="16" fill="var(--brand-cut)"/>
        <circle cx="54" cy="11" r="13" fill="var(--brand-hole)"/>
      </mask>
    </defs>
    <g mask="url(#bm-${uid})">
      <rect x="5" y="7" width="52" height="51" rx="16" fill="url(#bc-${uid})" stroke="var(--brand-stroke)" stroke-width="2"/>
    </g>
    <circle cx="22" cy="25" r="4.2" fill="var(--brand-chip)"/>
    <circle cx="35.5" cy="20.5" r="3.3" fill="var(--brand-chip)"/>
    <circle cx="22.5" cy="41" r="4" fill="var(--brand-chip)"/>
    <rect x="34.5" y="42" width="26" height="18" rx="9" fill="var(--brand-tab)" stroke="var(--brand-tab-stroke)" stroke-width="1.8"/>
    <path d="M41.2 47.3l4 3.3-4 3.4" fill="none" stroke="var(--brand-prompt)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M49.6 53h5" fill="none" stroke="var(--brand-prompt)" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}
