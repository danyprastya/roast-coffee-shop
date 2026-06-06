export interface NavLink {
  label: string;
  href: string;
}

export interface HeroContent {
  headline: string;
  subheadline: string;
  ctaPrimary: string;
  ctaSecondary: string;
  stats: string[];
  imageUrl: string;
  imageAlt: string;
  rating: string;
}

export interface AboutContent {
  headline: string;
  paragraphs: string[];
  stats: { label: string; value: string }[];
  badge: string;
  imageUrl: string;
  imageAlt: string;
}

export interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: string;
  imageUrl: string;
}

export interface MenuContent {
  headline: string;
  items: MenuItem[];
  ctaText: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface WhyUsContent {
  headline: string;
  features: Feature[];
}

export interface Testimonial {
  name: string;
  initials: string;
  label: string;
  rating: number;
  quote: string;
}

export interface TestimonialsContent {
  headline: string;
  testimonials: Testimonial[];
}

export interface VisitUsContent {
  headline: string;
  address: string;
  phone: string;
  email: string;
  hours: { day: string; time: string }[];
  directionsUrl: string;
  ctaText: string;
}

export interface FooterContent {
  brand: string;
  tagline: string;
  quickLinks: NavLink[];
  socialLinks: { platform: string; url: string }[];
  copyright: string;
  builtWith: string;
}

export interface BusinessInfo {
  name: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
}
