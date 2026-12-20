// Writes manifest.webmanifest from js/brand.js, so the app name lives in one place.
// Run: node tools/make-manifest.mjs
import { readFile, writeFile } from "node:fs/promises";

const brandPath = new URL("../js/brand.js", import.meta.url);
const src = await readFile(brandPath, "utf8");

const pick = (name) => {
  const match = src.match(new RegExp(`export const ${name}\\s*=\\s*"([^"]*)"`));
  if (!match) throw new Error(`could not read ${name} from js/brand.js`);
  return match[1];
};

const manifest = {
  name: pick("APP_NAME"),
  short_name: pick("APP_NAME"),
  description: pick("APP_DESCRIPTION"),
  lang: "en",
  dir: "ltr",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "portrait",
  background_color: "#17120e",
  theme_color: "#17120e",
  icons: [
    { src: "assets/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "assets/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "assets/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
};

await writeFile(new URL("../manifest.webmanifest", import.meta.url), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`manifest.webmanifest written for ${manifest.name}`);
