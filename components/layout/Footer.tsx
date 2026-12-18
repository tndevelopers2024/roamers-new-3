import Image from "next/image";
import { footerLinks, site, stats } from "@/data/site";
import { Icon, WhatsAppGlyph } from "@/components/ui/Icon";

export function Footer({ year }: { year: number }) {
  return (
    <footer className="bg-pine text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-y-8 border-b border-white/10 py-14 sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col">
              <dt className="order-2 mt-1 text-sm text-white/65">{s.label}</dt>
              <dd className="font-display text-4xl font-bold tracking-tight md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="grid gap-12 py-14 lg:grid-cols-[1.3fr_repeat(3,0.7fr)_1.1fr]">
          <div>
            <Image
              src="/images/brand/logo-pin.png"
              alt="Roamers"
              width={311}
              height={413}
              className="h-auto w-16"
            />
            <p className="mt-5 max-w-xs leading-relaxed text-white/75">
              Looking for a travel experience beyond the usual tourist spots? Join Roamers, the travel
              community that brings strangers together on the road.
            </p>
            <a
              href={site.instagram}
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-semibold transition-colors hover:bg-white hover:text-pine"
            >
              <Icon name="instagram" size={18} />
              {site.instagramHandle}
            </a>
          </div>

          {footerLinks.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <h2 className="font-display text-lg font-semibold">{col.heading}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className="text-white/70 transition-colors hover:text-lagoon">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="font-display text-lg font-semibold">Get in touch</h2>
            <ul className="mt-4 space-y-4">
              <li>
                <a href={site.phoneHref} className="flex items-start gap-3 hover:text-lagoon">
                  <Icon name="phone" size={18} className="mt-0.5 shrink-0 text-lagoon" />
                  <span>{site.phone}</span>
                </a>
              </li>
              <li>
                <a href={site.whatsapp} className="flex items-start gap-3 hover:text-lagoon">
                  <WhatsAppGlyph size={18} className="mt-0.5 shrink-0 text-lagoon" />
                  <span>WhatsApp us</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-start gap-3 hover:text-lagoon">
                  <Icon name="mail" size={18} className="mt-0.5 shrink-0 text-lagoon" />
                  <span>{site.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="pin" size={18} className="mt-0.5 shrink-0 text-lagoon" />
                <span className="text-white/80">{site.offices}</span>
              </li>
              <li className="flex items-start gap-3">
                <Icon name="clock" size={18} className="mt-0.5 shrink-0 text-lagoon" />
                <span className="text-white/80">{site.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <p className="border-t border-white/10 py-6 text-sm text-white/55">
          © {year} Roamers Travel Community. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
