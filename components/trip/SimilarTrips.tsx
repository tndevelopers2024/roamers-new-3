"use client";

import ReadingMorphCard from "@/components/ui/reading-morph-card";
import { formatPrice, type Trip } from "@/data/trips";

/**
 * Similar trips as separate morphing cards: dark full-photo card at rest, turning light
 * on hover, focus or tap, with the photo inset above the trip details.
 * Earlier versions are kept as SimilarTrips.strips.tsx.bak (expanding strips) and
 * SimilarTrips.inrow.tsx.bak (morph card inside the strips).
 */
export function SimilarTrips({ trips }: { trips: (Trip & { photos: string[] })[] }) {
  return (
    <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {trips.map((t) => (
        /* shorter on phones only, so the whole card clears the header and bottom bars */
        <li key={t.id} className="flex justify-center [--card-h:clamp(30rem,calc(100svh-17rem),36rem)] sm:[--card-h:36rem] lg:[--card-h:calc(min(18.0625rem,(100vw-7.75rem)/4)*14/9)]">
          <ReadingMorphCard
            title={t.title}
            author={t.places}
            stats={[
              { value: t.duration, label: "Duration" },
              { value: t.from.split(/[/,]/)[0].trim(), label: "Starts from" },
              { value: formatPrice(t.price), label: "Starts at" },
            ]}
            scenes={t.photos.map((src, i) => ({ src, alt: `${t.title}, photo ${i + 1}` }))}
            resumeLabel="View trip"
            buttonOnOpen // the button shows only on the opened card
            onResume={() => {}}
            width="100%"
            height="var(--card-h)"
          />
        </li>
      ))}
    </ul>
  );
}
