import { floridaHomesteadExemption2027 } from "./posts/florida-homestead-exemption-2027-seminole-county";
import { costOf400kHome } from "./posts/cost-of-400000-home-lake-mary-longwood-sanford";
import { indianFamilyGuide } from "./posts/indian-family-guide-buying-home-orlando";
import { longwoodLakeMaryOviedo } from "./posts/longwood-vs-lake-mary-vs-oviedo";
import { movingToLakeMary } from "./posts/moving-to-lake-mary-relocation-guide";
import { nriGuide } from "./posts/nri-guide-buying-florida-property-india-canada";
import { orlandoBuyersMarket } from "./posts/orlando-buyers-market-what-to-offer";
import { propertyTaxJump } from "./posts/why-property-tax-jumps-after-buying-florida";

export type Inline = string | { text: string; href: string };

export type BlogBlock =
  | { type: "p"; parts: Inline[] }
  | { type: "h2"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "table"; caption: string; headers: string[]; rows: string[][] };

export type BlogSource = { name: string; href: string };

export type BlogFaq = { question: string; answer: string };

export type BlogPost = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  /** YYYY-MM-DD. The post appears on the site at 7:00 AM Eastern on this date. */
  date: string;
  /** Keeps a post off the site, whatever its date, until this is removed. */
  hold?: boolean;
  category: string;
  summary: string;
  blocks: BlogBlock[];
  sources: BlogSource[];
  faqs?: BlogFaq[];
  faqHeading?: string;
};

