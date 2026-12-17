import Link from "next/link";
import { ReviewCarousel } from "@/components/ReviewCarousel";
import { ReviewSummaries } from "@/components/ReviewSummaries";
import { VideoTestimonials } from "@/components/VideoTestimonials";
import { btnPrimary } from "@/components/ui";
import { homepageReviews } from "@/lib/reviews";

export function Testimonials() {
  return (
    <section id="reviews" className="border-y border-orange/30 bg-[#fcefe3] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">Reviews</p>
          <h2 className="mt-3 text-3xl text-navy sm:text-4xl">Real Clients. Real Experiences.</h2>
          <p className="mt-3 text-lg text-slate">Hear directly from clients who trusted me with their real estate journey.</p>
        </div>
        <VideoTestimonials className="mt-10" />
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h3 className="text-2xl text-navy sm:text-3xl">What My Clients Say</h3>
          <p className="mt-2 text-lg text-slate">Trusted by buyers and sellers across Central Florida</p>
        </div>
        <div className="mt-8">
          <ReviewSummaries />
        </div>
        <ReviewCarousel
          reviews={homepageReviews}
          label="Client reviews"
          shortName="client"
          ariaLabel="Google and Zillow reviews"
          mark={null}
          profileUrl="/reviews"
          linkText="View all reviews"
          footnote="From clients who left reviews on Google and Zillow."
          starColor="#e0a106"
          autoAdvance={false}
          singleUntilLg
          showProfileLink={false}
          showLabel={false}
        />
        <p className="mt-8 text-center">
          <Link href="/reviews" className={btnPrimary}>
            View All Reviews
          </Link>
        </p>
      </div>
    </section>
  );
}
