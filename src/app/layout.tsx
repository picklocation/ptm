import type { Metadata } from "next";
import "@fontsource/outfit/latin-400.css";
import "@fontsource/outfit/latin-500.css";
import "@fontsource/outfit/latin-600.css";
import "@fontsource/outfit/latin-700.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "./globals.css";
import { CookieConsent } from "@/components/cookie-consent";
import { Header } from "@/components/header";
import { catalogueState } from "@/lib/store";
import { SHARE_IMAGE } from "@/lib/seo";
import { gtmEnabled, gtmScript, gtmNoscript } from "@/lib/gtm";
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return {
    metadataBase: new URL(process.env.SITE_URL || "http://localhost:3000"),
    title: {
      default: "PickTheMap | Custom Holidays & Road Trips",
      template: "%s | PickTheMap",
    },
    description:
      "Personalised holidays, scenic Europe road trips and beautiful Kerala stays. Pick the place. We’ll plan the way.",
    openGraph: {
      type: "website",
      siteName: "PickTheMap",
      locale: "en_IN",
      images: [SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", images: [SHARE_IMAGE.url] },
    robots:
      process.env.VERCEL_ENV === "production" &&
      !(await catalogueState()).unavailable
        ? { index: true, follow: true }
        : { index: false, follow: false },
  };
}
export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gtm = gtmEnabled();
  return (
    <html lang="en-IN">
      {/* Google Tag Manager: as high in <head> as possible, per Google. */}
      {gtm && (
        <head>
          <script dangerouslySetInnerHTML={{ __html: gtmScript() }} />
        </head>
      )}
      <body>
        {gtm && <noscript dangerouslySetInnerHTML={{ __html: gtmNoscript }} />}
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        {children}
        {gtm && <CookieConsent />}
      </body>
    </html>
  );
}
