// One Percent, One Last Line
//
// Why this line: it lands squarely on the 1% moment, gives the phone a
// dramatic, slightly desperate dying voice, and turns on one instantly
// pictured irony -- the owner is burning the phone's last light as a
// flashlight to hunt for the very charger that could save it. The punch
// word, "charger", sits at the very end, there are no wasted words, no
// pun, no jargon, and no obscure reference: anyone who has ever drained
// a battery gets it in one read. Against a field of generic charger
// romance, the specific flashlight irony is the fresher angle.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE: string =
  "I'm dying at 1% and you're using my last light as a flashlight to find my charger.";

function validate(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error("line must be 1-159 characters, got " + line.length);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  const hasControl: boolean = [...line].some((c: string) => {
    const n: number = c.codePointAt(0) as number;
    return n < 32 || n === 127;
  });
  if (hasControl) {
    throw new Error("line must be a single line without control characters");
  }
}

validate(LINE);

const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + String.fromCharCode(10), "utf8");
console.log("wrote entry.txt (" + LINE.length + " chars) to " + outDir);
