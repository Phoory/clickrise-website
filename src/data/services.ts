export type ServiceSlug =
  | "website-development"
  | "social-media-management"
  | "photo-videography"
  | "digital-marketing"
  | "wordpress-development"
  | "shopify-development";

export interface BentoServiceCard {
  number: string;
  overline: string;
  title: string;
  description: string;
  href: string;
  icon: "code" | "megaphone" | "camera" | "trending";
  tags: string[];
}

export interface ServicesPageShowcase {
  id: string;
  navLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  summaryTitle: string;
  summarySubtitle: string;
  summaryNote: string;
  includedTags: string[];
  quoteHref: string;
  detailHref: string;
  accordionId: string;
  accordionColumns: {
    heading: string;
    items: string[];
  }[];
}

export interface ServiceDetailSpec {
  slug: ServiceSlug;
  navTitle: string;
  eyebrow: string;
  headline: string;
  accentWord: string;
  lead: string;
  visualType:
    | "sitemap"
    | "calendar"
    | "storyboard"
    | "funnel"
    | "cms"
    | "commerce";
  whyChoose: {
    title: string;
    description: string;
  }[];
  packages: {
    name: string;
    price: string;
    featured?: boolean;
    description: string;
    features: string[];
  }[];
  techStack: string[];
  faqs: {
    q: string;
    a: string;
  }[];
  otherSlugs: ServiceSlug[];
}

export const homepageBentoServices: BentoServiceCard[] = [
  {
    number: "01",
    overline: "WEB DESIGN & DEVELOPMENT",
    title: "Digital experiences",
    description:
      "Fast, thoughtful websites that make your value clear and turn first-time visitors into enquiries.",
    href: "/delhi/website-development",
    icon: "code",
    tags: ["Strategy", "UI/UX Design", "Next.js & React"],
  },
  {
    number: "02",
    overline: "SOCIAL MEDIA MARKETING · NOIDA",
    title: "Brand presence",
    description:
      "Consistent social content, on-site Noida reels production and Meta Ads that keep your brand generating enquiries.",
    href: "/social-media-marketing-agency-noida",
    icon: "megaphone",
    tags: ["Content", "Reels", "Community"],
  },
  {
    number: "03",
    overline: "PHOTOGRAPHY & VIDEOGRAPHY",
    title: "Visual production",
    description:
      "Product, people and brand films made in Noida & Delhi NCR to communicate quality before a customer ever speaks to you.",
    href: "/delhi/photo-videography",
    icon: "camera",
    tags: ["Photography", "Video", "Editing"],
  },
  {
    number: "04",
    overline: "DIGITAL MARKETING",
    title: "Growth campaigns",
    description:
      "SEO, Google Ads, Meta campaigns and high-intent funnels engineered to turn attention into measurable revenue.",
    href: "/delhi/digital-marketing",
    icon: "trending",
    tags: ["SEO", "Paid Media", "Strategy"],
  },
];

export const dropdownServiceLinks: {
  href: string;
  slug: ServiceSlug;
  label: string;
}[] = [
  {
    href: "/delhi/website-development",
    slug: "website-development",
    label: "Website development",
  },
  {
    href: "/social-media-marketing-agency-noida",
    slug: "social-media-management",
    label: "Social media marketing (Noida)",
  },
  {
    href: "/delhi/photo-videography",
    slug: "photo-videography",
    label: "Photo & video production",
  },
  {
    href: "/delhi/digital-marketing",
    slug: "digital-marketing",
    label: "Digital marketing",
  },
  {
    href: "/delhi/wordpress-development",
    slug: "wordpress-development",
    label: "WordPress development",
  },
  {
    href: "/delhi/shopify-development",
    slug: "shopify-development",
    label: "Shopify development",
  },
];

