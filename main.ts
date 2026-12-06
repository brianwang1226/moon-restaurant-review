import { writeFileSync, mkdirSync } from "node:fs";
// One-Sentence Moon Restaurant Review: drove 384,400 km for a crater table; the waiter hasn't moved since 1969, the special is one cold rock on an older rock, and the bill arrived by rocket. Judge: really a Moon review first, then voice, commitment to the conceit, freshness, construction. Pairwise, 3 blind rounds.
const entry = "Drove 384,400 km for a table in a crater; the waiter hasn't moved since 1969, the special is one cold rock on an older rock, and the bill arrived by rocket.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Gate: /output/entry.txt, UTF-8, 1-240 chars, one sentence, no trailing newline.
writeFileSync(`${outDir}/entry.txt`, entry, "utf8");
