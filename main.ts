// Pitch the 1 kg High-Protein Pizza — entry program.
// Writes one short pitch for the 1 kg high-protein pizza to /output/entry.txt.
// Node standard library only; runs offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `Bake the 1 kg pizza that eats like a meal-prep win: roughly 120 g protein, zero sad compromise. Its 300 g crust (200 g flour kneaded with 100 g Greek yogurt) bakes chewy-centred and crisp-edged in a ripping-hot home oven, under 120 g tomato sauce, 150 g mozzarella, 180 g sliced chicken breast, 80 g turkey pepperoni, 100 g peppers and onion and 70 g sweetcorn: 1,000 g in all. Every slice pulls, crunches and tastes like proper pizza night, while the chicken, cheese, pepperoni and yogurt crust quietly do the heavy lifting, so one bake feeds four people and still leaves tomorrow's lunch sorted.`;

const points = [...TEXT].length;
if (points < 1 || points > 600) {
  throw new Error(`entry.txt must be 1..600 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
