import assert from "node:assert/strict";
import { test } from "node:test";

async function load(hostname) {
  const scripts = [];
  globalThis.window = { location: { hostname } };
  globalThis.document = { createElement: () => ({}), head: { append: (script) => scripts.push(script.src) } };
  try {
    await import(`../src/lib/pageSetup.ts?${hostname}`);
    return { scripts, layer: globalThis.window.dataLayer };
  } finally {
    delete globalThis.window;
    delete globalThis.document;
  }
}

test("izin bawaan masuk sebelum gtm.js, dan iklan selalu ditolak", async () => {
  const { scripts, layer } = await load("megalogic.id");
  assert.deepEqual(scripts, ["https://www.googletagmanager.com/gtm.js?id=GTM-K27DZ936"]);
  const [everywhere, europe, start] = layer;
  for (const entry of [everywhere, europe]) {
    assert.equal(Object.prototype.toString.call(entry), "[object Arguments]");
    assert.deepEqual([entry[0], entry[1]], ["consent", "default"]);
    for (const key of ["ad_storage", "ad_user_data", "ad_personalization"]) assert.equal(entry[2][key], "denied");
  }
  assert.equal(everywhere[2].analytics_storage, "granted");
  assert.equal(everywhere[2].region, undefined);
  assert.equal(europe[2].analytics_storage, "denied");
  assert.equal(new Set(europe[2].region).size, 32);
  assert.equal(start.event, "gtm.js");
});

test("localhost dan alamat pratinjau tidak memuat apa pun", async () => {
  for (const hostname of ["localhost", "megalogic.akun.workers.dev", "megalogic.id.contoh.com"]) {
    assert.deepEqual(await load(hostname), { scripts: [], layer: undefined }, hostname);
  }
});
