"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { stories } from "@/data/content";
import { Icon } from "@/components/ui/Icon";

export function Stories() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = stories.length;

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 7000);
    return () => window.clearInterval(id);
  }, [paused, count]);

  const go = (dir: 1 | -1) => setIndex((i) => (i + dir + count) % count);

  return (
    <section
      id="stories"
      aria-labelledby="stories-title"
      aria-roledescription="carousel"
      className="bg-pine py-20 text-white md:py-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2
          id="stories-title"
          className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em]"
        >
          Came as strangers.
          <span className="block">Left as a group chat.</span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Photos stack in one grid cell and cross-fade */}
          <div className="grid">
            {stories.map((s, i) => (
              <div
                key={s.name}
                aria-hidden={i !== index}
                className={`relative col-start-1 row-start-1 aspect-[4/3.4] overflow-hidden rounded-[2rem] transition-opacity duration-700 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
                <span className="absolute bottom-4 left-4 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-pine">
                  {s.trip} trip
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-col">
            <div className="grid" aria-live={paused ? "polite" : "off"}>
              {stories.map((s, i) => (
                <figure
                  key={s.name}
                  aria-hidden={i !== index}
                  className={`col-start-1 row-start-1 ${
                    i === index ? "motion-safe:animate-[menu-in_0.8s_var(--ease-out-expo)_both]" : "invisible"
                  }`}
                >
                  <blockquote className="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-medium leading-[1.25] tracking-tight">
                    “{s.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-lg">
                    <span className="font-bold">{s.name}</span>
                    <span className="text-white/60"> · travelled to {s.trip}</span>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4 lg:mt-auto lg:pt-10">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous story"
                className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-pine"
              >
                <Icon name="arrowLeft" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next story"
                className="grid h-12 w-12 place-items-center rounded-full bg-white/10 transition-colors hover:bg-white hover:text-pine"
              >
                <Icon name="arrowRight" />
              </button>
              <div className="ml-2 flex gap-2">
                {stories.map((s, i) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show ${s.name}'s story`}
                    aria-current={i === index}
                    className={`h-2 rounded-full transition-all duration-500 ${
                      i === index ? "w-8 bg-lagoon" : "w-2 bg-white/30 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
