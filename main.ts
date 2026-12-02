// One Pound, One Perfect Banana Cake — make.fun entry.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// then verifies the written file from disk before exiting successfully.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Pound Banana Cake

Heat oven to 180°C (350°F). Butter and flour a 23cm loaf tin.

Beat 1 lb (454g) soft butter with 1 lb (454g) sugar 4 min until pale and fluffy. Beat in 1 lb (454g) eggs, about 4 large, one at a time. Mash 1 lb (454g) very ripe bananas, skins nearly black, with 1 tsp vanilla and fold in. Sift in 1 lb (454g) flour with 2 tsp baking powder and 1/2 tsp salt; fold gently until just combined.

Pour into the tin and bake 55-65 min until deep golden and a skewer comes out clean. Cool in the tin 10 min, then on a rack.

The crumb is soft, buttery and moist, warm banana in every bite.

Variations: (1) Chocolate-chip: fold in 100g dark chocolate chips. (2) Walnut-spice: add 80g chopped walnuts and 1 tsp cinnamon.

Tips: (1) Moist crumb: use bananas so ripe they are almost black; underripe fruit dries the cake. (2) Even rise: cream butter and sugar fully, and do not overmix once flour is in. (3) Banana flavour: mash, don't puree, and add a pinch of salt to lift the banana.`;

// Checks every requirement the brief and the gate demand. Returns a list of
// failures; an empty list means the text is good to submit.
function checkRecipe(text: string): string[] {
  const failures: string[] = [];

  if (text.length < 1 || text.length > 1000) {
    failures.push(`length ${text.length} is outside the 1-1000 character gate`);
  }
  if (text.trim().length === 0) {
    failures.push("text is only whitespace");
  }

  // One pound (454g) of each of the five base ingredients.
  const ingredients = ["butter", "sugar", "eggs", "bananas", "flour"];
  for (const ingredient of ingredients) {
    const pattern = new RegExp(`1 lb \\(454g\\)[^.]*${ingredient}`, "i");
    if (!pattern.test(text)) {
      failures.push(`missing "1 lb (454g)" amount for ${ingredient}`);
    }
  }
  // Exactly five weighed amounts: one per ingredient, no more, no fewer.
  const weighedCount = (text.match(/1 lb \(454g\)/g) ?? []).length;
  if (weighedCount !== 5) {
    failures.push(`expected exactly 5 "1 lb (454g)" amounts, found ${weighedCount}`);
  }
  if (!/very ripe bananas/i.test(text)) {
    failures.push("bananas must be described as very ripe");
  }

  // Sections must appear in order: method, then variations, then tips.
  const variationsAt = text.search(/Variations:/i);
  const tipsAt = text.search(/Tips:/i);
  if (variationsAt === -1 || tipsAt === -1 || variationsAt > tipsAt) {
    failures.push("sections out of order: Variations must come before Tips");
  }

  // Mixing and baking steps with times and temperatures.
  const required = [
    [/180°C/i, "oven temperature 180°C"],
    [/350°F/i, "oven temperature 350°F"],
    [/4 min/i, "creaming time (4 min)"],
    [/55-65 min/i, "baking time (55-65 min)"],
    [/23cm loaf tin/i, "pan (23cm loaf tin)"],
    [/skewer comes out clean/i, "doneness sign (skewer comes out clean)"],
    [/cool in the tin 10 min/i, "cooling time (10 min)"],
  ] as const;
  for (const [pattern, label] of required) {
    if (!pattern.test(text)) failures.push(`missing ${label}`);
  }

  // Two genuinely different variation ideas.
  if (!/Variations:/i.test(text)) failures.push("missing Variations section");
  if (!/Chocolate-chip/i.test(text)) failures.push("missing chocolate-chip variation");
  if (!/Walnut-spice/i.test(text)) failures.push("missing walnut-spice variation");

  // Three fail-proof tips: moist crumb, even rise, banana flavour.
  if (!/Tips:/i.test(text)) failures.push("missing Tips section");
  const tips = [
    [/Moist crumb/i, "moist-crumb tip"],
    [/Even rise/i, "even-rise tip"],
    [/Banana flavour/i, "banana-flavour tip"],
  ] as const;
  for (const [pattern, label] of tips) {
    if (!pattern.test(text)) failures.push(`missing ${label}`);
  }

  // Exactly two numbered variations and three numbered tips: count the
  // "(1)"/"(2)"/"(3)" markers inside each section, not just the keywords.
  if (variationsAt !== -1 && tipsAt !== -1) {
    const variationsSection = text.slice(variationsAt, tipsAt);
    const variationNumbers = (variationsSection.match(/\(\d\)/g) ?? []).length;
    if (variationNumbers !== 2) {
      failures.push(`expected exactly 2 numbered variations, found ${variationNumbers}`);
    }
    const tipsSection = text.slice(tipsAt);
    const tipNumbers = (tipsSection.match(/\(\d\)/g) ?? []).length;
    if (tipNumbers !== 3) {
      failures.push(`expected exactly 3 numbered tips, found ${tipNumbers}`);
    }
  }

  return failures;
}

function fail(message: string): never {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

function main(): void {
  // 1. Verify the recipe in memory before writing anything.
  const preWriteFailures = checkRecipe(RECIPE);
  if (preWriteFailures.length > 0) {
    fail(`recipe failed pre-write checks:\n- ${preWriteFailures.join("\n- ")}`);
  }

  // 2. Write the file.
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, RECIPE, "utf8");

  // 3. Read the file back from disk and verify the written bytes, not just
  //    the in-memory string: exact content, gate length, and every check.
  let written: string;
  try {
    written = readFileSync(outputPath, "utf8");
  } catch (error) {
    fail(`could not read back ${outputPath}: ${error}`);
  }
  if (written !== RECIPE) {
    fail("file on disk differs from the recipe text");
  }
  const postWriteFailures = checkRecipe(written);
  if (postWriteFailures.length > 0) {
    fail(`written file failed checks:\n- ${postWriteFailures.join("\n- ")}`);
  }

  console.log(`Wrote ${outputPath} (${written.length} characters, gate 1-1000 OK)`);
}

main();
