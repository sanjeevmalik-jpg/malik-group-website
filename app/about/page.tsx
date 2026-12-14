import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { AgentCard } from "@/components/AgentCard";
import { CommitmentBanner } from "@/components/IconAgentBanner";
import { AboutContactLinks, ConsultationCta, Container, CtaLinks, PageHero, WhyWorkWithMe } from "@/components/ui";
import { entitySummary, pageMeta } from "@/lib/seo";
import { CAREER_START_YEAR, site } from "@/lib/site";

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
      <PageHero
        eyebrow="About"
        title="I have called Central Florida home since 1999."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "About", path: "/about" }]} />}
      >
        <p>
          <strong className="text-navy">About Sanjeev Malik. </strong>
          {entitySummary()}
        </p>
        <AboutContactLinks />
        <p className="mt-4">
          I am Sanjeev Malik, a Broker Associate with eXp Realty LLC. I have been a Realtor since {CAREER_START_YEAR}. My Florida license number is {site.license}.
        </p>
      </PageHero>
      <Container className="grid items-start gap-10 py-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:py-16">
        <AgentCard />
        <div className="min-w-0 space-y-10 text-lg leading-[1.7] text-slate">
          <section>
            <h2 className="text-3xl text-navy">Real Estate Expertise. Mortgage Knowledge. Personalized Guidance.</h2>
            <p className="mt-4">
              I&apos;m a Broker Associate with eXp Realty and a licensed Mortgage Loan Originator with NEXA Mortgage, so I can help you with the
              property, what it&apos;s worth and how to pay for it.
            </p>
            <WhyWorkWithMe className="mt-8" />
            <CommitmentBanner className="mt-8" />
            <ConsultationCta className="mt-5" />
          </section>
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
