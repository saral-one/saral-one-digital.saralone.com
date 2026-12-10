import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { createFeature, listFeatures } from "@/lib/db";

const createFeatureSchema = z.object({
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens."),
  category: z.string().trim().min(2).max(40),
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().min(5).max(500),
  illustration_key: z.string().trim().min(1).max(300),
  accent_theme: z
    .enum(["blue", "orange", "purple", "pink", "teal", "indigo"])
    .default("blue"),
  highlights: z.array(z.string().trim().min(1)).default([]),
  is_verified_capability: z.boolean().default(false),
  display_order: z.coerce.number().int().min(0).max(999).default(10),
  status: z.enum(["published", "draft"]).default("draft"),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true, features: await listFeatures() });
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

  const parsed = createFeatureSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid fields" },
      { status: 400 }
    );
  }

  if (parsed.data.status === "published" && !parsed.data.is_verified_capability) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Unverified capabilities cannot be published. Confirm capability verification first.",
      },
      { status: 400 }
    );
  }

  const feature = await createFeature(parsed.data);
  revalidatePath("/");
  revalidatePath("/features");
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ ok: true, feature }, { status: 201 });
}
