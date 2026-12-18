"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const linkClass =
    "rounded-full px-3 py-2 text-[0.95rem] font-semibold text-pine transition-colors hover:bg-white/30";

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`relative bg-lagoon transition-[padding,box-shadow] duration-500 ease-out-expo ${
          scrolled ? "py-2 shadow-[0_6px_24px_-12px_rgba(12,53,66,0.45)]" : "py-3 lg:py-4"
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-4 px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr]">
          {/* Left: trip links (desktop) */}
          <nav aria-label="Trips" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.primary.map((l) => (
                <li key={l.label}>
                  <a className={linkClass} href={l.href}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logo: hangs below the bar on a notch, like the current site */}
          <Link
            href="/"
            aria-label="Roamers home"
            className="relative order-first flex h-12 w-12 items-center lg:order-none lg:h-14 lg:w-32"
          >
            {/* The notch the logo hangs in; folds away once you scroll */}
            <span
              aria-hidden="true"
              style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
              className={`absolute left-1/2 top-1/2 hidden h-[6.5rem] w-72 -translate-x-1/2 origin-top bg-lagoon transition-all duration-500 ease-out-expo lg:block ${
                scrolled ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100"
              }`}
            />
            <Image
              src="/images/brand/logo-pin.png"
              alt=""
              width={311}
              height={413}
              unoptimized
              preload
              className={`h-auto drop-shadow-[0_6px_10px_rgba(12,53,66,0.25)] transition-all duration-500 ease-out-expo lg:absolute lg:left-1/2 lg:-translate-x-1/2 ${
                scrolled ? "w-9 lg:top-1/2 lg:w-10 lg:-translate-y-1/2" : "w-9 lg:-top-1 lg:w-[4.6rem] lg:translate-y-0"
              }`}
            />
          </Link>

          {/* Right: community, contact, socials, phone (desktop) */}
          <div className="hidden items-center justify-end gap-1 lg:flex">
            {nav.secondary.map((l) => (
              <a key={l.label} className={linkClass} href={l.href}>
                {l.label}
              </a>
            ))}
            <a
              href={site.instagram}
              aria-label="Roamers on Instagram"
              className="grid h-10 w-10 place-items-center rounded-full text-pine transition-colors hover:bg-white/30"
            >
              <Icon name="instagram" />
            </a>
            <a
              href={`mailto:${site.email}`}
              aria-label={`Email ${site.email}`}
              className="grid h-10 w-10 place-items-center rounded-full text-pine transition-colors hover:bg-white/30"
            >
              <Icon name="mail" />
            </a>
            <a
              href={site.phoneHref}
              className="ml-2 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-pine shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Icon name="phone" size={16} />
              {site.phone}
            </a>
          </div>

          {/* Mobile: call + menu */}
          <div className="flex items-center justify-end gap-2 lg:hidden">
            <a
              href={site.phoneHref}
              aria-label={`Call ${site.phone}`}
              className="grid h-11 w-11 place-items-center rounded-full bg-white/35 text-pine"
            >
              <Icon name="phone" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full bg-pine text-white"
            >
              <Icon name={open ? "close" : "menu"} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[60px] overflow-y-auto bg-lagoon-50 px-6 pb-10 pt-8 lg:hidden"
      >
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {[...nav.primary, ...nav.secondary].map((l, i) => (
              <li
                key={l.label}
                className="motion-safe:animate-[menu-in_0.5s_var(--ease-out-expo)_both]"
                style={{ animationDelay: `${60 + i * 50}ms` }}
              >
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-pine/10 py-4 font-display text-3xl font-semibold tracking-tight text-pine"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-10 grid gap-3">
          <a
            href={site.whatsapp}
            className="flex items-center justify-center gap-2 rounded-full bg-pine px-5 py-4 font-bold text-white"
          >
            Chat on WhatsApp
          </a>
          <div className="flex gap-3">
            <a
              href={`mailto:${site.email}`}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-pine/20 px-5 py-3 font-semibold"
            >
              <Icon name="mail" size={18} /> Email
            </a>
            <a
              href={site.instagram}
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-pine/20 px-5 py-3 font-semibold"
            >
              <Icon name="instagram" size={18} /> Instagram
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
