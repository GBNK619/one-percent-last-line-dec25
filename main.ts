import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Craft: the phone speaks in its own dimming voice; a dying-wish list
// builds comic timing, one counted detail (47 tabs) grounds it, and
// the surprise lands on the final word: "tabs".
const line =
  "I'm at 1%, so quickly: tell my charger I forgive it, tell Wi-Fi I loved it, and never let anyone open my 47 tabs.";

const LIMIT = 159;
if (line.length > LIMIT) {
  throw new Error(`Line is ${line.length} chars, over the ${LIMIT} limit`);
}
if (line.includes("\n")) {
  throw new Error("Entry must stay a single line");
}

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line + "\n", "utf8");
console.log(line);
console.log(`Characters: ${line.length} / ${LIMIT} (${LIMIT - line.length} to spare)`);
