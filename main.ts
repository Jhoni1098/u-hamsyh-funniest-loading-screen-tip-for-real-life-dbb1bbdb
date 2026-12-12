// Loading-screen tip for surviving adult life.
// Draft candidates considered:
//  - snooze / boss fight in the shower
//  - hearing your name spawns chores
//  - "we should hang out soon" as two NPCs despawning (chosen: most specific)
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname } from "node:path";

// Sharpened: the fake-helpful "congratulations, you have unlocked" framing
// makes the despawning turn land as a loading-screen reward message.
const tip =
  "Tip: When you and a friend both say 'we should hang out soon,' congratulations, you have unlocked two NPCs politely despawning.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function validate(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`tip must be 1-160 chars, got ${text.length}`);
  }
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length > 25) {
    throw new Error(`tip must be at most 25 words, got ${words.length}`);
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("tip must be a single line");
  }
  if (!text.trim().endsWith(".") || (text.match(/[.!?]/g) ?? []).length !== 1) {
    throw new Error("tip must be a single sentence ending with a period");
  }
}

validate(tip);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, tip + "\n", "utf8");

const written = readFileSync(outputPath, "utf8").trim();
if (written !== tip) {
  throw new Error("read-back verification failed");
}
console.log(written);
console.log(`chars=${tip.length} words=${tip.trim().split(/\s+/).length}`);
