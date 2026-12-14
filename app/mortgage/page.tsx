import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { HomeFinancing } from "@/components/HomeFinancing";
import { MortgageApplyButton, MortgageQrLink } from "@/components/MortgageApply";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, HeaderTopBar, JsonLd } from "@/components/ui";
import { mortgageFaqs, pageMeta } from "@/lib/seo";
import { mortgageAppSchema } from "@/lib/schema";
import { mortgage, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Orlando Mortgage Calculator & Application | Sanjeev Malik",
  description:
    "Estimate a Central Florida mortgage payment and start an online mortgage application with Sanjeev Malik, Mortgage Loan Originator, NMLS #2548934, NEXA Mortgage, LLC NMLS #1660690.",
  path: "/mortgage",
  absolute: true,
});

// Copper accents that keep enough contrast: one for white backgrounds, one for navy.
const copper = "text-[#a35f2a]";
const copperOnNavy = "text-[#f0b27a]";

function CardIcon({ d }: { d: string }) {
  return (
    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#fcefe3] ${copper}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} />
      </svg>
    </span>
  );
}

const calculatorIcon = "M6 3.5h12a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-15a1 1 0 0 1 1-1ZM8 7h8v3H8zM8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17h.01M12 17h.01M15.5 17h.01";
const applyIcon = "M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 7 20V3.5ZM14 3.5V8h4M9.5 14l2 2 3.5-4";

const roles = [
  {
    title: "Real estate services",
    items: ["Malik Group Real Estate", "eXp Realty", "Broker Associate", "MBA, MS, GRI", "Five-time consecutive ICON Agent"],
  },
  {
    title: "Mortgage services",
    items: [
      "NEXA Mortgage",
      `Company NMLS #${mortgage.companyNmls}`,
      "Mortgage Loan Originator",
      `Individual NMLS #${mortgage.originatorNmls}`,
      `Florida License #${mortgage.floridaLicense}`,
    ],
  },
];

function Licensing({ className = "" }: { className?: string }) {
  return (
    <div className={className}>
      <p className="text-sm text-slate">
        Individual NMLS #{mortgage.originatorNmls} <span aria-hidden="true">|</span> Florida License #{mortgage.floridaLicense}
      </p>
      <p className="mt-1 text-sm text-slate">Company NMLS #{mortgage.companyNmls}</p>
    </div>
  );
}

