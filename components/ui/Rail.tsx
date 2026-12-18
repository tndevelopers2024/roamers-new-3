"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

/**
 * Horizontal, swipeable list with scroll-snap. Arrow buttons page through it
 * on larger screens and disable themselves at either end.
 */
export function Rail({
  children,
  label,
  tone = "light",
  className = "",
  resetKey,
}: {
  children: ReactNode;
  label: string;
  tone?: "light" | "dark";
  className?: string;
  /** Change this to scroll back to the start (e.g. when a tab changes). */
  resetKey?: string;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.scrollTo({ left: 0 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update, resetKey]);

  const page = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: "smooth" });
  };

  const btn =
    tone === "dark"
      ? "bg-white/10 text-white hover:bg-white hover:text-pine disabled:opacity-30"
      : "bg-white text-pine shadow-[0_8px_24px_-12px_rgba(12,53,66,0.5)] hover:bg-pine hover:text-white disabled:opacity-30";

  return (
    <div className={`relative ${className}`}>
      <ul
        ref={ref}
        aria-label={label}
        className="rail -mx-5 flex gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 sm:-mx-8 sm:scroll-px-8 sm:px-8 md:gap-5"
      >
        {children}
      </ul>
      <div className="mt-4 hidden justify-end gap-2 md:flex">
        <button
          type="button"
          onClick={() => page(-1)}
          disabled={atStart}
          aria-label="Scroll back"
          className={`grid h-12 w-12 place-items-center rounded-full transition-colors disabled:cursor-not-allowed ${btn}`}
        >
          <Icon name="arrowLeft" />
        </button>
        <button
          type="button"
          onClick={() => page(1)}
          disabled={atEnd}
          aria-label="Scroll forward"
          className={`grid h-12 w-12 place-items-center rounded-full transition-colors disabled:cursor-not-allowed ${btn}`}
        >
          <Icon name="arrowRight" />
        </button>
      </div>
    </div>
  );
}
