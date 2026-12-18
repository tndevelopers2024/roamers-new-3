import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Script from "next/script";
import { Preloader } from "@/components/layout/Preloader";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { site } from "@/data/site";
import { getToday } from "@/lib/today";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Roamers – Explore the World with Our Social Travel Agency",
  description: site.description,
  keywords: [
    "group trips",
    "solo travel India",
    "backpacking trips",
    "weekend getaways",
    "treks",
    "travel meetups Chennai",
    "Roamers",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Roamers | Your gateway to social travel adventures",
    description:
      "Discover the world with Roamers. From solo adventures to group travel, we create experiences that bring travellers together.",
    url: site.url,
    siteName: "Roamers",
    images: [{ url: "/images/brand/logo-pin.png", width: 311, height: 413, alt: "Roamers" }],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#4ec0db",
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const year = new Date(await getToday()).getFullYear();

  return (
    <html lang="en-IN" className={`${bricolage.variable} ${figtree.variable}`}>
      <body className="min-h-screen">
        <Preloader />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-pine px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Header />
        <div className="bg-foam">
          <main id="main">{children}</main>
        </div>
        <Footer year={year} />
        <WhatsAppFloat />

        {process.env.NODE_ENV === "production" && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${site.gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
