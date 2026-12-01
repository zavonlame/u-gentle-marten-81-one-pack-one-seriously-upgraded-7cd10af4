// One Pack, One Seriously Upgraded Bowl
// make.fun bounty u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4
// The entry is a single recipe text, embedded here as a literal so the
// grader can run this file alone with no other files, no network and no
// extra tools. It writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry: one pack of instant noodles, upgraded with a
// butter-bloomed sachet, peanut butter body, chilli crisp, lime acid
// and a jammy egg. Every amount is exact, every step is timed.
const RECIPE = `ONE PACK, ONE UPGRADED BOWL

1 pack instant noodles (keep its sachet), 1 tbsp butter, 1 tsp peanut butter, 1 tsp chilli crisp, 1 tsp vinegar, 1/2 lime, 1 egg, 60 g chicken thigh, 80 g bok choy, 2 spring onions, 1 garlic clove, 1 tsp sesame oil.

1. Boil 500 ml water; cook egg 6 min 30 sec, chill in cold water.
2. Melt butter on medium; fry garlic 1 min, lift out.
3. Fry the sachet and chilli crisp in the butter, 30 sec.
4. Add water, peanut butter, vinegar; rolling boil, 2 min.
5. Add noodles and sliced chicken; cook 3 min on high.
6. Add bok choy; cook 1 min, turn off heat.
7. Halve the egg. Bowl the noodles; top with egg, spring onions, garlic and sesame oil; squeeze the lime over.

Variations: (1) Swap chicken for 80 g tofu, fried 2 min in butter first. (2) Swap lime for 1 tbsp kimchi brine + 1 tsp honey.

Tips: (1) Bloom the sachet in butter; it doubles the depth. (2) Cook noodles 30 sec short; they finish in the broth. (3) Serve at once; they go soggy in 5 min.
`;

// Where the entry goes: the grader sets MAKEFUN_OUTPUT_DIR, and the
// kit's own convention falls back to /output when it is not set.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${join(outDir, "entry.txt")}`);
