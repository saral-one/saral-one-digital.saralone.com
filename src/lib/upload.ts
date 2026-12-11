import path from "node:path";

export function getUploadDir(): string {
  const configured = process.env.UPLOAD_DIR?.trim();
  if (configured) {
    return path.resolve(configured);
  }
  return path.join(/*turbopackIgnore: true*/ process.cwd(), "storage", "uploads");
}
