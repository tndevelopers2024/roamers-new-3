import type { ReactNode } from "react";

type Tone = "lagoon" | "pine" | "marigold" | "glass" | "white";

const tones: Record<Tone, { button: string; dot: string }> = {
  lagoon: { button: "bg-lagoon text-white hover:bg-lagoon-600", dot: "text-lagoon-700" },
  pine: { button: "bg-pine text-white hover:bg-pine-500", dot: "text-pine" },
  // no hover effect: the colour and the arrow both stay put
  white: { button: "bg-white text-pine shadow-lg", dot: "bg-pine! text-white group-hover:translate-x-0! group-hover:translate-y-0!" },
  marigold: { button: "bg-marigold text-pine", dot: "text-pine" },
  glass: { button: "bg-pine/30 text-white backdrop-blur-xl backdrop-saturate-125 hover:bg-pine/45", dot: "text-pine" },
};

type Props = {
  children: ReactNode;
  tone?: Tone;
  /** Renders a link when given; otherwise a button. */
  href?: string;
  type?: "button" | "submit";
  onClick?: () => void;
  className?: string;
};

/**
 * Pill button: the label on the left and a white round chip with an arrow on the right.
 * The arrow is a text character, not an icon. On hover the arrow nudges up and to the right.
 */
export function ArrowButton({ children, tone = "lagoon", href, type = "button", onClick, className = "" }: Props) {
  const t = tones[tone];
  const cls = `pill group inline-flex items-center justify-between gap-4 rounded-full py-1.5 pl-6 pr-1.5 transition-colors duration-300 ${t.button} ${className}`;
  const body = (
    <>
      <span>{children}</span>
      <span
        aria-hidden
        className={`grid size-10 shrink-0 place-items-center rounded-full bg-white text-xl leading-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${t.dot}`}
      >
        ↗
      </span>
    </>
  );
  return href ? (
    <a href={href} className={cls}>
      {body}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={cls}>
      {body}
    </button>
  );
}