export const servicesPageShowcases: ServicesPageShowcase[] = [
  {
    id: "web-dev",
    navLabel: "Web Dev",
    eyebrow: "WEB DESIGN & DEVELOPMENT",
    title: "Websites That Convert Visitors Into Customers",
    description:
      "Custom, responsive websites built with Next.js, React, WordPress & Shopify. We engineer digital experiences in Noida & Delhi NCR that load fast, rank well, and drive measurable enquiries.",
    bullets: [
      "Custom design — no generic templates, no shortcuts",
      "Mobile-first, Core Web Vitals optimised architecture",
      "SEO-ready semantic structure from day one",
      "Ongoing maintenance, analytics & performance monitoring",
    ],
    summaryTitle: "Clear foundations",
    summarySubtitle: "Designed around your goals",
    summaryNote: "Structure, speed and usability",
    includedTags: ["UI/UX Design", "Responsive Layout", "SEO Setup", "Analytics"],
    quoteHref: "/free-consultation",
    detailHref: "/delhi/website-development",
    accordionId: "accordion-web-dev",
    accordionColumns: [
      {
        heading: "Discovery & UX",
        items: [
          "Brand & competitor audit",
          "Conversion-focused sitemap",
          "Interactive wireframes & copy flow",
        ],
      },
      {
        heading: "Engineering & Speed",
        items: [
          "Next.js / React / Tailwind CSS",
          "Sub-second asset & font loading",
          "Accessible keyboard & screen-reader markup",
        ],
      },
      {
        heading: "Launch & Growth",
        items: [
          "GA4, Meta Pixel & event tracking",
          "XML sitemap & schema markup",
          "Post-launch support & training",
        ],
      },
    ],
  },
  {
    id: "social-media",
    navLabel: "Social Media",
    eyebrow: "SOCIAL MEDIA MANAGEMENT",
    title: "Build an Audience That Actually Buys",
    description:
      "Strategic content creation, reel editing, daily engagement, and data-driven growth across Instagram, LinkedIn, Facebook & YouTube — all handled by one Noida-based team.",
    bullets: [
      "Custom monthly content calendar & conversion copywriting",
      "Short-form reels, carousels, stories & motion graphics",
      "Active community management & DM enquiry handling",
      "Clear monthly performance reports tied to leads",
    ],
    summaryTitle: "Consistent presence",
    summarySubtitle: "Content and community",
    summaryNote: "Planned around your audience",
    includedTags: ["Content Calendar", "Reels & Carousels", "Community", "Monthly Reporting"],
    quoteHref: "/free-consultation",
    detailHref: "/social-media-marketing-agency-noida",
    accordionId: "accordion-social-media",
    accordionColumns: [
      {
        heading: "Strategy & Positioning",
        items: [
          "Audience & niche positioning",
          "Monthly hook & pillar planning",
          "Visual grid & brand voice guide",
        ],
      },
      {
        heading: "Content Production",
        items: [
          "Short-form reels & vertical edits",
          "Educational & product carousels",
          "Story sequences & launch assets",
        ],
      },
      {
        heading: "Distribution & Analytics",
        items: [
          "Peak-time scheduling & hashtags",
          "Comment & DM response playbook",
          "Monthly reach, saves & lead report",
        ],
      },
    ],
  },
  {
    id: "digital-marketing",
    navLabel: "Digital Marketing",
    eyebrow: "DIGITAL MARKETING",
    title: "Reach Your Buyers — Not Just Anyone",
    description:
      "SEO, Google Ads & Meta ads campaigns engineered around buyer intent. We turn ad spend into predictable leads and revenue for businesses across Noida & Delhi NCR.",
    bullets: [
      "High-intent keyword research & local/on-page SEO",
      "Google Search, Shopping & Performance Max management",
      "Meta (Instagram & Facebook) retargeting & lead funnels",
      "Transparent ROI & cost-per-lead reporting every month",
    ],
    summaryTitle: "Intent-led activity",
    summarySubtitle: "Strategy before spend",
    summaryNote: "Measured against business goals",
    includedTags: ["Keyword Research", "On-Page SEO", "Ad Setup", "A/B Testing"],
    quoteHref: "/free-consultation",
    detailHref: "/delhi/digital-marketing",
    accordionId: "accordion-digital-marketing",
    accordionColumns: [
      {
        heading: "Search & Local SEO",
        items: [
          "Google Business Profile optimisation",
          "Technical & on-page SEO fixes",
          "Delhi NCR local landing pages",
        ],
      },
      {
        heading: "Paid Acquisition",
        items: [
          "Google Search & Display campaigns",
          "Meta Lead Gen & WhatsApp click ads",
          "Creative & copy split testing",
        ],
      },
      {
        heading: "Conversion Tracking",
        items: [
          "Server & pixel conversion tracking",
          "Dedicated high-converting landing pages",
          "Bi-weekly optimisation & reporting",
        ],
      },
    ],
  },
  {
    id: "photo-video",
    navLabel: "Photo & Video",
    eyebrow: "PHOTO & VIDEO PRODUCTION",
    title: "Visuals That Stop the Scroll",
    description:
      "Product photography, brand films, event coverage, reels & podcast production across Noida & Delhi NCR. Cinema-grade gear, creative direction, and fast turnaround.",
    bullets: [
      "Product, lifestyle, founder & commercial brand photography",
      "Vertical short-form reels & long-form brand documentaries",
      "Corporate events, launches, salons, cafes & showroom shoots",
      "Color grading, sound design, captions & fast delivery",
    ],
    summaryTitle: "Made for context",
    summarySubtitle: "Platform-ready content",
    summaryNote: "Direction through delivery",
    includedTags: ["Creative Direction", "Studio & On-Location", "Color Grading", "Reels Editing"],
    quoteHref: "/free-consultation",
    detailHref: "/delhi/photo-videography",
    accordionId: "accordion-photo-video",
    accordionColumns: [
      {
        heading: "Pre-Production",
        items: [
          "Concept, moodboard & shot list",
          "Scripting & hook planning",
          "Location & talent coordination",
        ],
      },
      {
        heading: "Production Crew",
        items: [
          "4K cinema cameras & studio lighting",
          "Gimbal motion & crisp wireless audio",
          "On-set art & creative direction",
        ],
      },
      {
        heading: "Post-Production",
        items: [
          "Paced social & commercial edits",
          "Color grading & motion typography",
          "9:16, 1:1 & 16:9 exports",
        ],
      },
    ],
  },
];

