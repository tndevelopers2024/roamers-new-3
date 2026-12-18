"use client";

import { IconChevronDown } from "@tabler/icons-react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import { motion } from "motion/react";
import type { Day } from "@/data/andaman";
import { ArrowButton } from "./ArrowButton";

/**
 * Section nav: a light pill that rises from the bottom once the trip details are on
 * screen. A dark bubble is tied to your scroll position: it stretches and glides from one
 * name to the next as you move between sections. Tap a name to jump there.
 */
export function SectionDock({
  tabs,
}: {
  tabs: { id: string; label: string }[];
}) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const bubble = useRef<HTMLSpanElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const items = useRef<(HTMLLIElement | null)[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const pos = useRef(0); // fractional index: 2.4 = 40% of the way from name 2 to name 3
  const lock = useRef(false); // true while a tap is flying the bubble to its name
  const flying = useRef(0); // animation frame of that flight (0 when idle)
  const unlockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Put the bubble at a fractional position between two names.
  const paint = useCallback((exact = false) => {
    const b = bubble.current;
    const list = items.current;
    if (!b || !list[0]) return;
    const p = Math.min(Math.max(pos.current, 0), list.length - 1);
    const i = Math.min(Math.floor(p), list.length - 1);
    const j = Math.min(i + 1, list.length - 1);
    // dwell on each name, then glide across the middle of the scroll between two sections
    const raw = p - i;
    const k = Math.min(1, Math.max(0, (raw - 0.2) / 0.6));
    const f = exact ? raw : k * k * (3 - 2 * k);
    const a = list[i]!;
    const c = list[j]!;
    const left = a.offsetLeft + (c.offsetLeft - a.offsetLeft) * f;
    const width = a.offsetWidth + (c.offsetWidth - a.offsetWidth) * f;
    b.style.transform = `translateX(${left}px)`;
    b.style.width = `${width}px`;
    if (inner.current) inner.current.style.transform = `translateX(${-left}px)`;
  }, []);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const els = tabs.map((t) => document.getElementById(t.id));
      if (els.some((e) => !e)) return;
      const rects = (els as HTMLElement[]).map((e) =>
        e.getBoundingClientRect(),
      );
      const vh = window.innerHeight;
      const first = rects[0];
      const last = rects[rects.length - 1];
      setShown(first.top < vh * 0.55 && last.bottom > vh * 0.75);

      if (lock.current) return;

      // The reading line sits 40% down the screen. Between two sections' tops the bubble
      // travels from the first name to the next in step with the scroll.
      const line = vh * 0.4;
      let i = 0;
      rects.forEach((r, k) => {
        if (r.top <= line) i = k;
      });
      let f = 0;
      if (i < rects.length - 1) {
        const span = rects[i + 1].top - rects[i].top;
        f = span > 0 ? Math.min(1, Math.max(0, (line - rects[i].top) / span)) : 0;
      }
      pos.current = i + f;
      paint();
      const near = Math.round(pos.current);
      setActive((cur) => (cur === near ? cur : near));

    };
    const onScroll = () => {
      if (lock.current) {
        // after a tap, wait for the page to stop scrolling before the bubble follows it again
        clearTimeout(unlockTimer.current);
        unlockTimer.current = setTimeout(function release() {
          if (flying.current) {
            unlockTimer.current = setTimeout(release, 100);
            return;
          }
          lock.current = false;
          update();
        }, 180);
      }
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.fonts?.ready.then(onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [tabs, paint]);

  // Tapping a name sends the bubble straight there in a quick glide, while the page scrolls
  // at its own pace; the bubble then waits until the page arrives.
  const flyTo = (idx: number) => {
    cancelAnimationFrame(flying.current);
    clearTimeout(unlockTimer.current);
    lock.current = true;
    const from = pos.current;
    const t0 = performance.now();
    const dur = 420;
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - t, 3);
      pos.current = from + (idx - from) * e;
      paint(true);
      setActive(Math.round(pos.current));
      if (t < 1) flying.current = requestAnimationFrame(step);
      else flying.current = 0;
    };
    flying.current = requestAnimationFrame(step);
    // if the page is already there (no scrolling follows), let go anyway
    unlockTimer.current = setTimeout(() => {
      if (!flying.current) {
        lock.current = false;
      }
    }, 1500);
  };

  // Keep the current name in view when the dock is wider than the screen.
  useLayoutEffect(() => {
    paint();
    const sc = scroller.current;
    const el = items.current[active];
    if (sc && el)
      sc.scrollTo({
        left: el.offsetLeft - (sc.clientWidth - el.offsetWidth) / 2,
        behavior: "smooth",
      });
  }, [active, paint]);

  return (
    <nav
      aria-label="On this page"
      className={`fixed inset-x-0 bottom-[5.25rem] z-30 m-0! flex justify-center px-3 transition-all duration-500 ease-out-expo lg:bottom-3 ${
        shown
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <div className="relative max-w-full overflow-hidden rounded-full bg-white/85 p-1.5 ring-1 ring-pine/10 backdrop-blur-xl">
        <div
          ref={scroller}
          className="overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* layoutRoot: the dock is fixed, so page scroll must not count as movement */}
          <motion.ul layoutRoot onMouseLeave={() => setHovered(null)} className="relative flex w-max">
            <span
              ref={bubble}
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-0 z-10 overflow-hidden rounded-full bg-lagoon will-change-transform"
            >
              {/* white copy of the names, so each letter turns white exactly where the bubble covers it */}
              <span
                ref={inner}
                aria-hidden
                className="absolute inset-y-0 left-0 flex w-max will-change-transform"
              >
                {tabs.map((t) => (
                  <span
                    key={t.id}
                    className="pill block whitespace-nowrap px-3.5 py-2.5 text-white sm:px-5"
                    style={{ fontWeight: 550 }}
                  >
                    {t.label}
                  </span>
                ))}
              </span>
            </span>
            {tabs.map((t, i) => (
              <li
                key={t.id}
                ref={(el) => {
                  items.current[i] = el;
                }}
                className="relative"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(i)}
              >
                {/* soft pill that slides from name to name under the pointer, as in the header */}
                {hovered === i && (
                  <motion.span layoutId="dock-hover" aria-hidden className="absolute inset-0 rounded-full bg-lagoon-50" />
                )}
                <a
                  href={`#${t.id}`}
                  onClick={() => flyTo(i)}
                  aria-current={active === i ? "true" : undefined}
                  className={`pill relative block whitespace-nowrap rounded-full px-3.5 py-2.5 transition-colors duration-200 sm:px-5 ${
                    "text-black"
                  }`}
                  style={{ fontWeight: 550 }}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </nav>
  );
}

