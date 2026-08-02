/**
 * Verification sweep. Each check maps to a numbered item in docs/audit.md, so
 * a pass here is a claim that the audit finding is actually gone.
 *
 *   npm run build && PORT=3200 npm start &
 *   CHROME_PATH="/path/to/chrome" npm run verify
 *
 * Checks:
 *   · item 2 — no horizontal overflow at 360 / 768 / 1440
 *   · item 5 — every element styled as clickable is a real control, reachable
 *     by Tab, with a visible focus indicator
 *   · item 4 — every image goes through next/image and has alt text
 *   · item 8 — labels are associated with their fields; one <main> landmark
 *   · items 5 + 8 — axe-core, WCAG 2.1 A/AA plus best practice
 *
 * Exits non-zero if anything fails.
 */

import puppeteer from "puppeteer-core";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core");

const CHROME =
  process.env.CHROME_PATH ??
  [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/usr/bin/google-chrome",
  ].find((p) => existsSync(p));

if (!CHROME) {
  console.error("No Chrome found. Set CHROME_PATH to a Chrome binary.");
  process.exit(1);
}

const BASE = process.env.BASE_URL ?? "http://localhost:3200";
const viewports = [
  { name: "360", width: 360, height: 780 },
  { name: "768", width: 768, height: 900 },
  { name: "1440", width: 1440, height: 900 },
];

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log(`  ✗ ${msg}`);
};
const pass = (msg) => console.log(`  ✓ ${msg}`);

const browser = await puppeteer.launch({
  executablePath: CHROME,
  args: ["--no-sandbox"],
});

