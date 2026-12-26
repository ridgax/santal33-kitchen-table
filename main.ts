// Santal 33 at the Kitchen Table: A Beginner's Perfume Recipe
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised tighter than the draft: one 100.0g batch, alcohol included,
// fragrance oils totalling 20.0g so the recipe reads as 20% perfume.
const ENTRY = `Santal 33 Kitchen Table - beginner 100g batch
Weigh into a clean glass jar: perfumer's alcohol 80.0g; sandalwood oil 6.0g; Javanol sandalwood 2.0g; cedarwood oil 2.5g; ambroxan (ambrox) 1.8g; alpha-isomethyl ionone (iris) 2.2g; violet leaf absolute (10% dil.) 0.8g; cardamom oil 0.7g; cypriol oil (papyrus) 1.2g; leather accord 0.8g; Iso E Super 1.0g; white musk 1.0g.
Total: exactly 100.0g (20% perfume). Sandalwood leads; ambrox and cedar add dry warmth; small cardamom and violet sparkle without swamping the creamy, leathery woods.
Easy method: alcohol in first, add the rest, stir a minute with a clean glass stick, cap tightly. Rest 3 weeks in a dark cupboard, shaking gently daily week one; curing softens the alcohol and blends the woods. Pour into a dark spray bottle, label the date.
Patch-test warning: dab inside your arm, wait 24 hours before wearing. If it itches, burns or reddens, wash off and do not use. Keep from eyes, broken skin, children, flames.`;

if (ENTRY.length < 1 || ENTRY.length > 1000) {
  throw new Error(`entry outside gate: ${ENTRY.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`entry.txt written (${ENTRY.length} chars)`);
