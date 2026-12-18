/** Spring and inertia helpers shared by the trip page galleries (Motion's curves, on requestAnimationFrame). */

const TIME_CONSTANT = 0.75; // seconds
const SPRING = { visualDuration: 0.7, bounce: 0.15 };

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A number animated on requestAnimationFrame with Motion's spring and inertia curves. */
export class Animated {
  v: number;
  vel = 0;
  private raf = 0;
  private onFrame: () => void = () => {};
  constructor(v: number) {
    this.v = v;
  }

  /** Set what runs on every animated frame. */
  bind(onFrame: () => void) {
    this.onFrame = onFrame;
  }

  /** True while a spring or glide is running. */
  get running() {
    return this.raf !== 0;
  }

  stop() {
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  set(v: number) {
    this.stop();
    this.v = v;
    this.vel = 0;
    this.onFrame();
  }

  /** Motion's spring: visualDuration + bounce → stiffness/damping (mass 1). */
  spring(to: number, onDone?: () => void) {
    this.stop();
    if (reducedMotion()) {
      this.set(to);
      onDone?.();
      return;
    }
    const root = (2 * Math.PI) / (SPRING.visualDuration * 1.2);
    const k = root * root;
    const c = 2 * clamp(1 - SPRING.bounce, 0.05, 1) * root;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      const steps = Math.max(1, Math.ceil(dt * 240));
      const h = dt / steps;
      for (let s = 0; s < steps; s++) {
        this.vel += (-k * (this.v - to) - c * this.vel) * h;
        this.v += this.vel * h;
      }
      if (Math.abs(this.vel) < 0.01 && Math.abs(this.v - to) < 0.001) {
        this.v = to;
        this.vel = 0;
        this.raf = 0;
        this.onFrame();
        onDone?.();
        return;
      }
      this.onFrame();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  /** Motion's inertia with a snapped target: x(t) = to − (to − from)·e^(−t/τ). */
  glide(to: number) {
    this.stop();
    if (reducedMotion()) return this.set(to);
    const amp = to - this.v;
    const start = performance.now();
    const tick = (now: number) => {
      const t = (now - start) / 1000;
      const delta = -amp * Math.exp(-t / TIME_CONSTANT);
      if (Math.abs(delta) < 0.002) {
        this.v = to;
        this.vel = 0;
        this.raf = 0;
        this.onFrame();
        return;
      }
      this.v = to + delta;
      this.vel = -delta / TIME_CONSTANT;
      this.onFrame();
      this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }
}
