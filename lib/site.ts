export const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/SanjeevMalikTeam" },
  { name: "Instagram", href: "https://www.instagram.com/sanjeev_malik10/" },
  { name: "TikTok", href: "https://www.tiktok.com/@sanjeevmalik000" },
  { name: "X", href: "https://x.com/chidabas" },
  { name: "YouTube", href: "https://www.youtube.com/@sanjeevmalik" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/sanjeev-malik-ms-mba-0b51571" },
  { name: "Pinterest", href: "https://in.pinterest.com/sanjeev5070/" },
] as const;

export const site = {
  name: "Sanjeev Malik Real Estate",
  url: "https://sanjeevmalik.com",
  agent: "Sanjeev Malik",
  title: "Broker Associate, eXp Realty LLC",
  brokerage: "eXp Realty LLC",
  license: "BK3313715",
  phoneDisplay: "(321) 297-3009",
  phoneTel: "tel:+13212973009",
  smsTel: "sms:+13212973009",
  email: "sanjeev.malik@gmail.com",
  searchUrl: "https://sanjeevmalik.exprealty.com/",
  valuationUrl: "https://sanjeevmalik.exprealty.com/seller/valuation/",
  zillowUrl: "https://www.zillow.com/profile/SanjeevMalikTeam/",
  googleBusinessUrl:
    "https://www.google.com/maps/place/Sanjeev+Malik+-+Florida+Real+Estate+Agent/data=!4m7!3m6!1s0x88c36b82c55f3403:0xcb31c0fca252817a!8m2!3d28.555142!4d-81.417667!16s%2Fg%2F11rtsktgsy",
  // Same Google Business Profile, opened on the Reviews tab.
  googleReviewsUrl:
    "https://www.google.com/maps/place/Sanjeev+Malik+-+Florida+Real+Estate+Agent/data=!4m8!3m7!1s0x88c36b82c55f3403:0xcb31c0fca252817a!8m2!3d28.555142!4d-81.417667!9m1!1b1!16s%2Fg%2F11rtsktgsy",
  // Read on the Google Business Profile on 2026-12-12: 5.0 stars, 168 reviews.
  googleRating: 5.0,
  googleRatingChecked: "December 2026",
  leadSource: "sanjeevmalik.com website",
  // Public GA4 Measurement ID (property "sanjeevMalik.com" in Sanjeev's Google Analytics).
  gaMeasurementId: "G-KNB3G0P0RG",
  languages: ["English", "Hindi", "Punjabi", "Urdu"] as const,
  areas: [
    "Lake Mary",
    "Sanford",
    "Longwood",
    "Winter Springs",
    "Oviedo",
    "Deltona",
    "DeBary",
    "DeLand",
    "Orlando",
  ] as const,
  counties: ["Seminole", "Volusia", "Orange", "Osceola"] as const,
  disclosure:
    "Sanjeev Malik is a licensed real estate Broker Associate with eXp Realty LLC.",
  portrait: {
    src: "/sanjeev-malik.jpg",
    width: 640,
    height: 682,
    alt: "Sanjeev Malik, Broker Associate, eXp Realty",
  },
  iconAgent: {
    src: "/exp-icon-agent.png",
    width: 500,
    height: 500,
    alt: "eXp Realty ICON Agent",
    label: "eXp Realty ICON Agent",
  },
} as const;

/** Mortgage origination details. Sanjeev originates loans through NEXA Mortgage, LLC. */
export const mortgage = {
  applyUrl: "https://app.bevri.ai/apply/2548934",
  qrSrc: "/mortgage-application-qr.svg",
  originator: "Sanjeev Malik",
  originatorNmls: "2548934",
  floridaLicense: "LO136549",
  company: "NEXA Mortgage, LLC",
  companyNmls: "1660690",
  originatorNmlsUrl: "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/2548934",
  companyNmlsUrl: "https://www.nmlsconsumeraccess.org/EntityDetails.aspx/COMPANY/1660690",
} as const;

const mortgageMenu = [
  { href: "/mortgage", label: "Home Financing", icon: "bank" },
  { href: "/mortgage#calculator", label: "Mortgage Calculator", icon: "calculator" },
  { href: "/mortgage#apply", label: "Apply for a Mortgage", icon: "form" },
] as const;

const services = [
  { href: "/buy", label: "Buy a Home", icon: "house" },
  { href: "/sell", label: "Sell a Home", icon: "key" },
  { href: "/relocation", label: "Relocation", icon: "truck" },
  { href: "/investing", label: "Real Estate Investing", icon: "chart" },
  { href: site.valuationUrl, label: "What's My Home Worth?", icon: "calculator" },
] as const;

const localLiving = [
  { href: "/communities", label: "Communities", icon: "pin" },
  { href: "/events", label: "Local Events", icon: "calendar" },
  { href: "/things-to-do", label: "Things to Do", icon: "compass" },
  { href: "/area-guides", label: "Area Guides", icon: "book" },
] as const;

const aboutMenu = [
  { href: "/about", label: "Meet Sanjeev", icon: "person" },
  { href: "/about#team", label: "Meet the Team", icon: "people" },
  { href: "/about#credentials", label: "Awards & Credentials", icon: "award" },
] as const;

const reviewsMenu = [
  { href: "/reviews", label: "Client Reviews", icon: "star" },
  { href: "/reviews#video-testimonials", label: "Video Testimonials", icon: "play" },
] as const;

// Dropdowns in the header, shown first and in this order.
export const navGroups = [
  { id: "services", label: "Real Estate", items: services },
  { id: "mortgage", label: "Mortgage", items: mortgageMenu },
  { id: "local-living", label: "Local Living", items: localLiving },
  { id: "about", label: "About", items: aboutMenu },
  { id: "reviews", label: "Reviews", items: reviewsMenu },
] as const;

// Every page link, in order (the footer lists them all).
export const nav = [
  ...services,
  ...mortgageMenu,
  ...localLiving,
  ...aboutMenu,
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
  { href: "/blog", label: "Blog" },
] as const;

export const areaServed = [
  "Orlando, FL",
  "Lake Mary, FL",
  "Sanford, FL",
  "Longwood, FL",
  "Winter Springs, FL",
  "Oviedo, FL",
  "Winter Park, FL",
  "Deltona, FL",
  "DeBary, FL",
  "DeLand, FL",
  "Seminole County, FL",
  "Volusia County, FL",
  "Orange County, FL",
  "Osceola County, FL",
  "Central Florida",
] as const;
