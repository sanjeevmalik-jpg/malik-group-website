import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LeadForm } from "@/components/LeadForm";
import { RelatedPages } from "@/components/RelatedPages";
import { SocialLinks } from "@/components/SocialLinks";
import { AgentCard } from "@/components/AgentCard";
import { Container, PageHero, ReachSanjeev } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({
  title: "Contact a Lake Mary Realtor | Sanjeev Malik",
  description:
    "Contact Lake Mary and Orlando realtor Sanjeev Malik at (321) 297-3009 or sanjeev.malik@gmail.com. Broker Associate, eXp Realty LLC. Realtor since 2014.",
  path: "/contact",
  absolute: true,
});

const sharePath = "M18 8a3 3 0 1 0-2.8-4M6 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm12 6a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM8.6 13.5l6.8 4M15.4 6.5l-6.8 4";
const officePath = "M3 21h18M5 21V7l7-4 7 4v14M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4";

function WidgetHeading({ id, icon, children }: { id: string; icon: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="flex items-center gap-3 text-2xl text-navy">
      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fcefe3] text-orange-deep" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={icon} />
        </svg>
      </span>
      {children}
    </h2>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Call, email, or send a note."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]} />}
      >
        <p>
          Sanjeev Malik is a licensed real estate Broker Associate with eXp Realty LLC. The brokerage does not list a public storefront on this site. Meetings are by appointment.
        </p>
      </PageHero>
      <Container className="grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr] lg:py-16">
        <div className="space-y-6">
          {/* Same profile card as the About section. It already carries the phone and email. */}
          <AgentCard />
          <ReachSanjeev className="mx-auto max-w-md" />
          <section aria-labelledby="contact-social" className="mx-auto max-w-md rounded-3xl border border-line bg-white p-6 shadow-sm">
            <WidgetHeading id="contact-social" icon={sharePath}>
              Social
            </WidgetHeading>
            <p className="mt-2 text-slate">Listings, market updates, and community news.</p>
            <SocialLinks className="mt-4 max-w-[13rem] text-navy" />
          </section>
          <section aria-labelledby="contact-office" className="mx-auto max-w-md rounded-3xl border border-line bg-white p-6 text-slate shadow-sm">
            <WidgetHeading id="contact-office" icon={officePath}>
              Office
            </WidgetHeading>
            <p className="mt-3 leading-relaxed">
              {site.agent}, {site.title}. Florida license {site.license}. {site.disclosure}
            </p>
            <p className="mt-3 leading-relaxed">
              eXp Realty is a brokerage. Reach Sanjeev by phone, text, or email, and he will set a time to meet. No street address is published on this website.
            </p>
          </section>
        </div>
        <div className="lg:sticky lg:top-28 lg:self-start">
          <LeadForm sourcePage="/contact" idPrefix="contact" heading="Contact form" />
        </div>
        <div className="lg:col-span-2">
          <RelatedPages exclude="/contact" />
        </div>
      </Container>
    </>
  );
}
