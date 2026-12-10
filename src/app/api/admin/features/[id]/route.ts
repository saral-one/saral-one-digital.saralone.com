import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { getFeatureById, updateFeature } from "@/lib/db";

const updateFeatureSchema = z.object({
  category: z.string().trim().min(2).max(40).optional(),
  title: z.string().trim().min(2).max(120).optional(),
  description: z.string().trim().min(5).max(500).optional(),
  illustration_key: z.string().trim().min(1).max(300).optional(),
  accent_theme: z
    .enum(["blue", "orange", "purple", "pink", "teal", "indigo"])
    .optional(),
  highlights: z.array(z.string().trim().min(1)).optional(),
  is_verified_capability: z.boolean().optional(),
  display_order: z.coerce.number().int().min(0).max(999).optional(),
  status: z.enum(["published", "draft"]).optional(),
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
  const existing = await getFeatureById(id);
  if (!existing) {
    return NextResponse.json({ ok: false, error: "Feature not found" }, { status: 404 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = updateFeatureSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid fields" },
      { status: 400 }
    );
  }

  const nextVerified =
    parsed.data.is_verified_capability ?? existing.is_verified_capability;
  const nextStatus = parsed.data.status ?? existing.status;

  if (nextStatus === "published" && !nextVerified) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Cannot publish an unverified capability. Confirm capability verification first.",
      },
      { status: 400 }
    );
  }

  const feature = await updateFeature(id, parsed.data);
  revalidatePath("/");
  revalidatePath("/features");
  revalidatePath(`/features/${existing.slug}`);
  revalidatePath("/sitemap.xml");

  return NextResponse.json({ ok: true, feature });
}
