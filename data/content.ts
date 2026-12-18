import { legacy } from "./site";

/* ---------- Christmas & New Year (seasonal) ----------
 * Values copied from $homeDemoDetails in index.php — the PHP code marks them
 * "Demo values for the homepage preview only", so confirm before launch. */
export const festiveTrips = [
  { id: "spiti", title: "Spiti", subtitle: "Winter expedition", image: "/images/festive/spiti.avif", duration: "7D / 6N", dates: "Dec 24, 29", from: "Delhi", price: 24990, href: legacy("spitivalley-winter-christmas&newyear.php") },
  { id: "tawang", title: "Tawang", subtitle: "With Sangti Valley", image: "/images/festive/tawang.avif", duration: "7D / 6N", dates: "Dec 20, 27", from: "Guwahati", price: 24990, href: legacy("tawang-christmas&newyear.php") },
  { id: "manali", title: "Manali", subtitle: "Snow and pine forests", image: "/images/festive/manali.webp", duration: "5D / 4N", dates: "Dec 24, 30", from: "Delhi", price: 14990, href: legacy("manali.php") },
  { id: "kerala", title: "Kerala", subtitle: "Backwaters and houseboats", image: "/images/trips/kerala-grand-circuit.jpg", duration: "5D / 4N", dates: "Dec 24, 29", from: "Kochi", price: 16990, href: legacy("kerala-chritsmas&newyear.php") },
  { id: "ooty", title: "Ooty", subtitle: "Rolling tea estates", image: "/images/trips/ooty.jpg", duration: "3D / 2N", dates: "Dec 24, 30", from: "Chennai", price: 8990, href: legacy("ooty-christmas&newyear.php") },
  { id: "meghalaya", title: "Meghalaya", subtitle: "Living root bridges", image: "/images/festive/meghalaya.avif", duration: "6D / 5N", dates: "Dec 20, 27", from: "Guwahati", price: 24990, href: legacy("meghalaya-christmas-new-year.php") },
  { id: "chikmagalur", title: "Chikmagalur", subtitle: "Peaks and coffee trails", image: "/images/festive/chikmagalur.jpg", duration: "3D / 2N", dates: "Dec 24, 29", from: "Bangalore", price: 9490, href: legacy("chikmagalur-christmas&newyear.php") },
  { id: "andaman", title: "Andaman", subtitle: "New Year on the beach", image: "/images/festive/andaman.avif", duration: "6D / 5N", dates: "Dec 24, 29", from: "Port Blair", price: 29990, href: legacy("andaman-christmas&newyear.php") },
] as const;

/* ---------- Meetups (Chennai) ---------- */
export const meetups = [
  { id: "strangers", title: "Strangers fun meetup", blurb: "Games, icebreakers, laughs and future travel buddies.", image: "/images/events/event-11.avif", city: "Chennai", slots: null },
  { id: "coffee", title: "Coffee & conversations", blurb: "Sip, chat, share stories and meet like-minded people.", image: "/images/events/event-14.avif", city: "Chennai", slots: 15 },
  { id: "movie", title: "Mystery movie night", blurb: "Watch a surprise film, then popcorn, laughs and discussions.", image: "/images/events/event-13.avif", city: "Chennai", slots: null },
  { id: "pottery", title: "Pottery workshop", blurb: "Shape, mould and make something with your hands, together.", image: "/images/events/event-12.avif", city: "Chennai", slots: null },
] as const;

/* ---------- Traveller stories (from the current homepage) ---------- */
export const stories = [
  {
    name: "Shreya",
    trip: "Andaman",
    image: "/images/people/andaman.avif",
    quote:
      "Joined the group trip with my sister, and it was the best experience we could ask for. We even explored spots that weren't on the itinerary. Don't really know how the days went so soon. No words, thank you all!",
  },
  {
    name: "Vinayak",
    trip: "Spiti Valley",
    image: "/images/people/spiti.avif",
    quote:
      "The vibe was unreal, didn't expect I'd connect like this. Best trip I have gone on: places, local food, cultures, and those kids, oh my goodness! Thank you Roamers and the trip captains.",
  },
  {
    name: "Naisha",
    trip: "Chikmagalur",
    image: "/images/people/chikmagalur.avif",
    quote:
      "I joined solo and it was my first time going on a group trip. It truly knocked my expectations. Very cool people and awesome spots. Special thanks to our trip captain Veer. Gonna miss you all, fam!",
  },
  {
    name: "Aadhya",
    trip: "Manali",
    image: "/images/people/manali.avif",
    quote:
      "Camp nights with a bunch of crazy travellers. This is a trip I'm going to remember for a long time, with lots of memories to take home. Definitely a must-go!",
  },
] as const;

