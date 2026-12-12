import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, CtaLinks, JsonLd, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { CAREER_START_YEAR, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Central Florida Real Estate Investing | Sanjeev Malik",
  description:
    "Buy or sell a Central Florida rental or investment property with Sanjeev Malik, eXp Realty. No promised return. Call (321) 297-3009.",
  path: "/investing",
  absolute: true,
});

export default function InvestingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Real estate investing help",
          description: "Help buying and selling rental and investment property in Central Florida, without a promised return.",
          path: "/investing",
        })}
      />
      <PageHero
        agent
        eyebrow="Investing"
        title="Real estate investing, with the numbers on the table."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Investing", path: "/investing" }]} />}
      >
        <p>
          Sanjeev Malik has lived in Central Florida since 1999 and has been a Realtor since {CAREER_START_YEAR}. He helps people buy and sell rental and investment property in {site.areas.join(", ")}. He will not promise a return, a rent, or a sale price.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <CtaLinks />
        <h2 className="mt-12 text-3xl text-navy">What that can include</h2>
        <ul className="mt-4 grid gap-4 text-slate md:grid-cols-2">
          <li className="rounded-2xl bg-white p-4">A purchase or a sale of a rental or other investment property in the cities he serves.</li>
          <li className="rounded-2xl bg-white p-4">A look at the contract, the expenses you can confirm, and what the offer actually says.</li>
          <li className="rounded-2xl bg-white p-4">Help finding a tenant when that is the assignment, from preparing the property through the lease.</li>
          <li className="rounded-2xl bg-white p-4">Updates if you are buying or selling from out of town. The same rules apply as any other purchase or sale.</li>
        </ul>
        <p className="mt-8 max-w-3xl leading-relaxed text-slate">
          He works with clients of every background and does not describe a place by who lives there. A payment estimate is on the{" "}
          <Link href="/mortgage#calculator" className="font-semibold text-navy underline decoration-orange underline-offset-4">
            mortgage calculator
          </Link>
          . It is not a quote and it is not an investment projection.
        </p>
        <RelatedPages exclude="/investing" />
      </Container>
    </>
  );
}
