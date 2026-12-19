import type { Metadata } from "next";
import type { Community } from "@/lib/communities";
import { site } from "@/lib/site";

export function pageMeta({
  title,
  description,
  path,
  absolute = false,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
}): Metadata {
  const url = path === "/" ? `${site.url}/` : `${site.url}${path}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: site.name,
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/og.jpg",
          width: 1200,
          height: 630,
          alt: "Sanjeev Malik, Broker Associate with eXp Realty, Sanjeev Malik Real Estate",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.jpg"],
    },
  };
}

export type FaqItem = { question: string; answer: string };

export type Crumb = { name: string; path: string };

export function entitySummary(): string {
  return `Sanjeev Malik, MBA, GRI, is a Broker Associate with eXp Realty LLC. He has lived in Central Florida since 1999. He has received five consecutive eXp Realty ICON Agent awards. He holds an MBA and a master's degree in engineering, and he earned the GRI designation in 2016. He works in English, Hindi, Punjabi, and Urdu. He helps buyers, sellers, investors, and first-time buyers in Lake Mary, Sanford, Longwood, Winter Springs, Oviedo, Deltona, DeBary, DeLand, and Orlando, across Seminole, Volusia, Orange, and Osceola counties.`;
}

const appraisers: Record<string, { name: string; url: string }> = {
  "Seminole County": {
    name: "Seminole County Property Appraiser",
    url: "https://www.scpafl.org/",
  },
  "Volusia County": {
    name: "Volusia County Property Appraiser",
    url: "https://vcpa.vcgov.org/",
  },
  "Orange County": {
    name: "Orange County Property Appraiser",
    url: "https://www.ocpafl.org/",
  },
};

const areaTitles: Record<string, string> = {
  "lake-mary": "Lake Mary FL Realtor | Sanjeev Malik",
  sanford: "Sanford FL Realtor, Hindi & Urdu Speaking | Sanjeev Malik",
  longwood: "Longwood FL Realtor | Sanjeev Malik",
  "winter-springs": "Winter Springs Realtor | Sanjeev Malik",
  oviedo: "Oviedo FL Realtor | Sanjeev Malik",
  deltona: "Deltona FL Realtor | Sanjeev Malik",
  debary: "DeBary FL Realtor | Sanjeev Malik",
  deland: "DeLand FL Realtor | Sanjeev Malik",
  orlando: "Orlando FL Realtor, Hindi & Urdu Speaking | Sanjeev Malik",
};

// Only Orlando and Sanford have their own descriptions; every other city keeps the shared one below.
const areaDescriptions: Record<string, string> = {
  orlando:
    "Orlando realtor Sanjeev Malik, eXp Realty Broker Associate. Buy or sell in Orlando and Orange County in English, Hindi, Urdu, or Punjabi. Call (321) 297-3009.",
  sanford:
    "Sanford realtor Sanjeev Malik, eXp Realty Broker Associate. Buy or sell in Sanford and Seminole County in English, Hindi, Urdu, or Punjabi. Call (321) 297-3009.",
};

export function areaTitle(community: Community): string {
  return areaTitles[community.slug] ?? `${community.name} Real Estate`;
}

export function areaDescription(community: Community): string {
  if (areaDescriptions[community.slug]) return areaDescriptions[community.slug];
  return `Buy or sell in ${community.name}, ${community.county}, with Sanjeev Malik. Central Florida realtor. English, Hindi, Punjabi, and Urdu. Call (321) 297-3009.`;
}

