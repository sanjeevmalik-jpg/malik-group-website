"use client";

import reviewsFile from "@/data/zillow-reviews.json";
import { ReviewCarousel, type ReviewItem } from "@/components/ReviewCarousel";
import { RatingBadge } from "@/components/StarRating";
import { site } from "@/lib/site";

const reviews = reviewsFile.reviews as ReviewItem[];

export function ZillowMark() {
  return (
    <span className="inline-flex items-center rounded bg-[#006aff] px-1.5 py-0.5 text-xs font-bold leading-none text-white" aria-hidden="true">
      Zillow
    </span>
  );
}

export function ZillowReviewCarousel() {
  return (
    <ReviewCarousel
      reviews={reviews}
      label="Zillow Reviews"
      shortName="Zillow"
      ariaLabel="Zillow reviews"
      mark={<ZillowMark />}
      profileUrl={site.zillowUrl}
      summary={
        <RatingBadge
          href={site.zillowUrl}
          mark={<ZillowMark />}
          platform="Zillow"
          rating={reviewsFile.rating}
          starColor="#e07834"
          count={String(reviewsFile.reviewCount)}
          cta="See them on Zillow"
        />
      }
      linkText="Read all reviews on Zillow"
      footnote={`${reviewsFile.rating} stars from ${reviewsFile.reviewCount} reviews on Zillow, checked ${reviewsFile.fetched}. Quotes are copied without edits.`}
    />
  );
}
