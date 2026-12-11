export interface PortfolioReelItem {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
}

export interface WorkProjectItem {
  id: string;
  number: string;
  title: string;
  category: string;
  format: string;
  description: string;
  deliverables: string[];
}

/**
 * Both local reels from /reel/ (copied to /public/reels/reel-1.mp4 and /public/reels/reel-2.mp4)
 * remain wired into the Hero and Studio Intro sections.
 */
export const heroReel: PortfolioReelItem = {
  id: "hero-showreel",
  src: "/reels/reel-1.mp4",
  title: "Ideas brought to life.",
  category: "CLICKRISE SHOWREEL",
  description:
    "Fast-paced vertical edits, brand visuals, and campaign stories produced for brands across Noida & Delhi NCR.",
};

export const studioIntroReel: PortfolioReelItem = {
  id: "studio-intro",
  src: "/reels/reel-2.mp4",
  title: "ClickRise Productions · Studio Introduction",
  category: "BEHIND THE STUDIO",
  description:
    "Strategy, visual production, web design and performance growth connected inside one focused Delhi NCR team.",
};

/**
 * Lightweight, lag-free portfolio showcase items for /work (no embedded <video> elements).
 */
export const workProjects: WorkProjectItem[] = [
  {
    id: "work-01",
    number: "01",
    title: "Commercial brand showreel",
    category: "COMMERCIAL PRODUCTION",
    format: "Brand Film · Reels",
    description:
      "A short-form commercial campaign built for vertical social feeds, keeping product pacing and brand mood front and centre.",
    deliverables: ["Creative Direction", "4K Shoot", "9:16 Edits"],
  },
  {
    id: "work-02",
    number: "02",
    title: "Studio & brand story edit",
    category: "BRAND STORYTELLING",
    format: "Founder Story · Social",
    description:
      "People-first creative direction capturing authentic studio energy and polished commercial framing for social growth.",
    deliverables: ["Storyboarding", "Sound Design", "Color Grading"],
  },
  {
    id: "work-03",
    number: "03",
    title: "High-converting D2C storefront",
    category: "SHOPIFY & WEB",
    format: "E-Commerce · CRO",
    description:
      "Mobile-first storefront architecture with slide-out cart upsells, fast product galleries, and UPI-ready checkout.",
    deliverables: ["UI/UX Design", "Shopify OS 2.0", "Speed Tuning"],
  },
  {
    id: "work-04",
    number: "04",
    title: "Founder & team spotlight",
    category: "SOCIAL MEDIA CREATIVE",
    format: "Instagram · LinkedIn",
    description:
      "Consistent founder-led storytelling system engineered for Instagram Reels, LinkedIn authority, and YouTube Shorts.",
    deliverables: ["Content Calendar", "Hook Scripts", "Monthly Grid"],
  },
  {
    id: "work-05",
    number: "05",
    title: "Performance ad creative suite",
    category: "PAID ACQUISITION",
    format: "Meta Ads · Google Search",
    description:
      "Thumb-stopping ad variations paired with dedicated conversion landing pages to lower cost-per-lead across Delhi NCR.",
    deliverables: ["Ad Variations", "Landing Pages", "GA4 Attribution"],
  },
  {
    id: "work-06",
    number: "06",
    title: "Noida on-location shoot series",
    category: "VISUAL PRODUCTION",
    format: "Product · Lifestyle",
    description:
      "Behind-the-scenes craft and on-location visual photography & motion assets produced for hospitality and retail brands.",
    deliverables: ["Studio Lighting", "Product Macro", "Retouching"],
  },
  {
    id: "work-07",
    number: "07",
    title: "Launch campaign funnel",
    category: "CAMPAIGN LAUNCH",
    format: "Strategy · Lead Gen",
    description:
      "Coordinated launch teasers, WhatsApp enquiry routing, and search capture ahead of seasonal product drops.",
    deliverables: ["Launch Roadmap", "WhatsApp Flow", "Retargeting"],
  },
  {
    id: "work-08",
    number: "08",
    title: "Brand identity & web overhaul",
    category: "DIGITAL EXPERIENCES",
    format: "Next.js · Brand System",
    description:
      "Complete visual refresh pairing editorial typography, fast Next.js engineering, and local Delhi NCR SEO structure.",
    deliverables: ["Next.js 16", "Design System", "Technical SEO"],
  },
];
