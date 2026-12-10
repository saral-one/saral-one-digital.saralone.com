import { Suspense } from "react";
import { connection } from "next/server";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/metadata";
import { getSeoSetting, listVideos } from "@/lib/db";
import { siteConfig } from "@/config/site";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { VideoLibraryClient } from "@/components/videos/VideoLibraryClient";
import { DemoCtaSection } from "@/components/sections/DemoCtaSection";

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const seo = await getSeoSetting("videos");
  return buildPageMetadata({
    title: seo?.meta_title || "Video Showcase | See Saral Digital in Action",
    description:
      seo?.meta_description ||
      "Watch product walkthroughs and feature demos showing how Saral Digital helps businesses manage their digital presence from one dashboard.",
    path: "/videos",
  });
}

async function VideosContent() {
  await connection();
  const videos = await listVideos({ publishedOnly: true });

  const videoJsonLdItems = videos
    .filter((v) => v.title && v.thumbnail_url && (v.embed_url || v.video_url))
    .map((v) => ({
      "@context": "https://schema.org",
      "@type": "VideoObject",
      name: v.seo_title || v.title,
      description: v.description || v.title,
      thumbnailUrl: v.thumbnail_url!.startsWith("http")
        ? v.thumbnail_url
        : `${siteConfig.url}${v.thumbnail_url}`,
      uploadDate: v.created_at,
      contentUrl: v.video_url,
      embedUrl: v.embed_url || undefined,
    }));

  return (
    <>
      {videoJsonLdItems.map((item, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item) }}
        />
      ))}
      <VideoLibraryClient videos={videos} />
    </>
  );
}

export default function VideosPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Videos", path: "/videos" },
        ]}
      />

      <section className="border-b border-[#E8ECF3] bg-[#F7F9FC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Videos" }]} />
          <p className="text-xs font-semibold uppercase tracking-widest text-[#7D8796]">
            Video Showcase
          </p>
          <h1 className="font-heading mt-2.5 max-w-3xl text-3xl font-bold tracking-tight text-[#0A1F4D] sm:text-4xl">
            See Saral Digital in action
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5563]">
            Explore product walkthroughs and feature demos showing how businesses
            manage their digital presence from one connected dashboard.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="py-12 text-sm text-[#7D8796]">
                Loading videos...
              </div>
            }
          >
            <VideosContent />
          </Suspense>
        </div>
      </section>

      <DemoCtaSection />
    </>
  );
}
