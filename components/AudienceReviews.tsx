import Link from "next/link";
import { ReviewList, type ReviewItem } from "@/components/ReviewCarousel";

export function AudienceReviews({ title, reviews }: { title: string; reviews: ReviewItem[] }) {
  return (
    <section className="mt-12">
      <h2 className="text-3xl text-navy">{title}</h2>
      <p className="mt-3 max-w-2xl text-slate">What clients have said on Google and Zillow, in their own words.</p>
      <div className="mt-6">
        <ReviewList reviews={reviews} />
      </div>
      <p className="mt-6">
        <Link href="/reviews" className="inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
          View all reviews
        </Link>
      </p>
    </section>
  );
}
