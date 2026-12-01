/**
 * Object storage abstraction.
 *  - "live" with S3 keys  -> S3-compatible (Cloudflare R2 / AWS S3 / Supabase).
 *  - otherwise            -> local disk under ./.data, served via /api/files/*.
 *
 * Keys are app-relative paths like `uploads/<userId>/<uuid>.jpg` or
 * `results/<jobId>/<uuid>.png`.
 */

import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { env, features } from "./env";

const LOCAL_ROOT = path.join(process.cwd(), ".data");

export interface PutResult {
  key: string;
  url: string;
}

export function newKey(prefix: string, ext = "png"): string {
  return `${prefix.replace(/\/$/, "")}/${crypto.randomUUID()}.${ext}`;
}

export function publicUrl(key: string): string {
  if (features.s3) {
    const base = env.s3.publicBaseUrl || `${env.s3.endpoint}/${env.s3.bucket}`;
    return `${base.replace(/\/$/, "")}/${key}`;
  }
  return `${env.appUrl}/api/files/${key}`;
}

// ---- S3 path ----
async function s3Client() {
  const { S3Client } = await import("@aws-sdk/client-s3");
  return new S3Client({
    region: env.s3.region,
    endpoint: env.s3.endpoint || undefined,
    forcePathStyle: Boolean(env.s3.endpoint),
    credentials: {
      accessKeyId: env.s3.accessKeyId,
      secretAccessKey: env.s3.secretAccessKey,
    },
  });
}

// ---- Local path ----
async function localPut(key: string, bytes: Buffer): Promise<void> {
  const full = path.join(LOCAL_ROOT, key);
  await fs.mkdir(path.dirname(full), { recursive: true });
  await fs.writeFile(full, bytes);
}

export async function putObject(
  key: string,
  bytes: Buffer,
  contentType = "image/png"
): Promise<PutResult> {
  if (features.s3) {
    const { PutObjectCommand } = await import("@aws-sdk/client-s3");
    const client = await s3Client();
    await client.send(
      new PutObjectCommand({
        Bucket: env.s3.bucket,
        Key: key,
        Body: bytes,
        ContentType: contentType,
      })
    );
  } else {
    await localPut(key, bytes);
  }
  return { key, url: publicUrl(key) };
}

export async function getObject(key: string): Promise<{ bytes: Buffer; contentType: string } | null> {
  if (features.s3) {
    const { GetObjectCommand } = await import("@aws-sdk/client-s3");
    const client = await s3Client();
    try {
      const res = await client.send(
        new GetObjectCommand({ Bucket: env.s3.bucket, Key: key })
      );
      const arr = await res.Body?.transformToByteArray();
      if (!arr) return null;
      return { bytes: Buffer.from(arr), contentType: res.ContentType || "application/octet-stream" };
    } catch {
      return null;
    }
  }
  try {
    const full = path.join(LOCAL_ROOT, key);
    const bytes = await fs.readFile(full);
    return { bytes, contentType: guessContentType(key) };
  } catch {
    return null;
  }
}

/**
 * Presigned upload URL for direct browser->storage uploads.
 * In local mode we return our own upload endpoint instead.
 */
export async function presignUpload(
  key: string,
  contentType: string
): Promise<{ uploadUrl: string; method: "PUT" | "POST"; key: string; publicUrl: string }> {
  if (features.s3) {
    const { PutObjectCommand } = await import("@aws-sdk/client-s3");
    const { getSignedUrl } = await import("@aws-sdk/s3-request-presigner");
    const client = await s3Client();
    const uploadUrl = await getSignedUrl(
      client,
      new PutObjectCommand({ Bucket: env.s3.bucket, Key: key, ContentType: contentType }),
      { expiresIn: 600 }
    );
    return { uploadUrl, method: "PUT", key, publicUrl: publicUrl(key) };
  }
  // Local: client POSTs the file to our own ingest route.
  return {
    uploadUrl: `${env.appUrl}/api/files/${key}`,
    method: "POST",
    key,
    publicUrl: publicUrl(key),
  };
}

export function guessContentType(key: string): string {
  const ext = key.split(".").pop()?.toLowerCase();
  switch (ext) {
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "png":
      return "image/png";
    case "webp":
      return "image/webp";
    case "svg":
      return "image/svg+xml";
    default:
      return "application/octet-stream";
  }
}

/** Fetch remote bytes (used to copy provider output URLs into our storage). */
export async function fetchBytes(url: string): Promise<{ bytes: Buffer; contentType: string }> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`fetchBytes failed: ${res.status}`);
  const contentType = res.headers.get("content-type") || "image/png";
  const bytes = Buffer.from(await res.arrayBuffer());
  return { bytes, contentType };
}
