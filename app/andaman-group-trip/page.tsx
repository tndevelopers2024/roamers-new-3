import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Outfit } from "next/font/google";
import { andamanFaqs } from "@/data/andaman";
import { site } from "@/data/site";
import { trips } from "@/data/trips";
import { StayOnPage } from "@/components/trip/StayOnPage";
import { AndamanFaq, Hero, HowItWorks, PopularDestinations, Reviews, Rewind, TripBody } from "@/components/trip/AndamanPage";

/* Fonts for this page only: Outfit for headings, DM Sans for descriptions and body text, Cormorant italic for accent lines. */
const headingFont = Outfit({ variable: "--font-heading", subsets: ["latin"] });
const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], style: ["italic"], weight: ["400", "500"] });

const description =
  "Explore the Andaman Islands with Roamers – your ultimate guide to pristine beaches, adventure activities, and unforgettable group travel experiences.";

export const metadata: Metadata = {
  title: "Andaman Island Hopping – 6D/5N Group Trip | Roamers",
  description,
  alternates: { canonical: "/andaman-group-trip" },
  openGraph: {
    title: "Roamers – Andaman",
    description,
    url: `${site.url}/andaman-group-trip`,
    siteName: "Roamers",
    images: [{ url: "/images/andaman/overview-2.jpg", width: 1500, height: 1031, alt: "Andaman beach" }],
    locale: "en_IN",
    type: "website",
  },
};

const trip = trips.andaman;

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: "Andaman Island Hopping",
    description,
    touristType: "Group travellers, solo travellers",
    itinerary: ["Port Blair", "Ross Island", "Havelock Island", "Neil Island"].map((n) => ({ "@type": "Place", name: n })),
    offers: { "@type": "Offer", priceCurrency: "INR", price: trip.price, url: `${site.url}/andaman-group-trip` },
    provider: { "@type": "TravelAgency", name: "Roamers", url: site.url },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: andamanFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function AndamanGroupTrip() {
  return (
    <div className={`${headingFont.variable} ${dmSans.variable} ${cormorant.variable} andaman-page`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <StayOnPage />
      <Hero />
      <TripBody />
      <HowItWorks />
      <Rewind />
      <AndamanFaq />
      <Reviews />
      <PopularDestinations />
    </div>
  );
}
