import { faqs } from "@/data/content";
import { legacy, site } from "@/data/site";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-foam py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2
            id="faq-title"
            className="max-w-[12ch] font-display text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[0.98] tracking-[-0.03em]"
          >
            Questions before you book
          </h2>
          <p className="mt-5 max-w-sm text-lg text-pine/75">
            Something else on your mind? Our team replies on WhatsApp, Monday to Saturday.
          </p>
          <a
            href={site.whatsapp}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-pine px-6 py-3.5 font-bold text-white transition-transform hover:-translate-y-0.5"
          >
            <WhatsAppGlyph size={20} />
            Ask on WhatsApp
          </a>
        </div>

        <div className="divide-y-2 divide-pine/10 border-y-2 border-pine/10">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg py-5 font-display text-xl font-semibold tracking-tight md:text-2xl">
                {f.q}
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-pine transition-transform duration-300 group-open:rotate-45">
                  <Icon name="plus" size={20} strokeWidth={2} />
                </span>
              </summary>
              <p className="max-w-2xl pb-6 pr-14 text-lg leading-relaxed text-pine/75">
                {f.a}
                {f.q.includes("cancel") && (
                  <>
                    {" "}
                    <a href={legacy("cancellation-policy")} className="font-semibold text-lagoon-700 underline underline-offset-4">
                      Read the full cancellation policy
                    </a>
                    .
                  </>
                )}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
