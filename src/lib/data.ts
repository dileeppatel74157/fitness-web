import {
  Dumbbell,
  HeartPulse,
  Salad,
  UserRound,
  Activity,
  Users,
  type LucideIcon,
} from "lucide-react";

/* Unsplash images use query params for optimized delivery. All dark/editorial fitness. */
const U = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const brand = {
  name: "AURUM",
  tagline: "Athletics",
  whatsapp: "https://wa.me/1234567890", // Replace with your actual WhatsApp number (country code + number, no spaces or +)
  instagram: "https://instagram.com",
  email: "concierge@aurum.fit",
  phone: "+1 (555) 123-4567",
  address: "1 Meridian Tower, 88 Park Avenue, New York",
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Coaches", href: "#coaches" },
  { label: "Facilities", href: "#facilities" },
  { label: "Membership", href: "#membership" },
  { label: "Contact", href: "#contact" },
];

export const heroImage = U("photo-1534438327276-14e5300c3a48", 2000);

export const stats = [
  { value: 15, suffix: "+", label: "Years of mastery" },
  { value: 5000, suffix: "+", label: "Members worldwide" },
  { value: 80, suffix: "+", label: "Elite coaches" },
  { value: 24, suffix: "/7", label: "Private access" },
];

export const aboutImage = U("photo-1571902943202-507ec2618e8f", 1400);
export const aboutImageSecondary = U("photo-1558611848-73f7eb4001a1", 900);

export type Feature = { icon: LucideIcon; title: string; copy: string };
export const features: Feature[] = [
  {
    icon: Dumbbell,
    title: "Strength",
    copy: "Periodised programming on Technogym Biocircuit, engineered around your physiology.",
  },
  {
    icon: HeartPulse,
    title: "Recovery",
    copy: "Cryotherapy, infrared sauna, and contrast hydrotherapy to rebuild you overnight.",
  },
  {
    icon: Salad,
    title: "Nutrition",
    copy: "Bespoke fuelling plans authored by sports dietitians and a private chef.",
  },
  {
    icon: UserRound,
    title: "Private Coaching",
    copy: "One athlete, one coach, zero compromise. Sessions by appointment only.",
  },
  {
    icon: Activity,
    title: "Smart Tracking",
    copy: "Biometric dashboards sync force plates, HRV, and sleep into one signal.",
  },
  {
    icon: Users,
    title: "Elite Community",
    copy: "A members' circle of founders, athletes, and creatives who demand more.",
  },
];

export type Program = { name: string; tag: string; image: string };
export const programs: Program[] = [
  { name: "Strength", tag: "Force & power", image: U("photo-1581009146145-b5ef050c2e1e") },
  { name: "Bodybuilding", tag: "Hypertrophy", image: U("photo-1532384748853-8f54a8f476e2") },
  { name: "CrossFit", tag: "Conditioning", image: U("photo-1534438327276-14e5300c3a48") },
  { name: "HIIT", tag: "Metabolic", image: U("photo-1518611012118-696072aa579a") },
  { name: "Functional", tag: "Movement", image: U("photo-1517836357463-d25dfeac3438") },
  { name: "Athletic Performance", tag: "Sport science", image: U("photo-1526506118085-60ce8714f8c5") },
  { name: "Yoga", tag: "Mobility", image: U("photo-1544367567-0f2fcb009e0b") },
  { name: "Pilates", tag: "Control", image: U("photo-1518310383802-640c2de311b2") },
];

export type Coach = {
  name: string;
  role: string;
  exp: string;
  image: string;
};
export const coaches: Coach[] = [
  {
    name: "Marcus Vale",
    role: "Head of Strength",
    exp: "Ex-Olympic S&C · 18 yrs",
    image: U("photo-1567013127542-490d757e51fc", 1000),
  },
  {
    name: "Elena Cross",
    role: "Performance Director",
    exp: "Sport scientist · 12 yrs",
    image: U("photo-1594381898411-846e7d193883", 1000),
  },
  {
    name: "Dario Knox",
    role: "Hypertrophy Coach",
    exp: "IFBB prep · 14 yrs",
    image: U("photo-1583454110551-21f2fa2afe61", 1000),
  },
  {
    name: "Sofia Reyes",
    role: "Mobility & Recovery",
    exp: "Physio · 10 yrs",
    image: U("photo-1518310383802-640c2de311b2", 1000),
  },
];

