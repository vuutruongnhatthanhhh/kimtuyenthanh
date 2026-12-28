import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
const base = "http://localhost:3111";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 1600 } });
const out = {};
for (const slug of ["ngoi-sao", "co-xe", "banh-xe-so-phan"]) {
  await p.goto(`${base}/tarot/bai/${slug}`, { waitUntil: "networkidle" });
  out[slug] = await p.evaluate(() => {
    const s = [...document.querySelectorAll("svg")].find((x) => x.getAttribute("viewBox") === "0 0 280 480");
    return s ? s.outerHTML : null;
  });
}
await p.goto(`${base}/tarot/rut-bai`, { waitUntil: "networkidle" });
const html = await p.content();
out.backFound = html.includes("tc-back-bg");
out.back = await p.evaluate(() => {
  const s = [...document.querySelectorAll("svg")].find((x) => x.getAttribute("viewBox") === "0 0 280 480" && x.innerHTML.includes("tc-back-bg"));
  return s ? s.outerHTML : null;
});
console.log(Object.fromEntries(Object.entries(out).map(([k, v]) => [k, typeof v === "string" ? v.length : v])));
writeFileSync("cards.json", JSON.stringify(out));
await b.close();
