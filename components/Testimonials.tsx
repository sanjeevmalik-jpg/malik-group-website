import Link from "next/link";
import { GoogleReviewCarousel } from "@/components/GoogleReviewCarousel";
import { ZillowReviewCarousel } from "@/components/ZillowReviewCarousel";

export function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">Reviews</p>
        <h2 className="mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">What clients wrote, in their words</h2>
        <p className="mt-4 max-w-3xl text-lg text-slate">
          Sanjeev has 160+ Google reviews. The team is rated 4.9 stars from 150 reviews on Zillow. Both sliders quote those public reviews without edits.
        </p>
        <GoogleReviewCarousel />
        <ZillowReviewCarousel />
        <p className="mt-8">
          <Link href="/reviews" className="inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4">
            Review links
          </Link>
        </p>
      </div>
    </section>
  );
}
