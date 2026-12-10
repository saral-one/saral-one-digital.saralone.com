import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { createMediaAsset, deleteMediaAsset } from "@/lib/db";

const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/avif": ".avif",
};

const MAX_BYTES = 2 * 1024 * 1024; // 2 MB

export function getUploadDir(): string {
  const configured = process.env.UPLOAD_DIR?.trim();
  if (configured) {
    return path.resolve(configured);
  }
  return path.join(process.cwd(), "storage", "uploads");
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid multipart form data" },
      { status: 400 }
    );
  }

  const file = formData.get("file");
  const altText = String(formData.get("alt_text") || "").trim();

  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: "No image file provided" },
      { status: 400 }
    );
  }

  const ext = ALLOWED_TYPES[file.type];
  if (!ext) {
    return NextResponse.json(
      { ok: false, error: "Only JPG, PNG, WebP, and AVIF images are allowed." },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, error: "File exceeds the 2 MB upload limit." },
      { status: 400 }
    );
  }

  const uploadDir = getUploadDir();
  if (!fs.existsSync(/*turbopackIgnore: true*/ uploadDir)) {
    fs.mkdirSync(/*turbopackIgnore: true*/ uploadDir, { recursive: true });
  }

  const safeFilename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
  const targetPath = path.join(uploadDir, safeFilename);
  const buffer = Buffer.from(await file.arrayBuffer());
  fs.writeFileSync(targetPath, buffer);

  const publicUrl = `/api/media/${safeFilename}`;
  const asset = await createMediaAsset({
    filename: safeFilename,
    url: publicUrl,
    mime_type: file.type,
    size_bytes: file.size,
    alt_text: altText || file.name,
  });

  return NextResponse.json({ ok: true, url: publicUrl, asset }, { status: 201 });
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ ok: false, error: "Missing asset id" }, { status: 400 });
  }

  const deleted = await deleteMediaAsset(id);
  if (!deleted) {
    return NextResponse.json({ ok: false, error: "Asset not found" }, { status: 404 });
  }

  const uploadDir = getUploadDir();
  const safeName = path.basename(deleted.filename);
  const filePath = path.join(/*turbopackIgnore: true*/ uploadDir, safeName);
  if (fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    fs.unlinkSync(/*turbopackIgnore: true*/ filePath);
  }

  return NextResponse.json({ ok: true });
}
