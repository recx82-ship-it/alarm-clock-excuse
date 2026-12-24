// Alarm Clock Excuse — make.fun entry program (Node 22, standard library only).
// The clock confesses: it rang in its dream, snoozed itself, and overslept
// its one job alongside its owner.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 160;

const excuse =
  "I rang in my dream, hit snooze on myself, and woke up to find we'd both overslept my one job.";

/** Trim outer whitespace, then enforce: non-empty, single line, within cap. */
function validate(text: string, maxChars: number): string {
  const trimmed = text.trim();
  if (!trimmed) throw new Error("excuse is empty");
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must be a single line");
  const count = [...trimmed].length; // code points
  if (count > maxChars) {
    throw new Error(`excuse is ${count} characters, over the ${maxChars} cap`);
  }
  return trimmed;
}

/** Print the line, and mirror it to the grader's entry.txt. */
function emit(text: string): void {
  console.log(text);
  const dir = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text + "\n", "utf8");
}

// Fail loudly before emitting rather than hand the grader an invalid line.
emit(validate(excuse, MAX_CHARS));
