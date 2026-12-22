// Plain wording (headings, descriptions, questions and answers, button labels) lives in
// src/content/site-text.json so it can be edited without touching code. Facts that must stay exact (phone,
// address, rating, review quotes, warranty terms, service areas, slugs and form options) stay in this file.
import siteText from "../content/site-text.json";

// Canonical production origin — used by PageSEO for canonical/OG URLs
// and by structured data across the site. Update here if the domain changes.
export const SITE_URL = "https://refinedpainting.co";

export const business = {
  name: "Refined Painting",
  phone: "(206) 258-7994",
  phoneHref: "tel:+12062587994",
  address: {
    street: "7212 Linden Ave N",
    city: "Seattle",
    state: "WA",
    zip: "98103",
  },
  hours: "Monday–Saturday: 9 AM–5 PM",
  rating: "5.0",
  reviewCount: 242,
} as const;

// The one wording for the Google rating and review count. The hero and the
// closing CTA both render this, so the figures can only change in `business`.
export const reviewSummary = `${business.rating} stars from ${business.reviewCount} Google reviews`;

// Google's public Maps Search URL API. A real, functional deep link built from
// the business's own name/address (no fabricated place ID or review page).
export const googleReviewsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name} ${business.address.street} ${business.address.city} ${business.address.state} ${business.address.zip}`,
)}`;

export const CTA = {
  primary: siteText.buttons.primary,
  primaryAlt: siteText.buttons.primaryAlt,
  start: siteText.buttons.start,
  call: `Call ${business.phone}`,
} as const;

export type ServiceId =
  | "interior"
  | "exterior"
  | "cabinets"
  | "commercial"
  | "deck-fence"
  | "carpentry";

export type PlaceholderTone = "navy" | "slate" | "teal" | "warm";

export interface Service {
  id: ServiceId;
  title: string;
  description: string;
  tone: PlaceholderTone;
}

// Order and placeholder tone per service; the wording is in src/content/site-text.json.
// Commercial is deliberately absent from ServicesPage's primaryTileIds/secondaryTileIds grid (see the comment
// there) but must exist here so /services/commercial-painting resolves instead of redirecting to /services.
const serviceTones: Record<ServiceId, PlaceholderTone> = {
  interior: "slate",
  exterior: "teal",
  cabinets: "warm",
  commercial: "slate",
  "deck-fence": "warm",
  carpentry: "slate",
};

export const services: Service[] = (Object.keys(serviceTones) as ServiceId[]).map((id) => ({
  id,
  ...siteText.services[id],
  tone: serviceTones[id],
}));

export const serviceOptions: { id: ServiceId | "not-sure"; label: string }[] = [
  { id: "interior", label: "Interior" },
  { id: "exterior", label: "Exterior" },
  { id: "cabinets", label: "Cabinets" },
  { id: "deck-fence", label: "Deck / Fence" },
  { id: "carpentry", label: "Carpentry / Repairs" },
  { id: "not-sure", label: "Not Sure Yet" },
];

export const timelineOptions = [
  { id: "asap", label: "ASAP" },
  { id: "30-days", label: "Within 30 Days" },
  { id: "1-3-months", label: "1–3 Months" },
  { id: "planning", label: "Just Planning" },
] as const;

