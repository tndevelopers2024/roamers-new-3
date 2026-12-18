"use client";

import Image from "next/image";
import { useState } from "react";
import { legacy } from "@/data/site";
import { trips, formatPrice, type Trip } from "@/data/trips";
import { monthNames, schedule, type MonthKey } from "@/data/schedule";
import { Rail } from "@/components/ui/Rail";
import { Icon } from "@/components/ui/Icon";

function TripCard({ trip, dates }: { trip: Trip; dates: string }) {
  return (
    <li className="w-[78vw] max-w-[20rem] shrink-0 sm:w-[19rem]">
      <a
        href={trip.href}
        className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_40px_-28px_rgba(12,53,66,0.55)] transition-transform duration-500 ease-out-expo hover:-translate-y-1"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={trip.image}
            alt=""
            fill
            sizes="(min-width: 640px) 304px, 78vw"
            className="object-cover"
          />
          <div className="absolute inset-x-3 top-3 flex justify-between gap-2 text-xs font-bold">
            <span className="flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-pine backdrop-blur">
              <Icon name="clock" size={14} strokeWidth={2.2} />
              {trip.duration}
            </span>
            <span className="flex items-center gap-1.5 rounded-full bg-pine/75 px-3 py-1.5 text-white backdrop-blur">
              <Icon name="pin" size={14} strokeWidth={2.2} />
              Ex: {trip.from}
            </span>
          </div>
          {/* Departure dates sit on the photo like a stamp: the thing people scan for */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine/85 via-pine/40 to-transparent px-4 pb-4 pt-14 text-white">
            <p className="flex items-center gap-2 text-sm font-semibold text-white/85">
              <Icon name="calendar" size={16} strokeWidth={2} />
              Departs
            </p>
            <p className="mt-0.5 font-display text-2xl font-bold tracking-tight">{dates}</p>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-xl font-semibold leading-tight tracking-tight">{trip.title}</h3>
          <p className="mt-1.5 text-sm leading-snug text-pine-500">{trip.places}</p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <p className="text-sm text-pine-500">
              Starts at
              <span className="block font-display text-2xl font-bold text-pine">{formatPrice(trip.price)}</span>
            </p>
            <span className="rounded-full bg-lagoon-50 px-4 py-2 text-sm font-bold text-lagoon-700 transition-colors group-hover:bg-lagoon group-hover:text-pine">
              View trip
            </span>
          </div>
        </div>
      </a>
    </li>
  );
}

export function UpcomingTrips({ months }: { months: MonthKey[] }) {
  const [active, setActive] = useState<MonthKey>(months[0]);
  const departures = schedule[active].filter((d) => trips[d.tripId]);

  return (
    <section id="upcoming" aria-labelledby="upcoming-title" className="bg-foam py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <h2
            id="upcoming-title"
            className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em]"
          >
            Upcoming group trips
          </h2>
          <p className="max-w-md text-lg text-pine/75 lg:justify-self-end">
            Fixed dates, a starting city and a group to travel with. Pick a month to see what&apos;s leaving.
          </p>
        </div>

        <div className="mt-8">
          <div role="tablist" aria-label="Departure month" className="rail -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8">
            {months.map((m) => {
              const selected = m === active;
              return (
                <button
                  key={m}
                  role="tab"
                  type="button"
                  id={`tab-${m}`}
                  aria-selected={selected}
                  aria-controls="upcoming-panel"
                  onClick={() => setActive(m)}
                  className={`shrink-0 rounded-full border-2 px-5 py-2.5 font-semibold transition-colors ${
                    selected
                      ? "border-pine bg-pine text-white"
                      : "border-pine/15 bg-white text-pine hover:border-pine/40"
                  }`}
                >
                  {monthNames[m]}
                  <span className={`ml-2 text-sm ${selected ? "text-lagoon-200" : "text-pine-500"}`}>
                    {schedule[m].length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="upcoming-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-10">
          {departures.length === 0 ? (
            <div className="rounded-[1.75rem] border-2 border-dashed border-pine/20 p-10 text-center">
              <p className="font-display text-2xl font-semibold">{monthNames[active]} dates are on the way.</p>
              <p className="mt-2 text-pine/70">Message us on WhatsApp and we&apos;ll tell you as soon as they&apos;re out.</p>
            </div>
          ) : (
            <Rail label={`Trips departing in ${monthNames[active]}`} resetKey={active}>
              {departures.map((d) => (
                <TripCard key={d.tripId} trip={trips[d.tripId]} dates={d.dates} />
              ))}
            </Rail>
          )}
        </div>

        <a
          href={legacy("trips")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5 md:-mt-14"
        >
          See every trip
          <Icon name="arrowUpRight" size={18} strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}
