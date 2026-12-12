import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { AgentCard } from "@/components/AgentCard";
import { AboutContactLinks, CentralFloridaLine, Container, CtaLinks, ExperienceMotto, PageHero } from "@/components/ui";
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
            <h2 className="text-3xl text-navy">A Broker Associate since 2014</h2>
            <CentralFloridaLine className="mt-4" />
            <p className="mt-4">
              I have been a Realtor since {CAREER_START_YEAR}. I am a Broker Associate with eXp Realty LLC, and I have lived in Central Florida since 1999. I work in English, Hindi, Punjabi, and Urdu.
            </p>
            <h3 className="mt-8 text-2xl text-navy">Why Work With Me</h3>
            <p className="mt-4">
              I have received five consecutive eXp Realty ICON Agent awards. I hold an MBA and a master’s degree in engineering, and I earned the GRI designation in 2016. With my team I have helped 225+ families buy or sell, including 30 sales in the last 12 months. The team is rated 4.9 stars from 150 reviews on Zillow, and I have 160+ Google reviews. Those reviews come back to the same points: quick replies, patient explanations of each step, local market knowledge, and a process that keeps moving.
            </p>
            <ExperienceMotto className="mt-6" />
            <p className="mt-4">
              The engineering background is how I look at a house and a contract together. I sort the property, the numbers, and the terms, then say what the choice actually is. Negotiation stays practical: what an offer says, what it leaves open, and what happens next. I help buyers, sellers, investors, and first-time buyers.
            </p>
            <p className="mt-4">
              I work in {site.areas.join(", ")}, across {site.counties.join(", ")} counties. I welcome clients of every background, and I do not describe a place by who lives there.
            </p>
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
