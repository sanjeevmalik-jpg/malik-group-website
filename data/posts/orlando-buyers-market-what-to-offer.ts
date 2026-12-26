import type { BlogPost } from "../blog-posts";

export const orlandoBuyersMarket: BlogPost = {
  slug: "orlando-buyers-market-what-to-offer",
  title: "Is it a buyer’s market in Orlando? What to offer right now",
  seoTitle: "Is Orlando a Buyer’s Market? What to Offer Right Now",
  description:
    "Orlando-area supply reached seven months in November 2026 and the median price slipped to $395,737. What that means for your offer price, credits, and terms.",
  date: "2026-12-27",
  category: "Market report",
  summary:
    "Supply reached seven months in November 2026, past the six-month mark usually called balanced. Buyers have more room to negotiate, but how much depends on the house. Here is how to decide what to offer.",
  blocks: [
    {
      type: "p",
      parts: [
        "Yes, by the usual measure the Orlando area now leans toward buyers. Supply reached seven months in November 2026, up from 5.8 in October, and about six months is generally considered balanced. That does not mean every seller will take a low offer. The right number still comes from recent sales near the house and how long it has been listed.",
      ],
    },
    {
      type: "p",
      parts: ["This article uses November 2026 data, the latest available when it was written on December 25, 2026."],
    },
    { type: "h2", text: "What changed in November" },
    {
      type: "table",
      caption: "Orlando-area housing market, Orlando Regional REALTOR® Association",
      headers: ["Measure", "October 2026", "November 2026"],
      rows: [
        ["Months of supply", "5.8", "7"],
        ["Homes for sale", "12,762", "13,181"],
        ["Homes sold", "2,185", "1,871"],
        ["New listings", "3,370", "2,767"],
        ["Median price, all homes", "$398,719", "$395,737"],
        ["Median price, single-family", "$436,289", "$432,611"],
        ["Median price, condos and townhouses", "$289,680", "$285,571"],
        ["Average days on market", "66", "60"],
      ],
    },
    {
      type: "p",
      parts: [
        "Read these with some care. Supply rose mostly because sales slowed, not because many more homes were listed. Sales often slow late in the year. The median price was down about 3 percent from November 2025, so prices have eased, not collapsed. Homes that did sell took 60 days on average, slightly faster than in October.",
      ],
    },
    { type: "h2", text: "What to offer" },
    {
      type: "p",
      parts: [
        "There is no standard discount to apply. Start with what similar homes nearby sold for in the last three to six months, then adjust for condition. After that, look at the listing itself.",
      ],
    },
    {
      type: "table",
      caption: "Reading a listing before you write the offer",
      headers: ["What you see", "What it may mean for your offer"],
      rows: [
        ["Listed under two weeks, priced near recent sales", "Less room. A clean offer close to the supported value is more realistic."],
        ["On the market well past 60 days", "More room. Ask why it has not sold, then offer what the recent sales support."],
        ["One or more price cuts", "The seller is adjusting. Compare the current price with sales, not with the original price."],
        ["Vacant, or the seller has already moved", "Timing may matter as much as price. Ask what closing date would help."],
        ["Older roof, air conditioner, or water heater", "Get insurance and repair quotes first, and use them to support your number."],
      ],
    },
    { type: "h2", text: "A price cut or a credit?" },
    {
      type: "p",
      parts: [
        "At the 7.21 percent average rate Freddie Mac reported on December 24, taking $10,000 off the price of a home bought with 20 percent down lowers the payment by about $54 a month. It also lowers your down payment by $2,000.",
      ],
    },
    {
      type: "p",
      parts: [
        "A $10,000 seller credit toward closing costs leaves the payment alone but reduces the cash you need at closing. It could also be used to buy down the rate. Which is better depends on your cash and how long you expect to keep the loan. Loan programs limit seller credits, so ask your lender before you write one into an offer. You can compare payments with the ",
        { text: "mortgage calculator", href: "/mortgage#calculator" },
        ".",
      ],
    },
    { type: "h2", text: "Terms worth keeping" },
    {
      type: "ul",
      items: [
        "An inspection period long enough for a roof, air conditioning, plumbing, and electrical review.",
        "A financing contingency that matches your lender’s real timeline.",
        "An appraisal contingency, so a low valuation does not become your problem alone.",
        "Time to get a firm insurance quote before your deposit is at risk.",
      ],
    },
    {
      type: "p",
      parts: [
        "In a faster market, buyers often felt pressure to drop these. With seven months of supply, there is less reason to. The article on ",
        { text: "costly mistakes to avoid when buying", href: "/blog/costly-mistakes-to-avoid-when-buying-a-home" },
        " covers each one in more detail.",
      ],
    },
    { type: "h2", text: "If you are selling" },
    {
      type: "p",
      parts: [
        "Buyers have about 13,000 other homes to look at. Price from recent closed sales, fix what an inspector will flag, and decide early whether you would offer a credit. The ",
        { text: "selling page", href: "/sell" },
        " explains how Sanjeev approaches pricing.",
      ],
    },
    { type: "h2", text: "Ask about a specific house" },
    {
      type: "p",
      parts: [
        "A metro-wide number cannot price one home. Send Sanjeev Malik the address and he can pull the recent nearby sales and talk through an offer. Call or text ",
        { text: "(321) 297-3009", href: "tel:+13212973009" },
        ", or use the ",
        { text: "contact page", href: "/contact" },
        ".",
      ],
    },
  ],
  sources: [
    {
      name: "Florida National News, Orlando Regional REALTOR® Association report for November 2026",
      href: "https://floridanationalnews.com/blog/central-florida-housing-market-shifts-toward-buyers-as-home-sales-fall-14-4-in-november-2026",
    },
    { name: "Freddie Mac, Primary Mortgage Market Survey, December 24, 2026", href: "https://www.freddiemac.com/pmms" },
  ],
};
