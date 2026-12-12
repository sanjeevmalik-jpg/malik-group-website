import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { ReviewList } from "@/components/ReviewCarousel";
import { ReviewSummaries } from "@/components/ReviewSummaries";
import { Container, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { googleReviews, zillowRating, zillowReviewCount, zillowReviews } from "@/lib/reviews";

export const metadata = pageMeta({
  title: "Sanjeev Malik Reviews | Zillow and Google",
  description:
    "Sanjeev Malik reviews: 4.9 stars from 150 Zillow reviews and 160+ Google reviews. Quotes on this site are copied, not rewritten. Call (321) 297-3009.",
  path: "/reviews",
  absolute: true,
});

export default function ReviewsPage() {
  return (
    <>
      <PageHero
        agent
        eyebrow="Reviews"
        title="What My Clients Say"
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Reviews", path: "/reviews" }]} />}
      >
        <p>Trusted by buyers and sellers across Central Florida. These quotes are copied from public profiles, without edits.</p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ReviewSummaries />
        <section className="mt-14">
          <h2 className="text-3xl text-navy">Google Reviews</h2>
          <p className="mt-3 max-w-2xl text-slate">160+ Google reviews. These {googleReviews.length} quotes are copied in full, without edits. No Google star average is shown here.</p>
          <div className="mt-6">
            <ReviewList reviews={googleReviews} />
          </div>
        </section>
        <section className="mt-14">
          <h2 className="text-3xl text-navy">Zillow Reviews</h2>
          <p className="mt-3 max-w-2xl text-slate">
            {zillowRating} stars from {zillowReviewCount} reviews on the Zillow team profile. These {zillowReviews.length} quotes are copied in full, without edits.
          </p>
          <div className="mt-6">
            <ReviewList reviews={zillowReviews} />
          </div>
        </section>
        <RelatedPages exclude="/reviews" />
      </Container>
    </>
  );
}
