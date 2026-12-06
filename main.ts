// One Line, One Excuse — u-gendhis-one-line-one-excuse-cf344000
// Writes exactly one funny sentence (<= 200 characters) to /output/entry.txt:
// a believable-sounding studio excuse for delaying its biggest game again.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "We delayed the game again because our final boss escaped the code, unionised the NPCs, and HR says we now have to negotiate his weekends off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
