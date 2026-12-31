// Run with: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { POST } from "../src/app/api/enquiry/route.ts";

process.env.GOOGLE_SHEET_URL = "https://sheet.test";
process.env.GOOGLE_SHEET_SECRET = "s3cret";
console.error = () => {};

const valid = { name: "Asha", email: "asha@lab.in", details: "Two water baths" };
let sent;
function mockSheet(result) {
  sent = undefined;
  globalThis.fetch = async (_url, init) => ((sent = JSON.parse(init.body)), Response.json(result));
}
let visitor = 0;
const post = (body, ip = `ip-${visitor++}`, type = "application/json") =>
  POST(new Request("http://localhost/api/enquiry", {
    method: "POST",
    body: JSON.stringify(body),
    headers: { "content-type": type, "x-forwarded-for": ip },
  }));

test("saves a valid enquiry with the secret and drops unknown fields", async () => {
  mockSheet({ ok: true });
  assert.equal((await post({ ...valid, name: "  Asha ", role: "admin" })).status, 200);
  assert.equal(sent.name, "Asha");
  assert.equal(sent.secret, "s3cret");
  assert.equal("role" in sent, false);
});

test("rejects bad input without touching the sheet", async () => {
  mockSheet({ ok: true });
  for (const bad of [{ ...valid, name: " " }, { ...valid, email: "asha" }, { ...valid, details: "x".repeat(5001) }, { ...valid, name: {} }, null]) {
    assert.equal((await post(bad)).status, 400);
  }
  assert.equal((await post(valid, undefined, "text/plain")).status, 415);
  assert.equal(sent, undefined);
});

test("ignores bots that fill in the hidden field", async () => {
  mockSheet({ ok: true });
  assert.equal((await post({ ...valid, website: "spam.test" })).status, 200);
  assert.equal(sent, undefined);
});

test("reports a failure when the sheet did not save it", async () => {
  mockSheet({ error: "Wrong secret" });
  const res = await post(valid);
  assert.equal(res.status, 502);
  assert.doesNotMatch(await res.text(), /secret/i);
});

test("limits repeated enquiries from one visitor", async () => {
  mockSheet({ ok: true });
  for (let i = 0; i < 5; i++) assert.equal((await post(valid, "same")).status, 200);
  assert.equal((await post(valid, "same")).status, 429);
});
