// One Perfect Dish: The Indonesian Recipe Bounty — Tier B entry (make.fun).
//
// AYAM GEPREK SAMBAL BAWANG: Yogyakarta warung-style smashed fried chicken.
// The recipe follows the fridge-raid winner template (named dish + identity
// line + numbered ingredients + numbered steps with sensory technique +
// protein per ingredient + price line + nearly the full character budget),
// adapted to this competition's judge brief: a cookbook editor weighing
// (1) concrete recipe with amounts and clear steps, (2) authenticity,
// (3) cookable-from-text clarity, (4) desirability, (5) one-dish focus.
//
// Protein math (per serving, serves 2; rounded down where unsure):
//   chicken thigh 300g at 26g/100g = 78g total -> 39g per serving
//   1 egg = 6g total -> 3g per serving
//   tempeh 100g at 19g/100g = 19g total -> 9g per serving (rounded down)
//   steamed rice 300g total -> 4g per serving
//   total 39 + 3 + 9 + 4 = 55g per serving.
// Price: chicken Rp15.000 + tempeh Rp5.000 + rice and aromatics Rp5.000.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 1000;

const TITLE =
  "AYAM GEPREK SAMBAL BAWANG - Yogyakarta warung-style smashed fried chicken.";

const IDENTITY =
  "Serves 2 - 20 minutes - 1 wok + 1 mortar - about 55g protein per serving - about Rp25.000 for two.";

const INGREDIENTS =
  "Ingredients: 2 boneless chicken thighs (300g); 1 egg; 80g flour + 1 tsp garlic powder; " +
  "100g tempeh, sliced; 8 red bird's eye chillies; 6 garlic cloves; 1 tsp salt; " +
  "1/2 tsp sugar; 2 tbsp hot oil; 300g steamed rice; 1 lime.";

const STEPS =
  "1. Pound the chicken to 1cm, salt it, rest 5 minutes. " +
  "2. Whisk the egg, dredge in flour, fry in hot oil 4 minutes a side until deep golden and the crust crackles. " +
  "3. Pound chillies, garlic, salt and sugar in the mortar until coarse and fragrant. " +
  "4. Spoon hot oil over the sambal - it sizzles and turns glossy. " +
  "5. Smash each thigh once with the pestle, spoon sambal over, serve with tempeh and rice, lime on the side.";

const PROTEIN =
  "Chicken 39g + egg 3g + tempeh 9g + rice 4g = about 55g protein per serving.";

const DESIRE =
  "Shatteringly crisp outside, juicy inside, raw garlic heat that lingers. The lime cuts through the richness.";

const ENTRY_TEXT = [TITLE, IDENTITY, INGREDIENTS, STEPS, PROTEIN, DESIRE].join("\n");

function checkEntry(text: string): string[] {
  const problems: string[] = [];
  if (text.length === 0 || text.length > MAX_CHARS) {
    problems.push(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim() !== text || text.trim().length === 0) {
    problems.push("entry must not be blank or padded with whitespace");
  }
  if (!text.startsWith("AYAM GEPREK SAMBAL BAWANG")) {
    problems.push("entry must open with the dish name");
  }
  // Exactly one dish, five numbered steps, one protein line.
  // Steps start after a newline or a space, so match both.
  const steps = (text.match(/(?:^|\n| )(\d)\. /g) || []).length;
  if (steps !== 5) {
    problems.push(`expected 5 numbered steps, found ${steps}`);
  }
  if ((text.match(/protein per serving/g) || []).length !== 2) {
    problems.push("expected the protein claim twice (identity line + protein line)");
  }
  if (!text.includes("Rp25.000")) {
    problems.push("entry must carry the price line");
  }
  return problems;
}

const problems = checkEntry(ENTRY_TEXT);
if (problems.length > 0) {
  for (const p of problems) console.error(`error: ${p}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY_TEXT, "utf8");
console.log(`wrote ${OUTPUT_PATH} (${ENTRY_TEXT.length} characters)`);