export const additionalServices = [
  {
    title: "WordPress Development",
    description:
      "Custom themes, WooCommerce stores, and fast editorial CMS builds engineered for easy team updates.",
    href: "/delhi/wordpress-development",
  },
  {
    title: "Shopify Development",
    description:
      "Conversion-optimised Shopify storefronts tailored for Indian D2C brands — from UX setup to custom liquid sections.",
    href: "/delhi/shopify-development",
  },
  {
    title: "Podcast & Studio Shoots",
    description:
      "Multi-cam video podcast production, crisp audio mastering, and viral vertical cutdowns ready for Reels & Shorts.",
    href: "/delhi/photo-videography",
  },
];

export const serviceDetailsBySlug: Record<ServiceSlug, ServiceDetailSpec> = {
  "website-development": {
    slug: "website-development",
    navTitle: "Website Development",
    eyebrow: "WEB DEVELOPMENT · NOIDA & DELHI NCR",
    headline: "High-speed websites built to",
    accentWord: "convert.",
    lead: "We design and engineer custom websites in Noida for ambitious brands across Delhi NCR — combining conversion copy, editorial UI, and Core Web Vitals performance.",
    visualType: "sitemap",
    whyChoose: [
      {
        title: "Custom Architecture",
        description:
          "Built around your customer journey and conversion goals — never shoehorned into bloated off-the-shelf themes.",
      },
      {
        title: "SEO Optimized Core",
        description:
          "Semantic headings, clean metadata, structured JSON-LD schema, and crawlable routes baked in from day one.",
      },
      {
        title: "Sub-Second Speed",
        description:
          "Modern Next.js & React architecture engineered for crisp mobile interactions and Core Web Vitals.",
      },
    ],
    packages: [
      {
        name: "Starter Website",
        price: "Starting at ₹25,000",
        description: "Ideal for startups, clinics, and local Delhi NCR service businesses.",
        features: [
          "5–7 responsive custom pages",
          "Mobile-first editorial UI",
          "Technical & on-page SEO foundations",
          "Lead & WhatsApp form integration",
          "GA4 analytics + 1 month support",
        ],
      },
      {
        name: "Growth Business Site",
        price: "Starting at ₹55,000",
        featured: true,
        description: "Our flagship package for growing brands investing in content & paid ads.",
        features: [
          "10–15 custom pages + dynamic blog CMS",
          "Custom interactive micro-animations",
          "Dedicated campaign landing pages",
          "Conversion tracking & CRM/Email webhook",
          "3 months priority support & speed tuning",
        ],
      },
      {
        name: "Custom Web App / Scale",
        price: "Custom Quote",
        description: "Tailored multi-region portals, booking systems, or headless commerce builds.",
        features: [
          "Bespoke Next.js App Router architecture",
          "Custom API, portal or payment integrations",
          "Design system & component library",
          "Dedicated engineering & QA sprint",
        ],
      },
    ],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Vercel",
    ],
    faqs: [
      {
        q: "How long does it take to develop a website?",
        a: "Starter websites typically launch within 2–3 weeks, while larger growth sites with custom copy, photography, and CMS features take 4–6 weeks.",
      },
      {
        q: "Do you handle mobile responsiveness and SEO?",
        a: "Yes. Every ClickRise website is engineered mobile-first with clean semantic HTML, metadata, OpenGraph tags, and fast Core Web Vitals.",
      },
      {
        q: "Do you provide post-launch maintenance?",
        a: "Yes — all builds include post-launch support, analytics verification, and optional monthly retainers for ongoing updates and experiments.",
      },
    ],
    otherSlugs: ["wordpress-development", "shopify-development", "digital-marketing"],
  },
  "social-media-management": {
    slug: "social-media-management",
    navTitle: "Social Media Management",
    eyebrow: "SOCIAL MEDIA · NOIDA & DELHI NCR",
    headline: "Consistent content that builds",
    accentWord: "brand trust.",
    lead: "From monthly strategy and reel scripting to shoot coordination, editing, and community replies — we manage your social presence as one cohesive system.",
    visualType: "calendar",
    whyChoose: [
      {
        title: "Scroll-Stopping Creative",
        description:
          "Reels and carousels anchored in crisp visual storytelling, strong 2-second hooks, and clear brand identity.",
      },
      {
        title: "End-to-End Execution",
        description:
          "Strategy, scripting, on-site shoots in Delhi NCR, editing, publishing, and DM follow-up under one roof.",
      },
      {
        title: "Lead-Focused Reporting",
        description:
          "Monthly reviews tracking profile visits, saves, enquiries, and DM conversions — not vanity likes.",
      },
    ],
    packages: [
      {
        name: "Presence Retainer",
        price: "Starting at ₹22,000 / mo",
        description: "Steady, polished visibility for emerging Noida & NCR businesses.",
        features: [
          "12 posts/month (Reels + Carousels)",
          "Story sequence planning & captions",
          "Monthly content calendar & approval",
          "Monthly insights & growth summary",
        ],
      },
      {
        name: "Growth & Shoot Partner",
        price: "Starting at ₹42,000 / mo",
        featured: true,
        description: "Full creative direction + on-location Delhi NCR shoot days every month.",
        features: [
          "18–20 posts/month (10+ custom Reels)",
          "Monthly on-site shoot day in Noida/NCR",
          "Instagram, LinkedIn & YouTube Shorts distribution",
          "Community & DM lead qualification playbook",
        ],
      },
      {
        name: "Full-Stack Brand Scale",
        price: "Custom Quote",
        description: "High-frequency content engine paired with Meta paid amplification.",
        features: [
          "Daily short-form & carousel pipeline",
          "Multiple monthly studio/on-location shoots",
          "Creator/influencer collaboration management",
          "Paid boost & funnel alignment",
        ],
      },
    ],
    techStack: ["Instagram Reels", "LinkedIn", "YouTube Shorts", "Meta Suite", "Premiere Pro", "After Effects"],
    faqs: [
      {
        q: "Do you come to our location in Noida or Delhi NCR to shoot?",
        a: "Yes! Our production team shoots on location across Noida, Delhi, Gurgaon, and Ghaziabad for restaurants, clinics, salons, real estate, and D2C brands.",
      },
      {
        q: "Can we review posts before they go live?",
        a: "Always. You receive a shared monthly calendar and edit previews ahead of schedule for clear, stress-free approvals.",
      },
    ],
    otherSlugs: ["photo-videography", "digital-marketing", "website-development"],
  },
  "photo-videography": {
    slug: "photo-videography",
    navTitle: "Photo & Video Production",
    eyebrow: "VISUAL PRODUCTION · NOIDA & DELHI NCR",
    headline: "Visual stories that make people",
    accentWord: "stop scrolling.",
    lead: "Commercial photography, vertical brand reels, product shoots, founder stories, and event films shot in Noida and across Delhi NCR.",
    visualType: "storyboard",
    whyChoose: [
      {
        title: "Directed for Conversion",
        description:
          "Every frame is storyboarded for how customers actually browse Instagram, Shopify stores, and landing pages.",
      },
      {
        title: "Cinema-Grade Crew",
        description:
          "4K cinema cameras, controlled lighting rigs, macro product lenses, and clean wireless audio.",
      },
      {
        title: "Fast Turnaround",
        description:
          "Tight editing, color grading, and multi-aspect exports delivered ready for paid ads and organic feeds.",
      },
    ],
    packages: [
      {
        name: "Half-Day Brand Shoot",
        price: "Starting at ₹18,000",
        description: "Focused 4-hour production sprint for products, founders, or single-location reels.",
        features: [
          "Up to 4 hours on-location in Noida / NCR",
          "4 edited vertical Reels + 20 retouched photos",
          "Shot list & creative direction included",
          "Delivery within 5 business days",
        ],
      },
      {
        name: "Full-Day Campaign Production",
        price: "Starting at ₹35,000",
        featured: true,
        description: "Complete visual library for websites, ad creatives, and a month of reels.",
        features: [
          "Full 8-hour shoot with lighting & gimbal rig",
          "8–10 edited Reels + 50 high-res brand photos",
          "Ad-ready hook variations (9:16 & 16:9)",
          "Color grading & motion captioning",
        ],
      },
      {
        name: "Monthly Production Retainer",
        price: "Custom Quote",
        description: "Dedicated shoot days and fast weekly edits for active e-commerce & hospitality brands.",
        features: [
          "2+ shoot days every month",
          "Dedicated editor & colorist pipeline",
          "Raw + mastered asset cloud library",
        ],
      },
    ],
    techStack: ["Sony Cinema Line", "DaVinci Resolve", "Premiere Pro", "Lightroom", "Rode Wireless", "Gimbal Rig"],
    faqs: [
      {
        q: "Do you supply both vertical Reels and horizontal website visuals?",
        a: "Yes. We plan framing on set so deliverables work cleanly in 9:16 Reels, 4:5 Instagram feeds, and 16:9 website headers.",
      },
      {
        q: "What industries do you shoot in Delhi NCR?",
        a: "Hospitality, cafes & bars, salons & wellness, D2C skincare/lifestyle, fashion jewellery, real estate, and B2B founders.",
      },
    ],
    otherSlugs: ["social-media-management", "digital-marketing", "shopify-development"],
  },
  "digital-marketing": {
    slug: "digital-marketing",
    navTitle: "Digital Marketing",
    eyebrow: "PERFORMANCE & SEO · NOIDA & DELHI NCR",
    headline: "Campaigns engineered around",
    accentWord: "real buyers.",
    lead: "Full-funnel performance marketing combining Google Search Ads, Meta Lead & E-Commerce Ads, and local Delhi NCR SEO so your budget drives measurable enquiries.",
    visualType: "funnel",
    whyChoose: [
      {
        title: "Intent Before Spend",
        description:
          "We fix landing page messaging, tracking pixels, and offer clarity before scaling daily ad budgets.",
      },
      {
        title: "Creative + Media Alignment",
        description:
          "Because our studio shoots your ad creatives in-house, media buying and creative testing move fast together.",
      },
      {
        title: "Clean Attribution",
        description:
          "GA4 events, Meta Conversions API, WhatsApp click tracking, and transparent weekly lead metrics.",
      },
    ],
    packages: [
      {
        name: "Local SEO & Maps Growth",
        price: "Starting at ₹18,000 / mo",
        description: "Rank across Noida & Delhi NCR for high-intent local searches.",
        features: [
          "Google Business Profile optimisation",
          "Technical & on-page SEO monthly sprint",
          "Local citation & schema setup",
          "Monthly ranking & call/click report",
        ],
      },
      {
        name: "Performance Ads Engine",
        price: "Starting at ₹30,000 / mo",
        featured: true,
        description: "Managed Google Ads + Meta Ads with landing page & creative testing.",
        features: [
          "Google Search & Meta Lead/Sales campaigns",
          "Ad copywriting & 6–8 ad creative variations/mo",
          "Dedicated conversion landing page audit",
          "Bi-weekly optimisation + WhatsApp lead routing",
        ],
      },
      {
        name: "Full-Funnel Growth Partner",
        price: "Custom Quote",
        description: "Combined SEO, paid acquisition, video creatives, and CRO sprints.",
        features: [
          "Multi-channel Google, Meta & YouTube Ads",
          "Monthly creative shoot + ad testing matrix",
          "CRO & A/B landing page iteration",
        ],
      },
    ],
    techStack: ["Google Ads", "Meta Ads Manager", "GA4", "Search Console", "Tag Manager", "Looker Studio"],
    faqs: [
      {
        q: "Is ad spend included in the retainer fee?",
        a: "Ad spend is billed directly to your Google/Meta ad account so you maintain 100% data ownership and billing transparency.",
      },
      {
        q: "How quickly do paid campaigns generate leads?",
        a: "Google Search & Meta lead campaigns typically start generating qualified enquiries within the first 7–14 days once tracking and landing pages are live.",
      },
    ],
    otherSlugs: ["website-development", "social-media-management", "photo-videography"],
  },
  "wordpress-development": {
    slug: "wordpress-development",
    navTitle: "WordPress Development",
    eyebrow: "WORDPRESS · NOIDA & DELHI NCR",
    headline: "Flexible WordPress builds without",
    accentWord: "the bloat.",
    lead: "Custom WordPress themes, ACF block systems, and WooCommerce sites engineered for fast load speeds and effortless editorial publishing.",
    visualType: "cms",
    whyChoose: [
      {
        title: "Clean Custom Blocks",
        description:
          "Your team can publish new landing pages and blog posts in minutes without breaking layout consistency.",
      },
      {
        title: "Speed & Security First",
        description:
          "Minimal plugin footprint, object caching, image compression, and hardened security headers.",
      },
      {
        title: "SEO-Ready Publishing",
        description:
          "Schema, XML sitemaps, and clean permalink structures ready for organic growth.",
      },
    ],
    packages: [
      {
        name: "Business WordPress Site",
        price: "Starting at ₹22,000",
        description: "Clean, fast editorial or service company site built on lightweight blocks.",
        features: [
          "Custom mobile-first layout",
          "Easy visual content editor setup",
          "Yoast/RankMath SEO & speed setup",
          "1 month post-launch support",
        ],
      },
      {
        name: "Custom Theme / WooCommerce",
        price: "Starting at ₹45,000",
        featured: true,
        description: "Tailored brand design system or full WooCommerce Indian payment setup.",
        features: [
          "Custom child/block theme engineering",
          "Razorpay / UPI / Shiprocket integration",
          "Core Web Vitals caching & CDN setup",
          "Team walkthrough & documentation",
        ],
      },
      {
        name: "Enterprise / Migration",
        price: "Custom Quote",
        description: "Legacy site redesigns, speed rescues, and multi-author editorial portals.",
        features: [
          "Zero-downtime URL redirect mapping",
          "Custom post types & ACF architecture",
          "Ongoing security & backup SLA",
        ],
      },
    ],
    techStack: ["WordPress", "WooCommerce", "ACF Pro", "PHP 8", "Tailwind CSS", "Cloudflare"],
    faqs: [
      {
        q: "Can we update text, blogs, and images ourselves after launch?",
        a: "Yes — we configure clean custom fields and provide a quick video walkthrough so your team can edit safely without coding.",
      },
    ],
    otherSlugs: ["website-development", "shopify-development", "digital-marketing"],
  },
  "shopify-development": {
    slug: "shopify-development",
    navTitle: "Shopify Development",
    eyebrow: "SHOPIFY · NOIDA & DELHI NCR",
    headline: "Shopify storefronts built for",
    accentWord: "higher AOV.",
    lead: "High-converting Shopify stores designed for Indian D2C brands — pairing clean product storytelling, mobile-first checkout flow, and fast visual merchandising.",
    visualType: "commerce",
    whyChoose: [
      {
        title: "Built for Mobile Shoppers",
        description:
          "Thumb-friendly sticky carts, quick variant selectors, and fast image galleries optimised for Instagram ad traffic.",
      },
      {
        title: "Indian D2C Ready",
        description:
          "Seamless integration with UPI/Razorpay/Cashfree, Shiprocket, WhatsApp order alerts, and GST invoicing.",
      },
      {
        title: "AOV & Conversion Features",
        description:
          "Slide-out progress cart drawers, bundles, trust badges, and Meta/GA4 e-commerce event tracking.",
      },
    ],
    packages: [
      {
        name: "Launch Storefront",
        price: "Starting at ₹30,000",
        description: "Clean, fast Shopify setup ready for your first D2C product line.",
        features: [
          "Customised premium Shopify OS 2.0 layout",
          "Up to 25 products, collections & filters",
          "UPI / COD / shipping partner configuration",
          "Meta Pixel & GA4 purchase tracking",
        ],
      },
      {
        name: "D2C Conversion Build",
        price: "Starting at ₹60,000",
        featured: true,
        description: "Bespoke Shopify Liquid sections engineered to convert paid social traffic.",
        features: [
          "Custom Liquid sections & branded PDP layout",
          "Slide-out upsell cart & bundle offers",
          "WhatsApp abandoned-cart & review apps",
          "Speed audit & 2 months support",
        ],
      },
      {
        name: "Shopify Plus / Custom",
        price: "Custom Quote",
        description: "Multi-currency storefronts, custom apps, or headless Hydrogen builds.",
        features: [
          "Bespoke UX research & CRO sprints",
          "ERP / inventory sync & custom checkout UI",
          "Dedicated retainer team",
        ],
      },
    ],
    techStack: ["Shopify OS 2.0", "Liquid", "JavaScript", "Razorpay / UPI", "Shiprocket", "Meta CAPI"],
    faqs: [
      {
        q: "Can you shoot our product photos and Reels alongside building the Shopify store?",
        a: "Yes — bundling product photography + vertical ad reels with your Shopify launch keeps your visual brand cohesive and cuts launch time in half.",
      },
    ],
    otherSlugs: ["photo-videography", "digital-marketing", "website-development"],
  },
};
