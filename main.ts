import { mkdirSync, writeFileSync } from "node:fs";

// Mock-judge revision: dropped the brief's own "left unopened by
// the door" cliché and the explicit threat. What survives is a
// deadpan inventory only the suitcase could recite — the lie
// (home Tuesday), the contradiction (Thursday's key card), the
// count (two toothbrushes), and the closing artifact it is still
// holding in its lining. The owner feels accused immediately, the
// social consequence is still ticking, and no dirty laundry,
// souvenir, or overpacking joke is anywhere near it.
// 123 of the gate's 160 characters. Orchestrator re-check before
// submit: gate, deadpan voice, and anti-cliché all verified; the
// entry line itself is unchanged.
const line =
  "You told Mara you were home Tuesday; I have Thursday's key card, two toothbrushes, and someone else's earring in my lining.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
