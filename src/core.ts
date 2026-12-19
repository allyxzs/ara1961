// Japanese home cooking notebook: dashi, rice and home dishes.
// Per-serving home-style baselines; totals scale with servings.
export interface BentoInput { dish: string; servings: number; dashi: string; }
export interface BentoResult {
  dish: string; servings: number; rice_dry_g: number; rice_water_ml: number;
  dashi_ml: number; soy_ml: number; mirin_ml: number; sugar_g: number;
  miso_g: number; protein_g: number; vegetables_g: number; cook_min: number;
  warnings: string[];
}
interface Spec { rice: number; dashi: number; soy: number; mirin: number; sugar: number;
  miso: number; protein: number; veg: number; minutes: number; note: string; }
const DISHES: Record<string, Spec> = {
  miso_soup:  { rice: 0,   dashi: 200, soy: 0,  mirin: 0,  sugar: 0, miso: 18, protein: 40,  veg: 60,  minutes: 15, note: "miso_no_boil" },
  oyakodon:   { rice: 75,  dashi: 120, soy: 18, mirin: 18, sugar: 6, miso: 0,  protein: 90,  veg: 50,  minutes: 25, note: "egg_gentle" },
  nikujaga:   { rice: 75,  dashi: 150, soy: 25, mirin: 25, sugar: 12, miso: 0, protein: 80,  veg: 180, minutes: 40, note: "simmer_gentle" },
  tonkatsu:   { rice: 90,  dashi: 0,   soy: 10, mirin: 0,  sugar: 2, miso: 0,  protein: 120, veg: 80,  minutes: 30, note: "oil_temp" },
  curry_rice: { rice: 90,  dashi: 60,  soy: 5,  mirin: 0,  sugar: 4, miso: 0,  protein: 90,  veg: 160, minutes: 45, note: "curry_rest" },
  tamagoyaki: { rice: 0,   dashi: 30,  soy: 6,  mirin: 8,  sugar: 8, miso: 0,  protein: 100, veg: 0,   minutes: 15, note: "egg_low_heat" },
};
const DASHI_TYPES = ["awase", "kombu", "shiitake", "instant"];
const r1 = (v: number): number => Math.round(v * 10) / 10;

export function demoInput(): BentoInput {
  return { dish: "oyakodon", servings: 4, dashi: "awase" };
}

export function plan(input: BentoInput): BentoResult {
  const spec = DISHES[input.dish];
  if (!spec) throw new Error("unknown dish: " + input.dish);
  if (!DASHI_TYPES.includes(input.dashi)) throw new Error("unknown dashi: " + input.dashi);
  if (!(input.servings > 0) || input.servings > 100) throw new Error("servings must be in (0, 100]");
  const s = input.servings;
  const warnings = [spec.note];
  if (input.dashi === "kombu" || input.dashi === "awase") warnings.push("dashi_no_boil");
  if (input.dashi === "instant") warnings.push("instant_salt");
  const riceDry = r1(spec.rice * s);
  return {
    dish: input.dish, servings: s,
    rice_dry_g: riceDry, rice_water_ml: r1(riceDry * 1.25),
    dashi_ml: r1(spec.dashi * s), soy_ml: r1(spec.soy * s), mirin_ml: r1(spec.mirin * s),
    sugar_g: r1(spec.sugar * s), miso_g: r1(spec.miso * s),
    protein_g: r1(spec.protein * s), vegetables_g: r1(spec.veg * s),
    cook_min: spec.minutes, warnings,
  };
}
