// One Percent, One Last Line
//
// Why this line: it lands squarely on the 1% moment and gives the phone
// a dramatic, slightly desperate dying voice -- "at least" is a plea,
// not an observation. The turn borrows the oldest funeral etiquette
// there is, wait until the body is cold, and aims it at the owner who
// is already shopping for a replacement phone while this one is still
// dying in their hand. That betrayal is understood in one read, the
// punch word "replacement" sits at the very end, and there are no
// wasted words, no pun, and no jargon. It also steps away from the
// crowded charger-romance and flashlight angles entirely: the joke is
// not about the charger, it is about being replaced before you are
// even gone.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE: string =
  "I'm dying at 1% — at least wait until I'm cold before you shop for my replacement.";

// Competition gate: entry.txt must be 1-159 characters. The brief says
// "under 160", so the true ceiling is 159, never 160 -- named here so a
// later revision cannot quietly swap in the wrong number.
const GATE_MAX_CHARS: number = 159;

function validate(line: string): void {
  if (line.length < 1 || line.length > GATE_MAX_CHARS) {
    throw new Error(
      "gate: line must be 1-" + GATE_MAX_CHARS + " characters, got " + line.length
    );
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
  if (line !== line.trim()) {
    throw new Error("gate: line must not have leading or trailing whitespace");
  }
  if (line.includes("  ")) {
    throw new Error("gate: line must not contain double spaces");
  }
}

validate(LINE);

const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + String.fromCharCode(10), "utf8");
console.log("wrote entry.txt (" + LINE.length + " chars) to " + outDir);
