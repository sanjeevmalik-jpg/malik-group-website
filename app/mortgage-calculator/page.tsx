import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Mortgage Calculator | Sanjeev Malik",
  description:
    "Estimate a monthly mortgage payment for a Central Florida home. Edit price, down payment, term, an example rate, taxes, insurance, HOA, and PMI.",
  path: "/mortgage-calculator",
  absolute: true,
});

export default function MortgageCalculatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Buyers"
        title="Estimate a monthly payment."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Mortgage calculator", path: "/mortgage-calculator" }]} />}
      >
        <p>
          Start with a $450,000 home, 20% down, and a 6.5% example rate. Change any number. The rate is an example, not a quote from a lender.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <MortgageCalculator />
        <RelatedPages exclude="/mortgage-calculator" />
      </Container>
    </>
  );
}
