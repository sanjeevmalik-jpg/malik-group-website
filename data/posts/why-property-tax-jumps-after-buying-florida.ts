import type { BlogPost } from "../blog-posts";

export const propertyTaxJump: BlogPost = {
  slug: "why-property-tax-jumps-after-buying-florida",
  title: "Why your property tax bill can jump after you buy in Florida",
  seoTitle: "Why Property Taxes Jump After You Buy in Florida",
  description:
    "The tax on a Florida listing is often based on the seller’s capped value. See a Lake Mary example, when the reset happens, and how to estimate your own bill.",
  date: "2026-12-28",
  category: "Buyers and owners",
  summary:
    "The tax shown on a listing often reflects years of capped increases and the seller’s own exemptions. After a sale, the county resets the value. Here is a worked example and how to plan for it.",
  blocks: [
    {
      type: "p",
      parts: [
        "Your bill can jump because the tax shown on a listing is the seller’s, not yours. Florida limits how fast a homesteaded home’s taxable value can rise. When the home is sold, that limit comes off and the county assesses the home at market value on the following January 1.",
      ],
    },
    {
      type: "p",
      parts: [
        "Figures were checked on December 25, 2026. The bills below are estimates, and this article is general information, not legal or tax advice.",
      ],
    },
    { type: "h2", text: "How the seller’s bill got so low" },
    {
      type: "p",
      parts: [
        "Once a home has a homestead exemption, a rule called Save Our Homes limits the yearly rise in its assessed value to 3 percent or the change in consumer prices, whichever is lower. Market prices can rise much faster. After ten or twenty years, the assessed value may be a fraction of what the home would sell for.",
      ],
    },
    {
      type: "p",
      parts: ["The cap belongs to the owner, not the house. Unless an exception applies, a sale removes it. The seller’s homestead exemption goes too."],
    },
    { type: "h2", text: "A Lake Mary example" },
    {
      type: "p",
      parts: [
        "Say a long-time owner’s home is assessed at $200,000 and you buy it for $400,000. The table uses Lake Mary’s final 2026 rate of 14.3749 mills and assumes the county values the home at $400,000.",
      ],
    },
    {
      type: "table",
      caption: "Estimated yearly property tax on the same house, at final 2026 rates",
      headers: ["Whose bill", "Estimated tax"],
      rows: [
        ["Seller, 2026 homestead, assessed at $200,000", "$2,274"],
        ["You, no homestead exemption", "$5,750"],
        ["You, homestead in 2028, Florida resident by December 31, 2026", "$3,333"],
        ["You, homestead in 2028, became a resident later", "$5,162"],
      ],
    },
    {
      type: "p",
      parts: [
        "Without an exemption, the bill is about two and a half times the one on the listing. That is roughly $290 more each month. The county’s value may come in below your purchase price, so your own figure could be lower.",
      ],
    },
    {
      type: "p",
      parts: [
        "The last two rows differ because of the new exemption rules voters approved in November. The article on the ",
        { text: "2027 homestead exemption", href: "/blog/florida-homestead-exemption-2027-seminole-county" },
        " explains them.",
      ],
    },
    { type: "h2", text: "When the jump arrives" },
    {
      type: "table",
      caption: "Example: you close and move in during March 2027",
      headers: ["Date", "What happens"],
      rows: [
        ["2027 tax bill", "Generally still based on the seller’s January 1, 2027 value and exemptions."],
        ["January 1, 2028", "The county resets the value. Your own homestead status is also judged on this date."],
        ["March 1, 2028", "Deadline to apply for your homestead exemption."],
        ["November 2028", "The first bill based on your ownership arrives."],
      ],
    },
    {
      type: "p",
      parts: [
        "That delay catches people out. The first year looks affordable, and the increase comes later. If your lender collects taxes in escrow, the payment may rise again to cover the shortage from the year before.",
      ],
    },
    { type: "h2", text: "New construction can surprise you too" },
    {
      type: "p",
      parts: [
        "A tax bill for a new home may cover only the land if the house was not finished on January 1. The next full bill includes the building. Ask the builder for an estimate on the completed home, and ask whether there is a CDD charge.",
      ],
    },
    { type: "h2", text: "How to estimate your own bill" },
    {
      type: "ul",
      items: [
        "Ignore the tax amount on the listing. Florida’s required disclosure to buyers also warns against relying on the seller’s current taxes.",
        "Use the county property appraiser’s online tax estimator with your purchase price.",
        "Add any flat charges, such as a CDD, from the non-ad valorem part of the bill.",
        "If you already own a homesteaded Florida home, ask about portability. You may be able to move some or all of your capped savings to the new home if you act within the time limit.",
        "Tell your lender to base the escrow estimate on your expected bill, not the seller’s.",
      ],
    },
    { type: "h2", text: "Check the tax before you offer" },
    {
      type: "p",
      parts: [
        "Sanjeev Malik can help you find the right estimator and compare the full monthly cost of the homes on your list. Put the result into the ",
        { text: "mortgage calculator", href: "/mortgage#calculator" },
        ", call or text ",
        { text: "(321) 297-3009", href: "tel:+13212973009" },
        ", or send a note on the ",
        { text: "contact page", href: "/contact" },
        ". For a ruling on your exemption or portability, contact your county property appraiser.",
      ],
    },
  ],
  sources: [
    { name: "Florida Statutes, section 193.155, homestead assessments", href: "https://www.flsenate.gov/Laws/Statutes/2026/193.155" },
    { name: "Florida Department of Revenue, Save Our Homes and portability brochure", href: "https://floridarevenue.com/property/Documents/pt112.pdf" },
    { name: "Seminole County Property Appraiser, new homeowner information", href: "https://scpafl.org/information/new-homeowner-information" },
    {
      name: "Seminole County Property Appraiser, final 2026 millage rates",
      href: "https://files.scpafl.org/files/Public/TAXROLLDORFORMSCERTIFICATIONS/2026/MillageRateReport.pdf",
    },
    { name: "Florida Department of Revenue, Amendment 3 bulletin, November 5, 2026", href: "https://floridarevenue.com/property/Documents/PTO_BUL_26-21.pdf" },
  ],
};
