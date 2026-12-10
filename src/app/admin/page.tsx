import { Suspense } from "react";
import { connection } from "next/server";
import { getAdminSession, isAdminConfigured } from "@/lib/admin-auth";
import {
  getDatabaseEngine,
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

  const [videos, features, sections, seoSettings, mediaAssets, enquiries] =
    await Promise.all([
      listVideos(),
      listFeatures(),
      listSiteSections(),
      listSeoSettings(),
      listMediaAssets(),
      listDemoEnquiries(),
    ]);

  return (
    <AdminDashboardClient
      adminEmail={session.email}
      dbEngine={getDatabaseEngine()}
      initialVideos={videos}
      initialFeatures={features}
      initialSections={sections}
      initialSeo={seoSettings}
      initialMedia={mediaAssets}
      initialEnquiries={enquiries}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-[#7D8796]">
          Loading Admin Console...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
