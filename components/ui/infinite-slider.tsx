"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Endlessly scrolling column. Content is shown twice and slid by one copy's
 * height, so it loops without a jump. Slows down while hovered, pauses while
 * off-screen, and for visitors who prefer reduced motion it becomes an ordinary
 * scrollable list.
 */
export function InfiniteSlider({
  children,
  speed = 40,
  speedOnHover,
  gap = 24,
  className,
}: {
  children: ReactNode;
  /** Pixels per second */
  speed?: number;
  speedOnHover?: number;
  gap?: number;
  className?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const target = useRef(speed);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || reduced) return;
    let offset = 0;
    let current = speed;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    let period = 0;

    const measure = () => {
      period = (el.scrollHeight + gap) / 2;
    };
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (visible && period > 0) {
        current += (target.current - current) * Math.min(1, dt * 6);
        offset = (offset + current * dt) % period;
        el.style.transform = `translate3d(0, ${-offset}px, 0)`;
      }
      raf = requestAnimationFrame(tick);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(el);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [reduced, speed, gap]);

  const col = "flex flex-col";
  return (
    <div
      className={cn("overflow-hidden", reduced && "overflow-y-auto", className)}
      tabIndex={reduced ? 0 : undefined}
      onPointerEnter={() => (target.current = speedOnHover ?? speed)}
      onPointerLeave={() => (target.current = speed)}
    >
      <div ref={track} className={col} style={{ gap, willChange: reduced ? undefined : "transform" }}>
        <div className={col} style={{ gap }}>
          {children}
        </div>
        {!reduced && (
          <div className={col} style={{ gap }} aria-hidden>
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
