import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { CommitmentBanner } from "@/components/IconAgentBanner";
import { btnPrimary, Container, CtaLinks } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { CAREER_START_YEAR, mortgage, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Sanjeev Malik, MBA, GRI | eXp Realty",
  description:
    "About Sanjeev Malik, MBA, GRI, a Central Florida Realtor since 2014 and a five-time eXp ICON Agent. English, Hindi, Punjabi, and Urdu. Call (321) 297-3009.",
  path: "/about",
  absolute: true,
});

export default function AboutPage() {
  return (
    <>
      <section aria-labelledby="about-title" className="border-b border-line bg-white">
        <Container className="pb-12 pt-6 sm:pb-16">
          <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.5fr)] lg:gap-12">
            <ProfileCard />
            <div className="min-w-0">
              <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#a35f2a]">
                About me
                <span className="h-px w-12 bg-[#a35f2a]/60" aria-hidden="true" />
              </p>
              <h1 id="about-title" className="mt-2 text-4xl leading-tight text-navy sm:text-5xl">
                About Sanjeev Malik
              </h1>
              <p className="mt-2 font-display text-xl italic text-[#a35f2a] sm:text-[1.35rem]">
                Real Estate Expertise. Mortgage Knowledge. Personalized Guidance.
              </p>
              <p className="mt-4 text-lg leading-[1.7] text-slate">
                I&apos;m Sanjeev Malik, a Broker Associate with eXp Realty and a Mortgage Loan Originator with NEXA Mortgage, working across
                Central Florida. In more than 15 years in real estate, I&apos;ve helped buyers, sellers and investors with everything from
                finding the right property to lining up the right loan. You&apos;ll get clear answers, sound advice and my attention when you
                need it, in English, Hindi, Punjabi or Urdu.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {highlights.map((item) => (
                  <li key={item.title} className="flex gap-3 rounded-xl border border-line bg-[#fbf8f4] p-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#fcefe3] text-[#a35f2a]" aria-hidden="true">
                      {item.title === "A Record of Results" ? (
                        <GrowthIcon />
                      ) : (
                        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                          <path d={item.icon} />
                        </svg>
                      )}
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-sans text-base font-bold leading-snug text-navy">{item.title}</h2>
                      <p className="mt-1 text-[0.9rem] leading-relaxed text-slate">{item.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <ul className="mt-10 grid gap-y-2 overflow-hidden rounded-2xl bg-navy py-3 text-white sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-0">
            <li className="flex items-center gap-3 px-6 py-3 lg:py-6">
              <span className="text-[#f0b27a]" aria-hidden="true">
                <svg viewBox="0 0 24 24" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
                  <path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
                </svg>
              </span>
              <p className="font-display text-lg leading-snug">
                Five-Time Consecutive
                <br />
                eXp Realty ICON Agent
              </p>
            </li>
            {stats.map((stat) => (
              <li key={stat.label} className="flex items-center gap-3 px-6 py-3 lg:border-l lg:border-white/15 lg:py-6">
                <span className="text-[#f0b27a]" aria-hidden="true">
                  <svg viewBox="0 0 24 24" className="h-9 w-9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={stat.icon} />
                  </svg>
                </span>
                <p>
                  <span className="block font-display text-3xl leading-none">{stat.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-white/85">{stat.label}</span>
                </p>
              </li>
            ))}
          </ul>

          <CommitmentBanner className="mt-10" />
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link href="/contact" className={`${btnPrimary} gap-2`}>
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 5h18v16H3zM3 9h18M8 3v4M16 3v4" />
              </svg>
              Real Estate Consultation
            </Link>
            <Link
              href="/mortgage"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border-2 border-[#c47a3c] bg-white px-5 py-2.5 text-base font-semibold text-navy transition hover:bg-[#fcefe3]"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#a35f2a]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3.5 10.5 12 4l8.5 6.5M5.5 9v11h13V9" />
              </svg>
              Explore Mortgage Options
            </Link>
          </div>
          <p className="mt-5 text-center text-sm italic text-slate">
            eXp Realty and NEXA Mortgage are independent companies. Clients are free to choose any real estate or mortgage provider.
          </p>
        </Container>
      </section>
      <Container className="py-12 lg:py-16">
        <div className="mx-auto min-w-0 max-w-3xl space-y-10 text-lg leading-[1.7] text-slate">
          <section id="team" className="scroll-mt-24 lg:scroll-mt-32">
            <h2 className="text-3xl text-navy">Meet the Team</h2>
            <p className="mt-4">
              The Malik Group is my team at eXp Realty LLC. I am the Broker Associate you reach on this site. When a sale needs more than one person, I bring in help for showings, paperwork, and follow-up.
            </p>
            <p className="mt-4">
              Individual names and bios are not published here yet. I can add them when I am ready. Until then, call or write me and I will tell you who is working on your file.
            </p>
          </section>
          <section id="credentials" className="scroll-mt-24 lg:scroll-mt-32">
            <h2 className="text-3xl text-navy">Awards & Credentials</h2>
            <ul className="mt-4 grid gap-3">
              <li>Five consecutive eXp Realty ICON Agent awards</li>
              <li>Broker Associate, eXp Realty LLC. Florida license {site.license}</li>
              <li>MBA, and a master’s degree in engineering</li>
              <li>GRI designation, earned in 2016</li>
              <li>Realtor since {CAREER_START_YEAR}</li>
              <li>With my team, 225+ families helped and over $100 million in real estate sales</li>
              <li>4.9 stars from 150 reviews on Zillow</li>
              <li>160+ Google reviews</li>
            </ul>
          </section>
          <section>
            <h2 className="text-3xl text-navy">A neighbor, and a father</h2>
            <p className="mt-4">
              I am a husband and a father of two teenagers. Many of the moves I help with affect a whole household, so I try to keep the steps plain: what we are looking at, what it will take, and what happens next.
            </p>
          </section>
          <section>
            <h2 className="text-3xl text-navy">Training I use on the house and the contract</h2>
            <p className="mt-4">
              I earned a Bachelor of Science in Civil Engineering, a Master of Science in Environmental Engineering, a Master of Science in Computer Science, and an MBA from the University of Central Florida. I also earned the GRI (Graduate, REALTOR® Institute) designation in 2016.
            </p>
            <p className="mt-4">
              That mix helps when you want to talk about the house itself and the paperwork. I still explain showings, inspections, lending, and closing in ordinary language. We can do that in English, Hindi, Punjabi, or Urdu.
            </p>
          </section>
          <section>
            <h2 className="text-3xl text-navy">The work so far</h2>
            <p className="mt-4">
              Those sales and reviews are public. A few are quoted on the home page without edits. I do not rewrite them here.
            </p>
          </section>
          <section>
            <h2 className="text-3xl text-navy">Where I work</h2>
            <p className="mt-4">
              I help buyers and sellers in {site.areas.join(", ")}, and throughout {site.counties.join(", ")} counties.
            </p>
            <CtaLinks className="mt-6" />
            <RelatedPages exclude="/about" />
          </section>
        </div>
      </Container>
    </>
  );
}

const highlights = [
  {
    title: "Proven Experience",
    icon: "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.3 7 21l5-3 5 3-1.2-7.7",
    text: "More than 15 years of hands-on work in Central Florida real estate.",
  },
  {
    title: "A Record of Results",
    icon: "M3 20h18M6 16v-4M10 16V9M14 16v-6M18 16V5",
    text: "With my team, I've helped 225+ families and investors, for over $100 million in sales.",
  },
  {
    title: "Real Estate & Mortgage Expertise",
    icon: "M3.5 10.5 12 4l8.5 6.5M5.5 9v11h13V9M12 11v6M14 12.2c-.4-.5-1-.8-1.8-.8-1 0-1.7.5-1.7 1.2 0 1.6 3.6.9 3.6 2.6 0 .7-.8 1.2-1.9 1.2-.8 0-1.5-.3-1.9-.8",
    text: "Buying, selling and financing, handled by one person who knows all three.",
  },
  {
    title: "Education That Makes a Difference",
    icon: "M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9ZM6.5 11v5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-5M21.5 9v6",
    text: "My MBA, MS and GRI help me size up a property, run the numbers and negotiate a contract.",
  },
];

const stats = [
  { value: "$100M+", label: "Team Sales", icon: "M12 2v20M17 5.5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" },
  {
    value: "225+",
    label: "Families Served by Team",
    icon: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  },
  { value: "15+", label: "Years Real Estate Experience", icon: "M3 5h18v16H3zM3 9h18M8 3v4M16 3v4M8 13h2M14 13h2M8 17h2" },
];

/** Rising bars with an upward trend arrow, for the results card. */
function GrowthIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7">
      <g fill="#e07834">
        <rect x="2.5" y="17" width="3.6" height="5" rx="0.6" />
        <rect x="7.5" y="14" width="3.6" height="8" rx="0.6" />
        <rect x="12.5" y="11" width="3.6" height="11" rx="0.6" />
        <rect x="17.5" y="7.5" width="3.6" height="14.5" rx="0.6" />
      </g>
      <g fill="none" stroke="#e07834" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2.5 12.5 7.5 8.5l3.5 2.2 7.5-7.2" />
        <path d="M14.8 3.2h3.9v3.9" />
      </g>
    </svg>
  );
}

function Credential({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <p className="bg-navy px-2 py-1.5 text-[0.78rem] font-semibold text-white">{title}</p>
      <div className="space-y-0.5 px-2 py-2 text-[0.78rem] leading-snug text-slate">{children}</div>
    </div>
  );
}

function ProfileCard() {
  const link = "underline decoration-orange/60 underline-offset-2 hover:text-navy";
  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line bg-white shadow-lg shadow-navy/10">
      <div className="relative aspect-[4/5] bg-[radial-gradient(ellipse_at_50%_35%,#f7f8fa_0%,#e6e9ed_60%,#cfd4db_100%)] lg:aspect-square">
        <Image
          src="/sanjeev-malik-about.webp"
          alt="Sanjeev Malik"
          fill
          priority
          sizes="(min-width: 1024px) 380px, 90vw"
          className="object-cover object-[50%_0%]"
        />
      </div>
      <div className="grid grid-cols-2 gap-2 p-3 text-center">
        <Credential title="Broker Associate">
          <p className="font-semibold text-navy">{site.brokerage}</p>
          <p>FL {site.license}</p>
        </Credential>
        <Credential title="Mortgage Loan Originator">
          <p className="font-semibold text-navy">{mortgage.company}</p>
          <p>
            <a href={mortgage.originatorNmlsUrl} className={link} target="_blank" rel="noopener noreferrer">
              NMLS #{mortgage.originatorNmls}
            </a>
          </p>
          <p>FL License #{mortgage.floridaLicense}</p>
          <p>
            <a href={mortgage.companyNmlsUrl} className={link} target="_blank" rel="noopener noreferrer">
              Company NMLS #{mortgage.companyNmls}
            </a>
          </p>
        </Credential>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-line px-4 py-3 text-sm">
        <span className="font-bold text-navy">MBA, MS, GRI</span>
        <span className="italic text-slate">Central Florida Home Since 1999</span>
      </div>
    </div>
  );
}
