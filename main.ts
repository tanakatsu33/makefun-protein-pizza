// make.fun entry: Pitch the 1 kg High-Protein Pizza (program/v1).
// Writes a single pitch text to <MAKEFUN_OUTPUT_DIR or /output>/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Spec bounds for program/v1 pitch text, measured in Unicode code points.
const MIN_CHARS = 1;
const MAX_CHARS = 600;

// The recipe behind the pitch, in grams. The text claims these sum to
// exactly 1,000 g, so the program checks that claim instead of trusting it.
const RECIPE: ReadonlyArray<readonly [grams: number, ingredient: string]> = [
  [260, "bread flour"],
  [160, "strained Greek yogurt"],
  [120, "rich tomato sauce"],
  [180, "sliced chicken breast"],
  [150, "low-moisture mozzarella"],
  [30, "parmesan"],
  [100, "peppers and onion"],
];
const TOTAL_GRAMS = 1000;

// The hook: the whole promise in four words.
const HOOK = "One kilo, zero compromise:";

// The ingredient accounting: every gram listed, summing to exactly 1,000 g.
const INGREDIENTS =
  "260 g bread flour plus 160 g strained Greek yogurt knead into a chewy, blistered crust; " +
  "120 g rich tomato sauce, 180 g sliced chicken breast, 150 g low-moisture mozzarella, " +
  "30 g parmesan and 100 g peppers and onion bring the scale to exactly 1,000 g " +
  "and the protein to roughly 135 g.";

// The practical bake: ordinary shopping, ordinary oven, twelve minutes.
const BAKE =
  "Everything is supermarket stock, the dough rests while the oven hits its hottest setting, " +
  "and 12 minutes later you get crisp edges, a molten centre and slices that eat like a feast, " +
  "not a fitness compromise.";

// The closing imperative.
const CLOSE = "Bake it tonight: dinner does the heavy lifting.";

const ENTRY = [HOOK, INGREDIENTS, BAKE, CLOSE].join(" ");

function validate(text: string): void {
  const length = [...text].length; // count Unicode code points, not UTF-16 units
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be whitespace-only");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

// Keep the pitch honest: every listed weight appears in the text,
// and together they make exactly one kilo.
function checkRecipe(text: string): void {
  for (const [grams, ingredient] of RECIPE) {
    if (!text.includes(`${grams} g ${ingredient}`)) {
      throw new Error(`pitch is missing "${grams} g ${ingredient}"`);
    }
  }
  const total = RECIPE.reduce((sum, [grams]) => sum + grams, 0);
  if (total !== TOTAL_GRAMS) {
    throw new Error(`recipe totals ${total} g, pitch promises ${TOTAL_GRAMS} g`);
  }
}

validate(ENTRY);
checkRecipe(INGREDIENTS);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
