import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getAdminSession } from "@/lib/admin-auth";
import { listSeoSettings, updateSeoSetting } from "@/lib/db";

const updateSeoSchema = z.object({
  page_key: z.enum(["home", "features", "videos"]),
  meta_title: z.string().trim().min(5).max(120),
  meta_description: z.string().trim().min(10).max(260),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ ok: true, seo: await listSeoSettings() });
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

  const parsed = updateSeoSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Invalid fields" },
      { status: 400 }
    );
  }

  const updated = await updateSeoSetting(
    parsed.data.page_key,
    parsed.data.meta_title,
    parsed.data.meta_description
  );

  revalidatePath("/");
  revalidatePath("/features");
  revalidatePath("/videos");

  return NextResponse.json({ ok: true, seo: updated });
}
