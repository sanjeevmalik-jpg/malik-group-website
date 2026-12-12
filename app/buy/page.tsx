import Link from "next/link";
import { AudienceReviews } from "@/components/AudienceReviews";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { RelatedPages } from "@/components/RelatedPages";
import { WelcomePhoto } from "@/components/WelcomePhoto";
import { Container, CtaLinks, JsonLd, PageHero, PhoneWithText } from "@/components/ui";
import { buyerReviews } from "@/lib/reviews";
import { buyFaqs, pageMeta } from "@/lib/seo";
import { serviceSchema } from "@/lib/schema";
import { CAREER_START_YEAR } from "@/lib/site";

export const metadata = pageMeta({
  title: "Buy a Home in Central Florida | Sanjeev Malik",
  description:
    "Buy a home in Orlando, Lake Mary, Sanford, or Oviedo with Sanjeev Malik, eXp Realty. Showings in English, Hindi, Punjabi, or Urdu. Call (321) 297-3009.",
  path: "/buy",
  absolute: true,
});

const steps = [
  {
    title: "A first conversation",
    text: "We talk about timing, budget, and the communities you want to consider. That conversation can be in English, Hindi, Punjabi, or Urdu.",
  },
  {
    title: "A search you can act on",
    text: "Current listings are on the eXp search. I can help you narrow Lake Mary, Sanford, Longwood, Winter Springs, Oviedo, Deltona, DeBary, DeLand, and Orlando.",
  },
  {
    title: "Showings and an offer",
    text: "We look at the houses, then write an offer around the inspection, financing, and closing terms that matter to you.",
  },
  {
    title: "Through closing",
    text: "I stay with the inspection, the loan timeline, and the questions that come up before you get the keys.",
  },
];

export default function BuyPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Home buyer representation",
          description: "Buyer representation for Central Florida home searches, showings, offers, and closing.",
          path: "/buy",
        })}
      />
      <PageHero
        agent
        eyebrow="Buy"
        title="Search Central Florida homes with a local guide."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Buy", path: "/buy" }]} />}
        media={
          <WelcomePhoto
            src="/buy-family-welcome.jpg"
            alt="A smiling couple and two children standing together on the lawn in front of a single-story home with a porch."
            objectPosition="center 32%"
          />
        }
      >
        <p>
          Sanjeev Malik has lived here since 1999 and has been a Realtor since {CAREER_START_YEAR}. Start with the listings, then tell him what the house needs to do.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <CtaLinks />
        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-line bg-white p-6">
              <p className="text-sm font-semibold text-orange-deep">0{index + 1}</p>
              <h2 className="mt-2 text-2xl text-navy">{step.title}</h2>
              <p className="mt-3 leading-relaxed text-slate">{step.text}</p>
            </li>
          ))}
        </ol>
        <section className="mt-10 rounded-3xl border border-line bg-white p-6 sm:p-7">
          <h2 className="text-2xl text-navy">Estimate a monthly payment</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate">
            Try a home price, down payment, and an example rate. Taxes, insurance, and HOA dues are estimates you can change. It is not a loan quote.
          </p>
          <Link href="/mortgage-calculator" className="mt-5 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
            Open the mortgage calculator
          </Link>
        </section>
        <p className="mt-10 max-w-2xl leading-relaxed text-slate">
          Moving from another city? The <Link href="/relocation" className="font-semibold text-navy underline">relocation realtor guide</Link> covers how to compare communities before a visit. You can also call <PhoneWithText />.
        </p>
        <AudienceReviews title="What Buyers Say" reviews={buyerReviews} />
        <FaqSection items={buyFaqs()} />
        <RelatedPages exclude="/buy" />
      </Container>
    </>
  );
}
