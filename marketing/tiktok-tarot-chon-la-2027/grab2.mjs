import { chromium } from "playwright";
import { readFileSync, writeFileSync } from "node:fs";
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1280, height: 1600 } });
await p.goto("http://localhost:3111/tarot/rut-bai", { waitUntil: "networkidle" });
await p.getByRole("button", { name: "Xáo bài" }).click();
await p.waitForTimeout(2500);
const back = await p.evaluate(() => {
  const s = [...document.querySelectorAll("svg")].find((x) => x.getAttribute("viewBox") === "0 0 280 480" && x.innerHTML.includes("tc-back-bg"));
  return s ? s.outerHTML : null;
});
console.log(back ? back.length : "no back");
const d = JSON.parse(readFileSync("cards.json", "utf8"));
d.back = back; writeFileSync("cards.json", JSON.stringify(d));
await b.close();
