import { readdirSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { andaman, andamanFaqs, exclusions, inclusions, itinerary, popularTripIds, rewind, stockFrames } from "@/data/andaman";
import { legacy, site } from "@/data/site";
import { formatPrice, trips } from "@/data/trips";
import { monthNames, monthOrder, schedule } from "@/data/schedule";
import { SphereGallery } from "./SphereGallery";
import { FaqSection } from "./FaqSection";
import { ArrowButton } from "./ArrowButton";
import { SimilarTrips } from "./SimilarTrips";
import { TestimonialsSection } from "@/components/ui/testimonials-6";
import { stories } from "@/data/content";
import { BookingCard, ItineraryAccordion, MobileBookBar, SectionDock } from "./AndamanClient";

const trip = trips[andaman.tripId];
const bookHref = legacy("andaman-group-trip-form.php");
const itineraryHref = `${site.whatsapp}?text=${encodeURIComponent("Hi Roamers, please send me the Andaman Island Hopping itinerary.")}`;

const departures = monthOrder
  .map((m) => ({ month: monthNames[m], dates: schedule[m].find((d) => d.tripId === andaman.tripId)?.dates }))
  .filter((d): d is { month: string; dates: string } => !!d.dates);

const h2 = "font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1] tracking-[-0.03em]";

export function Hero() {
  return (
    /* Floating banner: slightly wider than the content below, starting below the header bar. */
    <div className="mx-auto max-w-[84rem] bg-foam px-4 pt-[5.25rem] sm:px-6 lg:pt-[5.5rem]">
      <section aria-label="Andaman Island Hopping" className="relative isolate flex min-h-[24rem] items-end overflow-hidden rounded-[1.75rem] bg-pine text-white sm:min-h-[30rem] sm:rounded-[2.25rem] lg:min-h-[34rem]">
        <Image src="/images/trips/andaman.jpg" alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
        <iframe
          title="Andaman background video"
          src={`https://player.vimeo.com/video/${andaman.videoId}?background=1&badge=0&autopause=0&muted=1`}
          loading="lazy"
          allow="autoplay; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[56.25vw] min-h-full w-screen min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 motion-reduce:hidden"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-pine/80 via-pine/15 to-pine/30" />
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-center gap-3 px-5 pb-8 sm:px-8">
          <ArrowButton href="#enquire" tone="glass">Request a callback</ArrowButton>
          <ArrowButton href={itineraryHref} tone="marigold">Download itinerary</ArrowButton>
        </div>
      </section>
    </div>
  );
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "inclusion", label: "Inclusions" },
  { id: "exclusion", label: "Exclusions" },
  { id: "frames", label: "Frames" },
  { id: "faq", label: "FAQ" },
  { id: "reviews", label: "Reviews" },
  { id: "similar", label: "Similar trips" },
];

const cardTitle = "font-display text-2xl font-bold tracking-tight sm:text-3xl";

