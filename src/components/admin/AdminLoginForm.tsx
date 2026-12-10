"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Button } from "@/components/ui/Button";

export function AdminLoginForm({ isConfigured }: { isConfigured: boolean }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || "Sign in failed.");
        return;
      }

      router.refresh();
    } catch {
      setError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-20">
      <div className="rounded-[20px] border border-[#E8ECF3] bg-white p-8 shadow-[0_8px_30px_rgba(15,23,42,0.05)]">
        <BrandLogo />

        <h1 className="font-heading mt-6 text-2xl font-bold text-[#0A1F4D]">
          Admin CMS Sign In
        </h1>
        <p className="mt-1.5 text-sm text-[#4B5563]">
          Sign in to manage videos, feature cards, website sections, and SEO
          settings.
        </p>

        {!isConfigured && (
          <div className="mt-5 rounded-[14px] border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950">
            <div className="flex items-start gap-2">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <p className="font-bold">Environment setup required</p>
                <p className="mt-1">
                  Configure <code className="font-mono">ADMIN_EMAIL</code>,{" "}
                  <code className="font-mono">ADMIN_PASSWORD</code>, and{" "}
                  <code className="font-mono">ADMIN_SESSION_SECRET</code> in{" "}
                  <code className="font-mono">.env.local</code> (see{" "}
                  <code className="font-mono">.env.example</code>) and restart
                  the server.
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
            >
              Admin Username or Email
            </label>
            <input
              id="admin-email"
              type="text"
              required
              autoComplete="username"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1F4D] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-semibold uppercase tracking-wider text-[#111827]"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 block w-full rounded-[14px] border border-[#E8ECF3] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#0A1F4D] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          <Button
            type="submit"
            variant="primary"
            size="lg"
            loading={loading}
            disabled={!isConfigured}
            className="w-full"
          >
            {loading ? "Signing in..." : "Sign In to Admin"}
          </Button>
        </form>
      </div>
    </div>
  );
}
