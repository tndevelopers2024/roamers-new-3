"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Sticky-reveal footer. The page sits on top of a fixed footer; as you scroll to
 * the bottom the page lifts away and the footer fades and scales in beneath it.
 *
 * It only switches on when the footer fits inside the screen and the visitor has
 * not asked for reduced motion. Otherwise (tall footer on a phone, reduced motion,
 * no JavaScript) the footer is an ordinary block at the end of the page.
 */
export function FooterReveal({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [on, setOn] = useState(false);

  // Measure the footer and decide whether the reveal can work.
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const h = el.offsetHeight;
      setHeight(h);
      setOn(!reduce.matches && h > 0 && h <= window.innerHeight * 0.95);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    reduce.addEventListener("change", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      reduce.removeEventListener("change", measure);
    };
  }, []);

  // Drive the fade and scale from how much of the footer has been uncovered.
  useEffect(() => {
    const el = inner.current;
    if (!el) return;
    if (!on) {
      el.style.transform = "";
      el.style.opacity = "";
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const docHeight = document.documentElement.scrollHeight;
      const uncovered = window.scrollY + window.innerHeight - (docHeight - height);
      const p = clamp(uncovered / height, 0, 1);
      el.style.transform = `scale(${0.88 + 0.12 * p})`;
      el.style.opacity = String(0.15 + 0.85 * p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [on, height]);

  // Tabbing into the footer while it is still covered: scroll down to uncover it.
  const onFocus = () => {
    if (on) window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
  };

  return (
    <>
      <div className="relative z-10 bg-foam" style={on ? { marginBottom: height } : undefined}>
        {children}
      </div>
      <div onFocus={onFocus} className={on ? "fixed inset-x-0 bottom-0 z-0" : undefined}>
        <div ref={inner} style={{ transformOrigin: "50% 100%", willChange: on ? "transform, opacity" : undefined }}>
          {footer}
        </div>
      </div>
    </>
  );
}