export default function MortgagePage() {
  return (
    <>
      <JsonLd data={mortgageAppSchema()} />

      {/* Overview: who Sanjeev is as a loan originator, with the two ways to start. */}
      <header className="border-b border-line bg-[#eef2f7]">
        <Container className="py-10 sm:py-14">
          <HeaderTopBar agent before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Mortgage", path: "/mortgage" }]} />} />
          <HomeFinancing headingLevel="h1" location="mortgage_home_financing" />
          <div className="mt-8 overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
            <div className="bg-navy px-6 py-8 text-center text-white sm:px-10 sm:py-10">
              <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${copperOnNavy}`}>Central Florida Home Financing</p>
              <h2 className="mt-3 text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">Your Home. Your Mortgage. Your Future.</h2>
              <p className="mx-auto mt-3 max-w-2xl text-white/90">Personalized mortgage guidance to help you make informed financing decisions.</p>
            </div>

            <div className="border-b border-line px-6 py-7 text-center">
              <p className="font-display text-2xl text-navy">{mortgage.originator}</p>
              <p className={`mt-1 font-semibold ${copper}`}>Mortgage Loan Originator</p>
              <p className="mt-2 font-semibold text-navy">{mortgage.company}</p>
              <Licensing className="mt-2" />
            </div>

            <div className="grid gap-5 p-5 sm:p-7 md:grid-cols-2">
              <section aria-labelledby="overview-calculator" className="flex flex-col rounded-2xl border border-line p-6">
                <CardIcon d={calculatorIcon} />
                <h2 id="overview-calculator" className="mt-4 text-2xl text-navy">Mortgage Calculator</h2>
                <p className="mt-2 text-slate">Estimate your monthly payments and explore financing scenarios before purchasing your next home.</p>
                <div className="mt-auto pt-5">
                  <a href="#calculator" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-navy px-6 font-semibold text-white transition hover:bg-navy-deep">
                    Calculate My Payment
                  </a>
                </div>
              </section>
              <section aria-labelledby="overview-apply" className="flex flex-col rounded-2xl border border-line p-6">
                <CardIcon d={applyIcon} />
                <h2 id="overview-apply" className="mt-4 text-2xl text-navy">Apply for a Mortgage</h2>
                <p className="mt-2 text-slate">Start your online mortgage application and take the next step toward homeownership.</p>
                {/* Phones lead with the button. The QR code is for someone reading on a larger screen. */}
                <div className="mt-5 hidden flex-col items-center gap-2 sm:flex">
                  <MortgageQrLink location="overview" />
                  <p className="text-sm font-semibold text-navy">Scan to Apply</p>
                </div>
                <div className="mt-4">
                  <MortgageApplyButton location="overview" />
                </div>
              </section>
            </div>

            <div className="bg-sand px-6 py-6 text-center">
              <p className="font-display text-xl text-navy">Buy Smarter. Finance Wisely. Move With Confidence.</p>
              <p className="mt-2 text-sm text-slate">
                Mortgage services offered through {mortgage.company}. All loans are subject to qualification and approval.
              </p>
              <a
                href={mortgage.originatorNmlsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-navy underline decoration-navy/30 underline-offset-4 hover:decoration-navy"
              >
                NMLS Consumer Access
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Container>
      </header>

      {/* Sanjeev's introduction. */}
      <section aria-labelledby="financing-confidence" className="border-b border-line bg-white">
        <Container className="grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)] lg:items-center">
          <div>
            <h2 id="financing-confidence" className="text-3xl text-navy sm:text-4xl">Financing Your Home with Confidence</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate">
              <p>
                Buying a home is one of life’s most significant financial decisions. As a Mortgage Loan Originator with NEXA Mortgage and an
                experienced real estate professional, I understand both the home-buying and financing processes.
              </p>
              <p>
                My goal is to help you understand your mortgage options, evaluate affordability and make informed decisions that align with your
                financial goals.
              </p>
              <p>
                Whether you are purchasing your first home, upgrading, investing or exploring refinancing options, I am here to help you navigate
                the financing process.
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
            <div className="bg-[radial-gradient(ellipse_at_50%_35%,#f4f5f7_0%,#e3e6ea_55%,#c9ced5_100%)] px-10 pt-6">
              <Image src="/sanjeev-malik-hero.webp" alt="Sanjeev Malik" width={582} height={674} sizes="(min-width: 1024px) 300px, 80vw" className="mx-auto h-auto w-full max-w-[240px]" />
            </div>
            <div className="px-6 py-5">
              <p className="font-display text-xl text-navy">{mortgage.originator}</p>
              <p className={`font-semibold ${copper}`}>Mortgage Loan Originator</p>
              <p className="mt-1 text-sm text-slate">Individual NMLS #{mortgage.originatorNmls}</p>
              <p className="text-sm text-slate">Florida License #{mortgage.floridaLicense}</p>
              <p className="mt-3 font-display text-lg text-navy">{mortgage.company}</p>
              <p className="text-sm text-slate">Company NMLS #{mortgage.companyNmls}</p>
            </div>
          </div>
        </Container>
      </section>

      {/* Calculator: runs entirely in the browser, no sign-up. */}
      <section id="calculator" aria-labelledby="calculator-heading" className="scroll-mt-28">
        <Container className="py-12 sm:py-16">
          <p className={`text-sm font-semibold uppercase tracking-[0.16em] ${copper}`}>Mortgage Calculator</p>
          <h2 id="calculator-heading" className="mt-2 text-3xl text-navy sm:text-4xl">Estimate your monthly payment</h2>
          <p className="mt-3 max-w-2xl text-lg leading-relaxed text-slate">
            No registration required. Change any number and the payment updates. Nothing you enter here is sent or saved.
          </p>
          <div className="mt-8">
            <MortgageCalculator />
          </div>
        </Container>
      </section>

      {/* Application and disclosures, side by side on desktop. */}
      <section id="apply" aria-labelledby="apply-heading" className="scroll-mt-28 border-t border-line bg-white">
        <Container className="grid gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:items-start">
          <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm">
            <div className="bg-navy px-6 py-7 text-center">
              <p className="font-display text-2xl text-white sm:text-3xl">Your Path to Homeownership</p>
              <p className={`mt-1 text-sm font-semibold ${copperOnNavy}`}>Plan. Apply. Buy with Confidence.</p>
            </div>
            <div className="px-6 py-8 text-center sm:px-8">
              <h2 id="apply-heading" className="text-3xl text-navy">Apply for a Mortgage</h2>
              <p className="mx-auto mt-3 max-w-md text-slate">
                Take the first step toward purchasing your dream home. Start your online mortgage application today.
              </p>
              <div className="mt-6 hidden flex-col items-center gap-2 sm:flex">
                <MortgageQrLink location="apply" />
                <p className="mt-1 font-semibold text-navy">Scan to Apply</p>
                <p className="text-sm text-slate">Or click the button below to get started.</p>
              </div>
              <div className="mt-5">
                <MortgageApplyButton location="apply">Start My Mortgage Application</MortgageApplyButton>
              </div>
              <p className="mt-4 text-sm text-slate">Mortgage financing is subject to credit qualification, lender approval and applicable terms.</p>
            </div>
          </div>

          <div className="rounded-3xl border border-line bg-cream p-6 sm:p-8">
            <h2 className="text-2xl text-navy">Licensing and disclosures</h2>
            <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate">
              <p>
                <strong className="text-navy">Mortgage.</strong> {mortgage.originator}, Mortgage Loan Originator, Individual NMLS #{mortgage.originatorNmls},
                Florida License #{mortgage.floridaLicense}. Mortgage services are offered through {mortgage.company}, Company NMLS #{mortgage.companyNmls}.
                Licensing can be checked on{" "}
                <a href={mortgage.originatorNmlsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4">
                  NMLS Consumer Access for Sanjeev
                </a>{" "}
                and{" "}
                <a href={mortgage.companyNmlsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4">
                  for {mortgage.company}
                </a>
                .
              </p>
              <p>
                <strong className="text-navy">Real estate.</strong> Real estate services are offered separately through {site.brokerage}, where{" "}
                {site.agent} is a Broker Associate, Florida license {site.license}. {site.brokerage} and {mortgage.company} are separate companies.
                You do not have to use {mortgage.company} for your loan to work with Sanjeev as your real estate agent, and you are free to choose any
                lender.
              </p>
              <p>
                <strong className="text-navy">Not a commitment to lend.</strong> Nothing on this page is a loan offer, a commitment to lend, or a rate lock.
                All loans are subject to credit approval, underwriting, property appraisal, and lender terms. Rates, programs, and terms can change
                without notice. Not all applicants will qualify.
              </p>
              <p>
                <strong className="text-navy">Calculator estimates.</strong> Calculator results are estimates for illustration only. The interest rate,
                property tax, insurance, HOA, and mortgage insurance figures are examples you can change, not quotes. Your actual payment will
                differ.
              </p>
              <p>
                <strong className="text-navy">Your information.</strong> This website does not ask for or store your Social Security number, income,
                bank details, or other financial information. The application opens in a new tab on a secure third-party application site, and
                what you enter there goes to that platform, not to this website.
              </p>
              <p className="flex items-center gap-2 font-semibold text-navy">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 11 12 4l9 7M5.5 9.5V20h13V9.5M9 13h6M9 16.5h6" />
                </svg>
                Equal Housing Opportunity
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Sanjeev works in two professional capacities. Keep them clearly apart. */}
      <section aria-labelledby="two-services" className="border-t border-line">
        <Container className="py-12 sm:py-16">
          <h2 id="two-services" className="text-3xl text-navy">Two services, kept separate</h2>
          <p className="mt-3 max-w-2xl text-slate">Sanjeev works in two professional capacities, through two different companies.</p>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {roles.map((role) => (
              <div key={role.title} className="rounded-3xl border border-line bg-white p-6">
                <h3 className="text-xl text-navy">{role.title}</h3>
                <ul className="mt-3 divide-y divide-line">
                  {role.items.map((item) => (
                    <li key={item} className="py-2.5 text-slate">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <FaqSection items={mortgageFaqs()} />
          <RelatedPages exclude="/mortgage" />
        </Container>
      </section>

      {/* Mortgage page footer disclosure. */}
      <aside aria-label="Mortgage disclosure" className="border-t border-line bg-cream">
        <Container className="space-y-3 py-8 text-sm leading-relaxed text-slate">
          <p>Mortgage services are offered through {mortgage.company}, NMLS #{mortgage.companyNmls}.</p>
          <p>
            {mortgage.originator} | NMLS #{mortgage.originatorNmls} | Florida Mortgage Loan Originator License #{mortgage.floridaLicense}.
          </p>
          <p>
            All loans are subject to credit qualification, underwriting, lender approval and applicable program requirements. Rates and terms are
            subject to change without notice. Mortgage calculator results are estimates and do not constitute an offer or commitment to lend.
          </p>
          <p>Consumers are free to select their own real estate and mortgage service providers.</p>
          <p>
            <a href="https://www.nmlsconsumeraccess.org/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold text-navy underline underline-offset-4">
              www.nmlsconsumeraccess.org
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </p>
        </Container>
      </aside>
    </>
  );
}
