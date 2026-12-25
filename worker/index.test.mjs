import assert from "node:assert/strict";
import { test } from "node:test";
import worker from "./index.js";

const valid = { name: "Budi", email: "budi@example.com", message: "Baris 1\nBaris 2" };

async function submit(fields = valid, { origin = "https://megalogic.id", allowed = true, send } = {}) {
  const sent = [];
  const body = new URLSearchParams(fields).toString();
  const headers = { "Content-Type": "application/x-www-form-urlencoded", "Content-Length": String(body.length) };
  if (origin) headers.Origin = origin;
  const env = {
    CONTACT_TO: "owner@example.com",
    ASSETS: { fetch: async () => new Response("aset") },
    CONTACT_LIMIT: { limit: async () => ({ success: allowed }) },
    EMAIL: { send: send ?? (async (mail) => void sent.push(mail)) },
  };
  const response = await worker.fetch(new Request("https://megalogic.id/api/contact", { method: "POST", headers, body }), env);
  return { response, sent };
}

test("a valid message is sent once, with the visitor as reply address", async () => {
  const { response, sent } = await submit();
  assert.equal(response.status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].to, "owner@example.com");
  assert.equal(sent[0].replyTo, "budi@example.com");
  assert.match(sent[0].text, /Baris 1\nBaris 2/);
});

test("a failed send is never reported as sent", async () => {
  const { response } = await submit(valid, { send: async () => { throw new Error("down"); } });
  assert.equal(response.status, 502);
});

test("the honeypot looks successful but sends nothing", async () => {
  const { response, sent } = await submit({ ...valid, botcheck: "x" });
  assert.equal(response.status, 200);
  assert.equal(sent.length, 0);
});

test("line breaks cannot reach the subject", async () => {
  const { sent } = await submit({ ...valid, name: "Budi\r\nBcc: x@example.com" });
  assert.equal(sent[0].subject, "[megalogic.id] Pesan dari Budi Bcc: x@example.com");
});

for (const [name, fields, options, status] of [
  ["another origin", valid, { origin: "https://evil.example" }, 403],
  ["a missing origin", valid, { origin: null }, 403],
  ["an empty field", { ...valid, message: " " }, {}, 400],
  ["two addresses", { ...valid, email: "a@example.com,b@example.com" }, {}, 400],
  ["an oversized body", { ...valid, message: "x".repeat(100_001) }, {}, 413],
  ["too many attempts", valid, { allowed: false }, 429],
]) {
  test(`${name} is refused`, async () => {
    const { response, sent } = await submit(fields, options);
    assert.equal(response.status, status);
    assert.equal(sent.length, 0);
  });
}
