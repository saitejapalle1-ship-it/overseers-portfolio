export const brand = "Overseers";

export type ServiceOffering = {
  title: string;
  body: string;
};

export type Service = {
  slug: string;
  title: string;
  lead: string;
  image: string;
  offerings: ServiceOffering[];
};

export const services: Service[] = [
  {
    slug: "business-performance-marketing",
    title: "Business Performance Marketing",
    image: "/media/services/performance-marketing.jpg",
    lead: "Campaigns built to move a number the business already cares about: enquiries, bookings, or sales.",
    offerings: [
      {
        title: "Media planned against a result",
        body: "Google and Meta spend is set against the enquiry or sale you want. Budget stays on the ads that earn it and comes off the ones that do not.",
      },
      {
        title: "The offer and the page in one line",
        body: "The ad, the landing page, and the form ask for the same thing, so a click has a clear place to land.",
      },
      {
        title: "Creative made to be tested",
        body: "Headlines, stills, and short films are produced as sets. A weak version can be replaced without restarting the campaign.",
      },
      {
        title: "People who already know you",
        body: "Retargeting stays with visitors and past enquiries, at a frequency that does not wear the brand out.",
      },
      {
        title: "A monthly readout",
        body: "Spend, cost per lead, and what actually closed. The partners sit with the numbers and decide the next month in the same meeting.",
      },
    ],
  },
  {
    slug: "social-media-management",
    title: "Social Media Management",
    image: "/media/services/social-media.jpg",
    lead: "A channel the company can keep: planned, written, designed, and answered in the brand’s voice.",
    offerings: [
      {
        title: "The platforms that matter",
        body: "We choose the channels your buyers actually open and leave the rest alone.",
      },
      {
        title: "A month of posts, written ahead",
        body: "Captions, stills, and short films sit on a calendar you can read before anything goes out.",
      },
      {
        title: "Design from the same system",
        body: "Every post uses the type, colour, and photography from the brand, so the feed looks like one company.",
      },
      {
        title: "Replies that sound like you",
        body: "Comments and messages are answered in the voice we agreed, including the awkward ones.",
      },
      {
        title: "Launches and offers",
        body: "Product drops, hiring, and seasonal pushes get a short run of posts on top of the regular calendar.",
      },
      {
        title: "What changed",
        body: "Each month you see what was posted, what people did, and the three changes for the next month.",
      },
    ],
  },
  {
    slug: "branding-and-creatives",
    title: "Branding & Creatives",
    image: "/media/services/branding-creatives.jpg",
    lead: "The name, the look, and the campaign line, made so a company is recognised before it is explained.",
    offerings: [
      {
        title: "Name and voice",
        body: "When the company needs a sharper name, we write it, then the short lines the team will actually say.",
      },
      {
        title: "Mark, colour, and type",
        body: "A logo and a short guide: colours, type, and the few rules that keep the next poster from drifting.",
      },
      {
        title: "The campaign",
        body: "One idea, a key visual, and the line that holds the posters, films, and posts together.",
      },
      {
        title: "The pieces people hold",
        body: "Packaging, decks, stalls, and print, drawn from the same system as the logo.",
      },
      {
        title: "Pictures with a point of view",
        body: "Art direction for photography and film, so the pictures match the identity.",
      },
    ],
  },
  {
    slug: "web-design-development",
    title: "Web Design Development",
    image: "/media/services/web-design.jpg",
    lead: "Marketing sites and landing pages designed around the offer, then built so the studio can keep them.",
    offerings: [
      {
        title: "Pages a buyer needs",
        body: "The site is mapped from the questions a buyer asks. Pages that answer none of them come out.",
      },
      {
        title: "Design in the brand",
        body: "Layouts, type, and motion follow the identity, including forms, menus, and the empty states.",
      },
      {
        title: "A build the team can edit",
        body: "The site is built in the stack the team will live with, with pages named so a later edit is obvious.",
      },
      {
        title: "Landing pages for live campaigns",
        body: "When performance or social is already spending, the page the ad points to is designed and shipped with it.",
      },
      {
        title: "After launch",
        body: "Small fixes, a new page, and the next release stay with the studio.",
      },
    ],
  },
];

