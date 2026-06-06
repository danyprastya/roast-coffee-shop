import type {
  NavLink,
  HeroContent,
  AboutContent,
  MenuContent,
  WhyUsContent,
  TestimonialsContent,
  VisitUsContent,
  FooterContent,
  BusinessInfo,
} from "@/types";

export const BUSINESS: BusinessInfo = {
  name: "Roast & Co.",
  tagline: "Every cup tells a story",
  location: "312 South Congress Ave, Austin, TX 78704",
  phone: "(512) 448-2291",
  email: "hello@roastandco.com",
};

export const NAV_LINKS: NavLink[] = [
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Why Us", href: "#why-us" },
  { label: "Visit Us", href: "#visit-us" },
];

export const HERO: HeroContent = {
  headline: "Every Cup Tells a Story",
  subheadline:
    "Specialty coffee, ethically sourced, roasted in-house. Visit us in the heart of South Congress.",
  ctaPrimary: "Explore Our Menu",
  ctaSecondary: "Find Us",
  stats: ["Est. 2015", "12 Single-Origin Beans", "2 Austin Locations"],
  imageUrl:
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
  imageAlt:
    "A beautifully crafted latte with intricate foam art in a ceramic cup",
  rating: "★ 4.9 on Google",
};

export const ABOUT: AboutContent = {
  headline: "More Than Coffee. A Community.",
  paragraphs: [
    "When Marcus Delgado left his corporate finance career in 2015, his friends thought he'd lost his mind. But Marcus had spent years traveling through Colombia, Ethiopia, and Guatemala — not for spreadsheets, but for coffee farms. He saw how every bean carried the fingerprint of its terroir, its farmer, its roast. He wanted Austin to taste that story.",
    "A decade later, Roast & Co. has become a South Congress institution. We roast every bean in-house at our Congress Ave flagship, sourcing directly from smallholder farms we've visited personally. Our baristas train for over 200 hours before they pull their first shot. It's obsessive, sure — but you can taste the difference in every cup.",
  ],
  stats: [
    { label: "Est.", value: "2015" },
    { label: "Single-Origin Beans", value: "12" },
    { label: "Austin Locations", value: "2" },
  ],
  badge: "Certified B-Corp Sourcing",
  imageUrl:
    "https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=800&q=80",
  imageAlt: "Interior of Roast & Co. coffee shop with warm lighting and exposed brick walls",
};

export const MENU: MenuContent = {
  headline: "What We're Brewing",
  items: [
    {
      name: "Cortado",
      description:
        "Equal parts espresso and velvety steamed milk. Bold, balanced, and meant to be savored slowly.",
      price: "$5.00",
      category: "Espresso",
      imageUrl:
        "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800&q=80",
    },
    {
      name: "Single-Origin Pour Over",
      description:
        "Rotating seasonal beans, hand-poured to order. Currently featuring a washed Ethiopian Yirgacheffe with notes of bergamot and stone fruit.",
      price: "$6.50",
      category: "Pour Over",
      imageUrl:
        "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80",
    },
    {
      name: "Oat Milk Latte",
      description:
        "Our house espresso blend pulled long, topped with Oatly barista-edition foam. Creamy, nutty, and completely plant-based.",
      price: "$6.00",
      category: "Espresso",
      imageUrl:
        "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&q=80",
    },
    {
      name: "Matcha Ceremonial",
      description:
        "Premium grade Uji matcha whisked with your choice of milk. Earthy, vibrant, and naturally energizing without the crash.",
      price: "$7.00",
      category: "Tea",
      imageUrl:
        "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&q=80",
    },
    {
      name: "Cold Brew Flight",
      description:
        "Three 4oz tasters of our rotating cold brew lineup — classic, nitro, and seasonal infusion. A guided tour of cold coffee.",
      price: "$7.50",
      category: "Espresso",
      imageUrl:
        "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=800&q=80",
    },
    {
      name: "Cardamom Morning Bun",
      description:
        "Buttery, flaky pastry laced with freshly ground cardamom and finished with a citrus glaze. Baked fresh every morning.",
      price: "$4.50",
      category: "Pastry",
      imageUrl:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&q=80",
    },
  ],
  ctaText: "View Full Menu",
};

export const WHY_US: WhyUsContent = {
  headline: "Why Roast & Co.",
  features: [
    {
      icon: "Leaf",
      title: "Ethically Sourced Beans",
      description:
        "We buy direct from smallholder farms in Colombia, Ethiopia, Guatemala, and Kenya. Every purchase funds fair wages and sustainable farming practices — because great coffee starts with great relationships.",
    },
    {
      icon: "Flame",
      title: "In-House Roasting",
      description:
        "Our Probat roaster lives right in our Congress Ave shop. We roast in small batches three times a week, so your beans are never more than days from the drum. Freshness you can actually taste.",
    },
    {
      icon: "Laptop",
      title: "Cozy Workspace",
      description:
        "Fast wifi, plenty of outlets, and a strict no-meeting-audio policy. Whether you're deep in code or finishing a thesis, Roast & Co. is your second office — with better coffee.",
    },
    {
      icon: "Sparkles",
      title: "Seasonal Specials",
      description:
        "Every quarter we launch a limited collection inspired by the season. Think lavender honey lattes in spring, spiced horchata cold brew in fall. Follow us on Instagram so you never miss a drop.",
    },
  ],
};

export const TESTIMONIALS: TestimonialsContent = {
  headline: "What Austin is Saying",
  testimonials: [
    {
      name: "Maya Thornton",
      initials: "MT",
      label: "Verified Google Review",
      rating: 5,
      quote:
        "I've been coming here every Saturday morning for three years and the pour over has never once been anything less than perfect. The baristas actually remember my name and my order. It's not a coffee shop — it's my happy place.",
    },
    {
      name: "Derek Callahan",
      initials: "DC",
      label: "Verified Google Review",
      rating: 5,
      quote:
        "I work remotely and I've turned Roast & Co. into my unofficial office. The wifi is rock solid, the music is never too loud, and the cold brew flight is genuinely the best thing I've discovered in Austin. Highly recommend the nitro.",
    },
    {
      name: "Priya Nair",
      initials: "PN",
      label: "Verified Google Review",
      rating: 5,
      quote:
        "Brought my parents here from Mumbai and they were blown away by the cardamom morning bun — said it reminded them of home. Marcus came out to chat with us about sourcing chai spices. That personal touch is everything.",
    },
  ],
};

export const VISIT_US: VisitUsContent = {
  headline: "Come Say Hello",
  address: "312 South Congress Ave, Austin, TX 78704",
  phone: "(512) 448-2291",
  email: "hello@roastandco.com",
  hours: [
    { day: "Monday – Friday", time: "7:00 AM – 8:00 PM" },
    { day: "Saturday – Sunday", time: "8:00 AM – 6:00 PM" },
  ],
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=312+South+Congress+Ave+Austin+TX+78704",
  ctaText: "Get Directions",
};

export const FOOTER: FooterContent = {
  brand: "Roast & Co.",
  tagline: "Every cup tells a story",
  quickLinks: [
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Why Us", href: "#why-us" },
    { label: "Visit Us", href: "#visit-us" },
  ],
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com/roastandco" },
    { platform: "Facebook", url: "https://facebook.com/roastandco" },
    { platform: "Twitter", url: "https://twitter.com/roastandco" },
  ],
  copyright: `© ${new Date().getFullYear()} Roast & Co. All rights reserved.`,
  builtWith: "Built with care in Austin, TX",
};
