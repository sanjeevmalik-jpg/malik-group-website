import type { NextConfig } from "next";

// Blog posts from the previous site, each sent to the closest current page.
// Listed one by one (no /blog wildcard) because redirects run before pages.
const oldBlogPosts: Record<string, string> = {
  "how-to-get-the-best-mortgage-rates-in-orlando-fl": "/blog/central-florida-mortgage-rates-and-insurance",
  "demystifying-home-financing-mortgage-types-pre-approval-process-and-financing-options": "/mortgage",
  "understanding-home-financing-a-simple-overview-of-mortgage-options": "/mortgage",
  "a-guide-to-mortgage-types-and-financing-options": "/mortgage",
  "whats-happening-in-sanford-fls-real-estate-market-right-now": "/communities/sanford",
  "lake-mary-living-real-estate-mastery-with-sanjeev-malik": "/communities/lake-mary",
  "what-to-look-for-when-choosing-the-right-neighborhood-in-lake-mary-fl": "/communities/lake-mary",
  "choosing-the-best-neighborhood-in-winter-springs-fl": "/communities/winter-springs",
  "how-technology-is-changing-the-homebuying-process-in-oviedo-fl": "/communities/oviedo",
  "your-guide-to-buying-a-home-in-winter-park-fl": "/buy",
  "renting-vs-buying-in-maitland-fl-which-is-right-for-you": "/buy",
  "the-first-time-buyers-journey-a-step-by-step-guide-to-home-buying": "/buy",
  "the-home-inspection-guide-making-informed-choices-when-buying-your-dream-home": "/buy",
  "how-to-choose-the-best-sites-for-home-buying": "/buy",
  "7819-syracuse-drive-clermont-fl-34714": "/buy",
  "active-3851-wingward-avenue-orlando-fl-32822": "/buy",
  "the-ultimate-guide-to-selling-your-home-in-deltona-fl": "/sell",
  "decorating-for-resale-stylish-tips-to-impress-potential-buyers": "/sell",
  "a-deep-dive-into-property-appraisals-and-maximizing-home-value": "/sell",
  "relocation-guide-making-your-move-to-florida-seamless-and-enjoyable": "/relocation",
  "real-estate-investment-strategies-a-guide-to-building-wealth-in-2024": "/investing",
  "must-have-smart-home-features-for-winter-park-homeowners": "/blog",
  "how-can-commercial-real-estate-brokers-change-your-life": "/blog",
  "top-7-key-considerations-for-hiring-a-commercial-real-estate-broker": "/blog",
};

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/google-review",
        destination: "/reviews",
        permanent: true,
      },
      {
        source: "/zillow-review",
        destination: "https://www.zillow.com/profile/SanjeevMalikTeam/",
        permanent: true,
      },
      {
        source: "/neighborhoods/:slug*",
        destination: "/communities",
        permanent: true,
      },
      {
        source: "/property-search",
        destination: "https://sanjeevmalik.exprealty.com/",
        permanent: true,
      },
      {
        source: "/mortgage-calculator",
        destination: "/mortgage",
        permanent: true,
      },
      {
        source: "/service-areas/:path*",
        destination: "/communities",
        permanent: true,
      },
      // Pages from the previous site that Google and old links still point to.
      // City listing pages go to that city's guide; the rules below them catch the rest.
      {
        source:
          "/home-search/listings/v2/fl/:city(lake-mary|sanford|longwood|winter-springs|oviedo|deltona|debary|deland|orlando)/:path*",
        destination: "/communities/:city",
        permanent: true,
      },
      {
        source: "/home-search/listings/v2/fl/debary-orange-city/:path*",
        destination: "/communities/debary",
        permanent: true,
      },
      { source: "/home-search/:path*", destination: "/buy", permanent: true },
      { source: "/properties/:path*", destination: "/buy", permanent: true },
      { source: "/home-valuation", destination: "/sell", permanent: true },
      { source: "/testimonials", destination: "/reviews", permanent: true },
      { source: "/testimonials-:page(\\d+)", destination: "/reviews", permanent: true },
      { source: "/written-testimonials", destination: "/reviews", permanent: true },
      { source: "/author/:path*", destination: "/blog", permanent: true },
      { source: "/category/:path*", destination: "/blog", permanent: true },
      ...Object.entries(oldBlogPosts).map(([slug, destination]) => ({
        source: `/blog/${slug}`,
        destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
