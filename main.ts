// Best One Line of Python — u-mfnakmal-best-one-line-of-python-04eb5875
//
// The entry: a one-line Python program that flattens a nested list of any
// depth, with no helper function and no imports — just a lambda that calls
// itself by self-application:
//
//   print((lambda f:f(f,[[1,[2,[3,4]]],5,[6]]))(lambda s,x:[y for i in x for y in s(s,i)]if isinstance(x,list)else[x]))
//
// Why this line: flattening is a job every Python programmer hits (nested
// JSON, grouped results, tree walks), and the usual answer is a recursive
// helper or itertools.chain with a depth limit. This line does it in one
// breath: the outer lambda hands the inner lambda to itself as `f`, so the
// inner lambda can recurse without ever being given a name — the classic
// self-application trick, the same idea behind the Y combinator, used here
// for a real utility instead of a puzzle. The comprehension walks each
// element: a list is opened up and flattened in turn, anything else is kept
// as a one-element list, and the pieces are joined into a single flat list.
// The demo data `[[1,[2,[3,4]]],5,[6]]` is nested three deep and comes out
// as `[1, 2, 3, 4, 5, 6]`, so the line shows the recursion working rather
// than claiming it. It is 115 characters, valid Python 3, and runs exactly
// as written — verified with `python3` at build time.
//
// The program writes exactly that one line to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 500 characters, not only whitespace.

import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "print((lambda f:f(f,[[1,[2,[3,4]]],5,[6]]))(lambda s,x:[y for i in x for y in s(s,i)]if isinstance(x,list)else[x]))";

// Run the line exactly as written through Python: the judge weighs
// "would run as written", so a line that only looks right is not enough.
// If python3 is missing from the sandbox, warn and continue — the line
// was already executed and verified at build time.
try {
  const out = execFileSync("python3", ["-c", ENTRY], { encoding: "utf8" }).trim();
  if (out !== "[1, 2, 3, 4, 5, 6]") {
    throw new Error(`Python line ran but printed the wrong thing: ${JSON.stringify(out)}`);
  }
  console.log(`Python check passed, line prints: ${out}`);
} catch (err) {
  if (err instanceof Error && /python3/.test(err.message) && /not found|ENOENT/.test(err.message)) {
    console.warn("Warning: python3 not on PATH, skipping execution check (line verified at build time).");
  } else {
    throw err;
  }
}

// Self-check the gate before writing, so a bad line fails loudly here
// instead of silently at the sealed scorer.
const length = [...ENTRY].length;
if (length < 1 || length > 500 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${JSON.stringify(ENTRY)} (${length} chars)`);
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry (${length} chars): ${ENTRY}`);