/* ---------- Ways to travel ---------- */
export const tripStyles = [
  {
    id: "backpacking",
    title: "Backpacking trips",
    body: "Five to eight days across Ladakh, Meghalaya, Kerala and the Andamans, with a group from day one.",
    image: "/images/styles/backpacking.jpg",
    href: legacy("backpacking-trips"),
  },
  {
    id: "short-breaks",
    title: "Short break trips",
    body: "Two and three-day escapes to the hills and coast, timed for long weekends.",
    image: "/images/styles/short-breaks.jpg",
    href: legacy("shortbreak-trips"),
  },
  {
    id: "treks",
    title: "Treks & camps",
    body: "Kedarkantha, Valley of Flowers and Kolukkumalai, with campfire nights.",
    image: "/images/trips/kedarkantha.avif",
    href: legacy("trips"),
  },
  {
    id: "international",
    title: "International",
    body: "Sri Lanka and Thailand group departures, or a private trip anywhere.",
    image: "/images/trips/srilanka.webp",
    href: legacy("trips"),
  },
] as const;

/* ---------- How a group trip works ---------- */
export const steps = [
  { title: "Pick a departure", body: "Choose a trip and a date. Every group trip has fixed dates and a starting city." },
  { title: "Book your seat", body: "One booking covers transport, stays and the plan. Come solo, or bring your friends." },
  { title: "Meet your group", body: "Your trip captain and fellow travellers meet you at the starting point." },
  { title: "Roam together", body: "Explore with locals who know the place, then catch up again at Roamers meetups." },
] as const;

/* ---------- FAQ ---------- */
export const faqs = [
  {
    q: "Can I join a trip on my own?",
    a: "Yes. Group trips are made for people who sign up alone. You travel with the group from the first day, and a trip captain looks after everyone.",
  },
  {
    q: "What does the price include?",
    a: "One booking covers transport, stays and the trip plan. Each trip page lists exactly what's included for that departure.",
  },
  {
    q: "What does “Ex: Chennai” mean?",
    a: "It's the starting city. The trip begins and ends there, so you only need to get yourself to that city.",
  },
  {
    q: "Can I book a private trip for my friends, family or partner?",
    a: "Yes, in India or abroad, including honeymoons. Tell us where and when using the form below and we'll call you back with a plan.",
  },
  {
    q: "What happens if I need to cancel?",
    a: "The cancellation fee depends on how close to the trip you cancel: 50% of the trip cost more than 30 days before, 75% between 15 and 30 days, and 100% within 15 days.",
  },
] as const;

/* ---------- Private trips ---------- */
export const privateDestinations = [
  { name: "Bali", image: "/images/private/bali.jpg" },
  { name: "Dubai", image: "/images/private/dubai.avif" },
  { name: "Finland", image: "/images/private/finland.jpg" },
  { name: "Kenya", image: "/images/private/kenya.jpg" },
  { name: "Sri Lanka", image: "/images/private/srilanka.webp" },
] as const;

export const promises = [
  // icons are drawn inline in components/home/Promises.tsx
  {
    title: "Travel buddies, sorted",
    body: "Join solo or with friends. Either way you'll meet your new travel squad on day one.",
  },
  {
    title: "Everything included",
    body: "Transport, stays and planning in one booking. You just show up.",
  },
  {
    title: "Led by people who know",
    body: "Trip captains and local guides who know the shortcuts, the food and the stories.",
  },
  {
    title: "One-of-a-kind moments",
    body: "Local food, hidden spots and experiences picked by people who've been there.",
  },
] as const;
