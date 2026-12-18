import Image from "next/image";
import { site } from "@/data/site";
import { Icon } from "@/components/ui/Icon";

const posts = [
  { src: "/images/trips/meghalaya.avif", alt: "Waterfalls in Meghalaya" },
  { src: "/images/trips/ladakh.avif", alt: "Mountain pass in Ladakh" },
  { src: "/images/trips/andaman.jpg", alt: "Turquoise waters in Andaman" },
  { src: "/images/trips/kerala-grand-circuit.jpg", alt: "Backwaters in Kerala" },
  { src: "/images/trips/kedarkantha.avif", alt: "Snowy trek in Kedarkantha" },
  { src: "/images/trips/chikmagalur.avif", alt: "Misty hills in Chikmagalur" },
];

export function Travelgram() {
  return (
    <section aria-labelledby="travelgram-title" className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="travelgram-title"
              className="font-display text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-none tracking-[-0.03em]"
            >
              Our travelgram
            </h2>
            <p className="mt-3 text-lg text-pine/75">Fresh from the road, posted by the people on the trips.</p>
          </div>
          <a
            href={site.instagram}
            className="inline-flex items-center gap-2 self-start rounded-full bg-pine px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5 sm:self-auto"
          >
            <Icon name="instagram" size={18} />
            Follow {site.instagramHandle}
          </a>
        </div>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {posts.map((post) => (
            <li key={post.src}>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-2xl bg-foam"
              >
                <Image
                  src={post.src}
                  alt={post.alt}
                  fill
                  sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-pine/0 text-white opacity-0 transition-all duration-300 group-hover:bg-pine/35 group-hover:opacity-100">
                  <Icon name="instagram" size={24} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
