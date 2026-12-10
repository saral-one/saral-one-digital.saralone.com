import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createVideo, listVideos } from "@/lib/db";
import { parseVideoUrl } from "@/lib/video-url";

const createVideoSchema = z.object({
  title: z.string().trim().min(2, "Title is required.").max(160),
  seo_title: z.string().trim().max(160).optional().nullable(),
  description: z.string().trim().max(1000).default(""),
  video_url: z.string().trim().url("Please enter a valid video URL."),
  category: z.string().trim().min(1).max(60).default("Product Walkthrough"),
  thumbnail_url: z.string().trim().max(500).optional().nullable(),
  duration: z.string().trim().max(20).optional().nullable(),
  display_order: z.coerce.number().int().min(0).max(9999).default(0),
  status: z.enum(["published", "draft"]).default("draft"),
  is_featured: z.boolean().default(false),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true, videos: await listVideos() });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = createVideoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid fields" },
      { status: 400 }
    );
  }

  const urlCheck = parseVideoUrl(parsed.data.video_url);
  if (!urlCheck.valid || !urlCheck.platform) {
    return NextResponse.json(
      { ok: false, error: urlCheck.error || "Unsupported video URL" },
      { status: 400 }
    );
  }

  const resolvedThumbnail =
    parsed.data.thumbnail_url && parsed.data.thumbnail_url.length > 0
      ? parsed.data.thumbnail_url
      : urlCheck.autoThumbnailUrl || null;

  const video = await createVideo({
    title: parsed.data.title,
    seo_title: parsed.data.seo_title || null,
    description: parsed.data.description,
    video_url: urlCheck.normalizedUrl || parsed.data.video_url,
    platform: urlCheck.platform,
    embed_url: urlCheck.embedUrl || null,
    thumbnail_url: resolvedThumbnail,
    category: parsed.data.category,
    duration: parsed.data.duration || null,
    display_order: parsed.data.display_order,
    status: parsed.data.status,
    is_featured: parsed.data.is_featured,
  });

  revalidatePath("/");
  revalidatePath("/videos");

  return NextResponse.json({ ok: true, video }, { status: 201 });
}
