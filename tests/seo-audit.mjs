import fs from "node:fs";
import path from "node:path";

const rootDir = path.resolve("c:/Users/Lenovo/Downloads/New Project/orion-digital");
const files = [
  "index.html",
  "about.html",
  "services.html",
  "portfolio.html",
  "contact.html",
  "privacy.html",
  "terms.html",
  "404.html",
  ...fs.readdirSync(path.join(rootDir, "services")).map((f) => `services/${f}`),
  ...fs.readdirSync(path.join(rootDir, "portfolio")).map((f) => `portfolio/${f}`),
];

const titles = new Map();
const descs = new Map();
const issues = [];
const badWords =
  /\b(owner|verification|provisional|draft|config\.js|static|supplied|placeholder|example\.com|USERNAME|before launch|before publication|until approved|pending|not yet|fallback)\b/gi;

for (const f of files) {
  const html = fs.readFileSync(path.join(rootDir, f), "utf8");
  const title = (html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] || "").trim();
  const desc = (html.match(/<meta\s+name="description"\s+content="([\s\S]*?)"/i)?.[1] || "").trim();
  const canonical = html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i)?.[1] || "";
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) =>
    m[1].replace(/<[^>]+>/g, "").trim()
  );
  const headings = [...html.matchAll(/<(h[1-6])\b/gi)].map((m) => Number(m[1][1]));
  const imgs = [...html.matchAll(/<img\b([^>]*)>/gi)];
  const ogImg = html.match(/<meta\s+property="og:image"\s+content="([^"]*)"/i)?.[1] || "";
  const twImg = html.match(/<meta\s+name="twitter:image"\s+content="([^"]*)"/i)?.[1] || "";
  const jsonLd = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

  if (!title) issues.push(`${f}: missing <title>`);
  else {
    if (title.length > 65 || title.length < 25) {
      issues.push(`${f}: title length ${title.length} ("${title}")`);
    }
    if (titles.has(title)) issues.push(`${f}: duplicate title with ${titles.get(title)}`);
    titles.set(title, f);
  }

  if (!desc) issues.push(`${f}: missing meta description`);
  else {
    if (desc.length > 160 || desc.length < 95) {
      issues.push(`${f}: desc length ${desc.length} ("${desc}")`);
    }
    if (descs.has(desc)) issues.push(`${f}: duplicate desc with ${descs.get(desc)}`);
    descs.set(desc, f);
  }

  if (!canonical) issues.push(`${f}: missing canonical`);
  if (!ogImg) issues.push(`${f}: missing og:image`);
  if (!twImg) issues.push(`${f}: missing twitter:image`);
  if (h1s.length !== 1) issues.push(`${f}: h1 count = ${h1s.length}`);

  for (let i = 1; i < headings.length; i++) {
    if (headings[i] - headings[i - 1] > 1) {
      issues.push(`${f}: heading skip h${headings[i - 1]} -> h${headings[i]}`);
      break;
    }
  }

  for (const m of imgs) {
    const attrs = m[1];
    if (!/\balt=/.test(attrs)) issues.push(`${f}: img missing alt`);
    if (!/\bwidth=/.test(attrs) || !/\bheight=/.test(attrs)) {
      issues.push(`${f}: img missing width/height`);
    }
  }

  for (const j of jsonLd) {
    try {
      JSON.parse(j[1]);
    } catch (e) {
      issues.push(`${f}: invalid JSON-LD (${e.message})`);
    }
  }

  const textOnly = html
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ");
  const matches = [...new Set((textOnly.match(badWords) || []).map((w) => w.toLowerCase()))];
  if (matches.length) issues.push(`${f}: flagged words [${matches.join(", ")}]`);
}

console.log(`Checked ${files.length} HTML files. Total issues: ${issues.length}`);
if (issues.length) console.log(issues.join("\n"));
