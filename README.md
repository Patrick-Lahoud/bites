# Bytelette

Learn to code, one little byte at a time.

Bytelette is a Python learning app. It has short lessons grouped in numbered categories, challenge bites every few lessons, an exit ticket at the end of each category, a reference sheet, a friends tab and a daily Byte for Byte puzzle. The look is dark, round and friendly, with a cookie mascot named Byte.

Live site: https://bytelette.surge.sh

## Stack

- Static site: plain HTML, CSS and JavaScript modules, no build step
- Service worker and manifest for install and offline use
- Supabase for accounts, progress and friends
- Piper voice for the Bytelette short videos (made outside the app)

## Layout

- `index.html` - the single page shell
- `css/` - tokens and styles (`styles.css`, `v2.css`, `front.css`)
- `js/` - app modules: routing (`app.js`), lessons and units, grader, Byte for Byte daily puzzle, friends, auth, analytics
- `assets/` - icons and share image
- `sw.js`, `manifest.webmanifest`, `robots.txt`, `CNAME`

## Development

Open `index.html` through any static server, for example `npx http-server .`. Lesson content lives in `js/` unit modules and is loaded by the course code. Logic grading cases live in `js/logic-cases.js`.

## Notes

- Build number is shown in `APP_BUILD` and in the `?v=` query strings on assets. Bump both on every release.
- `plans/` holds the working backlog and planning notes and is kept out of the public deploy.
