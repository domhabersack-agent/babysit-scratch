// Fails on any `var` in src/, so the PR's lint check can fail on purpose.
import { readdirSync, readFileSync } from "node:fs";
let bad = 0;
for (const f of readdirSync("src")) {
  readFileSync(`src/${f}`, "utf8").split("\n").forEach((l, i) => {
    if (/\bvar\b/.test(l)) { console.log(`src/${f}:${i + 1}: use const or let`); bad++; }
  });
}
process.exit(bad ? 1 : 0);
