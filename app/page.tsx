import { Hero } from "@/components/home/Hero";
import { Shore } from "@/components/home/Shore";
import { Marquee } from "@/components/home/Marquee";
import { UpcomingTrips } from "@/components/home/UpcomingTrips";
import { HowItWorks } from "@/components/home/HowItWorks";
import { TripStyles } from "@/components/home/TripStyles";
import { FestiveTrips } from "@/components/home/FestiveTrips";
import { Meetups } from "@/components/home/Meetups";
import { Stories } from "@/components/home/Stories";
import { Travelgram } from "@/components/home/Travelgram";
import { Faq } from "@/components/home/Faq";
import { PrivateTrips } from "@/components/home/PrivateTrips";
import { faqs } from "@/data/content";
import { site } from "@/data/site";
import { isFestiveSeason, upcomingMonths } from "@/data/schedule";
import { getToday } from "@/lib/today";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Roamers",
    url: site.url,
    logo: `${site.url}/images/brand/logo-pin.png`,
    description: site.description,
    telephone: "+91-8122121066",
    email: site.email,
    address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
    sameAs: [site.instagram],
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default async function Home() {
  const today = await getToday();
  const months = upcomingMonths(today);
  const festive = isFestiveSeason(today);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Shore />
      <Marquee />
      <UpcomingTrips months={months} />
      <HowItWorks />
      <TripStyles />
      {festive && <FestiveTrips />}
      <Meetups />
      <Stories />
      <Travelgram />
      <Faq />
      <PrivateTrips />
    </>
  );
}
