export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  linkedin?: string;
}

export interface ClientPartner {
  id: string;
  name: string;
  tagline: string;
  /** Optional PNG/SVG path in /public/clientlogos/ when real logos are added */
  logoSrc?: string;
}

export const siteConfig = {
  brandName: "ClickRise Productions",
  shortName: "ClickRise",
  tagline:
    "Strategy, content production and digital experiences, working together to make your brand easier to notice, remember and choose.",
  city: "Noida",
  regionLabel: "Noida · Delhi NCR",
  address: "Noida, Delhi NCR, Uttar Pradesh, India",
  serviceCities: ["Noida", "Delhi", "Gurgaon", "Ghaziabad"],
  email: "admin@clickriseproductions.com",
  phoneDisplay: "+91 85279 12149",
  phoneHref: "tel:+918527912149",
  whatsappNumber: "918527912149",
  whatsappMessage:
    "Hi ClickRise Productions! I'm interested in your services. Can we discuss my project?",
  businessHours: {
    weekdays: "Monday – Friday: 9:00 AM – 6:00 PM IST",
    saturday: "Saturday: 10:00 AM – 4:00 PM IST",
    sunday: "Sunday: By appointment",
  },
  /** Add real URLs later; buttons remain styled & gracefully link to /contact when empty */
  socials: {
    instagram: "",
    facebook: "",
    linkedin: "",
  } as SocialLinks,
  /** Update with your real Google Business Profile review URL & count when live */
  googleReviews: {
    rating: "5.0",
    outOf: "5",
    caption: "Verified Delhi NCR client feedback",
    helperText:
      "Google Reviews profile link will be connected here once verified.",
    ctaLabel: "Read reviews on Google",
    url: "",
  },
  /** Swap with real client logo files in public/clientlogos/ anytime */
  clientPartners: [
    { id: "p1", name: "Noida D2C Lab", tagline: "E-Commerce & Reels" },
    { id: "p2", name: "Aurelia Wellness", tagline: "Brand & Social" },
    { id: "p3", name: "UrbanCraft NCR", tagline: "Web & Paid Ads" },
    { id: "p4", name: "Saffron Table", tagline: "Photo & Video" },
    { id: "p5", name: "Veda Clinics", tagline: "Local SEO & Leads" },
    { id: "p6", name: "Kinetik Studio", tagline: "Shopify & Growth" },
  ] as ClientPartner[],
};

export function getWhatsAppUrl(customText?: string): string {
  const msg = encodeURIComponent(customText || siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${msg}`;
}
