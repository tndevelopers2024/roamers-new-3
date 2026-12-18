"use client";

import { useRef } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { IconArrowUpRight, IconBackpack, IconCamera, IconCompass, IconMountain, IconPlane, IconTent } from "@tabler/icons-react";
import { footerLinks, site, stats } from "@/data/site";
import { cn } from "@/lib/utils";
import { items } from "./menuData";

const float = "animate-[footer-float_6s_ease-in-out_infinite] motion-reduce:animate-none";

// Where each number floats on wide screens; on smaller ones they sit in a row.
const spots = [
  "lg:left-[22%] lg:top-10",
  "lg:right-[23%] lg:top-16",
  "lg:left-[3%] lg:top-[55%]",
  "lg:right-[3%] lg:top-[52%]",
  "lg:left-[45%] lg:top-6",
];

// The header links get their own column beside the trip lists.
const columns = [{ heading: "Explore", links: items.map((l) => ({ label: l.name, href: l.link })) }, ...footerLinks];

// Little travel badges drifting between the numbers (wide screens only).
const badges = [
  { Icon: IconPlane, at: "left-[7%] top-10", delay: "-1s" },
  { Icon: IconCamera, at: "right-[7%] top-8", delay: "-3s" },
  { Icon: IconTent, at: "left-[19%] top-[52%]", delay: "-4s" },
  { Icon: IconBackpack, at: "right-[18%] top-[55%]", delay: "-2s" },
  { Icon: IconCompass, at: "bottom-6 left-[29%]", delay: "-5s" },
  { Icon: IconMountain, at: "bottom-5 right-[29%]", delay: "-0.5s" },
];

const contacts = [
  { key: "phone", text: site.phone, href: site.phoneHref },
  { key: "mail", text: site.email, href: `mailto:${site.email}` },
  { key: "instagram", text: site.instagramHandle, href: site.instagram },
  { key: "pin", text: site.offices },
  { key: "clock", text: site.hours },
] as const;

/** A rounded card floating on the white page; it flips up into place under your scroll. */
export function Footer({ year }: { year: number }) {
  // The Andaman page has its own enquiry form; other pages book over WhatsApp.
  const bookHref = usePathname() === "/andaman-group-trip" ? "#enquire" : site.whatsapp;

  // The flip follows the scrollbar: it starts as the footer appears and lands flat at the very
  // bottom of the page, and scrolling back up tilts it away again. Measured on the footer itself,
  // which does not tilt, so the distance stays put.
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });
  const rotateX = useTransform(progress, [0, 1], [70, 0]);
  const opacity = useTransform(progress, [0, 0.5], [0.25, 1]);

  return (
    <footer ref={ref} className="bg-white px-2 pb-24 pt-6 sm:px-3 lg:pb-4">
      <motion.div
        style={reduce ? undefined : { rotateX, opacity, transformPerspective: 1400, originY: 1 }}
        className="mx-auto max-w-[92rem] overflow-hidden rounded-[2rem] bg-lagoon text-white shadow-[0_30px_70px_-30px_rgba(11,54,68,.55)] lg:rounded-[2.75rem]">
        <div className="relative flex flex-col items-center px-5 py-10 lg:pb-12 lg:pt-28">
          {/* dotted routes sweeping in from both sides */}
          <svg aria-hidden viewBox="0 0 1200 340" preserveAspectRatio="none" fill="none" className="pointer-events-none absolute inset-0 hidden h-full w-full stroke-white/35 lg:block">
            <path d="M-20 290 C 90 210, 150 330, 260 250 S 340 110, 390 130" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            <path d="M1220 70 C 1110 150, 1070 40, 960 130 S 870 290, 800 260" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {badges.map(({ Icon: BadgeIcon, at, delay }) => (
            <div key={at} aria-hidden className={cn("absolute hidden lg:block", at)}>
              <span style={{ animationDelay: delay }} className={cn("grid size-12 place-items-center rounded-full border border-white/40 bg-white/15 transition-transform duration-300 hover:scale-125 hover:bg-white hover:text-lagoon", float)}>
                <BadgeIcon size={22} stroke={1.6} />
              </span>
            </div>
          ))}

          <Image src="/images/brand/logo-name.png" alt="Roamers" width={1180} height={224} className="relative h-auto w-full max-w-md brightness-0 invert" />

          <div className="relative mt-6 flex flex-wrap justify-center gap-3">
            <a href={bookHref} className="group flex items-center gap-4 rounded-full bg-white py-2 pl-7 pr-2 font-display text-lg font-semibold text-pine shadow-lg transition-transform duration-300 hover:-translate-y-1">
              Book now
              <span aria-hidden className="grid size-11 place-items-center rounded-full bg-pine text-white transition-transform duration-300 group-hover:rotate-45">
                <IconArrowUpRight size={20} />
              </span>
            </a>
            <a href={site.whatsapp} className="flex items-center gap-3 rounded-full border border-white/60 px-7 py-4 font-display text-lg font-semibold transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-pine">
              <WhatsAppGlyph size={20} />
              WhatsApp us
            </a>
          </div>

          <dl className="mt-8 flex flex-wrap justify-center gap-3 lg:static lg:m-0">
            {stats.map((s, i) => (
              <div key={s.label} className={cn("lg:absolute", spots[i])}>
                <div style={{ animationDelay: `${-i * 1.2}s` }} className={cn("flex items-baseline gap-2 rounded-full bg-white/20 px-4 py-2 backdrop-blur-md", float)}>
                  <dd className="order-1 font-display text-xl font-bold">{s.value}</dd>
                  <dt className="order-2 text-sm">{s.label}</dt>
                </div>
              </div>
            ))}
          </dl>
        </div>

        {/* a second floating sheet inside the card holds the links */}
        <div className="m-2 rounded-[1.6rem] bg-white p-7 text-[0.9375rem] font-medium text-pine lg:m-3 lg:rounded-[2.1rem] lg:p-12">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-[repeat(4,1fr)_1.4fr]">
            {columns.map((col) => (
              <nav key={col.heading} aria-label={col.heading}>
                <h2 className="font-display text-[1.0625rem] font-bold">{col.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className="inline-block text-pine/80 transition-all duration-300 hover:translate-x-1 hover:text-pine">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            <div className="col-span-2 lg:col-span-1">
              <h2 className="font-display text-[1.0625rem] font-bold">Get in touch</h2>
              <ul className="mt-4 space-y-3">
                {contacts.map((c) => {
                  const row = (
                    <>
                      <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-lagoon-50 transition-all duration-300 group-hover:-rotate-12 group-hover:bg-lagoon group-hover:text-white">
                        <Icon name={c.key} size={16} />
                      </span>
                      {c.text}
                    </>
                  );
                  return (
                    <li key={c.key}>
                      {"href" in c ? (
                        <a href={c.href} className="group flex items-center gap-3">{row}</a>
                      ) : (
                        <span className="group flex items-center gap-3">{row}</span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
          <p className="mt-10 border-t border-pine/10 pt-6 text-sm text-pine/70">© {year} Roamers Travel Community. All rights reserved.</p>
        </div>
      </motion.div>
    </footer>
  );
}
