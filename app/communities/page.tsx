import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CommunityImage } from "@/components/CommunityImage";
import { RelatedPages } from "@/components/RelatedPages";
import { Container, CtaLinks, PageHero } from "@/components/ui";
import { communities } from "@/lib/communities";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Central Florida Cities | Lake Mary to Orlando",
  description:
    "Community guides for Lake Mary, Sanford, Oviedo, Winter Springs, Deltona, DeLand, and Orlando from Sanjeev Malik, eXp Realty. Call (321) 297-3009.",
  path: "/communities",
  absolute: true,
});

export default function CommunitiesPage() {
  return (
    <>
      <PageHero
        agent
        eyebrow="Communities"
        title="Nine places Sanjeev works, described the same way."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Communities", path: "/communities" }]} />}
      >
        <p>
          Each page covers where the city is, how people get around, what is nearby, and the home styles that usually show up. Nothing here ranks a neighborhood by the people who live there.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {communities.map((community) => (
            <li key={community.slug}>
              <Link href={`/communities/${community.slug}`} className="flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white">
                <CommunityImage community={community} />
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-2xl text-navy">{community.name}</h2>
                  <p className="mt-1 text-sm text-muted">{community.county}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate">{community.overview}</p>
                  <span className="mt-4 text-sm font-semibold text-orange-deep">{community.name} real estate guide</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-slate">
          Sanjeev also works throughout Seminole, Volusia, Orange, and Osceola counties. If you are looking just outside these cities, ask whether he can help.
        </p>
        <CtaLinks className="mt-6" />
        <RelatedPages exclude="/communities" />
      </Container>
    </>
  );
}
