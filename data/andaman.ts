/** Content for /andaman-group-trip, carried over word for word from the live PHP page. */

export const andaman = {
  title: "Andaman Island Hopping",
  route: ["Port Blair", "Ross Island", "Havelock Island", "Neil Island"],
  duration: "6D / 5N",
  pickup: "Port Blair",
  /** Live page's price.js value is the real one; hard-coded 39,990 / 24,990 on the page were stale. */
  tripId: "andaman",
  videoId: "1211979997",
  heading: "Let's Get Lost in Paradise!",
  overview: [
    "Hey, beach lovers! Ready to swap traffic for turquoise waters? We're heading to the Andaman Islands, where every day is all about island hopping, white sand beaches, ferry rides, epic sunsets, and the kind of views that make you forget your phone (okay. maybe just for a minute) From exploring the historic Ross Island to chilling at the world-famous Radhanagar Beach and discovering the peaceful vibes of Neil Island, this trip is packed with nothing but good vibes and beach therapy.",
    "Imagine scuba diving, snorkelling, sea walks, glass-bottom boat rides, beach cafés, seafood scenes, late-night games with the squad, and making new friends who'll probably end up in your next trip too! Whether you're here for adventure or just to switch off and enjoy island life.",
    "This isn't just a vacation—it's six days of laughter, sunsets, salty hair, and memories you'll never stop talking about. Andaman... we're so ready!",
  ],
  overviewImages: [
    { src: "/images/andaman/overview-2.jpg", alt: "Travellers on an Andaman beach", w: 1500, h: 1031 },
    { src: "/images/andaman/overview-1.jpg", alt: "Turquoise water and white sand in the Andamans", w: 500, h: 400 },
  ],
} as const;

export type Day = { day: number; title: string; points: string[]; stay?: string };

