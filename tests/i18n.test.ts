import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { paginaHTML } from "../src/pagina.ts";
import { graficoSVG } from "../src/grafico.ts";

test("page has three complete dictionaries", () => {
  const start = paginaHTML.indexOf("var I18N=");
  const end = paginaHTML.indexOf(";\nvar FIELDS");
  const dicts = JSON.parse(paginaHTML.slice(start + 9, end));
  const enKeys = Object.keys(dicts.en).sort();
  for (const lang of ["pt", "es"]) {
    assert.deepEqual(Object.keys(dicts[lang]).sort(), enKeys);
    for (const k of enKeys) assert.ok(dicts[lang][k], lang + "/" + k);
  }
  assert.ok(paginaHTML.includes("localStorage"));
  assert.ok(paginaHTML.includes('data-lang="es"'));
});

test("readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const text = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of ["README.md", "README.pt-BR.md", "README.es.md", "assets/demo.gif"]) {
      assert.ok(text.includes(link), f + " missing " + link);
    }
  }
});

test("grafico is deterministic and matches asset", () => {
  assert.equal(graficoSVG(), graficoSVG());
  const asset = readFileSync(new URL("../assets/grafico.svg", import.meta.url), "utf-8");
  assert.equal(asset, graficoSVG());
});
