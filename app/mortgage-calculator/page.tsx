import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { MortgageCalculator } from "@/components/MortgageCalculator";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, JsonLd, PageHero } from "@/components/ui";
import { mortgageFaqs, pageMeta } from "@/lib/seo";
import { mortgageAppSchema } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Orlando Mortgage Calculator | Sanjeev Malik",
  description:
    "Orlando mortgage calculator for a Central Florida home. Edit price, down payment, an example rate, taxes, insurance, HOA, and PMI. Not a loan quote.",
  path: "/mortgage-calculator",
  absolute: true,
});

export default function MortgageCalculatorPage() {
  return (
    <>
      <JsonLd data={mortgageAppSchema()} />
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
        <FaqSection items={mortgageFaqs()} />
        <RelatedPages exclude="/mortgage-calculator" />
      </Container>
    </>
  );
}
