import { promises } from "@/data/content";
import { Icon, type IconName } from "@/components/ui/Icon";

const pillars = [
  { label: "Solo friendly", icon: "/images/icons/solo.png" },
  { label: "Group trips", icon: "/images/icons/roadshow.png" },
  { label: "Treks & camps", icon: "/images/icons/trekcamp.png" },
  { label: "Roamers meetups", icon: "/images/icons/meetups.png" },
];

const promiseIcons: IconName[] = ["squad", "bag", "flag", "spark"];

/**
 * The hero photo ends on a strip of beach; this section carries that sand on
 * down the page, so the first scroll feels like walking out of the water.
 */
export function Shore() {
  return (
    <section aria-labelledby="shore-title" className="relative bg-white text-pine">
      {/* What Roamers does: the four pillars from the current hero, kept as-is */}
      <ul className="mx-auto grid max-w-5xl grid-cols-4 px-2 pb-10 pt-6 md:pt-10">
        {pillars.map((p) => (
          <li key={p.label} className="flex flex-col items-center gap-2 text-center md:gap-3">
            <span
              aria-hidden="true"
              className="block h-10 w-10 bg-pine md:h-14 md:w-14"
              style={{
                maskImage: `url(${p.icon})`,
                WebkitMaskImage: `url(${p.icon})`,
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
                maskPosition: "center",
                WebkitMaskPosition: "center",
              }}
            />
            <span className="text-[0.8rem] font-bold leading-tight sm:text-base md:text-lg">{p.label}</span>
          </li>
        ))}
      </ul>

      <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:pb-28">
        <div className="lg:pt-2">
          <h2
            id="shore-title"
            className="max-w-[12ch] font-display text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.03em]"
          >
            Say hi to your new travel squad.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pine/80">
            Roamers is a social travel agency. You book a seat on a group trip, and we bring the
            people, the plan and a trip captain.
          </p>
        </div>

        <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {promises.map((p, i) => (
            <li key={p.title} className="border-t-2 border-pine/15 pt-5">
              <Icon name={promiseIcons[i]} size={30} strokeWidth={1.6} className="text-pine" />
              <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 leading-relaxed text-pine/80">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
