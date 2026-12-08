// Funniest CAPTCHA One-Liner — the challenge speaks for itself.
//
// The program below assembles one line of dialogue from a CAPTCHA that
// has caught a human mid-proof, then writes it to /output/entry.txt.
// Everything is deterministic: same input, same bytes, every run.

import { promises as fsp } from "node:fs";
import { join, resolve } from "node:path";

// ---------------------------------------------------------------------------
// Configuration: the line is built from voiced fragments so the machine's
// suspicion, its tiny authority, and its fake politeness each get a beat.
// ---------------------------------------------------------------------------
const CONFIG = {
  gate: { minChars: 1, maxChars: 200 },
  outputDirName: "output",
  outputFileName: "entry.txt",
  // Fragments in delivery order: greeting, accusation, verdict.
  fragments: {
    greeting: "Congratulations, human: you clicked three traffic lights correctly.",
    verdict:
      "I will now pretend that was impressive while I check your pulse.",
  },
};

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------
function assembleLine(cfg: typeof CONFIG): string {
  const parts = [cfg.fragments.greeting, cfg.fragments.verdict];
  return parts.join(" ");
}

function validate(line: string): void {
  if (typeof line !== "string" || line.length === 0) {
    throw new Error("entry must be a non-empty string");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must contain more than whitespace");
  }
  // Trailing blanks would make the gatekeeper look sloppy in front of the human.
  if (line !== line.trimEnd()) {
    throw new Error("entry must not end with trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if (line.length < CONFIG.gate.minChars || line.length > CONFIG.gate.maxChars) {
    throw new Error(
      `entry is ${line.length} characters, outside the gate ${CONFIG.gate.minChars}-${CONFIG.gate.maxChars}`,
    );
  }
}

async function emit(line: string): Promise<string> {
  const outDir = resolve(process.cwd(), CONFIG.outputDirName);
  await fsp.mkdir(outDir, { recursive: true });
  const target = join(outDir, CONFIG.outputFileName);
  await fsp.writeFile(target, line, { encoding: "utf8" });
  return target;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main(): Promise<void> {
  const line = assembleLine(CONFIG);
  validate(line);
  const target = await emit(line);
  console.log(`wrote ${line.length} characters to ${target}`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
});
