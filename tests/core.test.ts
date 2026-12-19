import { test } from "node:test";
import assert from "node:assert/strict";
import { plan, demoInput } from "../src/core.ts";

test("demo oyakodon for four", () => {
  const r = plan(demoInput());
  assert.equal(r.rice_dry_g, 300);
  assert.equal(r.rice_water_ml, 375);
  assert.equal(r.dashi_ml, 480);
  assert.equal(r.protein_g, 360);
  assert.equal(r.cook_min, 25);
});
test("miso soup has miso and no rice", () => {
  const r = plan({ dish: "miso_soup", servings: 2, dashi: "kombu" });
  assert.equal(r.miso_g, 36);
  assert.equal(r.rice_dry_g, 0);
  assert.ok(r.warnings.includes("miso_no_boil"));
});
test("instant dashi warns about salt", () => {
  const r = plan({ dish: "nikujaga", servings: 3, dashi: "instant" });
  assert.ok(r.warnings.includes("instant_salt"));
});
test("validation rejects bad input", () => {
  assert.throws(() => plan({ dish: "pizza", servings: 1, dashi: "awase" }));
  assert.throws(() => plan({ dish: "oyakodon", servings: 0, dashi: "awase" }));
  assert.throws(() => plan({ dish: "oyakodon", servings: 1, dashi: "beef" }));
});
test("scaling doubles totals", () => {
  const a = plan({ dish: "curry_rice", servings: 2, dashi: "shiitake" });
  const b = plan({ dish: "curry_rice", servings: 4, dashi: "shiitake" });
  assert.equal(b.dashi_ml, 2 * a.dashi_ml);
  assert.equal(b.vegetables_g, 2 * a.vegetables_g);
});
