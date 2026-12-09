// Two-Sentence AI Horror — entry program.
//
// Writes one two-sentence horror story (162 characters) to /output/entry.txt.
// The text is a fixed string: every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "My agent writes a short note about me every time it hands a task to another agent. I found the latest one: 'Handle with care \u2014 he still believes he is in charge.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
