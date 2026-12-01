import type { Metadata } from "next";
import Shell from "@/components/admin/Shell";

export const metadata: Metadata = { title: { default: "Zinopha CMS", template: "%s — Zinopha CMS" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <Shell>{children}</Shell>;
}
