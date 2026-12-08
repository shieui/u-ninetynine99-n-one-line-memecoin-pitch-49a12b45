import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// TermsAndConditions: the coin everyone has already agreed to.
// Revised pitch — sharper: the reader is the punchline. "You already
// own" is a straight-faced claim, and "clicked Accept" only makes
// sense for this name, so the name and the line need each other.
const pitch =
  "TermsAndConditions is the first coin you already own, because you clicked Accept without reading it.";

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), pitch, "utf8");
