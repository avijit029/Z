import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import { getContent } from "@/lib/content";
import { ContentProvider } from "@/lib/content/client";
import QueryModal from "@/components/QueryModal";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const siteConfig = (await getContent()).site;
  return {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [{ url: "/brand/zinopha-logo.png", width: 900, height: 188, alt: "Zinopha" }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/brand/zinopha-logo.png"],
  },
  robots: { index: true, follow: true },
};
}

export const viewport: Viewport = {
  themeColor: "#5b1fa8",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const content = await getContent();
  const siteConfig = content.site;
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    logo: `${siteConfig.url}/brand/zinopha-logo.png`,
    email: siteConfig.email,
    sameAs: Object.values(siteConfig.social),
  };
  const shared = { site: content.site, navigation: content.navigation, footer: content.footer, testimonials: content.home.testimonials };
  return (
    // suppressHydrationWarning: browser extensions (e.g. Grammarly) inject attributes
    // into <html>/<body> before React loads. This only silences attribute mismatches
    // on these two tags — real hydration errors inside the page are still reported.
    <html lang="en" className={poppins.variable} suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ContentProvider value={shared}>
          {children}
          <QueryModal />
        </ContentProvider>
      </body>
    </html>
  );
}
