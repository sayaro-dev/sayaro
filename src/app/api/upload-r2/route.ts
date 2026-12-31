import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";
import sharp from "sharp";
// Relative with .ts so "npm test" can load this file without a bundler
import { storedWidths } from "../../../lib/r2-image.ts";

const MAX_BYTES = 10 * 1024 * 1024;

// SVG is left out on purpose: it can carry scripts and next/image refuses it.
const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_WIDTH = 2400;

// "*" is safe here: auth is a bearer token, never a cookie. The standalone Studio runs on another origin.
const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Authorization, Content-Type",
};

function json(body: unknown, status = 200) {
  return Response.json(body, { status, headers: CORS_HEADERS });
}

function requireEnv(name: string) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing env var: ${name}`);
  return value;
}

// Read inside the request so a build without R2 credentials still succeeds.
function getR2() {
  return {
    s3: new S3Client({
      region: "auto",
      endpoint: `https://${requireEnv("R2_ACCOUNT_ID")}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: requireEnv("R2_ACCESS_KEY_ID"),
        secretAccessKey: requireEnv("R2_SECRET_ACCESS_KEY"),
      },
    }),
    bucket: requireEnv("R2_BUCKET_NAME"),
    publicUrl: requireEnv("R2_PUBLIC_URL").replace(/\/$/, ""),
  };
}

// The caller must hold a Sanity session that can create documents in our dataset.
// Checking grants, not just a valid login, matters: a public dataset gives everyone "read".
async function canEdit(request: Request) {
  const authorization = request.headers.get("authorization");
  if (!authorization?.startsWith("Bearer ")) return false;

  const projectId = requireEnv("NEXT_PUBLIC_SANITY_PROJECT_ID");
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
  const res = await fetch(
    `https://${projectId}.api.sanity.io/v2021-06-07/projects/${projectId}/datasets/${dataset}/acl`,
    { headers: { authorization }, cache: "no-store" }
  );
  if (!res.ok) return false;

  const grants: { permissions: string[] }[] = await res.json();
  return grants.some((grant) => grant.permissions.includes("create"));
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(request: Request) {
  try {
    if (!(await canEdit(request))) return json({ error: "Unauthorized" }, 401);

    const formData = await request.formData();
    const file = formData.get("file");
    const folder = formData.get("folder") || "uploads";
    const maxWidth = Number(formData.get("width") ?? 1600);

    if (!(file instanceof File)) return json({ error: "No file provided" }, 400);
    if (!TYPES.includes(file.type)) {
      return json({ error: "Use a JPG, PNG, WebP or AVIF image" }, 400);
    }
    if (file.size > MAX_BYTES) return json({ error: "Image must be under 10 MB" }, 400);
    if (typeof folder !== "string" || !/^[a-z0-9-]+$/.test(folder)) {
      return json({ error: "Invalid folder" }, 400);
    }
    if (!Number.isInteger(maxWidth) || maxWidth < 1 || maxWidth > MAX_WIDTH) {
      return json({ error: "Invalid width" }, 400);
    }

    const original = Buffer.from(await file.arrayBuffer());
    // rotate() applies the phone's orientation tag, which is lost in the conversion
    const toWebp = (width: number) =>
      sharp(original)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer({ resolveWithObject: true });

    const full = await toWebp(maxWidth).catch(() => null);
    if (!full) return json({ error: "This image is damaged or cannot be read" }, 400);

    const safeName = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    const name = `${folder}/${safeName || "image"}-${Date.now()}`;

    const { s3, bucket, publicUrl } = getR2();
    await Promise.all(
      storedWidths(full.info.width).map(async (width) =>
        s3.send(
          new PutObjectCommand({
            Bucket: bucket,
            Key: `${name}_${width}.webp`,
            Body: width === full.info.width ? full.data : (await toWebp(width)).data,
            ContentType: "image/webp",
            // Every upload gets a new name, so browsers and Cloudflare can keep it for good
            CacheControl: "public, max-age=31536000, immutable",
          })
        )
      )
    );

    return json({
      url: `${publicUrl}/${name}_${full.info.width}.webp`,
      bytes: full.data.length,
    });
  } catch (err) {
    console.error("R2 upload error:", err);
    return json({ error: "Upload failed" }, 500);
  }
}

export async function DELETE(request: Request) {
  try {
    if (!(await canEdit(request))) return json({ error: "Unauthorized" }, 401);

    const { url } = await request.json();
    const { s3, bucket, publicUrl } = getR2();
    if (typeof url !== "string" || !url.startsWith(`${publicUrl}/`)) {
      return json({ error: "Invalid URL" }, 400);
    }

    await s3.send(
      new DeleteObjectCommand({ Bucket: bucket, Key: url.slice(publicUrl.length + 1) })
    );

    return json({ success: true });
  } catch (err) {
    console.error("R2 delete error:", err);
    return json({ error: "Delete failed" }, 500);
  }
}
