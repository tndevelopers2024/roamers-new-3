import Image from "next/image";
import { meetups } from "@/data/content";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

export function Meetups() {
  return (
    <section id="meetups" aria-labelledby="meetups-title" className="bg-sand-100 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2
            id="meetups-title"
            className="max-w-[14ch] font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em]"
          >
            Meetups between trips
          </h2>
          <div className="lg:justify-self-end">
            <p className="max-w-md text-lg text-pine/75">
              Coffee, games, films and clay with the Roamers community in Chennai. A good way to meet
              your next travel group before the trip.
            </p>
            <a
              href={site.instagram}
              className="mt-4 inline-flex items-center gap-2 font-bold text-lagoon-700 underline decoration-2 underline-offset-4 hover:text-pine"
            >
              <Icon name="instagram" size={18} />
              Get the next dates on Instagram
            </a>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {meetups.map((m) => (
            <li key={m.id} className="flex flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_18px_40px_-30px_rgba(12,53,66,0.6)]">
              <div className="relative aspect-[4/3]">
                <Image src={m.image} alt="" fill sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold backdrop-blur">
                  <Icon name="pin" size={13} strokeWidth={2.2} />
                  {m.city}
                </span>
              </div>
              <div className="flex-1 p-5">
                <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">{m.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-pine/75">{m.blurb}</p>
              </div>
              {/* Ticket stub: perforation with notches on each side */}
              <div className="relative border-t-2 border-dashed border-pine/15 px-5 py-4">
                <span aria-hidden="true" className="absolute -left-3 -top-3 h-6 w-6 rounded-full bg-sand-100" />
                <span aria-hidden="true" className="absolute -right-3 -top-3 h-6 w-6 rounded-full bg-sand-100" />
                <div className="flex items-center justify-between text-sm font-semibold">
                  <span className="flex items-center gap-1.5 text-lagoon-700">
                    <Icon name="calendar" size={15} strokeWidth={2} />
                    New dates soon
                  </span>
                  {m.slots && (
                    <span className="flex items-center gap-1.5 text-pine-500">
                      <Icon name="users" size={15} />
                      {m.slots} spots
                    </span>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
