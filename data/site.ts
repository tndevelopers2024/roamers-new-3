/** Pages that still live on the PHP site. Swap to relative paths as each page moves to Next.js. */
export const LEGACY_URL = "https://roamers.in";
export const legacy = (path: string) => `${LEGACY_URL}/${path.replace(/^\//, "")}`;

export const site = {
  name: "Roamers",
  tagline: "Explore the world with our social travel agency",
  description:
    "Join Roamers, a social travel agency offering solo-friendly group trips, weekend getaways, treks and meetups. Explore, connect and create unforgettable memories with like-minded travellers.",
  url: "https://roamers.in",
  phone: "+91 81221 21066",
  phoneHref: "tel:+918122121066",
  whatsapp: "https://wa.me/918122121066",
  whatsappNumber: "918122121066",
  email: "info@roamers.in",
  instagram: "https://www.instagram.com/roamers.in/",
  instagramHandle: "@roamers.in",
  offices: "Chennai & Delhi, India",
  hours: "Mon – Sat, 9 AM – 7 PM IST",
  elfsightWidgetId: "d8fb604c-d55a-470d-bf66-89a000cb227d",
  gaId: "G-0MSFD4117B",
} as const;

export const stats = [
  { value: "500+", label: "Trips completed" },
  { value: "10K+", label: "Happy travellers" },
  { value: "40+", label: "Destinations" },
  { value: "4.9★", label: "Average rating" },
  { value: "5+", label: "Years of adventure" },
] as const;

export const nav = {
  primary: [
    { label: "Upcoming trips", href: legacy("trips") },
    { label: "Backpacking trips", href: legacy("backpacking-trips") },
    { label: "Short break trips", href: legacy("shortbreak-trips") },
  ],
  secondary: [
    { label: "Community", href: "#stories" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export const footerLinks = [
  {
    heading: "Backpacking",
    links: [
      { label: "Kerala", href: legacy("kerala") },
      { label: "Leh Ladakh", href: legacy("ladakh-circuit") },
      { label: "Andaman Islands", href: legacy("andaman-group-trip") },
      { label: "Meghalaya", href: legacy("meghalaya") },
      { label: "Spiti Valley", href: legacy("spiti-chandratal") },
    ],
  },
  {
    heading: "Short breaks",
    links: [
      { label: "Ooty", href: legacy("ooty") },
      { label: "Pondicherry", href: legacy("pondicherry") },
      { label: "Kolukkumalai", href: legacy("kolukkumalai-trek") },
      { label: "Kodaikanal", href: legacy("kodaikanal1") },
      { label: "Chikmagalur", href: legacy("chikmagalur") },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "FAQs", href: "#faq" },
      { label: "Contact us", href: "#contact" },
      { label: "Cancellation policy", href: legacy("cancellation-policy") },
    ],
  },
] as const;
