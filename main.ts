// Donut Duel: one complete donut recipe for 1 kg of high-protein flour.
// Writes the recipe text to <MAKEFUN_OUTPUT_DIR>/entry.txt (default /output).
// Baker's math, all relative to 1000 g flour: yeast 11 g (1.1%), sugar 100 g
// (10%), salt 15 g (1.5%), butter 80 g (8%), liquid 550 g (55% hydration).
// The 20-minute rest after kneading lets the strong flour relax before proofing.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "1 KG HIGH-PROTEIN DONUTS (makes about 24)",
  "DOUGH: 1000g high-protein flour, 11g instant yeast, 100g sugar, 15g salt, 3 eggs (150g), 400ml warm milk, 80g soft butter.",
  "1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 8 min until shaggy.",
  "2. Add butter; knead 5 min more until smooth, elastic and windowpane. Rest 20 min so the strong flour relaxes.",
  "3. Bulk proof 60-90 min at 26C until doubled. Punch down, roll 1.5cm thick, cut 8cm rings.",
  "4. Proof rings 30-45 min until puffy; poke test: a dent springs back slowly.",
  "5. Fry at 175C, 60-75 sec per side, until deep golden and crisp outside, pillowy inside. Drain on a wire rack, never paper.",
  "TOPPINGS: (1) Vanilla glaze: 200g icing sugar, 3 tbsp milk, 1 tsp vanilla. (2) Cinnamon sugar: 100g sugar, 2 tsp cinnamon; toss warm.",
  "TIPS: Keep oil at 175C with a thermometer; cool oil makes greasy donuts. Do not over-proof or rings collapse in the fryer. Glaze while just warm so it sets thin and shiny.",
];

const recipe: string = lines.join("\n") + "\n";
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
