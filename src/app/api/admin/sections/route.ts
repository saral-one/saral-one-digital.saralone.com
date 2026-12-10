import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { listSiteSections, updateSiteSection } from "@/lib/db";

const updateSectionSchema = z.object({
  key: z.string().min(1),
  eyebrow: z.string().trim().max(80).optional(),
  heading: z.string().trim().min(2).max(160).optional(),
  heading_highlight: z.string().trim().max(120).optional(),
  description: z.string().trim().max(600).optional(),
  primary_cta_label: z.string().trim().max(60).optional(),
  primary_cta_href: z.string().trim().max(200).optional(),
  secondary_cta_label: z.string().trim().max(60).optional(),
  secondary_cta_href: z.string().trim().max(200).optional(),
  is_visible: z.boolean().optional(),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true, sections: await listSiteSections() });
}

export async function PATCH(request: Request) {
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

  const parsed = updateSectionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid fields" },
      { status: 400 }
    );
  }

  const { key, ...rest } = parsed.data;
  const updated = await updateSiteSection(key, rest);
  if (!updated) {
    return NextResponse.json({ ok: false, error: "Section not found" }, { status: 404 });
  }

  revalidatePath("/");
  return NextResponse.json({ ok: true, section: updated });
}
