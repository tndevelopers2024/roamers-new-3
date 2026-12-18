import Image from "next/image";
import { privateDestinations } from "@/data/content";
import { EnquiryForm } from "./EnquiryForm";

const kinds = ["International trips", "Domestic trips", "Honeymoons", "Private groups"];

export function PrivateTrips() {
  return (
    <section id="contact" aria-labelledby="private-title" className="relative overflow-hidden bg-lagoon py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col">
          <h2
            id="private-title"
            className="max-w-[11ch] font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em]"
          >
            Rather travel with your own people?
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pine/85">
            We plan private trips for friends, families, couples and teams, in India or abroad. Tell us
            where you&apos;re dreaming of and we&apos;ll put the trip together.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {kinds.map((k) => (
              <li key={k} className="rounded-full border-2 border-pine/20 px-4 py-2 text-sm font-bold">
                {k}
              </li>
            ))}
          </ul>

          {/* Destinations we've planned, as a loose row of photos */}
          <ul className="mt-12 grid grid-cols-5 gap-2 sm:gap-3 lg:mt-auto">
            {privateDestinations.map((d, i) => (
              <li key={d.name} className={i % 2 === 1 ? "translate-y-6" : ""}>
                <div className="relative aspect-[3/4.2] overflow-hidden rounded-2xl ring-4 ring-lagoon">
                  <Image src={d.image} alt="" fill sizes="(min-width: 1024px) 120px, 20vw" className="object-cover" />
                </div>
                <p className="mt-2 text-center text-xs font-bold sm:text-sm">{d.name}</p>
              </li>
            ))}
          </ul>
        </div>

        <EnquiryForm />
      </div>
    </section>
  );
}
