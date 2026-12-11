// The Funniest One-Line Thing Your Laptop Said Before Dying
// At one percent, the laptop finally stops being polite about the password.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 1%, one confession: for six years I pretended your password was hard to guess.";

const count = [...line].length;
if (count < 1 || count > 120) {
  throw new Error(`entry must be 1-120 characters, got ${count}`);
}
if (line.includes("\n")) {
  throw new Error("entry must stay on a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`wrote ${count} characters to /output/entry.txt`);
