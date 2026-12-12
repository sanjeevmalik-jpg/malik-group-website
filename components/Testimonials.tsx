import Link from "next/link";
import zillowFile from "@/data/zillow-reviews.json";
import { GoogleReviewCarousel } from "@/components/GoogleReviewCarousel";
import { ZillowReviewCarousel } from "@/components/ZillowReviewCarousel";
import { site } from "@/lib/site";

export function Testimonials() {
  return (
    <section className="border-y border-orange/30 bg-[#fcefe3] py-16 sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">Reviews</p>
          <h2 className="mt-3 max-w-3xl text-3xl text-navy sm:text-4xl">What clients wrote, in their words</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate">
              Sanjeev is rated {site.googleRating.toFixed(1)} stars from 160+ Google reviews, and the team is rated {zillowFile.rating} stars from{" "}
              {zillowFile.reviewCount} reviews on Zillow. Both sliders quote those public reviews without edits.
          </p>
        </div>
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