export const itinerary: Day[] = [
  {
    day: 1,
    title: "Arrival at Port Blair | Cellular Jail & Light Show",
    points: [
      "Feel the thrill as you touch down in Port Blair, the lively gateway to the Andaman Islands.",
      "Meet the Roamers representative at Veer Savarkar Airport, Port Blair, who’ll guide you along.",
      "(Airport shuttle will be provided from 9:00 AM – 12:00 Noon. Kindly inform the Roamers team of your arrival time if delayed)",
      "Check into our comfy hotel, freshen up, and meet your team captains & co-travellers. Then let’s take a breezy island walk to soak in the vibe.",
      "By evening, we head to the famous Cellular Jail for the Sound & Light Show, reliving the heroic saga of India’s freedom struggle.",
      "Return to our hotel for dinner, fun icebreaker games, music, and bonding with your Roamers fam.",
    ],
    stay: "Overnight stay in Port Blair",
  },
  {
    day: 2,
    title: "Ross Island Exploration | Havelock Island & Sunset Magic",
    points: [
      "Savour a delicious breakfast and get fueled up team, our island adventure begins!",
      "Start the morning with a ferry to the marvelous Ross Island, where history meets nature.",
      "Stroll past crumbling historic colonial ruins now claimed by giant roots. Every ruin holds a rare sight!",
      "After exploring Ross Island, we'll ride back to Port Blair. Next up, we'll board the ferry to the breathtaking Havelock Island.",
      "Upon reaching Havelock Island, we'll check into our resort & relax for a while!",
      "Roamers, By eve let's head out to explore Radhanagar Beach ‘touted as Asia's Best beach’ known for its pristine white sands & crystal-clear waters.",
      "Go for a swim or stroll along the beach, discover charming & cafés, and treat yourself while enjoying the coastal ambience.",
      "Let’s capture the breathtaking sunset views and immerse ourself in the golden hour!",
      "Return to the resort & relax, and those who interested we’ll head to explore the nightlife!",
    ],
    stay: "Overnight stay in Havelock Island.",
  },
  {
    day: 3,
    title: "Elephant Beach & Kalapathar | Adventure & Serenity",
    points: [
      "Post breakfast, let's venture out to the blissful Kalapathar Beach and get ready to explore its breathtaking views and water adventures.",
      "Experience the thrill of scuba diving, snorkelling, or a sea walk. Immerse yourself in crystal-clear waters and discover a vibrant underwater world.",
      "Don't forget to say hi to our sea friend \"Nemo\" and make your under water adventure unforgettable!",
      "For those who aren't into sporty activities, take a leisurely stroll along the shoreline. Find a cozy spot on the beach and relax, you're in paradise!",
      "After that, let's make our way to the secluded Elephant Beach by speed boat transfer.",
      "where you can enjoy a glass-bottom boat ride (Complimentary from roamers) It's an absolute highlight of our journey.",
      "Return to our comfortable resort after a satisfying dinner with the team.",
    ],
    stay: "Overnight stay in Havelock Island.",
  },
  {
    day: 4,
    title: "Neil Island | Natural bridge & Laxmanpur",
    points: [
      "After our last breakfast in Havelock, we sail to Neil Island, a gem Island many travellers miss, but not us Roamers!",
      "Check into the resort & soak in the calm island vibes.",
      "Our first stop is the famous Natural Rock Formation, a stunning arch sculpted by the sea.",
      "You'll also get to see sea creatures nearby, everything here is natural and undisturbed!",
      "Later, head to Laxmanpur Beach, a peaceful beach perfect for evening walks, golden sunsets.",
      "Back at the resort, optional stargazing by the shore (stargazing at additional cost).",
      "A fun group party and delicious dinner to accompany. games, music, stories and more.",
    ],
    stay: "Overnight stay in Neil Island.",
  },
  {
    day: 5,
    title: "Bharatpur Beach & Return to Port Blair | Farewell Night",
    points: [
      "Wake up to the island breeze, savour a scrumptious breakfast, and let's set off to Bharatpur Beach.",
      "Famous for its coral views, shallow waters, and palm-lined shore, our last beach on this unforgettable journey.",
      "Chill, click those Instagram-worthy shots, or simply float away in the blue. By afternoon, we'll ferry back to Port Blair.",
      "In Port Blair, get some time to go shopping & buy souvenirs for your loved ones. In Andaman, there's plenty you can take back home!",
      "Tonight, a special Roamers surprise awaits as we celebrate our final Farewell night together!",
      "Enjoy the Farewell dinner, celebrations, music, and unforgettable memories with your Roamers family one last time!",
    ],
    stay: "Overnight stay in Port Blair.",
  },
  {
    day: 6,
    title: "Departure | Bye All & Back Home",
    points: [
      "Post breakfast, we’ll finish our journey. A return Airport group shuttle will be provided. (Inform roamers team your departure time)",
      "In just 6 days, we shared thrills, spills, and countless good times. Let's plan a reunion trip next year to continue the adventure 100% guaranteed!",
      "Goodbyes are never easy, but what a ride it has been!",
      "See you soon, Roamers. Bye Bye,,,more hugs!",
    ],
  },
];

export const inclusions = [
  "Covers all the Local Transportations including Airport Pick up & Drop off.",
  "Resorts or Hotels on Twin share basis. Solo travellers can share with a person of same gender travellers.",
  "5 Breakfast & 2 Dinner (Including Farewell Dinner).",
  "Experienced Team Leaders who are super friendly & knowledgeable.",
  "Entry fees for the Spots, Local Tax and Port charges. No hidden charges.",
  "A-Z Trip assistance from our Travel Experts.",
];

export const exclusions = [
  "Flights to Port Blair & Return. You can book flights personally by yourself or through our services separately.",
  "Personal expenses like shopping and for optional activities such as Scuba diving, Bike rental etc.",
  "Any other costing involved due to natural calamity or any other forced circumstances which are out of our control.",
  "GST (5%) is applicable extra.",
  "Anything which is not mentioned in inclusions.",
];

