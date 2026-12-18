import Image from "next/image";
import { festiveTrips } from "@/data/content";
import { legacy } from "@/data/site";
import { formatPrice } from "@/data/trips";
import { Rail } from "@/components/ui/Rail";
import { Icon } from "@/components/ui/Icon";
import { Snow } from "./Snow";

/** Seasonal block. page.tsx only renders it between 15 Nov and 10 Jan. */
export function FestiveTrips() {
  return (
    <section
      aria-labelledby="festive-title"
      className="relative isolate overflow-hidden bg-festive-deep py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_15%_0%,#8c2233_0%,transparent_60%),radial-gradient(50rem_30rem_at_100%_100%,#6e1826_0%,transparent_65%)]"
      />
      <Snow />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-festive-gold/50 px-4 py-1.5 text-sm font-semibold text-festive-gold">
              <Icon name="star" size={14} strokeWidth={2} />
              Holiday departures, Dec 20 – 30
            </p>
            <h2
              id="festive-title"
              className="mt-5 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em]"
            >
              Christmas &amp; New Year trips
            </h2>
          </div>
          <p className="max-w-md text-lg leading-relaxed text-white/80 lg:justify-self-end">
            Ring in the new year in Himalayan snow, on an island beach or in misty hills, with a group
            that&apos;s up for the countdown.
          </p>
        </div>

        <Rail label="Christmas and New Year trips" tone="dark" className="mt-12">
          {festiveTrips.map((t) => (
            <li key={t.id} className="w-[76vw] max-w-[18.5rem] shrink-0 sm:w-[18.5rem]">
              <a
                href={t.href}
                className="group relative flex aspect-[3/4.4] flex-col overflow-hidden rounded-[1.75rem] ring-1 ring-white/15"
              >
                <Image
                  src={t.image}
                  alt=""
                  fill
                  sizes="(min-width: 640px) 296px, 76vw"
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-festive-deep via-festive-deep/35 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-festive-gold px-3 py-1 text-xs font-bold text-festive-deep">
                  New Year
                </span>
                <div className="relative mt-auto p-5">
                  <h3 className="font-display text-3xl font-bold leading-none tracking-tight">{t.title}</h3>
                  <p className="mt-1 text-sm text-white/75">{t.subtitle}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-x-3 gap-y-1.5 text-sm">
                    <div className="flex items-center gap-1.5">
                      <dt className="sr-only">Duration</dt>
                      <Icon name="clock" size={14} className="text-festive-gold" />
                      <dd>{t.duration}</dd>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <dt className="sr-only">Dates</dt>
                      <Icon name="calendar" size={14} className="text-festive-gold" />
                      <dd>{t.dates}</dd>
                    </div>
                    <div className="col-span-2 flex items-center gap-1.5">
                      <dt className="sr-only">Starts from</dt>
                      <Icon name="pin" size={14} className="text-festive-gold" />
                      <dd>Ex: {t.from}</dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex items-end justify-between border-t border-white/15 pt-4">
                    <p className="text-xs text-white/70">
                      From, per person
                      <span className="block font-display text-2xl font-bold text-white">{formatPrice(t.price)}</span>
                    </p>
                    <span className="rounded-full bg-white px-4 py-2 text-sm font-bold text-festive-deep">View trip</span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </Rail>

        <a
          href={legacy("christmas&newyear.php")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-festive-gold px-6 py-3.5 font-bold text-festive-deep transition-transform hover:-translate-y-0.5 md:-mt-14"
        >
          See all Christmas &amp; New Year trips
          <Icon name="arrowUpRight" size={18} strokeWidth={2.2} />
        </a>
      </div>
    </section>
  );
}
