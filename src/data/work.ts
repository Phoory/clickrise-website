export interface PortfolioReelItem {
  id: string;
  src: string;
  title: string;
  category: string;
  description: string;
}

/**
 * Both local reels from /reel/ (copied to /public/reels/reel-1.mp4 and /public/reels/reel-2.mp4)
 * are used across the Hero, Studio Intro, and /work portfolio grid.
 * Replace the files in /public/reels/ or extend this array whenever you add new reels.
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

export const portfolioReels: PortfolioReelItem[] = [
  {
    id: "work-01",
    src: "/reels/reel-1.mp4",
    title: "Commercial brand showreel",
    category: "COMMERCIAL VIDEO",
    description:
      "A short-form commercial edit built for vertical social feeds, keeping product pacing and brand mood front and centre.",
  },
  {
    id: "work-02",
    src: "/reels/reel-2.mp4",
    title: "Studio & brand story edit",
    category: "BRAND STORYTELLING",
    description:
      "People-first creative direction capturing authentic studio energy and polished commercial framing for social growth.",
  },
  {
    id: "work-03",
    src: "/reels/reel-1.mp4",
    title: "High-retention product reel",
    category: "PRODUCT & LIFESTYLE",
    description:
      "Designed with crisp 2-second visual hooks and clean typography overlays to lift watch time and profile clicks.",
  },
  {
    id: "work-04",
    src: "/reels/reel-2.mp4",
    title: "Founder & team spotlight",
    category: "SOCIAL MEDIA CREATIVE",
    description:
      "Consistent founder-led storytelling edited for Instagram Reels, LinkedIn video, and YouTube Shorts.",
  },
  {
    id: "work-05",
    src: "/reels/reel-1.mp4",
    title: "Paid ad creative variation",
    category: "PERFORMANCE VIDEO",
    description:
      "Thumb-stopping Meta Ads creative formatted for 9:16 Reels placement with clear call-to-action pacing.",
  },
  {
    id: "work-06",
    src: "/reels/reel-2.mp4",
    title: "Noida studio atmosphere film",
    category: "VISUAL PRODUCTION",
    description:
      "Behind-the-scenes craft and on-location visual storytelling produced for ambitious Delhi NCR businesses.",
  },
  {
    id: "work-07",
    src: "/reels/reel-1.mp4",
    title: "Launch campaign teaser",
    category: "CAMPAIGN LAUNCH",
    description:
      "Dynamic motion cuts built to generate curiosity and WhatsApp enquiries ahead of product drops.",
  },
  {
    id: "work-08",
    src: "/reels/reel-2.mp4",
    title: "Brand identity showcase",
    category: "CREATIVE DIRECTION",
    description:
      "Cohesive visual language pairing colour, pacing, and sound design to make brands impossible to scroll past.",
  },
];
