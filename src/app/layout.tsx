import type { Metadata } from "next";
import { Nunito, Fraunces } from "next/font/google";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

/**
 * Before: both families were pulled in with a bare <link> to Google Fonts in
 * the document head, which blocked the first paint for about 0.74s. next/font
 * self-hosts them and inlines the CSS instead.
 */
const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawside.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Pawside — dog grooming, boarding and daycare in Bristol",
    template: "%s · Pawside",
  },
  description:
    "A small grooming salon on Willowmead Lane, Bristol. Two groomers, no cages, and boarding in a home rather than a kennel block. Demo project — not a real business.",
  openGraph: {
    title: "Pawside — dog grooming, boarding and daycare in Bristol",
    description:
      "Two groomers, no cages, and the same faces every visit. Demo project — not a real business.",
    url: siteUrl,
    siteName: "Pawside",
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/img/hero.jpg",
        width: 1333,
        height: 2000,
        alt: "A freshly groomed white Samoyed sitting against a pink backdrop",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${nunito.variable} ${fraunces.variable}`}>
      <body id="top">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-100 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-bold focus:outline-2 focus:outline-offset-2 focus:outline-purple-700"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
