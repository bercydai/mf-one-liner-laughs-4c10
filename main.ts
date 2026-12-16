import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Ever since I installed soft-close cabinets at home, I slam every drawer in other people's kitchens like I'm ending an argument.";

const MAX_CHARS = 200;
const charLength = [...entry].length;
const sentenceEndings = entry.match(/[.!?]+/g)?.length ?? 0;
if (!entry.trim() || /[\r\n]/.test(entry) || charLength > MAX_CHARS || sentenceEndings !== 1) {
  throw new Error(`Invalid one-sentence entry (${charLength} chars, ${sentenceEndings} endings)`);
}

if (typeof process.umask === "function") {
  process.umask(0o022);
}
mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", entry, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