for (const vp of viewports) {
  console.log(`\n${vp.name}px`);
  const page = await browser.newPage();
  const consoleErrors = [];
  page.on("pageerror", (e) => consoleErrors.push(String(e)));
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });

  await page.setViewport({
    width: vp.width,
    height: vp.height,
    isMobile: vp.width < 500,
    hasTouch: vp.width < 500,
  });
  await page.goto(BASE, { waitUntil: "networkidle2", timeout: 90_000 });

  // --- audit item 2: the layout fits the screen --------------------------
  const overflow = await page.evaluate(() => {
    const doc = document.documentElement;
    const culprits = [...document.querySelectorAll("body *")]
      .filter((el) => el.getBoundingClientRect().right > doc.clientWidth + 1)
      .slice(0, 5)
      .map((el) => `${el.tagName.toLowerCase()}.${String(el.className).split(" ")[0]}`);
    return { spill: doc.scrollWidth - doc.clientWidth, culprits };
  });
  if (overflow.spill > 0) {
    fail(`horizontal overflow of ${overflow.spill}px (${overflow.culprits.join(", ")})`);
  } else {
    pass("no horizontal overflow");
  }

  // --- audit item 5: everything clickable is a real, reachable control ----
  const fakeControls = await page.evaluate(() =>
    [...document.querySelectorAll("body *")]
      .filter((el) => {
        if (getComputedStyle(el).cursor !== "pointer") return false;
        if (el.closest("a, button, summary, label, select, input")) return false;
        return el.children.length < 6;
      })
      .map((el) => `${el.tagName.toLowerCase()}: ${(el.textContent ?? "").trim().slice(0, 30)}`),
  );
  if (fakeControls.length) {
    fail(`${fakeControls.length} clickable non-control(s): ${fakeControls.join(" | ")}`);
  } else {
    pass("every clickable element is a real control");
  }

  // --- audit item 5: keyboard reaches everything, visibly ------------------
  const walk = await page.evaluate(async () => {
    const interactive = [...document.querySelectorAll("a[href], button, input, select, textarea")]
      .filter((el) => !el.disabled && el.offsetParent !== null);
    const unreachable = interactive
      .filter((el) => el.tabIndex < 0)
      .map((el) => `${el.tagName.toLowerCase()}: ${(el.textContent ?? el.name ?? "").trim().slice(0, 24)}`);
    return { total: interactive.length, unreachable };
  });
  if (walk.unreachable.length) {
    fail(`${walk.unreachable.length} control(s) unreachable by Tab: ${walk.unreachable.join(" | ")}`);
  } else {
    pass(`all ${walk.total} visible controls are tabbable`);
  }

  const noFocusRing = [];
  const stops = [];
  for (let i = 0; i < 60; i++) {
    await page.keyboard.press("Tab");
    const stop = await page.evaluate(() => {
      const el = document.activeElement;
      if (!el || el === document.body) return null;
      const cs = getComputedStyle(el);
      const ring =
        (cs.outlineStyle !== "none" && parseFloat(cs.outlineWidth) > 0) ||
        cs.boxShadow !== "none";
      const path = [];
      for (let n = el; n && n !== document.body; n = n.parentElement) {
        path.push(`${n.tagName}${n.id ? "#" + n.id : ""}`);
      }
      return {
        key: path.join(">") + (el.textContent ?? "").trim().slice(0, 20),
        label: `${el.tagName.toLowerCase()} ${(el.textContent ?? el.name ?? el.type ?? "").trim().slice(0, 26)}`,
        ring,
      };
    });
    if (!stop) break;
    if (stops.includes(stop.key)) break;
    stops.push(stop.key);
    if (!stop.ring) noFocusRing.push(stop.label);
  }
  if (noFocusRing.length) {
    fail(`${noFocusRing.length} tab stop(s) with no visible focus indicator: ${noFocusRing.join(" | ")}`);
  } else {
    pass(`${stops.length} tab stops, each with a visible focus indicator`);
  }

  // --- audit item 4: images are optimized, and described -------------------
  const images = await page.evaluate(() =>
    [...document.querySelectorAll("img")].map((img) => ({
      src: img.currentSrc || img.src,
      alt: img.getAttribute("alt"),
      natural: img.naturalWidth,
      rendered: Math.round(img.getBoundingClientRect().width * devicePixelRatio),
    })),
  );
  const unoptimized = images.filter((i) => !i.src.includes("/_next/image"));
  const undescribed = images.filter((i) => i.alt === null);
  const oversized = images.filter((i) => i.natural > i.rendered * 2.2 && i.rendered > 0);
  if (unoptimized.length) fail(`${unoptimized.length} image(s) bypassing next/image`);
  else pass(`all ${images.length} images served through next/image`);
  if (undescribed.length) fail(`${undescribed.length} image(s) with no alt attribute`);
  else pass("every image has an alt attribute");
  if (oversized.length)
    fail(`${oversized.length} image(s) more than 2.2× their rendered size`);
  else pass("no image is materially larger than the box it fills");

  // --- audit item 8: labels and landmarks ---------------------------------
  const structure = await page.evaluate(() => {
    const fields = [...document.querySelectorAll("input, select, textarea")];
    const unlabelled = fields.filter((f) => {
      if (f.type === "hidden") return false;
      if (f.getAttribute("aria-label")) return false;
      if (f.id && document.querySelector(`label[for="${CSS.escape(f.id)}"]`)) return false;
      return !f.closest("label");
    }).length;
    return {
      unlabelled,
      fields: fields.length,
      mains: document.querySelectorAll("main").length,
      h1s: document.querySelectorAll("h1").length,
    };
  });
  if (structure.unlabelled) fail(`${structure.unlabelled} form field(s) with no label`);
  else pass(`all ${structure.fields} form fields are labelled`);
  if (structure.mains !== 1) fail(`expected exactly one <main>, found ${structure.mains}`);
  else pass("one <main> landmark");
  if (structure.h1s !== 1) fail(`expected exactly one <h1>, found ${structure.h1s}`);
  else pass("one <h1>");

  // --- axe ----------------------------------------------------------------
  await page.addScriptTag({ path: axePath });
  const axe = await page.evaluate(async () => {
    const { violations } = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"] },
    });
    return violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}`);
  });
  if (axe.length) {
    for (const v of axe) fail(`axe — ${v}`);
  } else {
    pass("axe: no violations");
  }

  if (consoleErrors.length) fail(`${consoleErrors.length} console error(s): ${consoleErrors[0]}`);
  else pass("no console errors");

  await page.close();
}

await browser.close();

console.log(
  failures === 0
    ? "\nAll checks passed."
    : `\n${failures} check${failures === 1 ? "" : "s"} failed.`,
);
process.exit(failures === 0 ? 0 : 1);
