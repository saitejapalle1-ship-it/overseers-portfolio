import { faqs, services } from "@/lib/content";
import { readDesk, withDeskLock, writeDesk } from "@/lib/desk-store";

export type OfferingCopy = { title: string; body: string };

export type ServiceCopy = {
  slug: string;
  title: string;
  lead: string;
  offerings: OfferingCopy[];
};

export type CampaignCopy = { href: string; title: string; body: string };

export type FaqCopy = { q: string; a: string };

export type SiteCopy = {
  services: ServiceCopy[];
  campaigns: CampaignCopy[];
  about: {
    kicker: string;
    title: string;
    body: string;
    formed: string;
    formedNote: string;
    mark: string;
    markNote: string;
  };
  newBusiness: { kicker: string; title: string; body: string };
  faqs: FaqCopy[];
};

const pathname = "desk/copy.json";

export function defaultSiteCopy(): SiteCopy {
  return {
    services: services.map((service) => ({
      slug: service.slug,
      title: service.title,
      lead: service.lead,
      offerings: service.offerings.map((offering) => ({ title: offering.title, body: offering.body })),
    })),
    campaigns: [
      {
        href: "/services/business-performance-marketing",
        title: "Performance campaigns",
        body: "Paid search and paid social planned against enquiries, bookings, or sales, with the landing page written in the same line as the ad.",
      },
      {
        href: "/services/branding-and-creatives",
        title: "Brand campaigns",
        body: "One idea, a key visual, and the line that holds posters, films, and posts together.",
      },
      {
        href: "/services/social-media-management",
        title: "Social campaigns",
        body: "Launches and offers set on top of the regular calendar, written and designed in the brand’s voice.",
      },
    ],
    about: {
      kicker: "A platform by",
      title: "The partnership",
      body: "Overseers is the interface toolkit from the Bengaluru partnership. The same studio that holds programmes on site now holds a library of interface techniques: components, motion, icons, and a page-transition course.",
      formed: "2017",
      formedNote: "Partnership formed in Bengaluru.",
      mark: "ISO",
      markNote: "ISO 9001:2015 quality system on the consulting practice.",
    },
    newBusiness: {
      kicker: "New business",
      title: "Have a brand or a campaign in mind?",
      body: "Tell the Bengaluru studio what you want people to remember.",
    },
    faqs: faqs.map((item) => ({ q: item.q, a: item.a })),
  };
}

function text(value: unknown, fallback: string) {
  return typeof value === "string" && value.trim() ? value : fallback;
}

function merge(base: SiteCopy, stored: Partial<SiteCopy> | null): SiteCopy {
  if (!stored) return base;
  return {
    services: base.services.map((service) => {
      const next = stored.services?.find((item) => item.slug === service.slug);
      if (!next) return service;
      const offerings = Array.isArray(next.offerings)
        ? next.offerings
            .filter((item) => item && typeof item.title === "string" && typeof item.body === "string")
            .map((item) => ({ title: item.title, body: item.body }))
        : service.offerings;
      return {
        slug: service.slug,
        title: text(next.title, service.title),
        lead: text(next.lead, service.lead),
        offerings: offerings.length ? offerings : service.offerings,
      };
    }),
    campaigns: base.campaigns.map((campaign) => {
      const next = stored.campaigns?.find((item) => item.href === campaign.href);
      if (!next) return campaign;
      return { href: campaign.href, title: text(next.title, campaign.title), body: text(next.body, campaign.body) };
    }),
    about: {
      kicker: text(stored.about?.kicker, base.about.kicker),
      title: text(stored.about?.title, base.about.title),
      body: text(stored.about?.body, base.about.body),
      formed: text(stored.about?.formed, base.about.formed),
      formedNote: text(stored.about?.formedNote, base.about.formedNote),
      mark: text(stored.about?.mark, base.about.mark),
      markNote: text(stored.about?.markNote, base.about.markNote),
    },
    newBusiness: {
      kicker: text(stored.newBusiness?.kicker, base.newBusiness.kicker),
      title: text(stored.newBusiness?.title, base.newBusiness.title),
      body: text(stored.newBusiness?.body, base.newBusiness.body),
    },
    faqs: Array.isArray(stored.faqs) && stored.faqs.length
      ? stored.faqs
          .filter((item) => item && typeof item.q === "string" && typeof item.a === "string")
          .map((item) => ({ q: item.q, a: item.a }))
      : base.faqs,
  };
}

export function validateSiteCopy(input: SiteCopy) {
  for (const service of input.services) {
    if (!service.title.trim() || !service.lead.trim()) return "Each service needs a title and a lead.";
    if (!service.offerings.length) return "Each service needs at least one offering.";
    if (service.offerings.some((item) => !item.title.trim() || !item.body.trim())) return "Each offering needs a title and a description.";
  }
  if (input.campaigns.some((item) => !item.title.trim() || !item.body.trim())) return "Each campaign needs a title and a description.";
  if (!input.about.title.trim() || !input.about.body.trim()) return "The about page needs a title and a paragraph.";
  if (!input.newBusiness.title.trim() || !input.newBusiness.body.trim()) return "The homepage note needs a title and a paragraph.";
  if (!input.faqs.length || input.faqs.some((item) => !item.q.trim() || !item.a.trim())) return "Each FAQ needs a question and an answer.";
  return "";
}

export async function getSiteCopy() {
  const stored = await readDesk<Partial<SiteCopy>>(pathname);
  return merge(defaultSiteCopy(), stored);
}

export async function saveSiteCopy(input: SiteCopy) {
  const error = validateSiteCopy(input);
  if (error) throw new Error(error);
  const next = merge(defaultSiteCopy(), input);
  await withDeskLock(pathname, async () => {
    await writeDesk(pathname, next);
  });
  return next;
}
