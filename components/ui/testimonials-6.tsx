import Image from "next/image";
import { cn } from "@/lib/utils";
import { InfiniteSlider } from "@/components/ui/infinite-slider";

export type Testimonial = {
  quote: string;
  image: string;
  name: string;
  /** e.g. "Andaman trip" */
  role: string;
};

/**
 * Testimonials in vertically scrolling columns. One column on phones, two on
 * tablets, three on desktop. Every column cycles through all the reviews, so pass real ones only.
 */
export function TestimonialsSection({
  testimonials,
  id,
  eyebrow = "Traveller stories",
  title = "What our travellers say",
  description = "Real words from people who joined a Roamers trip.",
}: {
  testimonials: Testimonial[];
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  // Every column scrolls through all the reviews, each starting at a different one,
  // so the columns look full and stay out of step even with a small set of reviews.
  const rotate = (n: number) => [...testimonials.slice(n % testimonials.length), ...testimonials.slice(0, n % testimonials.length)];
  const columns = [
    { items: rotate(0), speed: 30, hover: 14, show: "" },
    { items: rotate(2), speed: 44, hover: 20, show: "hidden md:block" },
    { items: rotate(1), speed: 36, hover: 17, show: "hidden lg:block" },
  ];

  return (
    <section id={id} aria-labelledby={`${id ?? "testimonials"}-title`} className="relative scroll-mt-16 bg-foam py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto flex max-w-md flex-col items-center gap-4 text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={`${id ?? "testimonials"}-title`} className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1]">
            {title}
          </h2>
          <p className="desc">{description}</p>
        </div>

        <div
          className={cn(
            "mt-12 flex max-h-[36rem] justify-center gap-6 overflow-hidden",
            "[mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]",
          )}
        >
          {columns.map((col, i) => (
            <InfiniteSlider key={i} className={col.show} speed={col.speed} speedOnHover={col.hover}>
              {col.items.map((t) => (
                <TestimonialCard key={t.name} testimonial={t} />
              ))}
            </InfiniteSlider>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, className }: { testimonial: Testimonial; className?: string }) {
  const { quote, image, name, role } = testimonial;
  return (
    <figure className={cn("w-full max-w-sm rounded-3xl border-2 border-pine/10 bg-white p-7 md:w-72 lg:w-80", className)}>
      <blockquote className="desc">{quote}</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-lagoon-100">
          <Image src={image} alt={`${name}'s profile picture`} fill sizes="40px" className="object-cover" />
        </span>
        <span className="flex flex-col leading-tight">
          <cite className="font-display text-lg not-italic">{name}</cite>
          <span className="desc">{role}</span>
        </span>
      </figcaption>
    </figure>
  );
}

export default TestimonialsSection;
