// Runs after `vite build`. Gives every page its own HTML file with its own title,
// description, canonical link and share tags, and writes the sitemap. The app still
// renders the page in the browser; search engines and link previews read this head.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { ROUTES, LEGACY_REDIRECTS } from "../src/routes.js";
import { HOME_TITLE, PAGES, pageTitle } from "../src/pageMeta.js";

const SITE = "https://www.grandmashive.com";
const ROOT = resolve(import.meta.dirname, "..");
const DIST = resolve(ROOT, "dist");

const fail = message => { throw new Error(`generate-pages: ${message}`); };
const escape = value => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");

for (const key of Object.keys(ROUTES)) {
  if (key !== "HOME" && key !== "SERVICE_DETAIL" && !PAGES[key]) fail(`${key} has no title and description`);
}

// The redirects must match src/routes.js and must never point at another redirect.
const { redirects } = JSON.parse(readFileSync(resolve(ROOT, "vercel.json"), "utf8"));
const bySource = Object.fromEntries(redirects.map(r => [r.source, r.destination]));
for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
  if (bySource[from] !== to) fail(`vercel.json sends ${from} to ${bySource[from]}, src/routes.js to ${to}`);
}
const live = new Set(Object.values(ROUTES));
for (const [from, to] of Object.entries(bySource)) {
  if (live.has(from)) fail(`${from} is a live page and a redirect`);
  if (!live.has(to)) fail(`${from} redirects to ${to}, which is not a page`);
}

const template = readFileSync(resolve(DIST, "index.html"), "utf8");
if (!template.includes(`<title>${HOME_TITLE}</title>`)) fail("HOME_TITLE and index.html disagree");
const swap = (html, pattern, replacement) => {
  if (!pattern.test(html)) fail(`index.html has no match for ${pattern}`);
  return html.replace(pattern, () => replacement);
};
const withUrl = (html, path) =>
  html.replace("</head>", () => `    <link rel="canonical" href="${SITE}${path}" />\n    <meta property="og:url" content="${SITE}${path}" />\n  </head>`);

writeFileSync(resolve(DIST, "index.html"), withUrl(template, "/"));
for (const [key, [title, description]] of Object.entries(PAGES)) {
  const path = ROUTES[key];
  const full = escape(pageTitle(title));
  const text = escape(description);
  let html = swap(template, /<title>[^<]*<\/title>/, `<title>${full}</title>`);
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${text}" />`);
  html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${full}" />`);
  html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${text}" />`);
  const folder = resolve(DIST, path.slice(1));
  mkdirSync(folder, { recursive: true });
  writeFileSync(resolve(folder, "index.html"), withUrl(html, path));
}

const paths = ["/", ...Object.keys(PAGES).map(key => ROUTES[key])];
writeFileSync(resolve(DIST, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
console.log(`generate-pages: ${paths.length} pages and sitemap written, ${redirects.length} redirects checked`);
