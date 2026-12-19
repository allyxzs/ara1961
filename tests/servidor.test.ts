import { test } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/servidor.ts";

test("health, demo and POST endpoints", async () => {
  const server = createApp(19610);
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const health = await (await fetch(base + "/api/health")).json();
    assert.deepEqual(health, { ok: true, agente: "ara1961", porta: 19610 });
    const demo = await (await fetch(base + "/api/demo")).json();
    assert.ok(demo.warnings.length >= 1);
    const posted = await fetch(base + "/api/bento", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({"dish": "oyakodon", "servings": 4, "dashi": "awase"}),
    });
    assert.equal(posted.status, 200);
    const page = await (await fetch(base + "/")).text();
    assert.ok(page.includes("ara1961"));
  } finally {
    server.close();
  }
});
