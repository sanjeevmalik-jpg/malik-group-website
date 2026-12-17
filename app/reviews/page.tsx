import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedPages } from "@/components/RelatedPages";
import { ReviewList } from "@/components/ReviewCarousel";
import { ReviewSummaries } from "@/components/ReviewSummaries";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { Container, PageHero } from "@/components/ui";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { googleReviews, zillowRating, zillowReviewCount, zillowReviews } from "@/lib/reviews";

export const metadata = pageMeta({
  title: "Sanjeev Malik Reviews | Zillow and Google",
  description:
    "Sanjeev Malik reviews: 4.9 stars from 150 Zillow reviews and 160+ Google reviews. From buyers and sellers across Central Florida. Call (321) 297-3009.",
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
        <p>Trusted by buyers and sellers across Central Florida. Here&apos;s what clients have said on Google and Zillow, in their own words.</p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ReviewSummaries />
        <section id="video-testimonials" className="mt-14 scroll-mt-36" aria-labelledby="video-testimonials-heading">
          <h2 id="video-testimonials-heading" className="text-3xl text-navy">
            Real Clients. Real Experiences.
          </h2>
          <p className="mt-3 max-w-2xl text-slate">Hear directly from clients who trusted me with their real estate journey.</p>
          <VideoTestimonials className="mt-6" anchor={false} />
        </section>
        <section className="mt-14">
          <h2 className="text-3xl text-navy">Google Reviews</h2>
          <p className="mt-3 max-w-2xl text-slate">More than 160 clients have reviewed me on Google. Here are a few of them.</p>
          <div className="mt-6">
            <ReviewList reviews={googleReviews} />
          </div>
          <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
            Read all reviews on Google
          </a>
        </section>
        <section className="mt-14">
          <h2 className="text-3xl text-navy">Zillow Reviews</h2>
          <p className="mt-3 max-w-2xl text-slate">
            {zillowRating} stars from {zillowReviewCount} reviews on our Zillow team profile. Here are a few of them.
          </p>
          <div className="mt-6">
            <ReviewList reviews={zillowReviews} />
          </div>
          <a href={site.zillowUrl} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
            Read all reviews on Zillow
          </a>
        </section>
        <RelatedPages exclude="/reviews" />
      </Container>
    </>
  );
}
