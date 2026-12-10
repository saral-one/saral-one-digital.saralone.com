import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin CMS | Saral Digital",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-[80vh] bg-slate-50">{children}</div>;
}
