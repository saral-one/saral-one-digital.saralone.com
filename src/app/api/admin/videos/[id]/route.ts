import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { deleteVideo, getVideoById, updateVideo } from "@/lib/db";
import { parseVideoUrl } from "@/lib/video-url";

const updateVideoSchema = z.object({
  title: z.string().trim().min(2).max(160).optional(),
  seo_title: z.string().trim().max(160).optional().nullable(),
  description: z.string().trim().max(1000).optional(),
  video_url: z.string().trim().url().optional(),
  category: z.string().trim().min(1).max(60).optional(),
  thumbnail_url: z.string().trim().max(500).optional().nullable(),
  duration: z.string().trim().max(20).optional().nullable(),
  display_order: z.coerce.number().int().min(0).max(9999).optional(),
  status: z.enum(["published", "draft"]).optional(),
  is_featured: z.boolean().optional(),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const existing = await getVideoById(id);
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Video not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = updateVideoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid fields" },
      { status: 400 }
    );
  }

  let platform = existing.platform;
  let embed_url = existing.embed_url;
  let video_url = existing.video_url;
  let thumbnail_url =
    parsed.data.thumbnail_url !== undefined
      ? parsed.data.thumbnail_url
      : existing.thumbnail_url;

  if (parsed.data.video_url && parsed.data.video_url !== existing.video_url) {
    const urlCheck = parseVideoUrl(parsed.data.video_url);
    if (!urlCheck.valid || !urlCheck.platform) {
      return NextResponse.json(
        { ok: false, error: urlCheck.error || "Unsupported video URL" },
        { status: 400 }
      );
    }
    platform = urlCheck.platform;
    embed_url = urlCheck.embedUrl || null;
    video_url = urlCheck.normalizedUrl || parsed.data.video_url;
    if (!thumbnail_url && urlCheck.autoThumbnailUrl) {
      thumbnail_url = urlCheck.autoThumbnailUrl;
    }
  }

  const updated = await updateVideo(id, {
    ...parsed.data,
    video_url,
    platform,
    embed_url,
    thumbnail_url,
  });

  revalidatePath("/");
  revalidatePath("/videos");

  return NextResponse.json({ ok: true, video: updated });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await context.params;
  const deleted = await deleteVideo(id);
  if (!deleted) {
    return NextResponse.json({ ok: false, error: "Video not found" }, { status: 404 });
  }

  revalidatePath("/");
  revalidatePath("/videos");

  return NextResponse.json({ ok: true });
}
