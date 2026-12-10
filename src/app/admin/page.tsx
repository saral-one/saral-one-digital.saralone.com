import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import {
  listDemoEnquiries,
  listFeatures,
  listMediaAssets,
  listSeoSettings,
  listSiteSections,
  listVideos,
} from "@/lib/db";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

async function AdminContent() {
  await connection();
  const session = await getAdminSession();
  const configured = isAdminConfigured();

  if (!session) {
    return <AdminLoginForm isConfigured={configured} />;
  }

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      initialVideos={listVideos()}
      initialFeatures={listFeatures()}
      initialSections={listSiteSections()}
      initialSeo={listSeoSettings()}
      initialMedia={listMediaAssets()}
      initialEnquiries={listDemoEnquiries()}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500">
          Loading Admin Console...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
