"use client";

import { useRef } from "react";
import { steps } from "@/data/content";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

function Plane({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 576 512" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M482.3 192c34.2 0 93.7 29 93.7 64c0 36-59.5 64-93.7 64l-116.6 0L265.2 495.9c-5.7 10-16.3 16.1-27.8 16.1l-56.2 0c-10.6 0-18.3-10.2-15.4-20.4l49-171.6L112 320 68.8 377.6c-3 4-7.8 6.4-12.8 6.4l-42 0c-7.8 0-14-6.3-14-14c0-1.3 .2-2.6 .5-3.9L32 256 .5 145.9c-.4-1.3-.5-2.6-.5-3.9c0-7.8 6.3-14 14-14l42 0c5 0 9.8 2.4 12.8 6.4L112 192l102.9 0-49-171.6C162.9 10.2 170.6 0 181.2 0l56.2 0c11.5 0 22.1 6.2 27.8 16.1L365.7 192l116.6 0z" />
    </svg>
  );
}

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      const scrollTrigger = {
        trigger: "[data-route]",
        start: "top 75%",
        end: "bottom 45%",
        scrub: 0.6,
      };
      mm.add("(min-width: 1024px)", () => {
        gsap.set("[data-route-fill]", { scaleX: 0, transformOrigin: "0 50%" });
        gsap
          .timeline({ scrollTrigger })
          .to("[data-route-fill]", { scaleX: 1, ease: "none" }, 0)
          .fromTo("[data-route-plane]", { left: "0%" }, { left: "100%", ease: "none" }, 0);
      });
      mm.add("(max-width: 1023px)", () => {
        gsap.set("[data-route-fill]", { scaleY: 0, transformOrigin: "50% 0" });
        gsap
          .timeline({ scrollTrigger })
          .to("[data-route-fill]", { scaleY: 1, ease: "none" }, 0)
          .fromTo("[data-route-plane]", { top: "0%" }, { top: "100%", ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="how-title" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end">
          <h2
            id="how-title"
            className="font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em]"
          >
            How a group trip works
          </h2>
          <p className="max-w-md text-lg text-pine/75 lg:justify-self-end">
            First time travelling with people you haven&apos;t met? Here&apos;s the whole thing, start to finish.
          </p>
        </div>

        <div data-route className="relative mt-14 lg:mt-20">
          {/* The route: dashed track, a filled line and a plane that follow your scroll */}
          <div aria-hidden="true" className="absolute left-[1.375rem] top-2 bottom-2 w-0 lg:left-2 lg:right-2 lg:top-[1.375rem] lg:bottom-auto lg:h-0 lg:w-auto">
            <div className="absolute inset-0 border-l-2 border-dashed border-pine/20 lg:border-l-0 lg:border-t-2" />
            <div data-route-fill className="absolute -left-px top-0 h-full w-[3px] bg-lagoon lg:-top-px lg:left-0 lg:h-[3px] lg:w-full" />
            <span data-route-plane className="absolute left-0 top-0 block">
              <Plane className="h-6 w-7 -translate-x-1/2 -translate-y-1/2 rotate-90 text-lagoon-700 lg:rotate-0" />
            </span>
          </div>

          <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.75rem_1fr] gap-5 lg:block">
                <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full bg-pine font-display text-lg font-bold text-white ring-8 ring-white">
                  {i + 1}
                </span>
                <div className="lg:mt-8 lg:pr-6">
                  <h3 className="font-display text-2xl font-semibold tracking-tight">{s.title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-pine/75">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