export function homeFaqs(): FaqItem[] {
  return [
    {
      question: "Who is a good Realtor in Lake Mary FL?",
      answer: `Sanjeev Malik is a Lake Mary realtor and a Broker Associate with eXp Realty LLC. He has lived in Central Florida since 1999. He helps people buy, sell, and relocate in Lake Mary and nearby cities, in English, Hindi, Punjabi, and Urdu. Call or text ${site.phoneDisplay}.`,
    },
    {
      question: "Is there a Hindi-speaking realtor in Orlando?",
      answer:
        "Yes. Sanjeev Malik is a Hindi-speaking realtor in Orlando and Central Florida, and he also works in English, Punjabi, and Urdu. You can talk through a search, an offer, or a sale in whichever of those languages is easiest. He serves clients of every background and does not recommend neighborhoods based on who lives there.",
    },
    {
      question: "How do I sell my home in Seminole County?",
      answer: `Start with a current home value and a pricing conversation with Sanjeev Malik, then a plan for preparation, showings, and closing. He serves Seminole County cities including Lake Mary, Sanford, Longwood, Winter Springs, and Oviedo. He will not promise a sale price or a sale date. Request a value or call ${site.phoneDisplay}.`,
    },
    {
      question: "What is the best way to relocate to Central Florida?",
      answer:
        "Compare the drive, the house, and specific cities with someone who works those markets, then schedule showings for the days you are in town. Sanjeev Malik has lived in Central Florida since 1999 and covers Lake Mary, Sanford, Orlando, and nearby communities in Seminole, Volusia, Orange, and Osceola counties.",
    },
    {
      question: "What is the Orlando housing market like heading into 2027?",
      answer:
        "ORRA’s October 2026 report, the latest narrative on its site as of December 11, 2026, showed 12,762 homes for sale and 5.8 months of supply. The median price was $398,719. Those figures can be revised and cover member sales mainly in Orange and Seminole counties.",
    },
    {
      question: "Is there an Orlando mortgage calculator I can use?",
      answer:
        "Yes. The mortgage calculator on this site estimates principal, interest, taxes, insurance, HOA dues, and PMI. The starting rate is an example you can edit. It is not a live quote. Freddie Mac’s December 10, 2026 survey averaged 7.23% for a 30-year fixed loan with 20% down and excellent credit.",
    },
  ];
}

export function buyFaqs(): FaqItem[] {
  return [
    {
      question: "How do I buy a home in Central Florida?",
      answer: `Search current listings, then talk with Sanjeev Malik about timing, budget, and which cities to tour. He is a Broker Associate with eXp Realty LLC and can walk you through showings, the offer, inspection, and closing in English, Hindi, Punjabi, or Urdu. Start at ${site.searchUrl} or call ${site.phoneDisplay}.`,
    },
    {
      question: "Do I need my own agent to buy in Lake Mary?",
      answer:
        "You can hire your own buyer's agent, and Sanjeev Malik represents buyers looking in Lake Mary and the rest of Central Florida. Your agent helps you compare homes, write the offer, and track the steps to closing. The search itself starts on his eXp listing search.",
    },
    {
      question: "Which Central Florida cities can I search?",
      answer:
        "Sanjeev works in Lake Mary, Sanford, Longwood, Winter Springs, Oviedo, Deltona, DeBary, DeLand, and Orlando. If a home you like sits just outside those cities, ask him whether he can take that search.",
    },
  ];
}

export function sellFaqs(): FaqItem[] {
  return [
    {
      question: "How long does it take to sell a home in Sanford?",
      answer:
        "There is no single timeline for selling a home in Sanford. It depends on the price, the condition, and buyer demand when you list. Sanjeev Malik can walk through a pricing plan for your house. This site does not promise how many days a sale will take or what price a home will bring.",
    },
    {
      question: "What are the property taxes like in Seminole County?",
      answer:
        "Seminole County property taxes are set by the county and other local taxing authorities, and the bill changes from one property to the next. Look up the parcel on the Seminole County Property Appraiser site at https://www.scpafl.org/. Sanjeev does not quote a typical tax amount on this page.",
    },
    {
      question: "How do I find out what my home is worth?",
      answer: `Request a home value, then talk with Sanjeev about recent sales and what is listed near your house. The form at ${site.valuationUrl} is a starting point. It is not a promised sale price. You can also call ${site.phoneDisplay}.`,
    },
  ];
}

export function relocationFaqs(): FaqItem[] {
  return [
    {
      question: "What is the best way to relocate to Central Florida?",
      answer:
        "Decide what the drive, the house, and your timing need to do, then compare specific cities instead of the whole region at once. Sanjeev Malik is a relocation realtor who has lived in Central Florida since 1999. He can narrow Lake Mary, Sanford, Oviedo, Deltona, Orlando, and the other communities he serves before you spend a weekend driving.",
    },
    {
      question: "Can I buy a Central Florida home before I move?",
      answer: `Yes. You can start with a call, review homes remotely, and schedule showings for the days you are in town. Sanjeev also helps people buying from another state or from overseas, and sellers who have already left. Call or text ${site.phoneDisplay} or email ${site.email}.`,
    },
    {
      question: "Which Orlando-area cities should I compare first?",
      answer:
        "Start with the cities he serves: Lake Mary, Sanford, Longwood, Winter Springs, and Oviedo in Seminole County; Deltona, DeBary, and DeLand in Volusia County; and Orlando in Orange County. Each community page describes location, roads, and typical home styles, not who lives there.",
    },
  ];
}

