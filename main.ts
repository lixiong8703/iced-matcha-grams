// Entry program for "The Perfect Iced Matcha Latte in Grams" (make.fun).
//
// Zero dependencies, zero network, fully deterministic: it gate-checks the
// recipe text from entry.ts and writes it byte for byte to entry.txt in
// $MAKEFUN_OUTPUT_DIR (default /output, as the competition kit specifies).
//
// Gate from the kit: /output/entry.txt is UTF-8 text of 1 to 500
// characters, not only white space.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ENTRY } from "./entry.ts";

const MIN_CHARACTERS = 1;
const MAX_CHARACTERS = 500;

function assertGateValid(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank or only white space");
  }
  // Spread counts Unicode code points, matching the character gate.
  const characters = [...text].length;
  if (characters < MIN_CHARACTERS || characters > MAX_CHARACTERS) {
    throw new Error(
      `entry must be ${MIN_CHARACTERS}-${MAX_CHARACTERS} characters, got ${characters}`,
    );
  }
}

function main(): void {
  assertGateValid(ENTRY);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  // Exactly the recipe text, UTF-8, no trailing newline appended.
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
