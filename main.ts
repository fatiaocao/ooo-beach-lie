// Entry for make.fun: "The Funniest One-Line Out-of-Office Auto-Reply"
// Limit: 200 characters, written to /output/entry.txt.
//
// Candidates drafted:
// A. "Out of office Dec 22-Jan 2. For urgent matters, please contact
//    someone who made better life choices and is still at their desk."
//    Rejected: stock "better life choices" gag, no specific turn.
// B. "I am away until Monday. Your email has been received, archived,
//    and emotionally processed by an auto-reply with more boundaries
//    than I have."
//    Rejected: cute but the punchline is abstract, no concrete scene.
// C. Chosen below. Specific dates and a 9:01 a.m. timestamp, the
//    confession that "no access to email" is a lie, a beach scene,
//    and the final beat lands on the fake professionalism.
const line =
  "Out of office until Jan 5 with no access to email — a lie: I will read this on the beach, judge it in silence, and reply at 9:01 a.m. on Jan 5 like a professional.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
console.log(`(${line.length} characters)`);
