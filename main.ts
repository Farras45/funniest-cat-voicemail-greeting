// Funniest Cat Voicemail Greeting — make.fun entry.
// The program writes one voicemail greeting, as recorded by a cat,
// to /output/entry.txt. Gate: UTF-8 text, 1 to 120 characters.
//
// The line is built from three beats, each carrying a specific
// noun, number, or name, and the punch adds new information:
//   beat 1 — the greeting, the cat's name and title (Biscuit, keeper
//             of the 4 a.m. bowl): it reads as a cat's voicemail.
//   beat 2 — the escalation (kibble ran out Tuesday; a complaint
//             filed with the dog): cat-specific, 4 a.m. food demand.
//   beat 3 — the punch (He ate it.): three words, a new action —
//             the dog ate the complaint itself. Never an inference
//             restating the setup.
import { mkdirSync, writeFileSync } from "node:fs";

const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 120;

const BEATS: string[] = [
  "You've reached Biscuit, keeper of the 4 a.m. bowl.",
  "Kibble ran out Tuesday; I filed a complaint with the dog.",
  "He ate it.",
];

function buildLine(beats: string[]): string {
  return beats.join(" ");
}

function checkGate(line: string): void {
  if (line.length < GATE_MIN_CHARS || line.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${line.length} chars, gate allows ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
}

const line = buildLine(BEATS);
checkGate(line);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
