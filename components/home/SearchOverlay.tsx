"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { trips, formatPrice, type TripCategory } from "@/data/trips";
import { Icon } from "@/components/ui/Icon";

const categoryLabel: Record<TripCategory, string> = {
  backpacking: "Backpacking",
  "short-break": "Short break weekend",
  trek: "Trek camp",
  international: "International abroad",
};

const suggestions = ["Ladakh", "Meghalaya", "Andaman", "Sri Lanka", "Kerala", "Weekend", "Trek"];

const allTrips = Object.values(trips);

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return allTrips.filter((t) =>
      [t.title, t.places, t.from, categoryLabel[t.category]].join(" ").toLowerCase().includes(q),
    );
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    requestAnimationFrame(() => inputRef.current?.focus());
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search trips"
      className="fixed inset-0 z-[70] overflow-y-auto bg-pine/80 backdrop-blur-md motion-safe:animate-[fade-in_0.25s_ease-out]"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-24 sm:pt-32">
        <div className="flex items-center gap-3 rounded-full bg-white py-2 pl-5 pr-2 shadow-2xl">
          <Icon name="search" size={22} className="shrink-0 text-lagoon-700" />
          <label htmlFor="trip-search" className="sr-only">
            Search trips
          </label>
          <input
            ref={inputRef}
            id="trip-search"
            type="search"
            autoComplete="off"
            placeholder="Search a place, trip or starting city"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 bg-transparent py-3 text-lg text-pine outline-none placeholder:text-pine-500"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-lagoon-50 text-pine hover:bg-lagoon-100"
          >
            <Icon name="close" />
          </button>
        </div>

        {!query.trim() && (
          <div className="mt-8 text-white">
            <p className="font-semibold text-white/80">Popular right now</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setQuery(s)}
                  className="rounded-full border border-white/30 px-4 py-2 font-semibold transition-colors hover:bg-white hover:text-pine"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {query.trim() && (
          <div className="mt-6" aria-live="polite">
            {results.length === 0 ? (
              <div className="rounded-3xl bg-white/10 p-6 text-white">
                <p className="font-display text-xl font-semibold">No trips match “{query}”.</p>
                <p className="mt-2 text-white/80">
                  Try a state or a city, or ask us on WhatsApp. We also plan private trips anywhere.
                </p>
              </div>
            ) : (
              <ul className="grid gap-3">
                {results.map((t) => (
                  <li key={t.id}>
                    <a
                      href={t.href}
                      className="group flex items-center gap-4 rounded-3xl bg-white p-3 pr-5 transition-transform hover:-translate-y-0.5"
                    >
                      <Image
                        src={t.image}
                        alt=""
                        width={160}
                        height={120}
                        className="h-20 w-24 shrink-0 rounded-2xl object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display text-lg font-semibold leading-tight">{t.title}</p>
                        <p className="mt-1 truncate text-sm text-pine-500">
                          {t.duration} · Ex: {t.from}
                        </p>
                      </div>
                      <p className="shrink-0 text-right text-sm text-pine-500">
                        from
                        <span className="block font-display text-lg font-bold text-pine">
                          {formatPrice(t.price)}
                        </span>
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
