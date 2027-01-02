import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

import { SiteShell } from "@/components/site-shell";
import { LocaleProvider } from "@/lib/locale";
import { ui } from "@/lib/messages";
import { getRequestLocale } from "@/lib/request-locale";
import "./globals.css";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-source",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
});

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getRequestLocale();
  const title = ui[locale].metaTitle;
  const description = ui[locale].metaDescription;
  return {
    metadataBase: new URL("https://boomerang-fu-mod-list.vercel.app"),
    title,
    description,
    openGraph: { type: "website", url: "/", siteName: title, title, description },
    twitter: { card: "summary_large_image" },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { locale, preference } = await getRequestLocale();
  return (
    <html lang={locale} className={`${sourceSans.variable} ${fraunces.variable}`}>
      <body className="antialiased">
        <LocaleProvider initialLocale={locale} initialPreference={preference}>
          <SiteShell>{children}</SiteShell>
        </LocaleProvider>
        <Analytics />
      </body>
    </html>
  );
}
