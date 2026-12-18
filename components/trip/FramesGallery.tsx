"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { Animated, clamp, reducedMotion } from "./animated";

type Frame = { src: string; alt: string; caption: string };

/*
 * Coverflow gallery modelled on Motion+ <Gallery arrange={coverflow()}> from
 * motion.dev/ui. Same layout maths, drag physics and open/close behaviour:
 *
 *  - coverflow({ turn: 55, spread: 0.3, depth: 0.5, centerSpacing: 0.8 })
 *  - stage perspective 1200px, cards in a preserve-3d layer
 *  - drag: rubber-band 0.35 past the ends; on release, project
 *    position + 0.8 × velocity, snap to the nearest photo and glide there
 *    with an inertia curve (timeConstant 750ms)
 *  - arrows / clicks / keys: spring { visualDuration: 0.7, bounce: 0.15 }
 *  - depth blur + fog (Motion does these in a WebGPU shader; here they are
 *    CSS blur and a background-coloured overlay driven by the same depth)
 *  - open: the photo flies to the centre, the rest fog out and pull in,
 *    caption + Close fade in over the last 40% of the transition
 */

const TURN = 55;
const SPREAD = 0.3;
const DEPTH = 0.5;
const CENTER = 0.8;
const PERSPECTIVE = 1200;

const POWER = 0.8;

const CAPTION_SPACE = 64; // px reserved under the open photo for the caption row

/** Shortest signed distance around a ring of n items. */
const wrapTo = (x: number, n: number) => x - n * Math.round(x / n);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * Coverflow gallery: the centre photo is sharp and upright, the rest turn 55°
 * away, blur and fade with depth. Drag, swipe, scroll sideways, use the arrows
 * or ← → to move; tap the centre photo to open it, with a caption and Close.
 */
