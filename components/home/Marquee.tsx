"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Icon } from "@/components/ui/Icon";

const words = [
  "Roamers",
  "Solo friendly",
  "Group trips",
  "Treks & camps",
  "Roamers meetups",
  "Everything included",
  "Led by pros",
  "Unexplored paths",
];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {words.map((w, i) => (
        <span key={w} className="flex items-center">
          <span
            className={`whitespace-nowrap px-6 font-display text-2xl font-bold tracking-tight md:text-4xl ${
              i % 2 === 1 ? "text-outline" : ""
            }`}
          >
            {w}
          </span>
          <Icon name="compass" size={22} strokeWidth={2} className="shrink-0 opacity-70" />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const loop = gsap.to("[data-track]", {
        xPercent: -50,
        duration: 38,
        ease: "none",
        repeat: -1,
      });
      // Start deep into the repeats so scrolling up can run it backwards indefinitely.
      loop.totalTime(loop.duration() * 1000);

      // Scrolling speeds the strip up and flips its direction with you.
      let direction = 1;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          if (self.direction !== direction) direction = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
          gsap.to(loop, { timeScale: direction * (1 + boost), duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.2, ease: "power2.out" });
        },
      });
      return () => st.kill();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="overflow-hidden border-y-2 border-pine bg-white py-4 text-pine md:py-5">
      <p className="sr-only">{words.join(", ")}</p>
      <div data-track aria-hidden="true" className="flex w-max">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
