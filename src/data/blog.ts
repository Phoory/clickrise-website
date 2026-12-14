export interface BlogPost {
  slug: string;
  number: string;
  title: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  featured?: boolean;
  isNew?: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: "best-social-media-marketing-agency-in-noida-guide",
    number: "01",
    title: "How to Choose the Best Social Media Marketing Agency in Noida (2026 Guide)",
    excerpt:
      "Comparing social media marketing agencies in Noida? Use this practical checklist covering on-site shoots, Reels retention, Meta Ads ROI, and transparent pricing.",
    category: "Social Media Marketing",
    tags: [
      "social media marketing agency in noida",
      "social media marketing agencies in noida",
      "instagram reels noida",
      "meta ads noida",
    ],
    date: "Dec 14, 2026",
    readTime: "7 min read",
    featured: true,
    isNew: true,
    sections: [
      {
        heading: "What Separates Top Social Media Marketing Agencies in Noida",
        paragraphs: [
          "Noida is packed with cafes in Sector 18 and 104, B2B and SaaS firms in Sector 62, 63, and 135, clinics across Greater Noida, and fast-growing D2C brands. Generic stock templates no longer stand out in local feeds.",
          "The strongest social media marketing agency in Noida pairs creative strategy with in-house on-location filming, sharp Reels editing, and measurable Meta Ads lead generation.",
        ],
        bullets: [
          "Ask whether the agency shoots on-location in Noida with their own lighting and audio crew instead of outsourcing.",
          "Check if monthly reports track real enquiries, WhatsApp clicks, and cost per lead rather than vanity reach alone.",
          "Confirm your ad account and page assets remain 100% owned by your business.",
        ],
      },
      {
        heading: "Typical Social Media Retainer Pricing in Noida",
        paragraphs: [
          "Most reputable Noida agencies structure monthly packages between ₹20,000–₹25,000 for consistent posting calendars and ₹40,000+ when monthly on-site 4K shoot days, high-volume Instagram Reels, and Meta Ads optimization are included.",
        ],
      },
    ],
  },
  {
    slug: "google-ads-agency-noida-delhi-ncr-checklist",
    number: "02",
    title: "Google Ads in Noida & Delhi NCR: 9 Checks Before You Increase Ad Spend",
    excerpt:
      "Before raising your Google Ads budget, audit keyword intent, conversion tracking, negative lists, and landing page speed so every click counts.",
    category: "Digital Marketing",
    tags: ["google ads", "noida marketing", "lead generation", "ppc checklist"],
    date: "Dec 11, 2026",
    readTime: "8 min read",
    featured: false,
    isNew: true,
    sections: [
      {
        heading: "Why Scaling Unaudited Campaigns Burns Budget",
        paragraphs: [
          "Across Noida and Delhi NCR, competition for high-intent search terms has pushed cost-per-click higher across real estate, clinics, salons, and B2B services. Doubling budget on a leaky funnel only doubles wasted spend.",
          "Before increasing daily caps, ensure your search term report, conversion tracking, and landing page load time are locked down.",
        ],
        bullets: [
          "Verify primary conversions (thank-you page & WhatsApp click events) rather than page-view vanity goals.",
          "Audit Search Terms weekly and add broad-match negative keywords to block job seekers and irrelevant cities.",
          "Match ad headline promise directly to the above-the-fold H1 on your landing page.",
        ],
      },
      {
        heading: "Align Creative & Landing Pages",
        paragraphs: [
          "Fast Next.js landing pages with sub-second response and clear Noida / Delhi NCR proof consistently cut cost-per-acquisition by 20–35% compared to generic homepages.",
        ],
      },
    ],
  },
  {
    slug: "salon-instagram-appointment-enquiries-delhi-ncr",
    number: "02",
    title: "How Local Brands in Delhi NCR Turn Instagram Views Into Real Enquiries",
    excerpt:
      "A practical Instagram playbook for lifestyle, salon, and retail brands: what to film, how to structure reel hooks, and turning DMs into bookings.",
    category: "Social Media Marketing",
    tags: ["instagram reels", "social media noida", "content strategy", "dm funnel"],
    date: "Dec 08, 2026",
    readTime: "7 min read",
    isNew: true,
    sections: [
      {
        heading: "Views Alone Don't Pay the Bills",
        paragraphs: [
          "Trending audio clips bring passive views from outside your service radius. Local businesses in Noida, Gurgaon, and Delhi need geo-relevant hooks and visual proof that convert nearby buyers.",
        ],
        bullets: [
          "Lead the first 1.8 seconds with transformation, close-up craft, or a clear local callout.",
          "Pin 3 proof posts at the top of your grid: signature service, client testimonial, and how to book.",
          "Include an instant WhatsApp or DM keyword trigger in every caption.",
        ],
      },
    ],
  },
  {
    slug: "real-estate-social-media-marketing-delhi-ncr",
    number: "03",
    title: "High-Intent Video & Funnel Strategy for Noida & Delhi NCR Brands",
    excerpt:
      "A 30-day content and landing page blueprint connecting short-form vertical video production with WhatsApp and consultation lead capture.",
    category: "Photo & Video Production",
    tags: ["video production", "reels", "delhi ncr", "brand storytelling"],
    date: "Dec 04, 2026",
    readTime: "9 min read",
    isNew: true,
    sections: [
      {
        heading: "Shoot Once, Distribute Everywhere",
        paragraphs: [
          "One well-planned full-day shoot in Noida can power your hero website showreel, a month of Instagram Reels, and 6 distinct Meta ad creative angles.",
        ],
        bullets: [
          "Capture 3 hook openings for every main talking point or product showcase.",
          "Frame shots with safe margins for both 9:16 vertical Reels and 16:9 website banners.",
        ],
      },
    ],
  },
  {
    slug: "nextjs-vs-wordpress-for-growing-brands",
    number: "04",
    title: "Next.js vs WordPress: Choosing the Right Stack for Your Brand Website",
    excerpt:
      "An honest breakdown of speed, SEO, maintenance cost, and editing flexibility when picking between custom Next.js and WordPress.",
    category: "Website Development",
    tags: ["nextjs", "wordpress", "web design noida", "core web vitals"],
    date: "Nov 28, 2026",
    readTime: "6 min read",
    sections: [
      {
        heading: "Speed, Security & Editorial Control",
        paragraphs: [
          "Next.js shines for ultra-fast marketing websites, custom micro-interactions, and high paid-ad conversion rates, while WordPress remains a solid option when teams publish heavy daily editorial content with minimal developer involvement.",
        ],
      },
    ],
  },
  {
    slug: "shopify-conversion-checklist-indian-d2c",
    number: "05",
    title: "Shopify Conversion Checklist for Indian D2C Brands Scaling Paid Ads",
    excerpt:
      "Fix mobile cart friction, UPI trust signals, and product gallery storytelling before spending on Meta and Google Shopping campaigns.",
    category: "Shopify & E-Commerce",
    tags: ["shopify", "d2c india", "cro", "ecommerce"],
    date: "Nov 21, 2026",
    readTime: "7 min read",
    sections: [
      {
        heading: "Design for Thumb-First Instagram Traffic",
        paragraphs: [
          "Over 85% of Indian D2C traffic arrives on mobile from Instagram Reels and Meta Ads. Keep pricing, delivery timelines, and Add-to-Cart crisp above the fold.",
        ],
      },
    ],
  },
  {
    slug: "local-seo-noida-google-business-profile",
    number: "06",
    title: "How to Rank Your Noida Business in Google Maps & Local Search",
    excerpt:
      "Step-by-step Google Business Profile optimisation, service-area signals, and local landing page structure for Delhi NCR searches.",
    category: "Digital Marketing",
    tags: ["local seo", "noida", "google maps", "seo"],
    date: "Nov 14, 2026",
    readTime: "6 min read",
    sections: [
      {
        heading: "Consistency Builds Local Authority",
        paragraphs: [
          "Pairing accurate NAP citations, fresh geo-tagged project photos, and structured local schema helps Google connect your Noida office to searches across Delhi NCR.",
        ],
      },
    ],
  },
];

export const blogCategories = Array.from(
  blogPosts.reduce((map, post) => {
    map.set(post.category, (map.get(post.category) ?? 0) + 1);
    return map;
  }, new Map<string, number>())
).map(([name, count]) => ({ name, count }));

export const allBlogTags = Array.from(
  new Set(blogPosts.flatMap((p) => p.tags))
);