export function FramesGallery({ frames, fogColor = "#ffffff" }: { frames: Frame[]; fogColor?: string }) {
  const n = frames.length;
  const start = Math.floor(n / 2);

  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const fogs = useRef<(HTMLSpanElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const captionRow = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const openIdx = useRef<number | null>(null); // stays set until the close animation ends
  const activeRef = useRef(start);
  const [pos] = useState(() => new Animated(start));
  const [openness] = useState(() => new Animated(0));
  const drag = useRef({ id: -1, x: 0, from: 0, moved: false, samples: [] as { t: number; v: number }[] });

  const [active, setActive] = useState(start);
  const [open, setOpen] = useState<number | null>(null);

  const render = useCallback(() => {
    const p0 = pos;
    const o0 = openness;
    const first = cards.current[0];
    const W = first?.offsetWidth || 280;
    const H = first?.offsetHeight || 390;
    const stageH = stage.current?.offsetHeight || 500;
    const p = clamp(o0.v, 0, 1);
    const o = openIdx.current;
    const detailScale = Math.min(1.3, (stageH - CAPTION_SPACE) / H);
    const lift = CAPTION_SPACE / 2;

    cards.current.forEach((el, i) => {
      if (!el) return;
      const c = wrapTo(i - p0.v, n);
      const h = clamp(c, -1, 1);
      const d = Math.abs(h);
      const g = 1 - d;
      const isOpen = o === i;
      const pull = isOpen ? 1 : 1 - 0.6 * p; // others draw in while a photo is open

      // coverflow() item pose, as in Motion's source
      let x =
        Math.sign(h) * (CENTER * d + (Math.max(0, 1.05 - CENTER) / 0.75) * g * (1 - g * g)) * W +
        (c - h) * W * SPREAD * pull;
      let y = 0;
      let z = -d * W * DEPTH - 0.5 * Math.abs(c);
      let rotateY = -h * TURN;
      let scale = 1;

      // depth of field + fog, measured from the focus point at the centre
      const dist = Math.hypot(x, z) / W;
      let blur = Math.min(dist, 1.4) * 4.5;
      let fog = Math.min(0.85, 1 - Math.pow(1 - clamp((dist - 0.35) / 2.2, 0, 1), 1.4));

      if (o !== null) {
        if (isOpen) {
          x = lerp(x, 0, p);
          y = -lift * p;
          z = lerp(z, 0, p);
          rotateY = lerp(rotateY, 0, p);
          scale = lerp(1, detailScale, p);
          blur = lerp(blur, 0, p);
          fog = lerp(fog, 0, p);
        } else {
          blur += 6 * p;
          fog = lerp(fog, 1, p);
        }
      }

      el.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,${z.toFixed(2)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.filter = blur < 0.25 ? "none" : `blur(${blur.toFixed(2)}px)`;
      el.style.zIndex = String(isOpen && p > 0 ? 200 : 100 - Math.round(Math.abs(c) * 10));
      el.style.visibility = fog > 0.995 ? "hidden" : "visible";
      const f = fogs.current[i];
      if (f) f.style.opacity = fog.toFixed(3);
    });

    const row = captionRow.current;
    if (row) {
      const shown = o !== null ? clamp((p - 0.6) / 0.4, 0, 1) : 0;
      row.style.top = `${stageH / 2 - lift + (H * detailScale) / 2 + 14}px`;
      row.style.width = `${W * detailScale}px`;
      row.style.opacity = shown.toFixed(3);
      row.style.pointerEvents = shown > 0.9 ? "auto" : "none";
    }

    const r = ((Math.round(p0.v) % n) + n) % n;
    if (r !== activeRef.current) {
      activeRef.current = r;
      setActive(r);
    }
  }, [n, pos, openness]);

  const goTo = useCallback(
    (i: number) => {
      pos.spring(i);
    },
    [pos],
  );

  useLayoutEffect(() => {
    pos.bind(render);
    openness.bind(render);
    render();
    const ro = new ResizeObserver(render);
    if (stage.current) ro.observe(stage.current);
    return () => {
      ro.disconnect();
      pos.stop();
      openness.stop();
    };
  }, [render, pos, openness]);

  // Sideways trackpad scrolls (or shift + mouse wheel) move the gallery; vertical scrolls the page.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let settle: ReturnType<typeof setTimeout>;
    let lastStep = 0;
    const onWheel = (e: WheelEvent) => {
      if (openIdx.current !== null) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const p = pos;
      const delta = e.deltaX * (e.deltaMode ? 34 : 1);
      const notch = e.deltaMode !== 0 || (Math.abs(delta) >= 50 && delta % 1 === 0);
      if (notch) {
        if (Date.now() - lastStep > 50) goTo(Math.round(p.v) + Math.sign(delta));
        lastStep = Date.now();
        return;
      }
      const W = cards.current[0]?.offsetWidth || 280;
      p.set(p.v + delta / (W * CENTER));
      clearTimeout(settle);
      settle = setTimeout(() => p.spring(Math.round(p.v)), 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(settle);
    };
  }, [goTo, pos]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (openIdx.current !== null || e.button !== 0) return;
    const p = pos;
    p.stop();
    drag.current = { id: e.pointerId, x: e.clientX, from: p.v, moved: false, samples: [{ t: e.timeStamp, v: p.v }] };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const p = pos;
    if (d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      stage.current?.setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const W = cards.current[0]?.offsetWidth || 280;
    const v = d.from - dx / (W * CENTER);
    p.set(v);
    d.samples.push({ t: e.timeStamp, v });
    while (d.samples.length > 2 && e.timeStamp - d.samples[0].t > 100) d.samples.shift();
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    const p = pos;
    if (d.id !== e.pointerId) return;
    d.id = -1;
    if (!d.moved) return;
    const oldest = d.samples[0];
    const latest = d.samples[d.samples.length - 1];
    const held = e.timeStamp - latest.t > 80;
    const dt = (latest.t - oldest.t) / 1000;
    const velocity = held || dt <= 0 ? 0 : (latest.v - oldest.v) / dt;
    const target = Math.round(p.v + POWER * velocity);
    p.glide(target);
  };

  const openAt = (i: number) => {
    openIdx.current = i;
    setOpen(i);
    const base = Math.round(pos.v);
    pos.spring(base + wrapTo(i - base, n));
    openness.spring(1);
  };

  const close = useCallback(() => {
    const i = openIdx.current;
    if (i === null) return;
    setOpen(null);
    openness.spring(0, () => {
      openIdx.current = null;
      render();
    });
    buttons.current[i]?.focus({ preventScroll: true });
  }, [render, openness]);

  const onCardClick = (i: number) => {
    if (drag.current.moved) {
      drag.current.moved = false;
      return;
    }
    if (openIdx.current !== null) {
      if (openIdx.current === i) close();
      return;
    }
    if (i === activeRef.current) openAt(i);
    else {
      const base = Math.round(pos.v);
      goTo(base + wrapTo(i - base, n));
    }
  };

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Auto-run: advance every few seconds, looping around endlessly. Pauses while the
  // pointer or focus is on the gallery, while a photo is open or being dragged, when the tab
  // is hidden or the gallery is off screen, and for reduced motion.
  const hovering = useRef(false);
  const visible = useRef(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
    });
    io.observe(el);
    const id = window.setInterval(() => {
      if (!visible.current || hovering.current || document.hidden || reducedMotion()) return;
      if (openIdx.current !== null || drag.current.id !== -1) return;
      goTo(Math.round(pos.v) + 1);
    }, 3200);
    return () => {
      io.disconnect();
      window.clearInterval(id);
    };
  }, [goTo, pos]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (openIdx.current !== null) return;
    const base = Math.round(pos.v);
    const keys: Record<string, number> = {
      ArrowLeft: base - 1,
      ArrowRight: base + 1,
      Home: base + wrapTo(0 - base, n),
      End: base + wrapTo(n - 1 - base, n),
    };
    if (e.key in keys) {
      e.preventDefault();
      goTo(keys[e.key]);
    }
  };

  const captionIdx = open ?? active;

  return (
    <div
      ref={root}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") hovering.current = true;
      }}
      onPointerLeave={() => {
        hovering.current = false;
      }}
      onFocus={() => {
        hovering.current = true;
      }}
      onBlur={() => {
        hovering.current = false;
      }}
      role="group"
      aria-roledescription="carousel"
      aria-label="Andaman photo gallery"
      onKeyDown={onKeyDown}
      className="relative mx-auto mt-10 max-w-7xl px-5 sm:px-8"
    >
      {/* Coverflow stage */}
      <div
        ref={stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ perspective: `${PERSPECTIVE}px` }}
        className={`relative h-[29rem] touch-pan-y select-none sm:h-[37rem] ${
          open !== null ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        <div className="absolute left-1/2 top-1/2 h-0 w-0 [transform-style:preserve-3d]">
          {frames.map((f, i) => (
            <div
              key={f.src}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="absolute left-0 top-0 w-[62vw] max-w-[18rem] will-change-transform sm:w-72 sm:max-w-none lg:w-[min(18rem,calc((100vw-7.75rem)/4))]"
            >
              <button
                ref={(el) => {
                  buttons.current[i] = el;
                }}
                type="button"
                onClick={() => onCardClick(i)}
                tabIndex={open !== null && open !== i ? -1 : 0}
                aria-hidden={open !== null && open !== i}
                aria-label={open === i ? `Close ${f.caption}` : i === active ? `Open ${f.caption}` : `Show ${f.caption}`}
                aria-current={i === active}
                className="relative block aspect-[3/4.2] w-full lg:aspect-[9/14] overflow-hidden rounded-[1.75rem] bg-sand-100 shadow-[0_30px_60px_-30px_rgba(12,53,66,0.6)]"
              >
                <Image
                  src={f.src}
                  alt={f.alt}
                  fill
                  draggable={false}
                  sizes="(min-width: 1024px) 440px, (min-width: 640px) 400px, 66vw"
                  className="pointer-events-none object-cover"
                />
                <span
                  ref={(el) => {
                    fogs.current[i] = el;
                  }}
                  aria-hidden
                  className="pointer-events-none absolute inset-0"
                  style={{ background: fogColor, opacity: 0 }}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Caption + Close under the open photo */}
        <div
          ref={captionRow}
          role={open !== null ? "dialog" : undefined}
          aria-label={open !== null ? frames[open].caption : undefined}
          aria-hidden={open === null}
          className="absolute left-1/2 z-[300] flex -translate-x-1/2 items-center justify-between gap-4"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <p className="pill ">{frames[captionIdx].caption}</p>
          <button
            ref={closeBtn}
            type="button"
            onClick={close}
            tabIndex={open !== null ? 0 : -1}
            className="pill rounded-md border-2 border-pine/20 bg-white px-3 py-1 transition-colors hover:bg-pine hover:text-white"
          >
            Close
          </button>
        </div>
      </div>

      {/* Controls */}
      <div
        className={`mt-2 flex items-center justify-center gap-4 transition-opacity duration-300 ${open !== null ? "pointer-events-none opacity-0" : ""}`}
        aria-hidden={open !== null}
      >
        <p className="pill min-w-40 text-center " aria-live="polite">
          <span>{frames[active].caption}</span>
        </p>
      </div>
    </div>
  );
}
