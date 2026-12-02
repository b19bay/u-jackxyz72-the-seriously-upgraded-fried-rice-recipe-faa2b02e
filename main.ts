// The Seriously Upgraded Fried Rice Recipe — a complete recipe in one text:
// day-old rice, a measured sauce, chicken, egg, vegetables, aromatics,
// two variations, and three tips that keep the grains separate, smoky,
// and never soggy.
// The program writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Seriously upgraded fried rice: 3 cups day-old cold rice, 2 eggs, 200 g diced chicken, 1 cup peas and carrots, 3 garlic cloves, 1 tbsp grated ginger, 3 scallions. Sauce: 2 tbsp soy, 1 tbsp oyster sauce, 1 tsp sesame oil, a pinch of white pepper. Heat 2 tbsp oil in a wok on high until smoking, fry the chicken 3 minutes, push aside, scramble the eggs 1 minute, add garlic and ginger 30 seconds, tip in the rice, press flat, fry 3 minutes without stirring, then toss with the sauce poured around the edges and the peas and carrots for 2 minutes, and finish with scallions. Tips: cold rice fries separate because dry grains do not clump; a smoking wok and an uncrowded pan give real wok hei; sauce around the edges hits the hot metal first instead of steaming the rice soggy. Variations: swap the chicken for kimchi and a spoonful of gochujang; or add pineapple chunks and toasted cashews.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