export type Tier = {
  name: string;
  price: string;
  cadence: string;
  blurb: string;
  perks: string[];
  featured?: boolean;
};
export const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$220",
    cadence: "/ month",
    blurb: "Full-floor access for the self-driven.",
    perks: [
      "24/7 club access",
      "Technogym floor & studios",
      "2 recovery sessions / month",
      "Member app & biometrics",
    ],
  },
  {
    name: "Elite",
    price: "$480",
    cadence: "/ month",
    blurb: "Coaching, recovery, and concierge.",
    perks: [
      "Everything in Starter",
      "4 private coaching sessions",
      "Unlimited recovery suite",
      "Quarterly performance lab",
      "Nutrition programming",
    ],
    featured: true,
  },
  {
    name: "VIP",
    price: "$1,250",
    cadence: "/ month",
    blurb: "A private team built around you.",
    perks: [
      "Everything in Elite",
      "Dedicated coach & physio",
      "Private training suite",
      "24/7 concierge & chef",
      "Guest privileges",
    ],
  },
];

export type Facility = { name: string; image: string; span?: string };
export const facilities: Facility[] = [
  { name: "Recovery Pool", image: U("photo-1576013551627-0cc20b96c2a7"), span: "md:col-span-2 md:row-span-2" },
  { name: "Infrared Sauna", image: U("photo-1571902943202-507ec2618e8f") },
  { name: "Spa & Hydrotherapy", image: U("photo-1540555700478-4be289fbecef") },
  { name: "Private Training Room", image: U("photo-1558611848-73f7eb4001a1") },
  { name: "Members' Café", image: U("photo-1559925393-8be0ec4767c8") },
  { name: "Locker Suites", image: U("photo-1604754742629-3e5728249d73"), span: "md:col-span-2" },
  { name: "Stretch Zone", image: U("photo-1599058917212-d750089bc07e") },
];

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  image: string;
};
export const testimonials: Testimonial[] = [
  {
    quote:
      "I have trained in clubs across four continents. Aurum is the only one that feels engineered for outcomes, not optics.",
    name: "Julian Hart",
    title: "Founder & CEO, Northwind",
    image: U("photo-1500648767791-00dcc994a43e", 600),
  },
  {
    quote:
      "The recovery suite alone changed my season. My coaches read my data better than I read myself.",
    name: "Amara Diallo",
    title: "Professional sprinter",
    image: U("photo-1573497019940-1c28c88b4f3e", 600),
  },
  {
    quote:
      "Quiet, precise, and relentlessly private. It is the only hour of my day that is entirely mine.",
    name: "Victor Lindqvist",
    title: "Managing Partner, Atlas Capital",
    image: U("photo-1519085360753-af0119f7cbe7", 600),
  },
];

export const transformation = {
  before: U("photo-1571019613454-1cb2f99b2d8b", 1000),
  after: U("photo-1583454110551-21f2fa2afe61", 1000),
};

export const galleryImages = [
  U("photo-1534438327276-14e5300c3a48", 800),
  U("photo-1517963879433-6ad2b056d712", 800),
  U("photo-1546483875-ad9014c88eba", 800),
  U("photo-1605296867304-46d5465a13f1", 800),
  U("photo-1599058917212-d750089bc07e", 800),
  U("photo-1581009146145-b5ef050c2e1e", 800),
  U("photo-1526506118085-60ce8714f8c5", 800),
  U("photo-1540497077202-7c8a3999166f", 800),
  U("photo-1544367567-0f2fcb009e0b", 800),
];

export const appImage = U("photo-1512941937669-90a1b58e7e9c", 1000);

export type Post = { title: string; category: string; date: string; image: string };
export const posts: Post[] = [
  {
    title: "The architecture of a perfect deadlift",
    category: "Performance",
    date: "Jun 2026",
    image: U("photo-1581009146145-b5ef050c2e1e", 900),
  },
  {
    title: "Why elite athletes sleep like it's their job",
    category: "Recovery",
    date: "May 2026",
    image: U("photo-1540555700478-4be289fbecef", 900),
  },
  {
    title: "Protein timing, decoded by the science",
    category: "Nutrition",
    date: "May 2026",
    image: U("photo-1490645935967-10de6ba17061", 900),
  },
];

export type Faq = { q: string; a: string };
export const faqs: Faq[] = [
  {
    q: "Is membership invitation-only?",
    a: "Membership is curated. We hold a short discovery conversation to ensure the club is the right fit before extending an invitation.",
  },
  {
    q: "What are the opening hours?",
    a: "The club is open 24/7 to members. Concierge, coaching, and the recovery suite operate from 5:00 to 23:00 daily.",
  },
  {
    q: "Can I bring guests?",
    a: "Elite and VIP members receive guest privileges. Guests must be accompanied and registered with the concierge in advance.",
  },
  {
    q: "Do you offer remote coaching?",
    a: "Yes. Your biometric dashboard and programming sync to the Aurum app, so your coach stays with you anywhere in the world.",
  },
  {
    q: "How do I cancel or pause?",
    a: "Memberships can be paused for up to three months per year. There are no long-term contracts — only a 30-day notice.",
  },
];

export const ctaImage = U("photo-1517963879433-6ad2b056d712", 2000);
