// Renders cv/cv.html to public/cv/Induwara-Ihalavithana-CV.pdf with a local Edge or Chrome.
// Usage: node cv/build.mjs
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "cv", "cv.html");
const output = join(root, "public", "cv", "Induwara-Ihalavithana-CV.pdf");

const browsers = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/usr/bin/google-chrome",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
];
const browser = browsers.find((b) => existsSync(b));
if (!browser) throw new Error("No Edge or Chrome found to render the CV.");

mkdirSync(dirname(output), { recursive: true });
// A throw-away profile keeps the browser from handing off to an already-open window,
// so the call only returns once the PDF is written.
const profile = mkdtempSync(join(tmpdir(), "cv-browser-"));
const designed = join(root, "cv", "Induwara-Ihalavithana-CV-designed.pdf");

async function render(url, target) {
  rmSync(target, { force: true });
  execFileSync(browser, [
    "--headless",
    `--user-data-dir=${profile}`,
    "--disable-gpu",
    "--no-pdf-header-footer",
    `--print-to-pdf=${target}`,
    url,
  ]);
// On Windows the launcher can return before the PDF lands; wait for it.
  const deadline = Date.now() + 30_000;
  while (!existsSync(target) && Date.now() < deadline) await new Promise((r) => setTimeout(r, 250));
  if (!existsSync(target)) throw new Error("The browser did not write the PDF.");
  console.log(`CV written to ${target}`);
}

// The plain one-column CV is the main one (site and applications): screening software reads it best.
// The designed two-column CV is kept for handing to people.
const page = pathToFileURL(source).href;
await render(`${page}?plain`, output);
await render(page, designed);

// Copies with referee phone and email, for applications only. cv/private/ is gitignored.
const contacts = join(root, "cv", "private", "referees.json");
if (existsSync(contacts)) {
  let html = readFileSync(source, "utf8");
  for (const [id, details] of Object.entries(JSON.parse(readFileSync(contacts, "utf8")))) {
    const slot = new RegExp(`(<p data-ref="${id}">)[^<]*(</p>)`);
    if (!slot.test(html)) throw new Error(`No referee slot "${id}" in cv.html.`);
    html = html.replace(slot, `$1${details}$2`);
  }
  const copy = join(root, "cv", "_private.html");
  writeFileSync(copy, html);
  try {
    const own = pathToFileURL(copy).href;
    await render(`${own}?plain`, join(root, "cv", "private", "Induwara-Ihalavithana-CV.pdf"));
    await render(own, join(root, "cv", "private", "Induwara-Ihalavithana-CV-designed.pdf"));
    await render(`${own}?onepage`, join(root, "cv", "private", "Induwara-Ihalavithana-CV-1page.pdf"));
  } finally {
    rmSync(copy, { force: true });
  }
}
