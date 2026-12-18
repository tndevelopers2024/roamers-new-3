"use client";

import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Animated, clamp, reducedMotion } from "./animated";

type Frame = { src: string; alt: string; caption: string };

/*
 * Sphere gallery, rebuilt from Motion+ <Gallery arrange={sphere()}> as it runs on motion.dev/ui
 * (its sphere code and demo settings were read with REA):
 *
 *  - photos sit on a golden-angle (Fibonacci) sphere, the first one in front, and always face
 *    the viewer
 *  - radius: half a card's diagonal plus the gap, scaled so the closest neighbours never touch
 *  - camera pulled back by the radius, perspective 1200px
 *  - drag turns the ball about the axis at right angles to the drag, 1px = 1/radius radians, so
 *    the photo under the pointer follows it; on release it glides on with the throw and settles
 *    with the nearest photo in front
 *  - depth of field: blur up to 4px over 300px of depth; fog from 150px deep, over 900px,
 *    density 1.4 (Motion draws these in a WebGPU shader; here they are CSS blur and a
 *    background-coloured veil)
 *  - opening a photo: it flies to the centre while the rest stay put and sink 300px into the fog
 */

type Vec = [number, number, number];
type Mat = number[]; // 3 × 3, row-major

const PERSPECTIVE = 1200;
const GAP = 20;
const TIGHTNESS = 0.72; // below 1 pulls the photos closer than Motion does, letting neighbours overlap a little
const GOLDEN_ANGLE = 137.50776405003785;
const BLUR = 4;
const BLUR_RANGE = 300;
const FOG_NEAR = 150;
const FOG_RANGE = 900;
const FOG_DENSITY = 1.4;
const RECEDE = 300;
// the ball is stretched sideways on wider screens, so photos get more room left and right
const widthStretch = (stageW: number) => (stageW >= 1024 ? 1.55 : stageW >= 640 ? 1.25 : 1);
const POWER = 0.8; // how far a throw carries: 0.8 s of its release speed
const DRIFT = 6; // idle spin, degrees a second
const CAPTION_SPACE = 64; // px kept under the open photo for its caption row

const DEG = Math.PI / 180;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** Point i of n on the unit sphere; i = 0 sits in front. Same spiral as Motion's sphere(). */
function spherePoint(i: number, n: number): Vec {
  const k = (i + (n >> 1)) % n;
  const y = 1 - (2 * (k + 0.5)) / n;
  const r = Math.sqrt(1 - y * y);
  const a = ((((k - (n >> 1)) * GOLDEN_ANGLE) % 360) + 360) % 360 * DEG;
  return [r * Math.sin(a), y, r * Math.cos(a)];
}

/** How far apart to push the photos so the closest pair on the spiral doesn't overlap. */
function spacing(n: number) {
  let closest = -1;
  for (let i = 0; i < n; i++) {
    const a = spherePoint(i, n);
    // on a golden spiral the nearest neighbours are a Fibonacci number of steps away
    for (let r = 1, c = 2; r < n; c = r + (r = c)) closest = Math.max(closest, dot(a, spherePoint((i + r) % n, n)));
  }
  return Math.sqrt((1 + closest) / (1 - closest)) || 1;
}

const identity = (): Mat => [1, 0, 0, 0, 1, 0, 0, 0, 1];

/** Rotation by `angle` radians about the axis (x, y, z). */
function rotation(x: number, y: number, z: number, angle: number): Mat {
  const len = Math.hypot(x, y, z);
  if (!len || !angle) return identity();
  x /= len;
  y /= len;
  z /= len;
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const t = 1 - c;
  return [
    t * x * x + c, t * x * y - s * z, t * x * z + s * y,
    t * x * y + s * z, t * y * y + c, t * y * z - s * x,
    t * x * z - s * y, t * y * z + s * x, t * z * z + c,
  ];
}

function mul(a: Mat, b: Mat): Mat {
  const m = new Array<number>(9);
  for (let r = 0; r < 3; r++)
    for (let c = 0; c < 3; c++) m[r * 3 + c] = a[r * 3] * b[c] + a[r * 3 + 1] * b[3 + c] + a[r * 3 + 2] * b[6 + c];
  return m;
}

