"use client";

import { getImageProps } from "next/image";
import { useCallback, useRef, useState } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { Icon } from "@/components/ui/Icon";
import { SearchOverlay } from "./SearchOverlay";

const heroAlt = "";
const heroDesktop = getImageProps({
  src: "/images/hero/hero-desktop.avif",
  alt: heroAlt,
  width: 3840,
  height: 2222,
  sizes: "100vw",
}).props.srcSet;
const { srcSet, src, width, height, sizes, decoding } = getImageProps({
  src: "/images/hero/hero-mobile.avif",
  alt: heroAlt,
  width: 1000,
  height: 1250,
  sizes: "100vw",
}).props;
const heroMobile = { srcSet, src, width, height, sizes, decoding };

/**
 * The circle of travellers floating in the sea is the brand's signature photo,
 * so it stays the hero. One orchestrated moment: when the preloader lifts, the
 * camera pulls back from the circle like a rising drone, and search settles in.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      // Navigated back to the page: the preloader is already gone, skip the intro.
      if (document.documentElement.dataset.loaded === "true") return;

      const photo = "[data-hero-photo]";
      const search = "[data-hero-search]";
      gsap.set(photo, { scale: 1.28, transformOrigin: "50% 44%" });
      gsap.set(search, { autoAlpha: 0, y: -18 });

      const play = () => {
        gsap
          .timeline()
          .to(photo, { scale: 1, duration: 2.6, ease: "expo.out" })
          .to(search, { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out" }, 0.9);
      };
      window.addEventListener("roamers:loaded", play, { once: true });
      return () => window.removeEventListener("roamers:loaded", play);
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-sand">
      <h1 id="hero-title" className="sr-only">
        Roamers: solo-friendly group trips, treks and meetups. Let&apos;s roam.
      </h1>

      <div data-hero-photo className="relative will-change-transform">
        {/* Desktop and mobile crops of the same photo, each at its natural ratio */}
        <picture>
          <source media="(min-width: 768px)" srcSet={heroDesktop} sizes="100vw" />
          <img
            {...heroMobile}
            alt="A circle of travellers floating hand in hand in turquoise sea, with the words Let's Roam"
            fetchPriority="high"
            className="block aspect-[1000/1250] w-full object-cover md:aspect-[3840/2222]"
          />
        </picture>
      </div>

      <div className="absolute inset-x-0 bottom-[17%] flex justify-center px-4 md:bottom-[14%]">
        <button
          data-hero-search
          type="button"
          onClick={() => setSearchOpen(true)}
          className="group flex w-full max-w-[19rem] items-center gap-3 rounded-full border border-white/60 bg-pine/25 px-5 py-3 text-left text-white shadow-[0_10px_40px_-12px_rgba(12,53,66,0.6)] backdrop-blur-md transition-[max-width,background-color] duration-500 ease-out-expo hover:bg-pine/35 md:max-w-[24rem] md:hover:max-w-[27rem]"
        >
          <Icon name="search" size={20} />
          <span className="flex-1 font-medium">Where do you want to roam?</span>
        </button>
      </div>

      <SearchOverlay open={searchOpen} onClose={closeSearch} />
    </section>
  );
}
