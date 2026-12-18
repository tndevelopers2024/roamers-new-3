"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowButton } from "./ArrowButton";

type Faq = { q: string; a: string };

/**
 * FAQ with a left column (heading, search, "still have questions" card) and a right
 * column of rounded question cards. One answer is open at a time. Answers stay in the
 * page markup while closed, so nothing is hidden from search engines.
 */
export function FaqSection({ faqs, whatsapp }: { faqs: readonly Faq[]; whatsapp: string }) {
  const [open, setOpen] = useState<string | null>(faqs[0]?.q ?? null);
  const [query, setQuery] = useState("");
  const uid = useId();

  const term = query.trim().toLowerCase();
  const shown = term ? faqs.filter((f) => `${f.q} ${f.a}`.toLowerCase().includes(term)) : faqs;

  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 bg-foam py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-3">FAQ</p>
          <h2
            id="faq-title"
            className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.05] tracking-[-0.03em]"
          >
            Frequently asked questions
          </h2>
          <p className="desc mt-5 max-w-sm">Everything you need to know before you join the trip.</p>

          <label className="mt-8 block">
            <span className="sr-only">Search questions</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search questions"
              className="pill w-full rounded-full border-2 border-pine/10 bg-white px-5 py-3 text-pine outline-none transition-colors placeholder:text-pine/50 focus:border-lagoon"
            />
          </label>

          <div className="mt-5 rounded-3xl border-2 border-pine/10 bg-white p-6">
            <h3 className="font-display text-lg">Still have questions?</h3>
            <p className="desc mt-2">Our team replies on WhatsApp, Monday to Saturday.</p>
            <ArrowButton href={whatsapp} tone="lagoon" className="mt-5">
              Ask on WhatsApp
            </ArrowButton>
          </div>
        </div>

        <ul className="flex flex-col gap-3" aria-live="polite">
          {shown.map((f, i) => {
            const isOpen = open === f.q;
            const id = `${uid}-${i}`;
            return (
              <li
                key={f.q}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setOpen(f.q);
                }}
                className={cn(
                  "rounded-3xl border-2 transition-colors duration-300",
                  isOpen ? "border-lagoon/40 bg-lagoon-50" : "border-pine/10 bg-white hover:border-pine/20",
                )}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : f.q)}
                    className="flex w-full items-center justify-between gap-5 rounded-3xl px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg md:text-xl">{f.q}</span>
                    <span
                      aria-hidden
                      className={cn(
                        "grid size-8 shrink-0 place-items-center rounded-full text-xl leading-none transition-all duration-300",
                        isOpen ? "rotate-45 bg-pine text-white" : "bg-pine/5 text-pine",
                      )}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-out-expo",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="desc max-w-2xl px-6 pb-6 pr-16">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
          {shown.length === 0 && <li className="desc rounded-3xl border-2 border-pine/10 bg-white px-6 py-5">No questions match your search.</li>}
        </ul>
      </div>
    </section>
  );
}
