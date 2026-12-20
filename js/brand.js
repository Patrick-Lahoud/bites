// The app name lives here and nowhere else.
// Change APP_NAME and the wordmark, the page title and the footer follow.
export const APP_NAME = "Bytelette";

// Build stamp. Bump this, and the ?v= numbers in index.html, with every release.
// The service worker uses it as the cache key, so nobody keeps an old copy.
export const APP_BUILD = "209";

// One line that describes the app. Used in the page description.
export const APP_DESCRIPTION =
  "short lessons for people who never wrote code. read four small slides, then solve one tiny task.";

// The logo mark: an amber cookie with a rounded bite, three dark chips, and a
// leaf-green terminal tab carrying a dark >_ prompt. No tile behind it, so it
// sits cleanly on any dark surface. Pass a unique suffix when a page has more
// than one copy so the gradient and mask ids stay unique.
export function brandMarkSvg(uid = "a") {
  return `<svg class="brand-cookie" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="bc-${uid}" x1="0.1" y1="0" x2="0.85" y2="1">
        <stop offset="0" stop-color="#ffd486"/>
        <stop offset="0.55" stop-color="#f8b648"/>
        <stop offset="1" stop-color="#e8952b"/>
      </linearGradient>
      <mask id="bm-${uid}">
        <rect x="5" y="7" width="52" height="51" rx="16" fill="#fff"/>
        <circle cx="54" cy="11" r="13" fill="#000"/>
      </mask>
    </defs>
    <g mask="url(#bm-${uid})">
      <rect x="5" y="7" width="52" height="51" rx="16" fill="url(#bc-${uid})" stroke="#9a5610" stroke-width="2"/>
    </g>
    <circle cx="22" cy="25" r="4.2" fill="#2a1804"/>
    <circle cx="35.5" cy="20.5" r="3.3" fill="#2a1804"/>
    <circle cx="22.5" cy="41" r="4" fill="#2a1804"/>
    <rect x="34.5" y="42" width="26" height="18" rx="9" fill="#55bd8c" stroke="#143d2c" stroke-width="1.8"/>
    <path d="M41.2 47.3l4 3.3-4 3.4" fill="none" stroke="#082016" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M49.6 53h5" fill="none" stroke="#082016" stroke-width="3" stroke-linecap="round"/>
  </svg>`;
}
