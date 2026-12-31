// Run with: npm test
import assert from "node:assert/strict";
import { test } from "node:test";
import { S3Client } from "@aws-sdk/client-s3";
import sharp from "sharp";
import { r2ImageUrl } from "../src/lib/r2-image.ts";
import { DELETE, POST } from "../src/app/api/upload-r2/route.ts";

process.env.NEXT_PUBLIC_SANITY_PROJECT_ID = "test";
process.env.R2_ACCOUNT_ID = "test";
process.env.R2_ACCESS_KEY_ID = "test";
process.env.R2_SECRET_ACCESS_KEY = "test";
process.env.R2_BUCKET_NAME = "test";
process.env.R2_PUBLIC_URL = "https://img.test";

const reader = [{ permissions: ["read"] }];
const editor = [{ permissions: ["create", "read", "update"] }];

function mockSanity(grants, status = 200) {
  globalThis.fetch = async () => Response.json(grants, { status });
}

function request(method, body, token = "Bearer t") {
  return new Request("http://localhost/api/upload-r2", {
    method,
    body,
    headers: token ? { authorization: token } : {},
  });
}

function upload(type, folder = "uploads") {
  const form = new FormData();
  form.append("file", new File(["x"], "a.png", { type }));
  form.append("folder", folder);
  return form;
}

test("rejects callers who cannot edit the dataset", async () => {
  mockSanity(editor);
  assert.equal((await POST(request("POST", upload("image/png"), null))).status, 401);
  mockSanity({}, 401);
  assert.equal((await POST(request("POST", upload("image/png")))).status, 401);
  mockSanity(reader);
  assert.equal((await POST(request("POST", upload("image/png")))).status, 401);
  assert.equal((await DELETE(request("DELETE", '{"url":"https://img.test/a.png"}'))).status, 401);
});

test("rejects bad input from editors", async () => {
  mockSanity(editor);
  assert.equal((await POST(request("POST", upload("image/svg+xml")))).status, 400);
  assert.equal((await POST(request("POST", upload("image/png", "../x")))).status, 400);
  assert.equal((await DELETE(request("DELETE", '{"url":"https://img.test.evil/a.png"}'))).status, 400);
});

async function uploadPhoto(t, width, height, maxWidth) {
  mockSanity(editor);
  const stored = [];
  t.mock.method(S3Client.prototype, "send", async ({ input }) => stored.push(input));
  const jpg = await sharp({ create: { width, height, channels: 3, background: "red" } }).jpeg().toBuffer();
  const form = new FormData();
  form.append("file", new File([jpg], "My Photo.JPG", { type: "image/jpeg" }));
  form.append("folder", "products");
  form.append("width", String(maxWidth));
  const res = await POST(request("POST", form));
  assert.equal(res.status, 200);
  // Copies upload in parallel, so put them in size order
  stored.sort((a, b) => a.Key.localeCompare(b.Key, undefined, { numeric: true }));
  return { stored, url: (await res.json()).url };
}

test("stores WebP copies and the site picks the closest one", async (t) => {
  const { stored, url } = await uploadPhoto(t, 3000, 2000, 1600);
  assert.match(url, /^https:\/\/img\.test\/products\/my-photo-\d{13}_1600\.webp$/);
  const sizes = await Promise.all(stored.map(async (o) => (await sharp(o.Body).metadata()).width));
  assert.deepEqual(sizes, [480, 960, 1600]);
  assert.ok(stored.every((o) => o.ContentType === "image/webp"));

  // Every size the site can ask for must exist in R2
  const keys = stored.map((o) => `https://img.test/${o.Key}`);
  assert.deepEqual([0, 480, 640, 1080, 3840].map((w) => keys.indexOf(r2ImageUrl(url, w))), [0, 0, 1, 2, 2]);
});

test("small photos are not enlarged", async (t) => {
  const { stored, url } = await uploadPhoto(t, 300, 300, 1600);
  assert.equal(stored.length, 1);
  assert.equal(r2ImageUrl(url, 1080), url);
});

test("damaged images are rejected and other URLs are left alone", async () => {
  mockSanity(editor);
  assert.equal((await POST(request("POST", upload("image/png")))).status, 400);
  assert.equal(r2ImageUrl("https://img.test/uploads/old-1795343754987.jpg", 640), null);
  assert.equal(r2ImageUrl("/sites/resido/images/range-oven.webp", 640), null);
});
