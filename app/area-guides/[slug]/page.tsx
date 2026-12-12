import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, CtaLinks, PageHero } from "@/components/ui";
import { areaGuides, getAreaGuide, localLivingReviewed } from "@/lib/local-living";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return areaGuides.map((guide) => ({ slug: guide.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getAreaGuide(slug);
  if (!guide) return {};
  return pageMeta({
    title: `${guide.title} | Sanjeev Malik`,
    description: guide.description,
    path: `/area-guides/${guide.slug}`,
    absolute: true,
  });
}

export default async function AreaGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getAreaGuide(slug);
  if (!guide) notFound();

  const others = areaGuides.filter((item) => item.slug !== guide.slug);

  return (
    <>
      <PageHero
        agent
        eyebrow="Area Guide"
        title={guide.title}
        before={
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Area Guides", path: "/area-guides" },
              { name: guide.navLabel, path: `/area-guides/${guide.slug}` },
            ]}
          />
        }
      >
        <p>{guide.summary}</p>
      </PageHero>
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1.4fr_0.6fr]">
        <article className="space-y-10">
          {guide.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-2xl text-navy">{section.heading}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="mt-3 leading-relaxed text-slate">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
          <p className="text-sm text-muted">Reviewed {localLivingReviewed}. Rules, schedules, and providers change. Confirm details with the official source.</p>
          <CtaLinks />
        </article>
        <aside className="space-y-8 lg:sticky lg:top-28 lg:self-start">
          <section aria-labelledby="sources-heading" className="rounded-3xl border border-line bg-white p-6">
            <h2 id="sources-heading" className="text-xl text-navy">
              Official sources
            </h2>
            <ul className="mt-4 grid gap-3 text-sm">
              {guide.sources.map((source) => (
                <li key={source.href}>
                  <a href={source.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline decoration-orange/70 underline-offset-4">
                    {source.name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
          <nav aria-labelledby="more-guides-heading">
            <h2 id="more-guides-heading" className="text-xl text-navy">
              More area guides
            </h2>
            <ul className="mt-4 grid gap-2 text-sm">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link href={`/area-guides/${item.slug}`} className="font-semibold text-navy underline-offset-4 hover:underline">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </Container>
      <Container className="pb-16">
        <RelatedPages />
      </Container>
    </>
  );
}
