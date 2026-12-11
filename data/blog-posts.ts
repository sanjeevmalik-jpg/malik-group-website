export type Inline = string | { text: string; href: string };

export type BlogBlock =
  | { type: "p"; parts: Inline[] }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] };

export type BlogSource = { name: string; href: string };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  date: string;
  category: string;
  summary: string;
  blocks: BlogBlock[];
  sources: BlogSource[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "orlando-housing-market-outlook-2027",
    title: "Central Florida’s housing market heading into 2027",
    seoTitle: "Orlando Housing Market Outlook 2027",
    description:
      "What the Orlando Regional REALTOR® Association’s October 2026 report shows about prices, inventory, sales, and days on the market.",
    date: "2026-12-11",
    category: "Market",
    summary:
      "October’s Orlando-area report put inventory at a 2026 high and months of supply near the association’s balanced-market mark. Prices were a little lower than a year earlier, and homes were selling a bit faster than they did in October 2025.",
    blocks: [
      {
        type: "p",
        parts: [
          "The latest monthly snapshot from the Orlando Regional REALTOR® Association, checked on December 11, 2026, covers October. The association says the figures reflect data available as of November 9, 2026, and that later reports can revise them as more closings are posted. Its member sales are primarily, though not only, in Orange and Seminole counties, so the totals are not a complete count of every sale in Volusia or Osceola.",
        ],
      },
      { type: "h2", text: "Inventory is the highest the association has recorded in 2026" },
      {
        type: "p",
        parts: [
          "ORRA recorded 12,762 homes in inventory in October, up from 12,464 in September. The association called that the highest inventory recorded in 2026. Months of supply rose to 5.8 from 5.6. ORRA describes six months of supply as a balanced market, so October sat just under that line.",
        ],
      },
      {
        type: "p",
        parts: [
          "New listings moved the other way. They fell 5.0 percent from September to October, from 3,546 homes to 3,370. Inventory still rose because sales slowed by more than new listings did. Overall sales fell 6.0 percent, from 2,325 in September to 2,185 in October.",
        ],
      },
      {
        type: "p",
        parts: [
          "Chris Atwell, the association’s 2026 president, tied the local pattern to a national one. He said Realtor.com reported that active inventory across the country grew 7.4 percent year over year in October, the fourth straight month of gains, and that Central Florida was seeing similar activity. He also said 5.8 months of supply is a very balanced market, with more choices for buyers and more room to negotiate.",
        ],
      },
      { type: "h2", text: "Prices eased, and the pace was a little quicker than a year ago" },
      {
        type: "p",
        parts: [
          "The median price for all homes in October was $398,719, down from $399,610 in September and from $410,543 in October 2025. Homes spent an average of 66 days on the market, the same as September and shorter than the 72-day average in October 2025.",
        ],
      },
      {
        type: "p",
        parts: [
          "Single-family homes and condos did not move in lockstep. ORRA recorded 1,713 single-family sales in October, down 7.1 percent from 1,843 in September and below the 1,951 single-family sales in October 2025. The single-family median was $436,289, compared with $439,068 a year earlier. Condos and townhouses accounted for 472 sales, down 2.7 percent from 486 in September and below 497 a year earlier. Their median price was $289,680, compared with $296,198 in October 2025.",
        ],
      },
      {
        type: "p",
        parts: [
          "Distressed sales stayed uncommon. The report counted 7 foreclosures and short sales across single-family homes, condos, and townhouses in October.",
        ],
      },
      { type: "h2", text: "What that means if you are buying" },
      {
        type: "p",
        parts: [
          "A supply figure near six months is the association’s own description of balance, not a promise that every house will sit. Sixty-six days on the market is still an average. A well-priced house in a location people already want can move faster, and a house that needs work can take longer. The useful change is that buyers had more listings to compare in October than in September, and the median price was lower than it was a year earlier.",
        ],
      },
      {
        type: "p",
        parts: [
          "Negotiation room is not the same thing as a discount you can assume. Atwell’s point was that more inventory gives buyers more choices and more room to talk about price, repairs, and timing. An offer still has to fit the specific house, the inspection, and the financing. The report also recorded an October interest rate of 7.18 percent, which ORRA attributes to Freddie Mac, up from 6.22 percent in October 2025 and down from 7.28 percent in September 2026. A higher rate than a year ago changes the monthly payment even when the price is a little lower.",
        ],
      },
      { type: "h2", text: "What that means if you are selling" },
      {
        type: "p",
        parts: [
          "Sellers are not looking at a market with almost no competing listings. October had the year’s highest inventory in this report, and sales were slower than in September. Pricing against the homes buyers can actually tour matters more than pricing against last year’s median. The year-over-year median was lower, but the drop from September to October was small: $399,610 to $398,719.",
        ],
      },
      {
        type: "p",
        parts: [
          "Days on market being shorter than a year ago is a reminder not to treat “more inventory” as “nothing is selling.” Homes that show well and are priced in line with current choices are still finding buyers. Homes that ask buyers to ignore the extra listings around them are the ones more likely to sit.",
        ],
      },
      { type: "h2", text: "How to use a monthly report" },
      {
        type: "ul",
        items: [
          "Read the month you are in, not a headline from a different season. This article uses October 2026 because that was the latest narrative on ORRA’s site when it was checked.",
          "Separate the all-homes median from the single-family and condo medians. They are different numbers.",
          "Remember the geography. ORRA says its member sales are primarily in Orange and Seminole counties.",
          "Expect revisions. The association says late closings can change the published counts.",
        ],
      },
      {
        type: "p",
        parts: [
          "Sanjeev Malik has been a Realtor since 2014 and works with buyers and sellers across Seminole, Volusia, Orange, and Osceola counties, including Orlando, Sanford, Lake Mary, Longwood, Winter Springs, Oviedo, Deltona, DeBary, and DeLand. A regional median is a starting point. The house, the street, and the competing listings still decide the offer.",
        ],
      },
    ],
    sources: [
      {
        name: "Orlando Regional REALTOR® Association, Housing Market Narrative, October 2026 (data as of November 9, 2026)",
        href: "https://www.orlandorealtors.org/housingmarketnarrative",
      },
    ],
  },
  {
    slug: "central-florida-mortgage-rates-and-insurance",
    title: "Mortgage rates, insurance, and how to prepare to buy or sell in Central Florida",
    seoTitle: "Central Florida Mortgage Rates & Insurance",
    description:
      "Freddie Mac’s December 10, 2026 survey, Florida insurance figures from state reports, and practical steps before an offer.",
    date: "2026-12-11",
    category: "Buyers and sellers",
    summary:
      "The average 30-year fixed rate in Freddie Mac’s December 10 survey was 7.23 percent. Florida insurance still varies widely by county, and a payment estimate is only useful if taxes, insurance, and HOA dues are in it.",
    blocks: [
      {
        type: "p",
        parts: [
          "A list price is not the monthly cost. In Central Florida the payment also depends on the rate, the down payment, property taxes, homeowners insurance, and any association dues. This article uses figures that were on public pages when it was checked on December 11, 2026. None of them is a quote for a particular borrower or house.",
        ],
      },
      { type: "h2", text: "Where mortgage rates stood in mid-December" },
      {
        type: "p",
        parts: [
          "Freddie Mac’s Primary Mortgage Market Survey, released December 10, 2026, put the average 30-year fixed-rate mortgage at 7.23 percent, up from 7.21 percent the week before. A year earlier the 30-year average was 6.22 percent. The 15-year average was 6.51 percent, up from 6.50 percent the prior week and from 5.54 percent a year earlier.",
        ],
      },
      {
        type: "p",
        parts: [
          "Freddie Mac says the survey covers conventional, conforming, fully amortizing purchase loans for borrowers who put 20 percent down and have excellent credit. It is a national average of applications, not the rate a Central Florida buyer will be offered. Sam Khater, Freddie Mac’s chief economist, said rates had stayed in a narrow range for a fourth week as markets digested economic data.",
        ],
      },
      {
        type: "p",
        parts: [
          "The Orlando Regional REALTOR® Association’s October narrative, which attributes its rate line to Freddie Mac, recorded 7.18 percent for October, down from 7.28 percent in September and up from 6.22 percent in October 2025. That is a different reading from the December 10 weekly average. Use the weekly survey for the latest national average, and do not treat either number as your loan.",
        ],
      },
      {
        type: "p",
        parts: [
          "You can put an example rate into the ",
          { text: "mortgage calculator", href: "/mortgage-calculator" },
          " and change the price, down payment, taxes, insurance, and HOA dues. The calculator labels its starting rate as an example. It does not pull a live lender quote.",
        ],
      },
      { type: "h2", text: "Insurance is part of the payment, and it is not one number" },
      {
        type: "p",
        parts: [
          "The Florida Office of Insurance Regulation’s January 1, 2026 property insurance stability report lists average premiums by county from data reported as of September 30, 2025. For homeowners policies including wind coverage, the averages were $3,585 in Orange County, $3,527 in Seminole County, $2,911 in Osceola County, and $2,819 in Volusia County. The same report’s averages excluding wind were lower: $2,390 in Orange, $1,896 in Seminole, $1,542 in Osceola, and $1,423 in Volusia. OIR says the actual premium varies by company, insured value, deductibles, and policy terms.",
        ],
      },
      {
        type: "p",
        parts: [
          "Those averages are not a quote, and they are not from December 2026. They are the latest county table in that OIR report. A house with an older roof, a different deductible, or no wind coverage will not match the county average. Get a quote for the specific property before you write an offer, and ask the seller what they are paying only as a reference, not as your future bill.",
        ],
      },
      {
        type: "p",
        parts: [
          "Citizens Property Insurance Corporation said on March 4, 2026, that the Office of Insurance Regulation approved 2026 rates that reduce homeowners multiperil rates by an average of 8.8 percent and homeowners wind-only rates by an average of 5.5 percent. Personal lines policyholders were to see a cut of at least 2 percent. The new rates take effect July 1, 2026, for new policies and at renewal for existing ones. Citizens said its policy count stood at 336,000, down 76 percent from a peak of 1.41 million in October 2023.",
        ],
      },
      {
        type: "p",
        parts: [
          "The same rate kit’s “all personal lines combined” table shows approved average premiums, not the private-market averages in the OIR report. In that Citizens table, Orange County’s combined average moves from $2,314 to $2,226, Seminole from $2,213 to $2,087, Osceola from $2,321 to $2,248, and Volusia from $2,206 to $2,079. Those figures describe Citizens policies in the combined personal-lines book. They are not what every admitted carrier charges.",
        ],
      },
      { type: "h2", text: "Association dues and the inspection" },
      {
        type: "p",
        parts: [
          "There is no single HOA number that describes Central Florida. Some houses have no association. Others have a monthly fee, a master association, or both. Before you rely on a payment estimate, read the current budget, the reserves, any special assessment, and the rules that affect how you can use the property. The ",
          { text: "mortgage calculator", href: "/mortgage-calculator" },
          " lets you type a monthly HOA amount or leave it at zero.",
        ],
      },
      {
        type: "p",
        parts: [
          "An inspection is still the practical check on the house itself: roof, plumbing, electrical, and drainage. Insurance quotes often ask about the roof. A payment that ignores a roof the insurer will not accept is not a payment you can count on.",
        ],
      },
      { type: "h2", text: "A short list before you offer or list" },
      {
        type: "ul",
        items: [
          "Ask a lender for a payment at your credit and down payment. Use Freddie Mac’s average only as context.",
          "Order an insurance quote on the property, and compare wind and non-wind options if both are offered.",
          "Add property taxes from the property record, not from a statewide guess.",
          "If there is an association, read the budget, reserves, and any special assessment.",
          "Price the offer or the listing against homes buyers can tour now. October’s ORRA report showed more inventory than September and a median price a little under a year earlier.",
        ],
      },
      {
        type: "p",
        parts: [
          "Current listings are on the ",
          { text: "eXp property search", href: "https://sanjeevmalik.exprealty.com/" },
          ". Sanjeev Malik, a Broker Associate with eXp Realty LLC, has been a Realtor since 2014. He works in English, Hindi, Punjabi, and Urdu with buyers and sellers in Orlando, Sanford, Lake Mary, Longwood, Winter Springs, Oviedo, Deltona, DeBary, and DeLand, and across Seminole, Volusia, Orange, and Osceola counties.",
        ],
      },
    ],
    sources: [
      {
        name: "Freddie Mac, Primary Mortgage Market Survey, week of December 10, 2026",
        href: "https://www.freddiemac.com/pmms",
      },
      {
        name: "Freddie Mac news release, December 10, 2026",
        href: "https://freddiemac.gcs-web.com/news-releases/news-release-details/mortgage-rates-remain-narrow-range-723/",
      },
      {
        name: "Orlando Regional REALTOR® Association, Housing Market Narrative, October 2026",
        href: "https://www.orlandorealtors.org/housingmarketnarrative",
      },
      {
        name: "Florida Office of Insurance Regulation, Property Insurance Stability Report, January 1, 2026 (premiums as of September 30, 2025)",
        href: "https://floir.gov/docs-sf/default-source/property-and-casualty/stability-unit-reports/january-2026-isu-report-final.pdf?sfvrsn=8b4cea50_3",
      },
      {
        name: "Citizens Property Insurance Corporation, 2026 rate kit and March 4, 2026 release",
        href: "https://www.citizensfla.com/documents/20702/39683240/Revised%2B2026%2BRate%2BKit.pdf/a4a0d261-807d-eb09-50fa-c1e0759ef9b5",
      },
    ],
  },
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function readingMinutes(post: BlogPost) {
  const words = post.blocks.reduce((count, block) => {
    if (block.type === "ul") return count + block.items.join(" ").split(/\s+/).filter(Boolean).length;
    if (block.type === "h2") return count + block.text.split(/\s+/).filter(Boolean).length;
    return (
      count +
      block.parts.reduce((sum, part) => sum + (typeof part === "string" ? part : part.text).split(/\s+/).filter(Boolean).length, 0)
    );
  }, 0);
  return Math.max(1, Math.round(words / 220));
}

export function formatBlogDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