export const andamanFaqs = [
  {
    q: "Can I Join solo?",
    a: "Absolutely! Whether you're joining solo, with friends, or as a couple, these group trips are designed to accommodate all types of travelers. Join us for budget-friendly adventures and check off more items from your bucket list!",
  },
  {
    q: "How about safety for female travelers?",
    a: "Yes, female solo travelers can confidently join our group trips. We prioritize their safety by ensuring a secure environment with trusted trip captains, verified hosts, and reliable transport vendors. Your safety is our top priority; any concerns during the trip will be promptly addressed by our team. So relax and make the most of your journey!",
  },
  { q: "What is the age requirement to Join?", a: "The trips are for 18-39 year olds." },
  {
    q: "How do I confirm my bookings?",
    a: "Send the payment screenshot to info@roamers.in and you'll get the confirmation email within 24 hours.",
  },
  {
    q: "How do I trust Roamers?",
    a: "You can absolutely trust us! We've nailed over 500 awesome trips. Check out the great reviews, speak to our travel consultants, and check the website for further details. Our offices are in Chennai and Delhi – we're all about being upfront and reliable all the way… Feel free to connect.",
  },
] as const;

export const rewind = [
  { src: "/images/andaman/bharatpur-beach-neil-island.jpg", caption: "Bharatpur Beach", alt: "Bharatpur Beach, Neil Island", w: 700, h: 410 },
  { src: "/images/andaman/cellular-jail-in-andaman-reviews.jpg", caption: "Cellular Jail", alt: "Cellular Jail, Port Blair", w: 750, h: 420 },
  { src: "/images/andaman/beach.jpg", caption: "Radhanagar sunset", alt: "Palm-lined Andaman beach", w: 1500, h: 996 },
  { src: "/images/andaman/andaman-markets.jpg", caption: "Port Blair market", alt: "Market in Port Blair", w: 854, h: 570 },
  { src: "/images/andaman/port-blair-group.jpg", caption: "Roamers squad", alt: "A Roamers group in Port Blair", w: 1600, h: 1600 },
  { src: "/images/andaman/tribal.jpg", caption: "Island culture", alt: "Andaman cultural display", w: 500, h: 334 },
  { src: "/images/andaman/group-fun.jpg", caption: "Farewell night", alt: "Roamers travellers having fun", w: 900, h: 600 },
] as const;

/* TEMPORARY Unsplash stock photos for the gallery, not photos of Andaman or of Roamers trips.
   Replace with real trip photos before the site goes live. */
export const stockFrames = [
  { src: "https://images.unsplash.com/photo-1688541197205-02bd8c71074d?w=1000&q=75&auto=format&fit=crop", caption: "Island cove", alt: "A beach cove ringed by forest, seen from above" },
  { src: "https://images.unsplash.com/photo-1529692776239-19cbd1334490?w=1000&q=75&auto=format&fit=crop", caption: "White sand", alt: "A white sand beach lined with palms" },
  { src: "https://images.unsplash.com/photo-1582967788606-a171c1080cb0?w=1000&q=75&auto=format&fit=crop", caption: "Coral reef", alt: "Small orange fish around a coral reef" },
  { src: "https://images.unsplash.com/photo-1517627043994-b991abb62fc8?w=1000&q=75&auto=format&fit=crop", caption: "Scuba dive", alt: "Two scuba divers in clear blue water" },
  { src: "https://images.unsplash.com/photo-1576436445430-43d6d7c9aea5?w=1000&q=75&auto=format&fit=crop", caption: "Reef life", alt: "Yellow fish swimming over corals" },
  { src: "https://images.unsplash.com/photo-1732264866980-44e5a1719d40?w=1000&q=75&auto=format&fit=crop", caption: "Boat ride", alt: "A small boat on calm blue water" },
  { src: "https://images.unsplash.com/photo-1610045058619-8c37e8913c55?w=1000&q=75&auto=format&fit=crop", caption: "Island sunset", alt: "A palm tree over the sea at sunset" },
];

/** Other trips shown under "Similar trips" (ids from data/trips.ts). */
export const popularTripIds = ["ooty", "varkala", "wayanad", "spiti", "pondi", "munnar", "chikmagalur", "kodaikanal"];