export interface Testimonial {
  quote: string;
  source: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Refined Painting stands out as having some of the best communication of any contractor I've worked with.",
    source: "Google Review",
  },
  {
    quote:
      "The painters were always on time, polite and responsive to our concerns.",
    source: "Google Review",
  },
  {
    quote:
      "The estimates were thorough and unambiguous. Scheduling was easy.",
    source: "Google Review",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = siteText.processSteps.map((s, i) => ({
  number: String(i + 1).padStart(2, "0"),
  ...s,
}));

export const serviceAreas = [
  "Seattle",
  "Bellevue",
  "Bothell",
  "Everett",
  "Kenmore",
  "Kirkland",
  "Lake Stevens",
  "Lynnwood",
  "Marysville",
  "Medina",
  "Mercer Island",
  "Redmond",
  "Sammamish",
  "Shoreline",
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = siteText.faqs;

export const trustBullets = siteText.trustBullets;

// Trimmed to the items not already covered by "Our Standards" above it on
// the About page (communication, prep, and cleanliness live there) — this
// list only adds what's new: EPA practices, color guidance, and warranty.
export const localPartnerBullets = siteText.localPartnerBullets;

// Configurable. Swap this copy any time the actual offer changes.
export const promoBanner = siteText.promoBanner;

// Configurable. Swap this copy any time the actual offer changes.
// Submitting this popup opens the real estimate form (see PromoPopup.tsx) —
// there is no separate mailing list, so the copy here should never imply one.
// Team roles are fixed: Gloria is the first point of contact for questions,
// estimates and getting started; Maria coordinates a project once the customer
// has moved forward. Do not swap these roles in copy.
export const teamMembers = {
  gloria: { name: "Gloria", ...siteText.team.gloria },
  maria: { name: "Maria", ...siteText.team.maria },
};

// Quick-fact questions for /faq, shown above the longer FAQs and included in
// its FAQPage markup. Every answer is built from facts confirmed by the owner
// (services, service areas, address, hours, first-reply time, team roles,
// Victoria's role) or from constants above. Do not add pricing, credentials,
// review counts, warranty terms or estimate-delivery times here until the
// owner confirms them (see docs/BUSINESS-INFO-REGISTER.md).
export const businessFaqs: FaqItem[] = [
  {
    question: "What painting services does Refined Painting offer?",
    answer: `Refined Painting offers ${services
      .map((s) => s.title.replace("&", "and"))
      .join(", ")
      .replace(/, ([^,]*)$/, ", and $1")}. Each service has its own page that describes what is included.`,
  },
  {
    question: "Where does Refined Painting work?",
    answer: `Refined Painting serves ${serviceAreas
      .join(", ")
      .replace(/, ([^,]*)$/, ", and $1")}. Our business address is ${business.address.street}, ${business.address.city}, ${business.address.state} ${business.address.zip}.`,
  },
  {
    question: "What are your business hours?",
    answer: `We are available Monday through Saturday, 9 AM to 5 PM. You can call ${business.phone} or request a free estimate online.`,
  },
  {
    question: "How quickly will I hear back after I contact you?",
    answer:
      "Our team typically responds to new inquiries within about an hour during business hours (Monday through Saturday, 9 AM to 5 PM). That is our usual time for a first reply. It is not a guarantee, and it is not the time it takes to receive an estimate.",
  },
  {
    question: "Who will I talk to first?",
    answer:
      "Gloria, our Customer Service Representative, is your first contact for questions, estimates and getting started. Once you move forward, Maria, our Project Coordinator, helps coordinate your project.",
  },
  {
    question: "Can someone help me choose paint colors?",
    answer:
      "Yes. Victoria sits down with you to explore different color options and helps you find a palette that feels right for your home. Mention color consultation when you request your estimate.",
  },
  {
    question: "How do I request a free estimate?",
    answer: `Use any Get a Free Estimate button on the site or call ${business.phone}. The online request asks for your ZIP code, the type of project, your timeline, a few project details, and your contact information.`,
  },
];

export const promoPopup = {
  ...siteText.promoPopup,
  person: teamMembers.gloria,
};

export const homesPainted = "200+";
export const cabinetsRefinished = "200+";

export const videoAuthority = {
  youtubeId: "_spxMZthwxs",
  ...siteText.videoAuthority,
};

export interface CabinetEducationPoint {
  title: string;
  description: string;
}

export const cabinetEducationPoints: CabinetEducationPoint[] = siteText.cabinetEducationPoints;

// ===== Inner-page content (sourced from refinedpainting.co) =====
// Everything below is used only on inner pages (About, Services, Projects,
// Contact) — the homepage intentionally keeps using the short arrays above.

export const aboutIntro = siteText.about.intro;

export const companyStory = siteText.about.story;

export const mission = siteText.about.mission;

export const vision = siteText.about.vision;

export interface CoreValue {
  title: string;
  description: string;
}

export const coreValues: CoreValue[] = siteText.about.coreValues;


export const serviceSlugs: Record<ServiceId, string> = {
  interior: "interior-painting",
  exterior: "exterior-painting",
  cabinets: "cabinet-refinishing",
  commercial: "commercial-painting",
  "deck-fence": "deck-fence-staining",
  carpentry: "carpentry-services",
};

export function getServiceIdFromSlug(slug: string): ServiceId | undefined {
  const entry = Object.entries(serviceSlugs).find(([, s]) => s === slug);
  return entry?.[0] as ServiceId | undefined;
}

export interface ServiceDetail {
  id: ServiceId;
  eyebrow: string;
  overview: string;
  /** Search-result snippet (about 150 chars). Built only from what the page itself says. */
  metaDescription: string;
  commonProblem: string;
  approach: string;
  whatsIncluded: string[];
  faqs: FaqItem[];
}

export const serviceDetails = Object.fromEntries(
  (Object.keys(siteText.serviceDetails) as ServiceId[]).map((id) => [id, { id, ...siteText.serviceDetails[id] }]),
) as Record<ServiceId, ServiceDetail>;

export const warranty = {
  headline: "5-Year Workmanship Warranty",
  covered:
    "Covers peeling caused by inadequate surface prep or improper application on areas we painted — labor and materials included, scheduled within 12 months of notification.",
  excluded: [
    "Failure of old or underlying paint layers",
    "Stained surfaces",
    "Horizontal surfaces, including decks, railings, porches, stairs, roofs and gutters",
    "Areas not painted by Refined Painting",
    "Damage caused by other trades or contractors",
    "Vinyl siding or vinyl windows",
    "Painted materials that warp after painting",
    "Issues caused by mildew or mold, internal moisture, rust, tannin bleed, or fine cracking of old paint",
    "Failures related to environmental or structural conditions beyond paint application",
  ],
  note: "Exact color matching cannot be guaranteed due to normal weathering and aging of the original coating.",
};

export const contactReassurance = siteText.contactReassurance;

export interface HowWeWorkPrinciple {
  title: string;
  description: string;
}

// Short About-page summary, distinct from the full 4-step Process on
// /services so the two pages don't repeat the same timeline.
export const howWeWork: HowWeWorkPrinciple[] = siteText.about.howWeWork;

export const cabinetProofStat = {
  value: cabinetsRefinished,
  label: siteText.cabinetProofLabel,
};