export function areaFaqs(community: Community): FaqItem[] {
  const appraiser = appraisers[community.county];
  const taxAnswer = appraiser
    ? `Property taxes in ${community.county} are set by local taxing authorities and vary by property, so there is no single number that fits every house. Look up the parcel on the ${appraiser.name} site at ${appraiser.url}. Sanjeev does not estimate a tax bill on this page.`
    : `Property taxes depend on the property and the local taxing authorities. Look up the parcel with the county property appraiser rather than using a general estimate. Sanjeev does not estimate a tax bill on this page.`;

  return [
    {
      question: `Who is a good Realtor in ${community.name} FL?`,
      answer: `Sanjeev Malik is a ${community.name} realtor and a Broker Associate with eXp Realty LLC. He helps people buy and sell in ${community.name}, ${community.county}, and nearby Central Florida cities, in English, Hindi, Punjabi, and Urdu. Call ${site.phoneDisplay}.`,
    },
    {
      question: `How do I buy or sell a home in ${community.name}?`,
      answer: `If you are buying, start with current listings. If you are selling, request a home value, then talk with Sanjeev about that specific house. He can explain showings, offers, and closing in plain language. He does not promise a sale price or how fast a home in ${community.name} will sell.`,
    },
    {
      question: `What are the property taxes like in ${community.county}?`,
      answer: taxAnswer,
    },
    {
      question: `How do people get around ${community.name}?`,
      answer: community.gettingAround,
    },
  ];
}

export function mortgageFaqs(): FaqItem[] {
  return [
    {
      question: "How much home can I afford in Central Florida?",
      answer:
        "It depends on your income, monthly debts, credit and down payment. Lenders compare your total monthly debt, including the new house payment, with your gross monthly income. In Central Florida, property taxes, homeowners insurance and HOA dues can add a lot to the payment, so count them from the start. The calculator on this page includes them. For a number you can shop with, get preapproved.",
    },
    {
      question: "How do I get preapproved for a mortgage?",
      answer:
        "You fill out a loan application, agree to a credit check and send documents that show your income, savings and debts. The lender reviews them and gives you a preapproval letter with a maximum loan amount. Sellers in Central Florida usually expect that letter with an offer. You can start the application online on this page, and Sanjeev will go over it with you.",
    },
    {
      question: "How much down payment do I need to buy a home in Florida?",
      answer:
        "Often less than people expect. Some conventional loans allow 3 percent down for qualified buyers, FHA loans allow 3.5 percent with a qualifying credit score, and VA loans can need no down payment for eligible borrowers. With less than 20 percent down on a conventional loan, you will usually pay mortgage insurance. Florida also has down payment assistance programs for buyers who qualify.",
    },
    {
      question: "Can I qualify for a mortgage if I am self-employed?",
      answer:
        "Yes. Lenders usually want about two years of self-employment history and use the income on your tax returns after business deductions. If write-offs make your taxable income look low, a bank statement loan may fit better. It estimates your income from 12 or 24 months of deposits. Those loans usually carry a higher rate and a larger down payment.",
    },
    {
      question: "What are the closing costs for buying a home in Florida?",
      answer:
        "Buyers often pay about 2 to 5 percent of the purchase price. That covers lender fees, the appraisal, the lender's title policy, recording fees, prepaid taxes and insurance, and two Florida taxes on the new mortgage: documentary stamp tax (0.35 percent) and intangible tax (0.2 percent). Your Loan Estimate lists the actual amounts, and sellers sometimes agree to pay part of them.",
    },
    {
      question: "What is a DSCR loan for real estate investors?",
      answer:
        "DSCR stands for debt service coverage ratio. Instead of your personal income, the lender looks at whether the property's rent covers its mortgage payment, taxes, insurance and HOA dues. A ratio of 1.0 means the rent equals those costs. These loans are only for investment properties and usually need a larger down payment than a loan on a home you live in.",
    },
    {
      question: "What is the difference between prequalification and preapproval?",
      answer:
        "A prequalification is a quick estimate based on what you tell the lender, often without checking documents. A preapproval comes after the lender pulls your credit and reviews your income and savings documents. Sellers give a preapproval more weight, so get one before you start making offers.",
    },
    {
      question: "Can I use my own lender if Sanjeev is my Realtor?",
      answer:
        "Yes. You can choose any lender, and Sanjeev will work with them the same way. He is also a Mortgage Loan Originator with NEXA Mortgage, so you can apply with him if you like, but you never have to in order to work with him as your Realtor.",
    },
    {
      question: "What documents do I need for a mortgage application?",
      answer:
        "Usually a photo ID, pay stubs from the last 30 days, W-2s or 1099s for the last two years, and two months of bank and investment statements. If you are self-employed, add two years of personal and business tax returns. Depending on your situation, the lender may ask for more, such as a divorce decree or a gift letter.",
    },
    {
      question: "When should I consider refinancing my mortgage?",
      answer:
        "When rates have dropped enough to lower your payment after closing costs, or when you want to drop mortgage insurance, move from an adjustable rate to a fixed one, shorten the loan term or take cash out of your equity. A simple test: divide the closing costs by the monthly savings to see how many months it takes to break even. If you expect to sell before then, refinancing may not pay off.",
    },
    {
      question: "Is this Orlando mortgage calculator a loan quote?",
      answer:
        "No. It is an estimate you can edit. The starting interest rate is an example, not a rate from a lender. Taxes, insurance, HOA dues, and PMI change with the property and the loan. Confirm the payment with a lender before you write an offer.",
    },
    {
      question: "What mortgage rate are Orlando buyers seeing?",
      answer:
        "Freddie Mac’s December 10, 2026 survey averaged 7.23 percent for a 30-year fixed loan and 6.51 percent for a 15-year loan. Those averages are for conventional purchase loans with 20 percent down and excellent credit. Ask a lender for your own rate.",
    },
    {
      question: "When does this estimate include PMI?",
      answer:
        "PMI is included only when you leave it on and the down payment is under 20 percent. At 20 percent or more, the estimate shows no PMI. The starting PMI rate is 0.6 percent of the loan per year, and you can change it.",
    },
  ];
}