export function serviceBySlug(slug: string) {
  return services.find((item) => item.slug === slug);
}

export type Resource = {
  slug: string;
  title: string;
  category: string;
  free: boolean;
  age: string;
};

const catalog: Array<[string, string, string]> = [
  ["queued-scroll-reveal", "Queued Scroll Reveal", "Scroll animations"],
  ["globe-gallery", "Globe Gallery", "Gallery & images"],
  ["elastic-line", "Elastic Line", "Gimmicks"],
  ["logo-card-testimonials", "Logo Card Testimonials", "Sliders & marquees"],
  ["animated-checkbox-css", "Animated Checkbox (CSS)", "Forms"],
  ["mega-navigation", "Mega Navigation (Directional Hover)", "Navigation"],
  ["3d-cards-tornado", "3D Cards Tornado", "Sliders & marquees"],
  ["shutter-scroll-transition", "Shutter Scroll Transition", "Page transitions"],
  ["radial-cards-slider-gsap", "Radial Cards Slider", "Sliders & marquees"],
  ["product-hotspot-modal", "Product Hotspot Modal", "Hover interactions"],
  ["number-odometer", "Number Odometer", "Gimmicks"],
  ["step-by-step-timeline", "Step-by-step Timeline", "Scroll animations"],
  ["animated-grid-overlay", "Animated Grid Overlay (Columns)", "Gallery & images"],
  ["collage-focus-card", "Collage Focus Card on Hover", "Hover interactions"],
  ["rive-setup", "Rive Setup", "Utilities & scripts"],
  ["wavy-marquee", "Wavy Marquee", "Sliders & marquees"],
  ["scroll-driven-header", "Scroll-driven Header Styling", "Navigation"],
  ["gooey-filter-svg", "Gooey Filter SVG", "Gimmicks"],
  ["logo-stack-loader", "Logo Stack Loader", "Loaders"],
  ["interactive-line-graph", "Interactive Line Graph", "Charts"],
  ["infinite-dome-grid", "Infinite Dome Grid", "Gallery & images"],
  ["analog-clock", "Analog Clock", "Gimmicks"],
  ["liquid-glass-carousel", "Liquid Glass Carousel", "Sliders & marquees"],
  ["interactive-dots-grid", "Interactive Dots Grid", "Backgrounds"],
  ["arc-scroll-transition", "Arc Scroll Transition", "Page transitions"],
  ["aspect-ratio-fit", "Responsive Aspect Ratio Fit", "Utilities & scripts"],
  ["section-anchor-dock", "Section Anchor Dock", "Navigation"],
  ["spatial-cards-slider", "Spatial Cards Slider", "Sliders & marquees"],
  ["stacking-cards-3d", "Stacking Cards 3D", "Sliders & marquees"],
  ["perspective-tiles", "3D Perspective Tiles", "Gallery & images"],
  ["bouncy-content-tabs", "Bouncy Content Tabs", "Navigation"],
  ["store-locator", "Store Locator", "Maps"],
  ["gradient-wave-text", "Gradient Wave Text on Scroll", "Scroll animations"],
  ["spotlight-cursor", "Spotlight Cursor", "Cursor animations"],
  ["shimmer-text", "Shimmer Text Effect", "Text"],
  ["film-grain", "Film Grain Effect", "Backgrounds"],
  ["cube-page-transition", "3D Cube Page Transition", "Page transitions"],
  ["expanding-bottom-nav", "Expanding Bottom Navigation", "Navigation"],
  ["cut-corners", "Cut Corners with Clip Path", "Utilities & scripts"],
  ["dropping-cards", "Dropping Cards Loader", "Loaders"],
  ["save-preference", "Save Preference in Local Storage", "Utilities & scripts"],
  ["layered-image-slider", "Layered Image Slider", "Sliders & marquees"],
];

const ages = ["1 day ago", "6 days ago", "1 week ago", "2 weeks ago", "3 weeks ago", "1 month ago"];

export const resources: Resource[] = catalog.map(([slug, title, category], index) => ({
  slug,
  title,
  category,
  free: index < 20,
  age: ages[index % ages.length],
}));