function Checklist({ id, title, items, tone }: { id: string; title: string; items: string[]; tone: "yes" | "no" }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`scroll-mt-40 rounded-[1.75rem] p-6 sm:p-8 ${tone === "yes" ? "bg-green-50" : "bg-red-50"}`}>
      <h2 id={`${id}-title`} className={cardTitle}>{title}</h2>
      <ul className="mt-6 space-y-4">
        {items.map((t) => (
          <li key={t} className="desc flex gap-3">
            <span aria-hidden className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${tone === "yes" ? "bg-green-500" : "bg-red-400"}`} />
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function TripBody() {
  return (
    <div className="bg-foam pb-24 pt-8 lg:pb-20">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start lg:gap-10 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-10">
          <header>
            <p className="desc">Group trip</p>
            <h1 className="mt-1 font-display text-[clamp(2rem,4.2vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em]">{andaman.title}</h1>
            <p className="desc mt-3">{andaman.route.join(" · ")}</p>
            <dl className="mt-6 grid grid-cols-3 border-y border-pine/15">
              {[
                ["Pickup & drop", andaman.pickup],
                ["Duration", andaman.duration],
                ["Age group", "18–39 years"],
              ].map(([label, value]) => (
                <div key={label} className="border-l border-pine/15 px-4 py-4 first:border-l-0 first:pl-0">
                  <dt className="desc">{label}</dt>
                  <dd className="pill mt-1">{value}</dd>
                </div>
              ))}
            </dl>
          </header>

          <SectionDock tabs={tabs} />

          <section id="overview" aria-labelledby="overview-title" className="scroll-mt-40">
            <h2 id="overview-title" className={cardTitle}>Overview &amp; highlights</h2>
            <p className="serif-accent mt-5 text-3xl">{andaman.heading}</p>
            <div className="desc mt-3 space-y-4">
              {andaman.overview.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-7 grid grid-cols-5 items-start gap-3">
              <div className="relative col-span-3 aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={andaman.overviewImages[0].src} alt={andaman.overviewImages[0].alt} fill sizes="(min-width: 1024px) 380px, 60vw" className="object-cover" />
              </div>
              <div className="relative col-span-2 aspect-[4/4.6] overflow-hidden rounded-2xl">
                <Image src={andaman.overviewImages[1].src} alt={andaman.overviewImages[1].alt} fill sizes="(min-width: 1024px) 250px, 40vw" className="object-cover" />
              </div>
            </div>
          </section>

          <section id="itinerary" aria-labelledby="itinerary-title" className="scroll-mt-40">
            <h2 id="itinerary-title" className={`${cardTitle} mb-6`}>Trip itinerary</h2>
            <ItineraryAccordion days={itinerary} />
            <ArrowButton href={itineraryHref} tone="marigold" className="mt-6">Download itinerary</ArrowButton>
          </section>

          <Checklist id="inclusion" title="Inclusions" items={inclusions} tone="yes" />
          <Checklist id="exclusion" title="Exclusions" items={exclusions} tone="no" />
        </div>

        <aside aria-label="Book this trip" className="lg:sticky lg:top-28">
          <BookingCard price={formatPrice(trip.price)} bookHref={bookHref} departures={departures} tripName={andaman.title} />
        </aside>
      </div>
      <MobileBookBar price={formatPrice(trip.price)} />
    </div>
  );
}

/* Draft wording: check each step matches how booking really works. */
const steps = [
  { title: "Enquire", text: "Send your name and number. It opens WhatsApp with your details filled in.", image: "/images/andaman/overview-2.jpg", position: "object-[20%_50%]" },
  { title: "Pick your date", text: "Choose the departure that suits you and our team confirms your spot.", image: "/images/andaman/bharatpur-beach-neil-island.jpg", position: "object-[65%_50%]" },
  { title: "Meet the group", text: "Join your trip captain and fellow Roamers in Port Blair.", image: "/images/andaman/port-blair-group.jpg", position: "object-center" },
  { title: "Explore the islands", text: "Six days across Ross, Havelock and Neil Island with your new friends.", image: "/images/andaman/group-fun.jpg", position: "object-center" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="desc">Your trip in four steps</p>
            <h2 id="how-title" className={`${h2} mt-3`}>How it works</h2>
          </div>
          <p className="desc max-w-md">From your first message to your last sunset, here is what happens when you travel with Roamers.</p>
        </div>
        {/* every second card sits lower on wide screens */}
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:pb-16">
          {steps.map((s, i) => (
            <li key={s.title} className={`relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-pine text-white lg:aspect-[9/14] ${i % 2 ? "lg:translate-y-16" : ""}`}>
              <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className={`object-cover ${s.position}`} />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-pine via-pine/35 to-transparent" />
              <span className="pill absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-pine">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-2xl font-bold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Rewind() {
  return (
    <section id="frames" aria-labelledby="rewind-title" className="scroll-mt-16 overflow-hidden bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="rewind-title" className={`${h2} text-center`}>Journey in frames</h2>
        <p className="desc mx-auto mt-3 max-w-md text-center">
          Spin through scenes of island life, tap one to see it up close.
        </p>
      </div>
      <SphereGallery frames={[...rewind, ...stockFrames]} />
    </section>
  );
}

export function AndamanFaq() {
  return <FaqSection faqs={andamanFaqs} whatsapp={site.whatsapp} />;
}

/* Extra carousel photos: add <trip id>-2.jpg, <trip id>-3.jpg and so on to public/images/trips. */
function extraPhotos(id: string) {
  const name = new RegExp(`^${id}-(\\d+)\\.(jpe?g|png|webp|avif)$`, "i");
  return readdirSync(path.join(process.cwd(), "public/images/trips"))
    .filter((file) => name.test(file))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => `/images/trips/${file}`);
}

/* TEMPORARY Unsplash stand-ins, not photos of these places. Remove before the site goes live.
   A trip stops using them as soon as it has its own <trip id>-2 photo. */
const stockPhotos: Record<string, string[]> = Object.fromEntries(
  Object.entries({
    ooty: ["1470071459604-3b5ec3a7fe05", "1472214103451-9374bd1c798e"],
    varkala: ["1507525428034-b723cf961d3e", "1505142468610-359e7d316be0"],
    wayanad: ["1441974231531-c6227db76b6e", "1432405972618-c60b0225b8f9"],
  }).map(([id, photos]) => [id, photos.map((p) => `https://images.unsplash.com/photo-${p}?w=1200&q=75&auto=format&fit=crop`)]),
);

export function PopularDestinations() {
  const list = popularTripIds
    .slice(0, 4)
    .map((id) => trips[id])
    .filter(Boolean)
    .map((t) => {
      const own = extraPhotos(t.id);
      return { ...t, photos: [t.image, ...(own.length ? own : (stockPhotos[t.id] ?? []))] };
    });
  return (
    <section id="similar" aria-labelledby="popular-title" className="scroll-mt-16 bg-foam py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="popular-title" className={h2}>Similar trips</h2>
        <SimilarTrips trips={list} />
      </div>
    </section>
  );
}

export function Reviews() {
  return (
    <TestimonialsSection
      id="reviews"
      title="Hear it from fellow Roamers"
      testimonials={stories.map((s) => ({ quote: s.quote, image: s.image, name: s.name, role: `${s.trip} trip` }))}
    />
  );
}
