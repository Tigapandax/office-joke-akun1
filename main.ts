import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = 'My calendar says "Focus Time" from 9 to 11; my manager reads it as open office hours with extra steps.';

function validate(text) {
  // gate: 1-280 chars, one line, squarely about office life
  if (typeof text !== "string") return false;
  if (text.trim().length === 0) return false;
  if (text.length < 1 || text.length > 280) return false;
  if (/[\r\n]/.test(text)) return false;
  const lower = text.toLowerCase();
  const officeMarkers = ["calendar", "manager", "meeting", "office", "focus time", "desk", "inbox"];
  if (!officeMarkers.some((marker) => lower.includes(marker))) return false;
  return true;
}

function selfTest() {
  const invalid = [
    "",
    "   ",
    "My manager loves meetings " + "x".repeat(280),
    "My manager\nloves meetings.",
    "A joke with no workplace in it at all.",
  ];
  for (const sample of invalid) {
    if (validate(sample)) {
      throw new Error("selfTest failed: invalid sample accepted: " + JSON.stringify(sample));
    }
  }
  if (!validate(ENTRY)) {
    throw new Error("selfTest failed: ENTRY rejected");
  }
}

selfTest();

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const readBack = readFileSync(outPath, "utf8");
if (readBack !== ENTRY) {
  throw new Error("read-back mismatch");
}

console.log(ENTRY);
console.log(`chars=${ENTRY.length} bytes=${Buffer.byteLength(ENTRY, "utf8")}`);
