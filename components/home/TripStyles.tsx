import Image from "next/image";
import { tripStyles } from "@/data/content";
import { Icon } from "@/components/ui/Icon";

const layout = [
  "lg:col-span-6 lg:row-span-2",
  "lg:col-span-6",
  "lg:col-span-3",
  "lg:col-span-3",
];

export function TripStyles() {
  return (
    <section aria-labelledby="styles-title" className="bg-foam py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2
          id="styles-title"
          className="max-w-[16ch] font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em]"
        >
          Find your kind of trip
        </h2>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:h-[44rem] lg:grid-cols-12 lg:grid-rows-2 lg:gap-5">
          {tripStyles.map((s, i) => (
            <li key={s.id} className={`h-80 md:h-96 lg:h-auto ${layout[i]}`}>
              <a
                href={s.href}
                className="group relative flex h-full overflow-hidden rounded-[2rem] text-white"
              >
                <Image
                  src={s.image}
                  alt=""
                  fill
                  sizes={i === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pine/90 via-pine/25 to-transparent" />
                <span className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full bg-white/90 text-pine transition-transform duration-500 ease-out-expo group-hover:rotate-45">
                  <Icon name="arrowUpRight" size={20} strokeWidth={2.2} />
                </span>
                <div className="relative mt-auto p-6 md:p-7">
                  <h3
                    className={`font-display font-bold leading-none tracking-[-0.02em] ${
                      i === 0 ? "text-4xl md:text-5xl" : "text-3xl"
                    }`}
                  >
                    {s.title}
                  </h3>
                  <p className="mt-3 max-w-sm leading-snug text-white/85">{s.body}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
