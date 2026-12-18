"use client";

import Image from "next/image";
import { IconArrowUpRight } from "@tabler/icons-react";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";
import { site, stats } from "@/data/site";
import { cn } from "@/lib/utils";
import { icons, items, notes } from "./menuData";

const rise = "transition-all duration-500 ease-out-expo motion-reduce:transition-none";
const shownCls = "translate-y-0 opacity-100";
const hiddenCls = "translate-y-5 opacity-0";

/** What the full-screen menu and the footer both show. `shown` plays the entrance. */
export function MenuPanel({ shown, bookHref, onNavigate }: { shown: boolean; bookHref: string; onNavigate?: () => void }) {
  return (
    <>
        {/* the footer's pin, oversized and faded, swinging into the corner */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <Image
            src="/images/brand/logo-pin.png"
            alt=""
            width={311}
            height={413}
            className={cn(
              "pointer-events-none absolute -bottom-24 right-[18%] h-[85%] w-auto brightness-0 invert transition-all delay-300 duration-1000 ease-out-expo motion-reduce:transition-none",
              shown ? "rotate-12 opacity-[0.12]" : "translate-y-24 rotate-0 opacity-0",
            )}
          />
        </div>
        <div className="relative mx-auto flex min-h-full w-full max-w-7xl flex-col px-5 pt-24 sm:px-8">
          <div className="grid flex-1 items-center gap-12 py-6 lg:grid-cols-[1fr_17rem] lg:gap-16">
            <ul className="border-t border-white/30">
              {[...items, { name: "Book now", link: bookHref }].map((l, i) => {
                const LinkIcon = icons[l.name];
                return (
                <li key={l.name} style={{ transitionDelay: shown ? `${450 + i * 70}ms` : "0ms" }} className={cn("border-b border-white/30", rise, shown ? shownCls : hiddenCls)}>
                  <a href={l.link} onClick={onNavigate} className="group flex items-center gap-4 py-[min(1.3vh,0.75rem)] sm:gap-6 transition-colors hover:text-pine">
                    {LinkIcon && (
                      // spins in with its row; on hover it tips over and fills white
                      <span
                        aria-hidden
                        style={{ transitionDelay: shown ? `${550 + i * 70}ms` : "0ms" }}
                        className={cn("shrink-0 transition-all duration-700 ease-out-expo motion-reduce:transition-none", shown ? "rotate-0 scale-100" : "-rotate-180 scale-0")}
                      >
                        <span className="grid size-[clamp(2.5rem,5.6vh,3.25rem)] place-items-center rounded-full bg-white/20 transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-white group-hover:text-pine">
                          <LinkIcon size={26} stroke={1.6} />
                        </span>
                      </span>
                    )}
                    <span className="font-display text-2xl sm:text-[clamp(1.75rem,4.6vh,2.75rem)] font-bold tracking-tight transition-transform duration-300 group-hover:translate-x-3">
                      {l.name}
                    </span>
                    <span className="ml-auto hidden text-sm md:block">{notes[l.name]}</span>
                    <span aria-hidden className="ml-auto grid size-10 shrink-0 place-items-center rounded-full border md:ml-0 border-white/50 transition-all duration-300 group-hover:rotate-45 group-hover:border-pine group-hover:bg-pine group-hover:text-white">
                      <IconArrowUpRight size={20} stroke={1.75} />
                    </span>
                  </a>
                </li>
                );
              })}
            </ul>
            <ul style={{ transitionDelay: shown ? "550ms" : "0ms" }} className={cn("space-y-3", rise, shown ? shownCls : hiddenCls)}>
              <li className="font-display text-lg font-semibold">Get in touch</li>
              {[
                { key: "phone", text: site.phone, href: site.phoneHref },
                { key: "mail", text: site.email, href: `mailto:${site.email}` },
                { key: "instagram", text: site.instagramHandle, href: site.instagram },
                { key: "whatsapp", text: "WhatsApp us", href: site.whatsapp },
                { key: "pin", text: site.offices },
                { key: "clock", text: site.hours },
              ].map((c, i) => {
                const row = (
                  <>
                    {/* same badge as the links: spins in, then tips and fills white on hover */}
                    <span
                      aria-hidden
                      style={{ transitionDelay: shown ? `${650 + i * 70}ms` : "0ms" }}
                      className={cn("shrink-0 transition-all duration-700 ease-out-expo motion-reduce:transition-none", shown ? "rotate-0 scale-100" : "-rotate-180 scale-0")}
                    >
                      <span className="grid size-10 place-items-center rounded-full bg-white/20 transition-all duration-300 group-hover:-rotate-12 group-hover:scale-110 group-hover:bg-white group-hover:text-pine">
                        {c.key === "whatsapp" ? <WhatsAppGlyph size={18} /> : <Icon name={c.key as "phone" | "mail" | "instagram" | "pin" | "clock"} size={18} />}
                      </span>
                    </span>
                    {c.text}
                  </>
                );
                return (
                  <li key={c.key}>
                    {c.href ? (
                      <a href={c.href} className="group flex items-center gap-3 transition-colors hover:text-pine">{row}</a>
                    ) : (
                      <span className="group flex items-center gap-3">{row}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <dl style={{ transitionDelay: shown ? "900ms" : "0ms" }} className={cn("grid grid-cols-2 gap-y-6 border-t border-white/30 py-[min(3vh,1.75rem)] sm:grid-cols-3 lg:grid-cols-5 lg:pr-20", rise, shown ? shownCls : hiddenCls)}>
            {stats.map((st) => (
              <div key={st.label} className="flex flex-col">
                <dt className="order-2 text-sm">{st.label}</dt>
                <dd className="font-display text-3xl font-bold tracking-tight">{st.value}</dd>
              </div>
            ))}
          </dl>
        </div>
    </>
  );
}
