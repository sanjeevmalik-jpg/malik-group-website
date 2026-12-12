import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, CtaLinks, PageHero } from "@/components/ui";
import { communities } from "@/lib/communities";
import { areaGuides } from "@/lib/local-living";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Central Florida Area Guides | Sanjeev Malik",
  description:
    "Practical guides for living in Central Florida: getting around, schools, weather and hurricane season, and a first-month moving checklist. From Sanjeev Malik, eXp Realty.",
  path: "/area-guides",
  absolute: true,
});

export default function AreaGuidesPage() {
  return (
    <>
      <PageHero
        agent
        eyebrow="Local Living"
        title="Area guides for living in Central Florida."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Area Guides", path: "/area-guides" }]} />}
      >
        <p>
          Practical answers for people moving here or moving across town. Each guide links to the official source, so you can check the details for a specific address.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-5 sm:grid-cols-2">
          {areaGuides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/area-guides/${guide.slug}`}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-6 transition hover:border-orange"
              >
                <h2 className="text-2xl text-navy">{guide.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-slate">{guide.summary}</p>
                <span className="mt-4 text-sm font-semibold text-orange-deep">Read the guide</span>
              </Link>
            </li>
          ))}
        </ul>
        <section aria-labelledby="city-guides" className="mt-14">
          <h2 id="city-guides" className="text-3xl text-navy">
            City guides
          </h2>
          <p className="mt-2 max-w-3xl leading-relaxed text-slate">
            For a single city, the community pages cover location, roads, what is nearby, and the kinds of homes you will usually see.
          </p>
          <ul className="mt-5 flex flex-wrap gap-3">
            {communities.map((community) => (
              <li key={community.slug}>
                <Link
                  href={`/communities/${community.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy"
                >
                  {community.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
        <CtaLinks className="mt-10" />
        <RelatedPages exclude="/area-guides" />
      </Container>
    </>
  );
}
