import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
const dir = path.dirname(fileURLToPath(import.meta.url));
const mark = `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><defs><mask id="m" maskUnits="userSpaceOnUse" x="0" y="0" width="40" height="40"><rect width="40" height="40" fill="white"/><path d="M28.2 31.5C24.2 35 13.4 33.6 10.2 26C7.8 19.6 10 12.4 15.2 9.6" transform="matrix(-1 0 0 1 40 0)" stroke="black" stroke-width="4.4" stroke-linecap="round"/></mask></defs><g stroke="currentColor"><circle cx="20" cy="20" r="18.6" stroke-width="1"/></g><circle cx="20" cy="21" r="6.4" fill="currentColor"/><circle cx="20" cy="21" r="5" stroke="#1c120d" stroke-width=".5"/><rect x="18.1" y="19.1" width="3.8" height="3.8" fill="#1c120d"/><g mask="url(#m)"><path d="M28.2 31.5C24.2 35 13.4 33.6 10.2 26C7.8 19.6 10 12.4 15.2 9.6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M28.2 31.5C24.2 35 13.4 33.6 10.2 26C7.8 19.6 10 12.4 15.2 9.6" stroke="#1c120d" stroke-width=".55" stroke-dasharray=".1 1.5" stroke-linecap="round"/><path d="M14.2 8.4C16.4 7.3 18.4 8 18.6 9.3C18.4 10.6 16.3 11.2 14.6 10.6Z" fill="currentColor"/><circle cx="16.6" cy="8.9" r=".45" fill="#1c120d"/><path d="M18.6 9.3 19.6 9.3M19.6 9.3 20 8.9M19.6 9.3 20 9.7" stroke="currentColor" stroke-width=".35" stroke-linecap="round"/></g><g transform="matrix(-1 0 0 1 40 0)"><path d="M28.2 31.5C24.2 35 13.4 33.6 10.2 26C7.8 19.6 10 12.4 15.2 9.6" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><path d="M28.2 31.5C24.2 35 13.4 33.6 10.2 26C7.8 19.6 10 12.4 15.2 9.6" stroke="#1c120d" stroke-width=".55" stroke-dasharray=".1 1.5" stroke-linecap="round"/><path d="M14.2 8.4C16.4 7.3 18.4 8 18.6 9.3C18.4 10.6 16.3 11.2 14.6 10.6Z" fill="currentColor"/><circle cx="16.6" cy="8.9" r=".45" fill="#1c120d"/></g></svg>`;
const html = readFileSync(path.join(dir, "slides.html"), "utf8").replaceAll("__MARK__", mark);
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
await p.setContent(html, { waitUntil: "networkidle" });
await p.evaluate(() => document.fonts.ready);
for (let i = 1; i <= 5; i++) {
  await p.locator(`#s${i}`).screenshot({ path: path.join(dir, `slide-${i}.png`) });
}
await b.close();
console.log("done");