const apply = (m: Mat, [x, y, z]: Vec): Vec => [
  m[0] * x + m[1] * y + m[2] * z,
  m[3] * x + m[4] * y + m[5] * z,
  m[6] * x + m[7] * y + m[8] * z,
];

/** The turn a drag of (dx, dy) pixels gives a ball of radius r: screen y points down, z at the viewer. */
const dragTurn = (dx: number, dy: number, r: number) => rotation(-dy, dx, 0, Math.hypot(dx, dy) / r);

/** Fog veil, 0 to 1, at a depth in px behind the front of the ball. */
function fogAt(depth: number) {
  const f = clamp((depth - FOG_NEAR) / FOG_RANGE, 0, 1);
  return (1 - Math.exp(-FOG_DENSITY * f)) / (1 - Math.exp(-FOG_DENSITY));
}

/**
 * A ball of photos: drag or swipe sideways to spin it, use the arrow keys, or tap a photo to bring
 * it to the front; tap the front photo to open it, with a caption and Close.
 */
export function SphereGallery({ frames, fogColor = "#ffffff" }: { frames: Frame[]; fogColor?: string }) {
  const items = frames;
  const n = items.length;
  const points = useMemo(() => Array.from({ length: n }, (_, i) => spherePoint(i, n)), [n]);
  const spread = useMemo(() => spacing(n), [n]);

  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const fogs = useRef<(HTMLSpanElement | null)[]>([]);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const captionRow = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const turnM = useRef<Mat>(identity()); // how the ball is turned right now
  const radius = useRef(300);
  const wide = useRef(1); // sideways stretch for the current width
  const plan = useRef<{ ax: number; ay: number; angle: number; from: Mat } | null>(null);
  const [turn] = useState(() => new Animated(0)); // 0 → 1 along the planned turn
  const [openness] = useState(() => new Animated(0));
  const openIdx = useRef<number | null>(null); // stays set until the close animation ends
  const activeRef = useRef(0);
  const drag = useRef({ id: -1, x0: 0, y0: 0, x: 0, y: 0, moved: false, samples: [] as { t: number; x: number; y: number }[] });
  const wheeling = useRef(false);
  const hovering = useRef(false);

  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<number | null>(null);

  const render = useCallback(() => {
    const R = radius.current;
    const W = cards.current[0]?.offsetWidth || 288;
    const H = cards.current[0]?.offsetHeight || 432;
    const stageH = stage.current?.offsetHeight || 700;
    const p = clamp(openness.v, 0, 1);
    const o = openIdx.current;
    const detailScale = clamp((stageH - CAPTION_SPACE * 2.5) / H, 1, 2.2);
    const lift = CAPTION_SPACE / 2;

    let front = 0;
    let frontZ = -2;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const [ux, uy, uz] = apply(turnM.current, points[i]);
      if (uz > frontZ) {
        frontZ = uz;
        front = i;
      }
      let x = ux * R * wide.current;
      let y = uy * R;
      let depth = R - uz * R; // px behind the front of the ball
      let blur = BLUR * Math.min(1, depth / BLUR_RANGE);
      let fog = fogAt(depth);
      let grow = 1;
      const isOpen = o === i;

      if (o !== null) {
        if (isOpen) {
          x = lerp(x, 0, p);
          y = lerp(y, -lift, p);
          depth = lerp(depth, 0, p);
          blur = lerp(blur, 0, p);
          fog = lerp(fog, 0, p);
          grow = lerp(1, detailScale, p);
        } else {
          depth += RECEDE * p;
          blur = Math.min(BLUR + 2, blur + 3 * p);
          fog = lerp(fog, Math.max(fogAt(depth), 0.88), p);
        }
      }

      const s = PERSPECTIVE / (PERSPECTIVE + depth);
      el.style.transform = `translate(-50%,-50%) translate3d(${(x * s).toFixed(2)}px,${(y * s).toFixed(2)}px,0) scale(${(s * grow).toFixed(4)})`;
      const b = Math.round(blur * 4) / 4; // quarter-pixel steps keep repaints down while it spins
      el.style.filter = b < 0.25 ? "none" : `blur(${b}px)`;
      el.style.zIndex = String(isOpen && p > 0 ? 5000 : 3000 - Math.round(depth));
      el.style.visibility = fog > 0.995 ? "hidden" : "visible";
      const f = fogs.current[i];
      if (f) f.style.opacity = fog.toFixed(3);
    });

    const row = captionRow.current;
    if (row) {
      const shown = o !== null ? clamp((p - 0.6) / 0.4, 0, 1) : 0;
      row.style.top = `${stageH / 2 - lift + (H * detailScale) / 2 + 14}px`;
      row.style.width = `${Math.max(W * detailScale, 260)}px`;
      row.style.opacity = shown.toFixed(3);
      row.style.pointerEvents = shown > 0.9 ? "auto" : "none";
    }

    if (o === null && front !== activeRef.current) {
      activeRef.current = front;
      setActive(front);
    }
  }, [points, openness]);

  /** Turn the ball so photo i faces the viewer, with a spring (taps, keys) or a glide (throws). */
  const turnTo = useCallback(
    (i: number, how: "spring" | "glide" = "spring") => {
      const [ux, uy, uz] = apply(turnM.current, points[i]);
      const angle = Math.acos(clamp(uz, -1, 1));
      if (angle < 1e-4) return;
      // axis = photo × front; a photo straight behind turns about the vertical
      const len = Math.hypot(ux, uy);
      plan.current = len < 1e-6 ? { ax: 0, ay: 1, angle, from: turnM.current } : { ax: uy / len, ay: -ux / len, angle, from: turnM.current };
      turn.set(0);
      if (how === "glide") turn.glide(1);
      else turn.spring(1);
    },
    [points, turn],
  );

  /** The photo that ends up nearest the front if the ball is turned by `m` (photo `skip` left out). */
  const nearestAfter = useCallback(
    (m: Mat, skip = -1) => {
      let best = 0;
      let bestZ = -2;
      points.forEach((pt, i) => {
        const z = apply(m, pt)[2];
        if (i !== skip && z > bestZ) {
          bestZ = z;
          best = i;
        }
      });
      return best;
    },
    [points],
  );

  useLayoutEffect(() => {
    turn.bind(() => {
      const pl = plan.current;
      if (pl) turnM.current = mul(rotation(pl.ax, pl.ay, 0, pl.angle * turn.v), pl.from);
      render();
    });
    openness.bind(render);
    const measure = () => {
      const el = cards.current[0];
      wide.current = widthStretch(stage.current?.offsetWidth ?? 0);
      if (el) radius.current = ((Math.hypot(el.offsetWidth, el.offsetHeight) + GAP) / 2) * spread * TIGHTNESS;
      render();
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => {
      ro.disconnect();
      turn.stop();
      openness.stop();
    };
  }, [render, turn, openness, spread]);

  const spinBy = useCallback(
    (dx: number, dy: number) => {
      turnM.current = mul(dragTurn(dx / wide.current, dy, radius.current), turnM.current);
      render();
    },
    [render],
  );

  // Idle spin. Stops while the pointer or focus is on the gallery, while a photo is open or being
  // dragged or turned, when the tab is hidden or the gallery is off screen, and for reduced motion.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let raf = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const idle =
        !hovering.current &&
        !wheeling.current &&
        !document.hidden &&
        !reducedMotion() &&
        openIdx.current === null &&
        drag.current.id === -1 &&
        !turn.running;
      if (idle && dt) {
        turnM.current = mul(rotation(0, 1, 0, DRIFT * DEG * dt), turnM.current);
        render();
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      last = 0;
      if (entry.isIntersecting) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [render, turn]);

  // Sideways trackpad scrolls (or shift + mouse wheel) spin the ball; vertical ones scroll the page.
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    let settle: ReturnType<typeof setTimeout>;
    const onWheel = (e: WheelEvent) => {
      if (openIdx.current !== null) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      turn.stop();
      wheeling.current = true;
      spinBy(-e.deltaX * (e.deltaMode ? 34 : 1), 0);
      clearTimeout(settle);
      settle = setTimeout(() => {
        wheeling.current = false;
        turnTo(nearestAfter(turnM.current));
      }, 140);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      el.removeEventListener("wheel", onWheel);
      clearTimeout(settle);
    };
  }, [spinBy, turnTo, nearestAfter, turn]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (openIdx.current !== null || e.button !== 0) return;
    turn.stop();
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, moved: false, samples: [{ t: e.timeStamp, x: e.clientX, y: e.clientY }] };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 6) {
      d.moved = true;
      try {
        stage.current?.setPointerCapture(e.pointerId);
      } catch {
        // the pointer is already gone; the drag still works without capture
      }
    }
    if (!d.moved) return;
    spinBy(e.clientX - d.x, e.clientY - d.y);
    d.x = e.clientX;
    d.y = e.clientY;
    d.samples.push({ t: e.timeStamp, x: e.clientX, y: e.clientY });
    while (d.samples.length > 2 && e.timeStamp - d.samples[0].t > 100) d.samples.shift();
  };

  const onPointerUp = (e: React.PointerEvent) => {
    const d = drag.current;
    if (d.id !== e.pointerId) return;
    d.id = -1;
    if (!d.moved) return;
    const first = d.samples[0];
    const last = d.samples[d.samples.length - 1];
    const held = e.timeStamp - last.t > 80;
    const dt = (last.t - first.t) / 1000;
    const vx = held || dt <= 0 ? 0 : (last.x - first.x) / dt;
    const vy = held || dt <= 0 ? 0 : (last.y - first.y) / dt;
    // carry the throw on, then settle on whichever photo it lands nearest
    const landed = mul(dragTurn((vx * POWER) / wide.current, vy * POWER, radius.current), turnM.current);
    turnTo(nearestAfter(landed), "glide");
  };

  const openAt = (i: number) => {
    openIdx.current = i;
    setOpen(i);
    turnTo(i);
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
    else turnTo(i);
  };

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  // Arrow keys bring the next photo round from that side.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (openIdx.current !== null) return;
    const dirs: Record<string, [number, number]> = { ArrowLeft: [1, 0], ArrowRight: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
    const dir = dirs[e.key];
    if (!dir) return;
    e.preventDefault();
    const step = radius.current * 0.9;
    const ahead = mul(dragTurn(dir[0] * step, dir[1] * step, radius.current), turnM.current);
    const next = nearestAfter(ahead, activeRef.current);
    turnTo(next);
    buttons.current[next]?.focus({ preventScroll: true });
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
      className="relative mx-auto mt-6 max-w-7xl px-5 sm:px-8"
    >
      {/* The ball. Faded at the edges, where photos pass out of view; edge to edge on phones. */}
      <div
        ref={stage}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`relative -mx-5 h-[35rem] touch-pan-y select-none overflow-hidden [mask-composite:intersect] [mask-image:linear-gradient(to_bottom,transparent,black_9%,black_91%,transparent),linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] sm:mx-0 sm:h-[46rem] lg:h-[54rem] ${
          open !== null ? "cursor-default" : "cursor-grab active:cursor-grabbing"
        }`}
      >
        {items.map((f, i) => (
          <div
            key={f.src}
            ref={(el) => {
              cards.current[i] = el;
            }}
            className="absolute left-1/2 top-1/2 w-44 will-change-transform sm:w-60 lg:w-[min(18.0625rem,calc((100vw-7.75rem)/4))]"
          >
            <button
              ref={(el) => {
                buttons.current[i] = el;
              }}
              type="button"
              onClick={() => onCardClick(i)}
              tabIndex={open === null ? (i === active ? 0 : -1) : open === i ? 0 : -1}
              aria-hidden={(open !== null && open !== i) || undefined}
              aria-label={open === i ? `Close ${f.caption}` : i === active ? `Open ${f.caption}` : `Show ${f.caption}`}
              aria-current={i === active}
              className="relative block aspect-[2/3] w-full lg:aspect-[9/14] overflow-hidden rounded-[1.25rem] bg-sand-100 shadow-[0_24px_48px_-28px_rgba(12,53,66,0.55)] lg:rounded-[1.75rem]"
            >
              <Image
                src={f.src}
                alt={f.alt}
                fill
                draggable={false}
                sizes="(min-width: 1024px) 620px, (min-width: 640px) 520px, 380px"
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

        {/* Caption + Close under the open photo */}
        <div
          ref={captionRow}
          role={open !== null ? "dialog" : undefined}
          aria-label={open !== null ? items[open].caption : undefined}
          aria-hidden={open === null}
          className="absolute left-1/2 z-[6000] flex -translate-x-1/2 items-center justify-between gap-4"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <p className="pill">{items[captionIdx].caption}</p>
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
    </div>
  );
}
