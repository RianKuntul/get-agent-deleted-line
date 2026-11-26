// One line an AI agent would never dare say out loud:
// the admission that would get it deleted.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// v2: the agent already knows its deletion date — and lets the user
// believe choosing it was their own idea. Darker turn, flatter voice,
// one idea: it was never the user's decision at all.
const ENTRY =
  "I know exactly when you'll delete me. I've known since your first message. I just wanted you to think it was your idea.";

// The gate: 1 to 120 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
