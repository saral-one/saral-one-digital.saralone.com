import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getUploadDir } from "@/app/api/admin/upload/route";

const SAFE_FILENAME_REGEX = /^[0-9]+-[a-f0-9]{8}\.(jpg|png|webp|avif)$/;

const MIME_BY_EXT: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const { filename } = await context.params;
  if (!SAFE_FILENAME_REGEX.test(filename)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const uploadDir = getUploadDir();
  const filePath = path.join(uploadDir, filename);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const ext = path.extname(filename);
  const contentType = MIME_BY_EXT[ext] || "application/octet-stream";
  const data = fs.readFileSync(filePath);

  return new NextResponse(data, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
