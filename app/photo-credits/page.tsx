import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container, PageHero } from "@/components/ui";
import { CommunityImage } from "@/components/CommunityImage";
import { communities } from "@/lib/communities";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Community Photo Credits | Sanjeev Malik",
  description:
    "Photo credits for Lake Mary, Sanford, Orlando, and other Central Florida city photos on sanjeevmalik.com. Images are from Wikimedia Commons.",
  path: "/photo-credits",
  absolute: true,
});

export default function PhotoCreditsPage() {
  return (
    <>
      <PageHero
        eyebrow="Credits"
        title="Community photo credits"
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Photo credits", path: "/photo-credits" }]} />}
      >
        <p>
          Each community photograph is a real view of that city, taken from Wikimedia Commons. The copies on this site are resized and compressed. CC BY and CC BY-SA images keep their original license.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-8">
          {communities.map((community) => (
            <li key={community.slug} className="grid gap-4 border-b border-line pb-8 sm:grid-cols-[16rem_1fr] sm:items-center">
              <div className="overflow-hidden rounded-2xl border border-line">
                <CommunityImage community={community} sizes="256px" />
              </div>
              <div>
                <h2 className="text-2xl text-navy">{community.name}</h2>
                <p className="mt-2 text-slate">{community.photo.alt}.</p>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Photo by {community.photo.author}. License:{" "}
                  <a href={community.photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">
                    {community.photo.license}
                  </a>
                  . Source:{" "}
                  <a href={community.photo.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline">
                    Wikimedia Commons
                  </a>
                  .
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