// Includes posts that are scheduled or on hold. Pages must use publishedPosts() instead.
const allPosts: BlogPost[] = [
  nriGuide,
  indianFamilyGuide,
  movingToLakeMary,
  longwoodLakeMaryOviedo,
  propertyTaxJump,
  orlandoBuyersMarket,
  costOf400kHome,
  floridaHomesteadExemption2027,
  {
    slug: "costly-mistakes-to-avoid-when-buying-a-home",
    title: "Costly mistakes to avoid when buying a home",
    seoTitle: "Costly Mistakes to Avoid When Buying a Home",
    description:
      "Practical mistakes Central Florida homebuyers can avoid: shopping before pre-approval, underestimating taxes and insurance, skipping inspections, and changing finances before closing.",
    date: "2026-12-25",
    category: "Buyers",
    summary:
      "The expensive mistakes in a home purchase are often the quiet ones: a budget that ignores insurance and HOA fees, an inspection that gets skipped, or a credit change before closing. This guide walks through the ones buyers can plan around.",
    blocks: [
      {
        type: "p",
        parts: [
          "Buying a home is a large decision, and the costly mistakes are not always dramatic. More often they are ordinary steps that get rushed: touring before you know what you can comfortably afford, judging a house only by the list price, or treating the inspection as optional. This guide covers the mistakes that come up most often for buyers in Central Florida, and what to do instead. It is general education, not legal, tax, insurance, or lending advice.",
        ],
      },
      { type: "h2", text: "1. Shopping before you are pre-approved" },
      {
        type: "p",
        parts: [
          "Falling for a house before you know your budget can waste time and put pressure on a decision you are not ready to make. A pre-approval from a lender, based on your income, debts, and credit, gives you a realistic range before you tour. It is not a guarantee of a loan, and the final approval still depends on the property and updated documents. It does keep the search grounded.",
        ],
      },
      {
        type: "p",
        parts: [
          "Ask the lender what the payment looks like at the price you are considering, including taxes, insurance, and any association fees. The ",
          { text: "mortgage calculator", href: "/mortgage#calculator" },
          " on this site can help you compare those pieces before you talk with a lender.",
        ],
      },
      { type: "h2", text: "2. Judging a home only by the list price" },
      {
        type: "p",
        parts: [
          "The list price is only part of what you will pay each month. In Florida, property taxes, homeowners insurance, flood insurance where it applies, private mortgage insurance, and HOA or CDD fees can change the monthly cost in a meaningful way. Two homes with the same price can have very different carrying costs.",
        ],
      },
      {
        type: "ul",
        items: [
          "Ask for the current property tax bill, and remember that a sale can change the assessed value and any homestead exemption.",
          "Get an insurance quote early, especially if the roof is older or the home is in a flood zone.",
          "Confirm HOA dues, special assessments, and any CDD fees on the tax bill or in the association documents.",
          "Include maintenance you will own after closing, such as the roof, HVAC, and appliances.",
        ],
      },
      { type: "h2", text: "3. Skipping or waiving the home inspection" },
      {
        type: "p",
        parts: [
          "An inspection is how you learn about the condition of the roof, plumbing, electrical system, HVAC, and structure before you are committed. Waiving it to make an offer more attractive can leave you with repairs you did not budget for. If the market is competitive, talk through the risk before you give up the inspection. A seller disclosure is useful, but it is not a substitute for an independent inspection.",
        ],
      },
      {
        type: "p",
        parts: [
          "In Central Florida, ask the inspector about roof age and condition, past water intrusion, and anything that could affect insurability. Those items often matter as much as cosmetic updates.",
        ],
      },
      { type: "h2", text: "4. Waiting too long to check insurance" },
      {
        type: "p",
        parts: [
          "Insurance is part of whether a purchase works, not a detail to leave until the week of closing. Roof age, the age of the home, claims history, and flood exposure can affect whether coverage is available and what it costs. Get a quote while you still have time to renegotiate or walk away under the contract. If flood insurance may be required by the lender, find that out early.",
        ],
      },
      { type: "h2", text: "5. Not reading the HOA documents" },
      {
        type: "p",
        parts: [
          "If the home is in a community association, the rules and the fees are part of the purchase. Buyers sometimes focus on the monthly dues and miss a pending special assessment, rental limits, pet rules, or restrictions on exterior changes. Ask for the budget, recent meeting notes if they are available, and any notice of assessments before your contingency deadlines pass.",
        ],
      },
      { type: "h2", text: "6. Changing your finances before closing" },
      {
        type: "p",
        parts: [
          "Lenders often recheck credit and employment before closing. A new car loan, furniture financed on a store card, a job change, or large unexplained deposits can delay or derail the loan. From contract to closing, keep your finances steady unless your lender says a change is fine. Do not open new credit, and keep records of any large deposits.",
        ],
      },
      { type: "h2", text: "7. Forgetting closing costs and cash to close" },
      {
        type: "p",
        parts: [
          "The down payment is not the only cash you need. Closing costs can include lender fees, title charges, prepaid taxes and insurance, and other settlement costs. Ask for a loan estimate early, and ask again as closing approaches so you know the cash to close. Leaving this until the last week can force a scramble, or a change in how much you put down.",
        ],
      },
      { type: "h2", text: "8. Letting emotion set the offer" },
      {
        type: "p",
        parts: [
          "It is easy to stretch past a comfortable number when a house feels right. Set a ceiling before you write the offer, based on the full monthly cost and the cash you want to keep after closing. Compare recent sales of similar homes, and decide in advance which repairs or credits you would ask for if the inspection finds problems.",
        ],
      },
      { type: "h2", text: "9. Overlooking the practical fit of the home" },
      {
        type: "p",
        parts: [
          "A house can look right in photos and still be a poor fit for daily life. Check the commute at the time you would actually drive it, parking, storage, noise, and whether the layout works for how you live. Look at the condition of big-ticket items, not only finishes. Choose a location based on your own needs, such as commute, amenities, and budget. Do not rely on anyone’s description of who lives nearby.",
        ],
      },
      { type: "h2", text: "A short checklist before you make an offer" },
      {
        type: "table",
        caption: "Checks that help you avoid expensive surprises",
        headers: ["Check", "Why it matters"],
        rows: [
          ["Pre-approval in hand", "Keeps the search inside a realistic budget"],
          ["Full monthly cost", "Taxes, insurance, HOA or CDD fees, and mortgage insurance can change affordability"],
          ["Inspection plan", "Reveals condition issues before you are committed"],
          ["Insurance quote", "Roof age and flood exposure can affect coverage and cost"],
          ["HOA documents", "Dues, assessments, and rules are part of ownership"],
          ["Cash to close", "Closing costs come on top of the down payment"],
          ["Stable finances", "New debt or job changes before closing can affect the loan"],
        ],
      },
      { type: "h2", text: "Talk through your purchase with Sanjeev" },
      {
        type: "p",
        parts: [
          "If you are planning to buy in Central Florida, Sanjeev Malik can help you compare homes, understand the costs beyond the list price, and keep the contract deadlines in view. Call or text ",
          { text: "(321) 297-3009", href: "tel:+13212973009" },
          ", send a note on the ",
          { text: "contact page", href: "/contact" },
          ", or ",
          { text: "Search Homes", href: "https://sanjeevmalik.exprealty.com/" },
          ".",
        ],
      },
    ],
    sources: [],
    faqHeading: "Questions buyers ask",
    faqs: [
      {
        question: "Should I get pre-approved before I start touring homes?",
        answer:
          "Yes, if you can. A pre-approval helps you shop within a realistic range and shows sellers that you are prepared. It is not a final loan approval. The lender still reviews the property and your updated documents before closing.",
      },
      {
        question: "Is the list price the full cost of owning the home?",
        answer:
          "No. The monthly cost can also include property taxes, homeowners insurance, flood insurance where it applies, mortgage insurance, and HOA or CDD fees. Ask for those figures before you decide a home fits your budget.",
      },
      {
        question: "Can I skip the home inspection?",
        answer:
          "You can, but it is a risk. An inspection is how you learn about the roof, systems, and structure before you are committed. If you are considering waiving it, understand what you would be accepting before you sign.",
      },
      {
        question: "What should I avoid doing between contract and closing?",
        answer:
          "Avoid new loans, large credit purchases, job changes, and large unexplained deposits unless your lender has cleared them. Lenders often recheck credit and employment before closing.",
      },
    ],
  },
  {
    slug: "vastu-101",
    title: "Vastu 101: A Practical Guide for Real Estate Clients",
    seoTitle: "Vastu 101 for Homebuyers and Sellers",
    description:
      "A plain-English Vastu 101 guide for Central Florida buyers and sellers: entrances, kitchens, bedrooms, light, lot shape, and what can wait on a resale home.",
    date: "2026-12-20",
    category: "Buyers and sellers",
    summary:
      "Vastu is a traditional Indian approach to orientation, light, airflow, and room balance. Families weigh it differently. This guide covers the checks that come up on home tours, and how to separate a must-have from a simple adjustment.",
    blocks: [
      {
        type: "p",
        parts: [
          "Vastu comes up on Central Florida home tours more often than a listing sheet suggests. One buyer walks in with a compass. Another asks which way the front door faces, then moves on to the roof and the insurance quote. A seller hears the question and wonders whether the house is “wrong.” This guide is a practical Vastu 101 for both sides of the transaction. It is educational, not a ruling, and it is not a substitute for a qualified Vastu specialist if you want personalized advice.",
        ],
      },
      { type: "h2", text: "What Vastu Shastra is, in plain English" },
      {
        type: "p",
        parts: [
          "Vastu Shastra is a traditional Indian architectural philosophy. In everyday real estate terms, it is a way of thinking about how a home sits on the lot: which way the entrance faces, where the kitchen and bedrooms sit, how light and air move through the rooms, and whether the center of the house feels open. Classical texts treat orientation, site, and layout as part of making a dwelling fit for daily life. Modern homebuyers usually meet a shorter, practical version of those ideas.",
        ],
      },
      {
        type: "p",
        parts: [
          "Every family weighs Vastu differently. Some treat it as a strict checklist and will pass on a house that misses a key direction. Others treat it as a preference, alongside commute, budget, and condition. Some buyers never raise it. If Vastu matters in your household, say so early, and consult a qualified Vastu specialist for guidance that fits your family. Sanjeev can help you read a floor plan, check orientation, and compare homes. He does not certify a house as Vastu-compliant.",
        ],
      },
      { type: "h2", text: "Six things real estate clients commonly check" },
      {
        type: "p",
        parts: [
          "These six checks are the ones that come up most often when Vastu is part of a search or a showing. They are traditional associations, not building-code rules, and texts and practitioners do not always agree on every detail.",
        ],
      },
      { type: "h2", text: "1. Main entrance and front-door direction" },
      {
        type: "p",
        parts: [
          "The front door is usually the first Vastu question. East-facing and north-facing entrances are often requested. East is associated with morning light. North is also widely treated as a favorable approach. Buyers who care about this will stand at the street, check a compass, and note which way the door faces before they spend time on finishes.",
        ],
      },
      {
        type: "p",
        parts: [
          "Other orientations are not automatically out. A south-facing or west-facing door is one some families prefer to avoid, and others accept if the rest of the house works. On a resale home the entrance is structural. You can change the door, the foyer, and how you use the entry. You usually cannot rotate the house. If entrance direction is a must-have, filter for it before you tour. If it is a preference, look at light, shade, and how the entry actually lives day to day.",
        ],
      },
      { type: "h2", text: "2. Kitchen placement, stove, and sink" },
      {
        type: "p",
        parts: [
          "The kitchen is traditionally placed in the southeast, the direction associated with fire. Northwest is a common alternative when the southeast is not available. Buyers also look at the stove and sink: many prefer that the cook faces east, and that the stove and sink are not treated as the same station. Exact rules vary by family and by the specialist they consult.",
        ],
      },
      {
        type: "p",
        parts: [
          "On a resale home, moving a kitchen is expensive and often impractical. A southeast or northwest kitchen is easier to keep. If the kitchen sits elsewhere, some families still buy the house and adjust storage, lighting, or how they use the room. Ask which kitchen rules are firm for you before you fall in love with a floor plan.",
        ],
      },
      { type: "h2", text: "3. Primary bedroom and pooja or meditation space" },
      {
        type: "p",
        parts: [
          "The primary bedroom is traditionally placed in the southwest, associated with stability and rest. A pooja room or meditation space is traditionally placed in the northeast, a quieter corner that many families keep uncluttered. In a typical Central Florida plan those rooms may already sit near those corners, or they may not. Bedroom location is usually structural. A pooja or meditation space is often easier to adapt: a quiet corner, a cabinet, or a small room can serve if the family does not need a dedicated room on the original plan.",
        ],
      },
      { type: "h2", text: "4. Natural light, ventilation, and the center of the home" },
      {
        type: "p",
        parts: [
          "Vastu conversations often come back to light and air. Rooms that feel closed, dark, or hard to ventilate are less comfortable regardless of tradition. The center of the home, called the Brahmasthan, is traditionally kept open and uncluttered. That idea lines up naturally with many modern open-concept Central Florida floor plans, where the kitchen, dining, and living areas share one central space. An open center is not a guarantee of anything. It is simply a layout many buyers already prefer, and one that is easy to show in listing photos.",
        ],
      },
      { type: "h2", text: "5. Lot shape, slope, and street position" },
      {
        type: "p",
        parts: [
          "Traditional site guidance often favors a regular square or rectangular lot. Some clients also prefer to avoid a house that sits at a harsh T-junction, where the street runs straight at the front of the home. Slope and drainage still matter for practical reasons: standing water, grading, and how the yard sheds rain. Lot shape is not something a resale buyer can redraw. If a regular lot is important to you, check the survey or the plat before you tour. If it is not, judge the yard, the drainage, and the street on their own merits.",
        ],
      },
      { type: "h2", text: "6. Practical balance versus perfection" },
      {
        type: "p",
        parts: [
          "In resale homes, almost no house checks every traditional rule. A useful approach is to write two lists before you tour. The first is the short list of must-haves, such as entrance direction or kitchen placement. The second is the list of items you can live with or adjust, such as furniture, storage, or a meditation corner. Perfection is rare on an existing house. A clear priority list keeps a showing focused, and it keeps a seller from guessing which details a buyer actually cares about.",
        ],
      },
      { type: "h2", text: "Quick-reference direction table" },
      {
        type: "p",
        parts: [
          "Use this table as a scanning aid, not as a pass-fail score. Traditional focus and common room associations vary by text, region, and practitioner.",
        ],
      },
      {
        type: "table",
        caption: "Traditional Vastu directions and common home areas",
        headers: ["Direction", "Traditional focus", "Common home areas"],
        rows: [
          ["North", "Often associated with opportunity and calm", "Living areas, work spaces, sometimes the entrance"],
          ["Northeast", "Often kept light, open, and quiet", "Pooja or meditation space, water"],
          ["East", "Morning light and a common entrance preference", "Entrance, windows, daily start of the day"],
          ["Southeast", "Traditionally associated with fire", "Kitchen, stove"],
          ["South", "A direction some families treat more cautiously", "Secondary rooms; some buyers avoid a south entrance"],
          ["Southwest", "Traditionally associated with stability and rest", "Primary bedroom"],
          ["West", "Afternoon light; another orientation buyers evaluate", "Dining, children’s rooms, or secondary spaces"],
          ["Northwest", "Air and movement; a common kitchen alternative", "Guest space, storage, sometimes the kitchen"],
        ],
      },
      { type: "h2", text: "How Vastu comes up in Central Florida real estate" },
      { type: "h2", text: "New construction: choose orientation before you sign" },
      {
        type: "p",
        parts: [
          "On a new home, lot orientation is easiest to choose before you sign with a builder. Early in a release, more homesites are still available, including some that face east or north if that is what you want. Ask for the site plan, confirm which way the front door will face, and review the floor plan against a compass before you finalize. Once the house is permitted and framed, the entrance and room locations are largely set. Builder options can still change finishes and some interior details. They rarely rotate the house on the lot.",
        ],
      },
      { type: "h2", text: "Resale homes: check the compass before you tour" },
      {
        type: "p",
        parts: [
          "On a resale home, a compass reading from the street or the front door can save a wasted showing. If entrance direction is a must-have, check it before you drive over. Then separate structural items from easy adaptations. Entrance, kitchen location, primary bedroom, and lot shape are usually structural. Furniture, a pooja corner, lighting, and how you keep the center of the home open are usually easier to adapt. A listing’s floor plan helps, but confirm orientation in person. North on a drawing is not always the way the house sits on the street.",
        ],
      },
      { type: "h2", text: "For sellers: why a buyer may bring a compass" },
      {
        type: "p",
        parts: [
          "Some buyers bring a compass to showings. That is a preference check, not a comment on the neighborhood. You do not need to remodel the house to answer it. Know which way the front door faces, have a clear floor plan ready, and let the rooms show their natural light. An open center, uncluttered counters, and windows that actually light the main living space are useful for any buyer, including one who never mentions Vastu. If a buyer asks a Vastu question you cannot answer, it is fine to say you will confirm the orientation rather than guess.",
        ],
      },
      { type: "h2", text: "Talk through a home with Sanjeev" },
      {
        type: "p",
        parts: [
          "If Vastu is part of your search or your sale, say so at the start. Sanjeev Malik can help you compare orientation, floor plans, and the practical tradeoffs on a specific house. He works with buyers and sellers of every background and does not recommend a neighborhood based on who lives there. Call or text ",
          { text: "(321) 297-3009", href: "tel:+13212973009" },
          ", send a note on the ",
          { text: "contact page", href: "/contact" },
          ", or ",
          { text: "Search Homes", href: "https://sanjeevmalik.exprealty.com/" },
          ".",
        ],
      },
    ],
    sources: [
      {
        name: "UCLA MANAS, Vastushastra, by Muktirajsinhji Chauhan",
        href: "https://southasia.ucla.edu/culture/architecture/vastushastra/",
      },
      {
        name: "Pustakālaya, Vāstuśāstra: The Principles of the Texts, directions and site",
        href: "https://pustakalaya-org.github.io/vol16_vastu/chapter02_vastu_principles.html",
      },
    ],
    faqHeading: "Vastu questions clients ask",
    faqs: [
      {
        question: "What is Vastu in simple terms?",
        answer:
          "Vastu Shastra is a traditional Indian architectural philosophy focused on orientation, natural light, airflow, and room balance. Families use it in different ways. Some treat it as a checklist. Others treat it as a preference. A qualified Vastu specialist can give personalized guidance.",
      },
      {
        question: "Do I have to follow Vastu to buy or sell a home?",
        answer:
          "No. Vastu is optional. Some clients make it a priority. Others never raise it. Sanjeev Malik can help you evaluate a floor plan and orientation if it matters to you, and he can keep the search focused on budget, condition, and location either way.",
      },
      {
        question: "Can a resale home be adapted if it is not a perfect Vastu match?",
        answer:
          "Often, yes, depending on which items matter to you. Entrance direction, kitchen location, the primary bedroom, and lot shape are usually structural. Lighting, furniture, a meditation corner, and keeping the center of the home open are usually easier to adjust. Almost no resale home checks every traditional rule.",
      },
      {
        question: "When should I check Vastu on a new-construction home?",
        answer:
          "Before you sign with the builder. Early in a release it is easier to choose a homesite, including an east-facing or north-facing lot if that is your preference, and to review the floor plan against a compass. After the house is framed, the orientation is largely set.",
      },
    ],
  },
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
          "Sanjeev Malik works with buyers and sellers across Seminole, Volusia, Orange, and Osceola counties, including Orlando, Sanford, Lake Mary, Longwood, Winter Springs, Oviedo, Deltona, DeBary, and DeLand. A regional median is a starting point. The house, the street, and the competing listings still decide the offer.",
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
          { text: "mortgage calculator", href: "/mortgage#calculator" },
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
          { text: "mortgage calculator", href: "/mortgage#calculator" },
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
          ". Sanjeev Malik is a Broker Associate with eXp Realty LLC. He works in English, Hindi, Punjabi, and Urdu with buyers and sellers in Orlando, Sanford, Lake Mary, Longwood, Winter Springs, Oviedo, Deltona, DeBary, and DeLand, and across Seminole, Volusia, Orange, and Osceola counties.",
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

const RELEASE_HOUR = 7;

/** Date (YYYY-MM-DD) and hour in Orlando, so releases follow daylight saving time. */
function easternTime(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return { date: `${get("year")}-${get("month")}-${get("day")}`, hour: Number(get("hour")) };
}

/**
 * Posts that are live now, newest first. A post goes live at 7:00 AM Eastern on its date.
 * Pages that call this need `export const revalidate` so a new post appears without a deploy.
 */
export function publishedPosts(now: Date = new Date()): BlogPost[] {
  const today = easternTime(now);
  return allPosts
    .filter((post) => !post.hold && (post.date < today.date || (post.date === today.date && today.hour >= RELEASE_HOUR)))
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getBlogPost(slug: string) {
  return publishedPosts().find((post) => post.slug === slug);
}

export function readingMinutes(post: BlogPost) {
  const words = post.blocks.reduce((count, block) => {
    if (block.type === "ul") return count + block.items.join(" ").split(/\s+/).filter(Boolean).length;
    if (block.type === "h2") return count + block.text.split(/\s+/).filter(Boolean).length;
    if (block.type === "table") {
      return count + [block.caption, ...block.headers, ...block.rows.flat()].join(" ").split(/\s+/).filter(Boolean).length;
    }
    return (
      count +
      block.parts.reduce((sum, part) => sum + (typeof part === "string" ? part : part.text).split(/\s+/).filter(Boolean).length, 0)
    );
  }, 0);
  const faqWords = (post.faqs ?? [])
    .flatMap((item) => [item.question, item.answer])
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round((words + faqWords) / 220));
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
