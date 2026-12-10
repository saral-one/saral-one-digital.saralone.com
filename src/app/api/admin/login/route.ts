import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createAdminSession,
  isAdminConfigured,
  verifyAdminCredentials,
} from "@/lib/admin-auth";

const loginSchema = z.object({
  email: z.string().trim().min(1, "Please enter your admin username or email."),
  password: z.string().min(1, "Please enter your password."),
});

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET (16+ chars) in your environment.",
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Please provide a valid email and password." },
      { status: 400 }
    );
  }

  const valid = verifyAdminCredentials(parsed.data.email, parsed.data.password);
  if (!valid) {
    return NextResponse.json(
      { ok: false, error: "Invalid email or password." },
      { status: 401 }
    );
  }

  const created = await createAdminSession(parsed.data.email);
  if (!created) {
    return NextResponse.json(
      { ok: false, error: "Could not create admin session." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