export const categories = [...new Set(resources.map((item) => item.category))];

export function resourceBySlug(slug: string) {
  return resources.find((item) => item.slug === slug);
}

export const products = [
  {
    slug: "vault",
    title: "The Vault",
    kicker: "From the studio",
    summary: "An ever-growing dashboard packed with ready-to-go components.",
    tone: "bg-[#111] text-white",
  },
  {
    slug: "page-transition-course",
    title: "Page Transition Course",
    kicker: "From the studio",
    summary: "Learn how to create page transitions that take a site to the next level.",
    tone: "bg-[#c8f54a] text-[#111]",
  },
  {
    slug: "button-pack",
    title: "Buttons",
    kicker: "From the studio",
    summary: "100 fully accessible buttons, built to drop into a real interface.",
    tone: "bg-[#161616] text-white",
    fresh: true,
  },
  {
    slug: "easings",
    title: "Easings",
    kicker: "From the studio",
    summary: "Ready-to-paste easings for CSS and motion, kept inside the Vault.",
    tone: "bg-[#e6e6e6] text-[#111]",
    fresh: true,
  },
  {
    slug: "icons",
    title: "Icons",
    kicker: "From the studio",
    summary: "A uniform library of clean, scalable SVG icons you can copy in seconds.",
    tone: "bg-[#111] text-white",
  },
  {
    slug: "community",
    title: "Community",
    kicker: "From the studio",
    summary: "Connect with the people who love building great websites as much as you do.",
    tone: "bg-[#6d4dff] text-white",
  },
];

export const benefits = [
  {
    title: "Build faster and better",
    body: "Each resource is made for a real interface, so you spend the hours on the idea instead of rebuilding the mechanic.",
  },
  {
    title: "Speed up your process",
    body: "These are not stripped-down templates. Every piece is built to be fast, flexible, and ready for production.",
  },
  {
    title: "A living and growing system",
    body: "New resources, ideas, and techniques land every week. The Vault keeps expanding with the work.",
  },
];

export const quotes = [
  {
    quote: "The Vault let our studio ship interaction without parking a sprint on one hover state.",
    name: "Meera Iyer",
    role: "Design director",
  },
  {
    quote: "I knew the motion principles. Seeing them applied to a real navigation is what made them stick.",
    name: "Arun Deshpande",
    role: "Front-end lead",
  },
  {
    quote: "The identity held from the first poster to the site. One voice, and the campaign finally felt like the company.",
    name: "Sana Sheikh",
    role: "Creative developer",
  },
];

export const showcase = [
  { name: "Northline", handle: "@northline", used: 11, image: "/media/tower.jpg" },
  { name: "Fieldnote", handle: "@fieldnote", used: 8, image: "/media/site.jpg" },
  { name: "Paper & Co", handle: "@paperandco", used: 13, image: "/media/office.jpg" },
  { name: "Meridian", handle: "@meridian", used: 6, image: "/media/facade.jpg" },
  { name: "Harbour", handle: "@harbour", used: 9, image: "/media/crane.jpg" },
];

export const studios = ["Fieldnote", "Northform", "Paperline", "Grid Office", "Harbour"];

export const partners = [
  { name: "Sai Teja", last: "Palle", role: "Designated partner" },
  { name: "Harikrishna", last: "", role: "Designated partner" },
];

export const faqs = [
  {
    q: "What does Overseers do?",
    a: "Advertising and branding for companies that want to be remembered: names, campaigns, and identities, made in Bengaluru.",
  },
  {
    q: "Where is the studio?",
    a: "The registered office is No. 37, 10th Main, Ideal Homes, Rajarajeshwari Nagar, Bengaluru 560098. The partnership was formed in 2017.",
  },
  {
    q: "Is this a template I paste in once?",
    a: "No. The notes in the collection are techniques: markup, motion, and the decisions around them. Client identity and campaign work is made for the brief.",
  },
  {
    q: "How is client work licensed?",
    a: "Campaign and identity files are licensed per project. They are not a stock library. Read the licensing note for the boundary.",
  },
];
