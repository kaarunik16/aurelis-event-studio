/**
 * Central brand configuration. Replace the tagline and contact values before launch.
 * Keep secrets out of this file; anything imported into client components is public.
 */
export const siteConfig = {
  name: "Aurelis Event Studio",
  shortName: "Aurelis",
  tagline: "Bespoke Celebrations · Considered Corporate Experiences · Pune",
  location: "Pune, Maharashtra, India",
  email: "hello@aurelis.in",
  whatsappNumber: "917757946783",
  instagramUrl: "https://www.instagram.com/aurelis.eventstudio",
  url: "https://aurelis.in",
  description:
    "Aurelis Event Studio creates considered celebrations, corporate experiences and brand moments in Pune.",
} as const;

export const services = [
  {
    number: "01",
    title: "Weddings & Engagements",
    description: "Thoughtful celebrations shaped around your story, setting and people.",
    category: "Celebrations",
    slug: "weddings-engagements",
  },
  {
    number: "02",
    title: "Corporate Events",
    description: "Conferences, offsites and gatherings designed to bring people together.",
    category: "Business",
    slug: "corporate-events",
  },
  {
    number: "03",
    title: "Birthdays & Private Parties",
    description: "Personal milestones with a distinct point of view and seamless flow.",
    category: "Celebrations",
    slug: "private-events",
  },
  {
    number: "04",
    title: "College Fests & Concerts",
    description: "High-energy live experiences supported by considered production planning.",
    category: "Live experiences",
    slug: "fests-concerts",
  },
  {
    number: "05",
    title: "Brand Launches & Activations",
    description: "Immersive brand moments built to connect people with an idea.",
    category: "Brand experiences",
    slug: "brand-activations",
  },
  {
    number: "06",
    title: "Event Decor & Production",
    description: "A cohesive visual world, from spatial styling to stage and lighting direction.",
    category: "Design & production",
    slug: "decor-production",
  },
] as const;

// These are illustrative concept directions, not completed client projects.
export const concepts = [
  {
    number: "Concept 01",
    title: "The Ivory Garden",
    type: "Wedding reception concept",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=85",
    alt: "Romantic wedding reception with elegant floral styling",
    tone: "rose",
  },
  {
    number: "Concept 02",
    title: "Form / Function",
    type: "Corporate gathering concept",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1400&q=85",
    alt: "Professionally arranged corporate event space",
    tone: "slate",
  },
  {
    number: "Concept 03",
    title: "Afterglow",
    type: "Brand experience concept",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=85",
    alt: "Live event with stage lighting and an engaged audience",
    tone: "amber",
  },
] as const;
