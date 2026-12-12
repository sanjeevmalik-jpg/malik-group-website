// Content for the Area Guides pages under "Local Living".
// Keep entries factual and link to the official source. Do not rank places
// or describe neighborhoods by who lives there.

export const localLivingReviewed = "December 2026";

export type GuideSource = { name: string; href: string };

export type AreaGuide = {
  slug: string;
  title: string;
  navLabel: string;
  description: string;
  summary: string;
  sections: { heading: string; body: string[] }[];
  sources: GuideSource[];
};

export const areaGuides: AreaGuide[] = [
  {
    slug: "getting-around",
    title: "Getting around Central Florida",
    navLabel: "Getting around",
    description:
      "Highways, SunRail, buses, and airports in Central Florida, from Lake Mary and Sanford to Orlando. A practical guide for people moving to the area.",
    summary: "Main highways, SunRail commuter rail, local buses, and the two Orlando-area airports.",
    sections: [
      {
        heading: "Highways",
        body: [
          "I-4 is the main highway through the region. It runs southwest from Volusia County through Seminole County and downtown Orlando toward the theme parks and Tampa.",
          "State Road 417 and State Road 429 are toll roads that loop around the east and west sides of the Orlando area. Many drivers use them to avoid I-4 traffic. Most tolls are collected electronically, so set up a transponder or expect to be billed by plate.",
        ],
      },
      {
        heading: "SunRail",
        body: [
          "SunRail is the region's commuter train. It runs north–south between DeLand and Poinciana, with stations including DeBary, Sanford, Lake Mary, Longwood, Altamonte Springs, Maitland, Winter Park, downtown Orlando, and Kissimmee.",
          "Service is built around weekday commutes. Check the current schedule before planning a trip around it.",
        ],
      },
      {
        heading: "Buses",
        body: [
          "LYNX runs local buses in Orange, Seminole, and Osceola counties. Votran serves Volusia County, including DeLand, Deltona, and DeBary.",
        ],
      },
      {
        heading: "Airports and rail to South Florida",
        body: [
          "Orlando International Airport (MCO) handles most flights. Orlando Sanford International Airport (SFB) is closer to Seminole County and serves a smaller set of routes.",
          "Brightline trains run from a station at Orlando International Airport to South Florida.",
        ],
      },
    ],
    sources: [
      { name: "SunRail", href: "https://www.sunrail.com/" },
      { name: "LYNX", href: "https://www.golynx.com/" },
      { name: "Votran", href: "https://www.votran.org/" },
      { name: "Orlando International Airport", href: "https://www.orlandoairports.net/" },
      { name: "Orlando Sanford International Airport", href: "https://flysfb.com/" },
      { name: "Brightline", href: "https://www.gobrightline.com/" },
    ],
  },
  {
    slug: "schools",
    title: "Schools and colleges in Central Florida",
    navLabel: "Schools and colleges",
    description:
      "How public school assignment works in Seminole, Orange, Volusia, and Osceola counties, and the colleges and universities nearby. Confirm schools by address.",
    summary: "County school districts, how assignment by address works, and nearby colleges and universities.",
    sections: [
      {
        heading: "One district per county",
        body: [
          "In Florida, each county runs a single public school district. Seminole County Public Schools covers Lake Mary, Sanford, Longwood, Oviedo, and Winter Springs. Orange County Public Schools covers Orlando and Winter Park. Volusia County Schools covers Deltona, DeBary, and DeLand. Osceola County schools cover Kissimmee and St. Cloud.",
        ],
      },
      {
        heading: "Assignment is by address",
        body: [
          "Zoned schools are assigned by the home's address, and zones can change. Before you rely on a particular school, look up the exact address with the district's school locator or call the district.",
          "Districts also offer magnet, choice, and charter options, each with its own application window. Check those dates early if you are moving mid-year.",
        ],
      },
      {
        heading: "Colleges and universities",
        body: [
          "Nearby options include the University of Central Florida in east Orlando, Seminole State College with campuses in Sanford/Lake Mary and other Seminole cities, Valencia College in Orange and Osceola counties, and Stetson University in DeLand.",
        ],
      },
    ],
    sources: [
      { name: "Seminole County Public Schools", href: "https://www.scps.k12.fl.us/" },
      { name: "Orange County Public Schools", href: "https://www.ocps.net/" },
      { name: "Volusia County Schools", href: "https://www.vcsedu.org/" },
      { name: "School District of Osceola County", href: "https://www.osceolaschools.net/" },
      { name: "University of Central Florida", href: "https://www.ucf.edu/" },
      { name: "Seminole State College", href: "https://www.seminolestate.edu/" },
      { name: "Valencia College", href: "https://www.valenciacollege.edu/" },
    ],
  },
  {
    slug: "weather-and-hurricanes",
    title: "Weather and hurricane season in Central Florida",
    navLabel: "Weather and hurricanes",
    description:
      "What to expect from Central Florida weather, hurricane season, flood zones, and evacuation zones, with official links to check a specific address.",
    summary: "Summer storms, hurricane season, and how to check a home's flood and evacuation zones.",
    sections: [
      {
        heading: "The seasons",
        body: [
          "Summers are long, hot, and humid, with afternoon thunderstorms most days from about June through September. Winters are mild and drier, with occasional cold snaps.",
        ],
      },
      {
        heading: "Hurricane season",
        body: [
          "The Atlantic hurricane season runs from June 1 to November 30. Inland Central Florida sees less storm surge than the coast, but strong wind, heavy rain, and power outages still happen.",
          "Keep a basic kit, know how you would leave if asked to, and follow your county's emergency management office during a storm.",
        ],
      },
      {
        heading: "Check the address before you buy",
        body: [
          "Flood zones are set by FEMA flood maps, and some lenders require flood insurance in certain zones. Evacuation zones are set separately by the state and counties. Look up both for any home you are considering.",
          "Homeowners insurance is a large part of the monthly cost here. Ask for quotes early, and ask whether a wind mitigation inspection could lower the premium.",
        ],
      },
    ],
    sources: [
      { name: "National Hurricane Center", href: "https://www.nhc.noaa.gov/" },
      { name: "FEMA Flood Map Service Center", href: "https://msc.fema.gov/portal/home" },
      { name: "Florida Division of Emergency Management: Know Your Zone", href: "https://www.floridadisaster.org/knowyourzone/" },
    ],
  },
  {
    slug: "moving-checklist",
    title: "Moving to Central Florida: a first-month checklist",
    navLabel: "Moving checklist",
    description:
      "A practical checklist for new Central Florida residents: driver license and vehicle registration, homestead exemption, utilities, and schools.",
    summary: "Driver license and car registration, homestead exemption, utilities, and other first-month tasks.",
    sections: [
      {
        heading: "Driver license and vehicle",
        body: [
          "New residents need to get a Florida driver license and register their vehicles within set deadlines after moving. The Florida Department of Highway Safety and Motor Vehicles lists the current rules and documents, and appointments fill up, so book early.",
        ],
      },
      {
        heading: "Homestead exemption",
        body: [
          "If the home is your permanent residence, you may qualify for Florida's homestead exemption, which reduces the taxable value of the home and limits how fast that value can rise. You apply once, through the county property appraiser, and there is a yearly deadline.",
          "Exemption amounts and rules are set by state law and can change. Your county property appraiser has the current details. Sanjeev does not quote tax rates.",
        ],
      },
      {
        heading: "Utilities and services",
        body: [
          "Electric, water, sewer, and trash providers depend on the address. Some areas are served by a city and others by the county or a private utility. Ask the seller or your agent for the current providers, and set up service before closing.",
        ],
      },
      {
        heading: "Schools and voting",
        body: [
          "Register children with the county school district using your new address, and update your voter registration with the county Supervisor of Elections.",
        ],
      },
    ],
    sources: [
      { name: "Florida Highway Safety and Motor Vehicles", href: "https://www.flhsmv.gov/" },
      { name: "Seminole County Property Appraiser", href: "https://www.scpafl.org/" },
      { name: "Orange County Property Appraiser", href: "https://www.ocpafl.org/" },
      { name: "Volusia County Property Appraiser", href: "https://vcpa.vcgov.org/" },
    ],
  },
];

export function getAreaGuide(slug: string): AreaGuide | undefined {
  return areaGuides.find((guide) => guide.slug === slug);
}