export function indianFaqs(): FaqItem[] {
  return [
    {
      question: "Is there a Hindi-speaking realtor in Orlando?",
      answer: `Yes. Sanjeev Malik is a Hindi-speaking realtor in Orlando and Central Florida. He also works in English, Punjabi, and Urdu, so you can review homes, offers, and inspections in the language that is most comfortable. Call or text ${site.phoneDisplay}.`,
    },
    {
      question: "Are you an Indian realtor in Orlando and Central Florida?",
      answer: `Yes. Sanjeev Malik is a Broker Associate with eXp Realty and an Indian realtor serving Orlando and Central Florida. He has lived here since 1999. He works with clients of every background and is glad to help in English, Hindi, Punjabi, or Urdu.`,
    },
    {
      question: "Do you speak Hindi, Punjabi, and Urdu?",
      answer:
        "Yes. Sanjeev works in English, Hindi, Punjabi, and Urdu. You can ask questions, review offers, and walk through inspections in the language that feels most comfortable.",
    },
    {
      question: "Which areas do you serve?",
      answer:
        "He serves Lake Mary, Sanford, Longwood, Winter Springs, Oviedo, Deltona, DeBary, DeLand, and Orlando, as well as Seminole, Volusia, Orange, and Osceola counties. If you are looking just outside those communities, reach out and he can tell you whether he can help.",
    },
    {
      question: "Can you help with vastu-friendly layouts or a home for parents?",
      answer:
        "Yes, when that is important to you. Sanjeev can help you evaluate floor plans, orientation, and homes with space for multigenerational living, including in-law suites. He can also help you consider drive times to temples, gurdwaras, and grocery stores you care about. He will not steer you to a neighborhood based on ethnicity or who lives there.",
    },
    {
      question: "Do you work with H-1B families, first-time buyers, and NRIs?",
      answer:
        "Yes. Sanjeev helps relocating H-1B, tech, and healthcare families, first-time buyers, NRIs and investors, and sellers. If you are moving from another state or buying from overseas, he will keep the process organized and easy to follow.",
    },
    {
      question: "How do I start a home search or find out what my home is worth?",
      answer: `Search homes at ${site.searchUrl}, request a home value at ${site.valuationUrl}, or call or text Sanjeev at ${site.phoneDisplay}. You can also email ${site.email}.`,
    },
  ];
}
