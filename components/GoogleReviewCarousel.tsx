"use client";

import reviewsFile from "@/data/google-reviews.json";
import { ReviewCarousel, type ReviewItem } from "@/components/ReviewCarousel";
import { site } from "@/lib/site";
import { GOOGLE_STAR, RatingBadge } from "@/components/StarRating";

const reviews = reviewsFile.reviews as ReviewItem[];

export function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1.1.7-2.4 1.2-4 1.2-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.4 14.4A7.2 7.2 0 0 1 5 12c0-.8.1-1.6.4-2.4V6.5H1.4A12 12 0 0 0 0 12c0 1.9.5 3.8 1.4 5.5l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.7 0 3.3.6 4.5 1.8l3.4-3.4A12 12 0 0 0 1.4 6.5l4 3.1C6.3 6.8 8.9 4.8 12 4.8Z" />
    </svg>
  );
}

export function GoogleReviewCarousel() {
  return (
    <ReviewCarousel
      reviews={reviews}
      label="Google Reviews"
      shortName="Google"
      ariaLabel="Google reviews"
      mark={<GoogleMark />}
      profileUrl={site.googleReviewsUrl}
      starColor={GOOGLE_STAR}
      summary={
        <RatingBadge
          href={site.googleReviewsUrl}
          mark={<GoogleMark />}
          platform="Google"
          rating={site.googleRating}
          starColor={GOOGLE_STAR}
          count="160+"
          cta="See them on Google"
        />
      }
      linkText="Read all 160+ reviews on Google"
      footnote={`160+ Google reviews. These quotes are copied from the public Google reviews on Trustindex, checked ${reviewsFile.fetched}, without edits.`}
    />
  );
}
