import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CommunityImage } from "@/components/CommunityImage";
import { FaqSection } from "@/components/FaqSection";
import { NearbyCommunities, RelatedPages } from "@/components/RelatedPages";
import { Container, CtaLinks, HeaderTopBar } from "@/components/ui";
import { communities, getCommunity } from "@/lib/communities";
import { areaDescription, areaFaqs, areaTitle, pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return communities.map((community) => ({ slug: community.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) return {};
  return pageMeta({
    title: areaTitle(community),
    description: areaDescription(community),
    path: `/communities/${community.slug}`,
    absolute: true,
  });
}

export default async function CommunityPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const community = getCommunity(slug);
  if (!community) notFound();

  const sections = [
    ["Location", community.location],
    ["Getting around", community.gettingAround],
    ["Around town", community.aroundTown],
    ["Homes", community.homes],
  ] as const;

  return (
    <>
      <header className="border-b border-line bg-white">
        <Container className="py-12 sm:py-16">
          <HeaderTopBar
            agent
            before={
              <Breadcrumbs
                items={[
                  { name: "Home", path: "/" },
                  { name: "Communities", path: "/communities" },
                  { name: community.name, path: `/communities/${community.slug}` },
                ]}
              />
            }
          />
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">{community.county}</p>
          <h1 className="mt-3 text-4xl text-navy sm:text-5xl">{community.name}, Florida</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate">{community.overview}</p>
        </Container>
      </header>
      <Container className="grid gap-10 py-12 lg:grid-cols-[0.9fr_1.1fr] lg:py-16">
        <figure>
          <div className="overflow-hidden rounded-3xl border border-line">
            <CommunityImage community={community} sizes="(min-width: 1024px) 40vw, 100vw" />
          </div>
          <figcaption className="mt-2 text-sm leading-relaxed text-muted">
            Photo by {community.photo.author},{" "}
            <a href={community.photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
              {community.photo.license}
            </a>
            . Resized for this site.{" "}
            <Link href="/photo-credits" className="underline">
              Photo credits
            </Link>
          </figcaption>
        </figure>
        <div className="space-y-8">
          {sections.map(([title, text]) => (
            <section key={title}>
              <h2 className="text-2xl text-navy">{title}</h2>
              <p className="mt-2 leading-relaxed text-slate">{text}</p>
            </section>
          ))}
          <p className="leading-relaxed text-slate">
            School assignment, when it matters to you, is based on the property address. Confirm it with the school district for any house you are considering. Sanjeev does not describe {community.name} by who lives there.
          </p>
          <CtaLinks />
          <p>
            <Link href="/communities" className="font-semibold text-navy underline">
              All Central Florida communities
            </Link>
          </p>
        </div>
      </Container>
      <Container className="pb-16">
        <FaqSection items={areaFaqs(community)} />
        <NearbyCommunities current={community} />
        <RelatedPages />
      </Container>
    </>
  );
}
