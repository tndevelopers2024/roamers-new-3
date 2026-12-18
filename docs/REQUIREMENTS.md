# Roamers rebuild: homepage requirements

**Status:** waiting for your approval. No code has been written yet.
**Source studied:** `htdocs/roamers/index.php` (4,316 lines) plus `includes/`, `price.js`, `search.js`, `dynamic/*.json`, and the live site at roamers.in on desktop (1440px) and mobile (375px).
**Target:** the latest Next.js (App Router, TypeScript), Tailwind CSS v4 and GSAP (with ScrollTrigger). You handle the Vercel hosting.

---

## 1. Scope of phase 1

- **Homepage only**, plus the shared **header** and **footer**, since every later page reuses them.
- Every link to another page (trip pages, `trips`, `backpacking-trips`, and so on) points to `roamers.in` for now, so nothing breaks while other pages are still PHP.
- **No Bootstrap, jQuery, Owl, Swiper, anime.js or Font Awesome CDN.** Everything is rebuilt with Tailwind, GSAP and inline SVG icons.

## 2. Homepage sections, top to bottom

| # | Section | What it contains now | How it behaves now |
|---|---|---|---|
| 1 | **Preloader** | Ring of 20 dots with a plane icon | Removed on window load |
| 2 | **Header** (fixed) | Left: Upcoming Trips, Backpacking trips, Short Break trips. Centre: logo on a rotated "V" tab. Right: Community (#travelgram), Contact (#contact-roamers), Instagram, mail, phone pill `+91 8122121066` | After 30px of scroll it shrinks: padding 20→10px, logo 80→60px, the V-tab fades, a blur is added. Mobile: hamburger opens a white drop-down with staggered links |
| 3 | **Hero** | Full-bleed photo with "LET'S ROAM" built into the image (desktop and mobile AVIF). Search pill in the centre. Four icons at the bottom: Solo friendly, Group Trips, Treks & Camps, Roamers Meetups | Clicking search widens the pill and adds a dark overlay with a close button. Typing filters ~20 trips (from `search.js`) into result cards |
| 4 | **Why Roamers**: 4 frosted "liquid glass" cards on a sand background | Travel Buddies United · Everything Included, No Fuss · Led by the Pros · One-of-a-kind adventure | Static on desktop; swipes sideways on mobile |
| 5 | **Marquee strip** (blue) | ROAMERS · SOLO FRIENDLY · GROUP TRIPS · TREKS & CAMPS · … with icons, alternating solid and outlined text | Scrolls endlessly |
| 6 | **Upcoming Group Trips** | Month tabs (currently Jul–Dec). Each card: image, duration, "Ex: city", title, places, dates, "Starts ₹price", View Trip. "More Trips" button | Tabs switch months; cards slide sideways with arrows |
| 7 | **Christmas & New Year** (seasonal) | Badge, serif heading, subheading, 8 photo cards (Spiti, Tawang, Manali, Kerala, Ooty, Meghalaya, Chikmagalur, Andaman) with a "New Year" tag, duration, dates, Ex-city, price, View Trip. Maroon "Explore All…" button | Falling snow; carousel that auto-scrolls with arrows |
| 8 | **Meetups** | Beach-style banner image (desktop and mobile versions), 4 event cards: Strangers Fun Meetup, Coffee & Conversations, Mystery Movie Night, Pottery Work Shop, each with a slot badge, dates, Chennai and "Soon!" | Horizontal slider with arrows |
| 9 | **Testimonials + Travelgram** | Film-strip background. Left: 4 rotating testimonials (Shreya, Vinayak, Naisha, Aadhya) with photos. Right: an Elfsight Instagram feed with a "Follow us" button | Testimonials change every 5s and pause on hover |
| 10 | **Talk To Our Travel Experts** | Left: "Customise your trip" image (International / Domestic / Honeymoon / Private trips). Right: form with Name*, Email*, Mobile*, Destination, Message and a REQUEST CALL BACK button | See §5: today this **only opens WhatsApp** |
| 11 | **Footer** | Stats bar (500+ trips, 10K+ travellers, 40+ destinations, 4.9★, 5+ years), brand column, link columns for Backpacking, Short Breaks and Service, contact info (phone, WhatsApp, email, office, hours), copyright, payment badges | Layout changes on mobile |
| 12 | **Floating WhatsApp button** | Bottom right | Links to `wa.me/message/QYDBK5TO42TGH1` |

## 3. Design tokens, taken from the current CSS

- **Primary:** `#4EC0DB` (nav, buttons, accents), with `#4CB9D3` as a variant
- **Festive:** maroon or wine red (Christmas section and its button), warm gold accents
- **Sand:** `#DDAC81` (behind the mobile hero)
- **Fonts:** Plus Jakarta Sans (UI and body), Playfair Display (festive headings), Great Vibes and Berkshire Swash (decorative), plus Satoshi (self-hosted, in `assets/font`). I'll load them with `next/font` and trim the set to what's actually used.
- **Style:** rounded cards (~16–24px radius), soft shadows, glass blur, pill buttons

## 4. Content and data model

The data that drives the homepage is spread across **4 places today** and they don't agree:
- `$trips_db` and `$month_schedules` in `index.php` (cards and dates)
- `price.js`: prices filled in by CSS class after page load
- `search.js`: a separate trip list, with some differing details (e.g. Andaman shows 5D/4N ex Chennai here but 6D/5N ex Port Blair in `$trips_db`)
- The festive cards use hard-coded values, marked in the code as *"Demo values for the homepage preview only"*

**Proposal:** one typed source of truth in `data/` (TypeScript):
- `trips.ts`: id, title, slug/link, image, duration, ex-city, places, price, original price, category (backpacking / short-break / trek / international)
- `schedule.ts`: month → [{ tripId, dates }]
- `festive.ts`, `events.ts`, `testimonials.ts`, `site.ts` (phone, email, socials, stats)

The search, upcoming cards and festive cards all read from it, so a price is changed in one place.

## 5. Things in the current site I recommend fixing rather than copying

1. **The homepage form sends no email.** The button's WhatsApp handler cancels the form submission, so `index-contact-us-mail.php` never runs, and that handler doesn't call `save_enquiry()` either (the other 43 forms do). **Proposal:** a Next.js server action that saves to the same Google Sheet webhook, sends the team an email alert, *then* offers WhatsApp. This needs the SMTP and Sheet secrets as Vercel env vars (you add them; I won't copy them out of `config.local.php`).
2. **The SEO structured data is placeholder text** ("Example Product", "What is the return policy?", "Alex Johnson"). Replace it with real `TravelAgency` / `Organization` and `WebSite` + `SearchAction` schema.
3. **The month tabs are hard-coded to Jul–Dec with July selected.** It's December now. **Proposal:** show the current month plus the next 5, with the current month selected.
4. **Footer links that go nowhere** (`#`): Leh Ladakh, Spiti Valley, About Us, Contact Us, FAQs, Terms, Facebook, Twitter, YouTube. I need the real URLs, or they'll be hidden.
5. Meta author is "Themeland" (template leftover); canonical is `www.` but the site serves without `www`. Both to be fixed.
6. **Weight:** `assets/` is **1.3 GB**. Only the homepage images get copied, served through `next/image` (AVIF/WebP, lazy loading).
7. **Instagram:** currently a third-party Elfsight widget. Options are in Q4.

## 6. Animation plan (GSAP)

- Hero: the logo and search fade in, the four icons rise in one after another, and the background moves slightly slower than the scroll
- Header: shrinks smoothly (GSAP or CSS) when you scroll
- The section headings and cards rise in as they scroll into view (ScrollTrigger, batched)
- The marquee loops endlessly and speeds up with scroll speed
- Trip, festive and event sliders: native scroll-snap (swipeable on touch) with GSAP arrow easing. The festive row auto-scrolls and pauses on hover
- Snow: a lightweight canvas or CSS effect, only shown in December and January
- Everything stops for users who have reduced motion turned on

## 7. Non-functional

- Responsive breakpoints: 375 / 768 / 1024 / 1440
- Target Lighthouse score ≥ 90 for performance, accessibility and SEO, on mobile
- Accessible: keyboard-usable tabs and sliders, alt text, focus states, labelled form fields
- Google Analytics `G-0MSFD4117B` via `@next/third-parties`
- Metadata API for the title, description and OG image (same text as now)

## 8. Proposed folder structure

```
roamers-new/
  app/ (layout.tsx, page.tsx, actions/enquiry.ts, globals.css)
  components/ (layout/Header, Footer · home/Hero, SearchOverlay, WhyRoamers, Marquee,
               UpcomingTrips, FestiveTrips, Meetups, Testimonials, Travelgram, EnquiryForm · ui/…)
  data/ (trips.ts, schedule.ts, festive.ts, events.ts, testimonials.ts, site.ts)
  lib/ (gsap.ts, utils.ts)
  public/images/…  (only the homepage assets)
```

---

## Open questions (I need your answers)

1. **Clone or refresh?** Should it match today's look as closely as possible, or keep the same structure and content but tidy up spacing and type?
2. **Festive section:** keep it on the homepage as a seasonal block I can switch on and off with a date range? Default: yes.
3. **Form:** go with the §5.1 proposal (save to the Sheet, email the team, then offer WhatsApp), or keep it as WhatsApp only?
4. **Instagram feed:** keep the Elfsight widget, use the Instagram API (needs a token), or use a static grid of your own photos? Default: keep Elfsight.
5. **Footer `#` links:** give me the real URLs, or should I hide them?
6. **Data:** is the typed `data/` folder fine for now, or do you want trips to come from a database or CMS (your MySQL, Supabase, Sanity…) from day one?
7. **Prices and dates:** which source wins where they disagree: `price.js` / `$trips_db`, or `dynamic/database.json`?
8. **Package manager:** npm (like your other projects)? Default: npm.
