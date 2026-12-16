/**
 * Central brand configuration for Aurelis Event Studio.
 * Keep secrets out of this file; anything imported into client components is public.
 */

export interface SiteConfig {
  readonly name: string;
  readonly shortName: string;
  readonly founder: string;
  readonly founderRole: string;
  readonly tagline: string;
  readonly location: string;
  readonly email: string;
  readonly phoneDisplay: string;
  readonly phoneHref: string;
  readonly whatsappNumber: string;
  readonly instagramUrl: string;
  readonly url: string;
  readonly description: string;
}

export interface ServiceOffering {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly category: string;
  readonly slug: string;
}

export interface ServiceTier {
  readonly code: string;
  readonly name: string;
  readonly subtitle: string;
  readonly summary: string;
  readonly deliverables: readonly string[];
}

export interface ConceptDirection {
  readonly number: string;
  readonly title: string;
  readonly type: string;
  readonly paletteNote: string;
  readonly image: string;
  readonly alt: string;
  readonly tone: "champagne" | "obsidian" | "bronze";
}

export interface ApproachPrinciple {
  readonly number: string;
  readonly title: string;
  readonly body: string;
}

export const siteConfig: SiteConfig = {
  name: "Aurelis Event Studio",
  shortName: "Aurelis",
  founder: "Kaarunik Ramteke",
  founderRole: "Founder & Creative Director",
  tagline: "Bespoke Celebrations · Considered Corporate Experiences · Pune",
  location: "Pune, Maharashtra, India",
  email: "kaarunikramteke@gmail.com",
  phoneDisplay: "+91 7757946783",
  phoneHref: "tel:+917757946783",
  whatsappNumber: "917757946783",
  instagramUrl: "https://www.instagram.com/aurelis.eventstudio",
  url: "https://aurelis.in",
  description:
    "Aurelis Event Studio, founded by Kaarunik Ramteke, orchestrates bespoke celebrations, corporate gatherings, grand openings, and private experiences in Pune.",
};

export const services: readonly ServiceOffering[] = [
  {
    number: "01",
    title: "Birthdays",
    description:
      "Intimate milestone dinners and celebratory evenings shaped with distinctive spatial mood and seamless pacing.",
    category: "Private Milestones",
    slug: "birthdays",
  },
  {
    number: "02",
    title: "Engagements",
    description:
      "Refined ringside ceremonies and celebratory receptions crafted around personal stories and architectural florals.",
    category: "Celebrations",
    slug: "engagements",
  },
  {
    number: "03",
    title: "Ceremonies",
    description:
      "Traditional and contemporary rituals orchestrated with cultural sensitivity, calm logistics, and visual poise.",
    category: "Sacred & Cultural",
    slug: "ceremonies",
  },
  {
    number: "04",
    title: "Corporate Events",
    description:
      "Executive summits, leadership offsites, and annual galas structured for clarity, hospitality, and brand alignment.",
    category: "Business & Leadership",
    slug: "corporate-events",
  },
  {
    number: "05",
    title: "Grand Openings",
    description:
      "Flagship launches, ribbon-cutting experiences, and press previews staged to command immediate presence.",
    category: "Launches & Retail",
    slug: "grand-openings",
  },
  {
    number: "06",
    title: "Fine Gatherings",
    description:
      "Curated salons, private tastings, and bespoke social soirées designed for unhurried conversation and warmth.",
    category: "Curated Hospitality",
    slug: "fine-gatherings",
  },
];

export const serviceTiers: readonly ServiceTier[] = [
  {
    code: "Tier 01",
    name: "Curated Styling",
    subtitle: "Visual Direction & Spatial Design",
    summary:
      "Ideal when your venue and core logistics are in place and you need an editorial aesthetic world.",
    deliverables: [
      "Concept board, palette & material direction",
      "Tablescape, floral & lighting styling",
      "Setup supervision on event day",
    ],
  },
  {
    code: "Tier 02",
    name: "Signature Planning",
    subtitle: "Design + Structured Coordination",
    summary:
      "Comprehensive planning, vendor alignment, and guest-flow orchestration from initial brief to wrap-up.",
    deliverables: [
      "Everything in Curated Styling",
      "Vendor curation, budgeting & run-of-show",
      "Dedicated on-site direction team",
    ],
  },
  {
    code: "Tier 03",
    name: "Bespoke Production",
    subtitle: "End-to-End Turnkey Studio",
    summary:
      "Full-scale creative direction, custom fabrication, technical production, and white-glove hospitality.",
    deliverables: [
      "Everything in Signature Planning",
      "Custom staging, AV & architectural lighting",
      "Multi-day guest & VIP concierge management",
    ],
  },
];

// Illustrative concept directions showcasing creative range, not completed client commissions.
export const concepts: readonly ConceptDirection[] = [
  {
    number: "Concept 01",
    title: "The Ivory Garden",
    type: "Engagement & ceremony concept",
    paletteNote: "Alabaster florals · Brushed bronze · Candlelight",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    alt: "Intimate engagement reception styled with warm candlelit florals and refined table settings",
    tone: "champagne",
  },
  {
    number: "Concept 02",
    title: "Form / Function",
    type: "Corporate gathering & launch concept",
    paletteNote: "Obsidian slate · Architectural uplighting",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85",
    alt: "Architectural corporate event hall with composed seating and warm stage illumination",
    tone: "obsidian",
  },
  {
    number: "Concept 03",
    title: "Afterglow",
    type: "Grand opening & evening soirée concept",
    paletteNote: "Amber wash · Deep umber · Acoustic warmth",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
    alt: "Evening grand opening atmosphere with warm golden stage lighting and guests",
    tone: "bronze",
  },
];

export const principles: readonly ApproachPrinciple[] = [
  {
    number: "01",
    title: "Listen with intention",
    body: "Every project begins with a direct conversation around the people, purpose, and emotional tone of the occasion.",
  },
  {
    number: "02",
    title: "Design the experience",
    body: "We establish a cohesive aesthetic and spatial direction tailored to the venue architecture and practical realities.",
  },
  {
    number: "03",
    title: "Plan every detail",
    body: "Production schedules, trusted artisans, technical specs, and guest touchpoints are unified under one clear plan.",
  },
  {
    number: "04",
    title: "Deliver with care",
    body: "Calm, disciplined on-site leadership keeps every transition effortless from early load-in to final farewell.",
  },
];
