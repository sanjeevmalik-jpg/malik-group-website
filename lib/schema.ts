import { areaServed, site, socialLinks } from "@/lib/site";
import type { Crumb, FaqItem } from "@/lib/seo";
import { indianFaqs } from "@/lib/seo";

const sameAs = [site.zillowUrl, site.googleBusinessUrl, site.searchUrl, ...socialLinks.map((link) => link.href)];

const languages = site.languages.map((name) => ({
  "@type": "Language",
  name,
}));

// His name in Hindi (Devanagari) and Urdu script, for people who search in those languages.
const nativeNames = ["संजीव मलिक", "سنجیو ملک"];

const personId = `${site.url}/#sanjeev-malik`;
const expId = `${site.url}/#exp-realty`;
const orgId = `${site.url}/#malik-group`;

const expRealty = {
  "@type": "Organization",
  "@id": expId,
  name: "eXp Realty LLC",
  url: "https://www.exprealty.com/",
};

export const siteGraphSchema = {
  "@context": "https://schema.org",
  "@graph": [
    expRealty,
    {
      "@type": "Person",
      "@id": personId,
      name: site.agent,
      alternateName: nativeNames,
      honorificSuffix: "MBA, GRI",
      jobTitle: "Broker Associate",
      description: `Sanjeev Malik, MBA, GRI, is a Broker Associate with eXp Realty LLC and has received five consecutive eXp Realty ICON Agent awards.`,
      telephone: "+1-321-297-3009",
      email: site.email,
      url: `${site.url}/`,
      image: `${site.url}${site.portrait.src}`,
      award: "Five consecutive eXp Realty ICON Agent awards",
      knowsLanguage: languages,
      worksFor: { "@id": expId },
      hasCredential: [
        "MBA",
        "MS, Engineering",
        "GRI (Graduate, REALTOR Institute), earned 2016",
      ],
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "University of Central Florida",
      },
      sameAs,
    },
    {
      "@type": "RealEstateAgent",
      "@id": `${site.url}/#agent`,
      name: site.agent,
      honorificSuffix: "MBA, GRI",
      telephone: "+1-321-297-3009",
      email: site.email,
      url: `${site.url}/`,
      image: `${site.url}${site.portrait.src}`,
      award: "Five consecutive eXp Realty ICON Agent awards",
      description: `Sanjeev Malik, MBA, GRI, is a Broker Associate with eXp Realty LLC. He has lived in Central Florida since 1999. He has received five consecutive eXp Realty ICON Agent awards, holds an MBA and a master's degree in engineering, and earned the GRI in 2016. He works in English, Hindi, Punjabi, and Urdu.`,
      knowsLanguage: languages,
      areaServed: [...areaServed],
      worksFor: { "@id": expId },
      sameAs,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sanford",
        addressRegion: "FL",
        addressCountry: "US",
      },
    },
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/sanjeev-malik-real-estate-logo.png`,
      telephone: "+1-321-297-3009",
      email: site.email,
      employee: { "@id": personId },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      name: site.name,
      url: `${site.url}/`,
      publisher: { "@id": orgId },
      inLanguage: "en",
    },
  ],
};

export function faqPageSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? `${site.url}/` : `${site.url}${item.path}`,
    })),
  };
}

export function serviceSchema({
  name,
  description,
  path,
}: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${site.url}${path}`,
    serviceType: name,
    provider: { "@id": personId },
    areaServed: [...areaServed],
    availableLanguage: [...site.languages],
  };
}

export const indianAgentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  // Same @id as the site-wide agent, so search engines read one Sanjeev Malik, not two.
  "@id": `${site.url}/#agent`,
  name: "Sanjeev Malik",
  alternateName: nativeNames,
  honorificSuffix: "MBA, GRI",
  url: `${site.url}/indian-realtor-orlando`,
  image: `${site.url}${site.portrait.src}`,
  award: "Five consecutive eXp Realty ICON Agent awards",
  telephone: "+1-321-297-3009",
  email: site.email,
  jobTitle: "Broker Associate",
  description:
    "Indian realtor in Orlando, Sanford, Lake Mary, and Central Florida who speaks Hindi, Urdu, and Punjabi. Broker Associate with eXp Realty LLC. Helps clients buy and sell in English, Hindi, Punjabi, and Urdu.",
  worksFor: { "@id": expId },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Sanford",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: [...areaServed, "Florida"],
  knowsLanguage: languages,
  hasCredential: ["MBA", "MS, Engineering", "GRI (Graduate, REALTOR Institute), earned 2016"],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University of Central Florida",
  },
  sameAs,
};

// The language service the Indian realtor page describes, for searches like
// "Indian realtor Orlando", "Indian realtor Sanford" and "Hindi / Urdu realtor".
export const indianServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Indian realtor in Orlando, Sanford, and Central Florida",
  description:
    "Home buying and selling help in Hindi, Urdu, Punjabi, and English from Sanjeev Malik, a Broker Associate with eXp Realty LLC, in Orlando, Sanford, Lake Mary, and across Central Florida.",
  url: `${site.url}/indian-realtor-orlando`,
  serviceType: [
    "Indian realtor",
    "Hindi speaking realtor",
    "Urdu speaking realtor",
    "Punjabi speaking realtor",
  ],
  provider: { "@id": `${site.url}/#agent` },
  areaServed: [...areaServed, "Florida"],
  availableLanguage: [...site.languages],
};

export const indianFaqSchema = faqPageSchema(indianFaqs());

export function mortgageAppSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Central Florida mortgage calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    url: `${site.url}/mortgage`,
    description:
      "Estimate a monthly mortgage payment for a Central Florida home. The interest rate is an editable example, not a lender quote.",
    provider: { "@id": personId },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };
}