/** Day-by-day accordion: Day 1 starts open, with an expand-all toggle. */
export function ItineraryAccordion({ days }: { days: Day[] }) {
  const [open, setOpen] = useState<Set<number>>(new Set([1]));
  const allOpen = open.size === days.length;

  // One day open at a time. If closing the day above carries the clicked heading up under the
  // header, bring it back into view once the panels have finished sliding.
  const toggle = (n: number, el: HTMLElement) => {
    setOpen((s) => new Set(s.has(n) ? [] : [n]));
    setTimeout(() => {
      if (el.getBoundingClientRect().top < 100) el.scrollIntoView({ block: "start", behavior: "smooth" });
    }, 520);
  };

  return (
    <div>
      <button
        type="button"
        onClick={() =>
          setOpen(allOpen ? new Set() : new Set(days.map((d) => d.day)))
        }
        className="pill mb-4 rounded-full bg-lagoon-50 px-4 py-2 text-lagoon-700 transition-colors hover:bg-lagoon-100"
      >
        {allOpen ? "Collapse all days" : "Expand all days"}
      </button>
      <ol className="space-y-3">
        {days.map((d) => {
          const isOpen = open.has(d.day);
          return (
            <li
              key={d.day}
              className={`rounded-3xl border transition-colors duration-500 ${isOpen ? "border-transparent bg-lagoon-50" : "border-pine/10 bg-foam"}`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`day-${d.day}`}
                  onClick={(e) => toggle(d.day, e.currentTarget)}
                  className="flex w-full scroll-mt-28 items-center gap-4 rounded-3xl p-4 text-left sm:gap-5 sm:p-5"
                >
                  <span className="pill shrink-0 rounded-lg bg-pine px-3 py-1.5 text-white">
                    Day {d.day}
                  </span>
                  <span className="day-title flex-1 text-base leading-snug sm:text-[1.0625rem]">
                    {d.title}
                  </span>
                  <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full border border-pine/10 bg-white">
                    <IconChevronDown
                      size={20}
                      className={`transition-transform duration-300 motion-reduce:transition-none ${isOpen ? "rotate-180" : ""}`}
                    />
                  </span>
                </button>
              </h3>
              <div
                id={`day-${d.day}`}
                inert={!isOpen}
                className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-5 pb-6 sm:px-6">
                    <ul className="desc space-y-3">
                      {d.points.map((p) => (
                        <li key={p} className="flex gap-3">
                          <span
                            aria-hidden
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lagoon"
                          />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                    {d.stay && (
                      <p className="pill mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 ">
                        {d.stay}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

type Fields = { name: string; phone: string; email: string };
const empty: Fields = { name: "", phone: "", email: "" };

/** Sticky price + callback card. Submitting opens WhatsApp with the details filled in. */
export function BookingCard({
  price,
  bookHref,
  departures,
  tripName,
}: {
  price: string;
  bookHref: string;
  departures: { month: string; dates: string }[];
  tripName: string;
}) {
  const [f, setF] = useState<Fields>(empty);
  const [err, setErr] = useState<Partial<Record<keyof Fields, string>>>({});
  const [sent, setSent] = useState<string | null>(null);

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setF((s) => ({ ...s, [k]: e.target.value }));
    if (err[k]) setErr((s) => ({ ...s, [k]: undefined }));
  };

  const submit = (ev: FormEvent) => {
    ev.preventDefault();
    const e: typeof err = {};
    if (!f.name.trim()) e.name = "Enter your name.";
    if (f.phone.replace(/\D/g, "").replace(/^91(?=\d{10}$)/, "").length !== 10)
      e.phone = "Enter a 10-digit mobile number.";
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim()))
      e.email = "Enter an email like name@example.com.";
    setErr(e);
    if (Object.keys(e).length) {
      document.getElementById(`bk-${Object.keys(e)[0]}`)?.focus();
      return;
    }
    // leaving the page is switched off (see StayOnPage), so the details are not sent anywhere
    setSent(f.name.split(" ")[0]);
    setF(empty);
  };

  const input =
    "mt-1.5 w-full rounded-xl border-2 bg-white px-4 py-2.5 text-pine outline-none transition-colors focus:border-lagoon-600";

  return (
    <div
      id="enquire"
      className="scroll-mt-28 overflow-hidden rounded-[2rem] bg-lagoon text-white shadow-[0_30px_70px_-30px_rgba(11,54,68,.55)]"
    >
      {/* same look as the footer: price on blue, the form on a white sheet floating inside */}
      <div className="p-5">
        <p className="text-sm font-medium">Starting from</p>
        <p className="font-display text-4xl font-bold tracking-tight">
          {price}/- <span className="text-base font-semibold">per person</span>
        </p>
        <p className="mt-1 text-sm">GST (5%) extra · 6D / 5N · ex Port Blair</p>
        {departures.length > 0 && (
          <ul aria-label="Upcoming departures" className="mt-4 flex flex-wrap gap-2">
            {departures.slice(0, 4).map((d) => (
              <li key={d.month} className="pill rounded-full bg-white/20 px-3 py-1.5 backdrop-blur-md">
                {d.dates}
              </li>
            ))}
          </ul>
        )}
        <ArrowButton href={bookHref} tone="white" className="mt-4 w-full">
          Dates &amp; costing
        </ArrowButton>
      </div>

      <div className="m-2 rounded-[1.6rem] bg-white p-4 text-pine">
        {sent ? (
          <div role="status">
            <p className="font-display text-xl font-bold">
              Thanks, {sent}.
            </p>
            <p className="desc mt-2">
              Online requests aren&apos;t switched on yet, so your details have not been sent.
            </p>
            <button
              type="button"
              onClick={() => setSent(null)}
              className="pill mt-4 text-lagoon-700 underline underline-offset-4"
            >
              Send another
            </button>
          </div>
        ) : (
          <form noValidate onSubmit={submit} aria-labelledby="bk-title">
            <h2
              id="bk-title"
              className="font-display text-xl font-bold text-lagoon-700"
            >
              Let&apos;s map your dream trip
            </h2>
            {(
              [
                ["name", "Full name", "text", "name"],
                ["phone", "Phone no.", "tel", "tel"],
                ["email", "Email", "email", "email"],
              ] as const
            ).map(([k, label, type, ac]) => (
              <div key={k} className="mt-2.5">
                <label htmlFor={`bk-${k}`} className="desc">
                  {label}
                </label>
                <input
                  id={`bk-${k}`}
                  type={type}
                  autoComplete={ac}
                  value={f[k]}
                  onChange={set(k)}
                  aria-invalid={!!err[k]}
                  className={`${input} ${err[k] ? "border-red-600" : "border-pine/10"}`}
                />
                {err[k] && <p className="pill mt-1 text-red-700">{err[k]}</p>}
              </div>
            ))}
            <ArrowButton type="submit" tone="pine" className="mt-4 w-full">
              Request a call back
            </ArrowButton>
          </form>
        )}
      </div>
    </div>
  );
}

/** Mobile-only bar so the price and booking stay one tap away. */
export function MobileBookBar({ price }: { price: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t-2 border-pine/10 bg-white/95 py-3 pl-5 pr-24 backdrop-blur lg:hidden">
      <p className="leading-tight">
        <span className="desc block">Starting from</span>
        <span className="font-display text-2xl font-bold">{price}/-</span>
      </p>
      <ArrowButton href="#enquire" tone="lagoon">
        Book now
      </ArrowButton>
    </div>
  );
}
