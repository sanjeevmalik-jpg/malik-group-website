import googleFile from "@/data/google-reviews.json";
import zillowFile from "@/data/zillow-reviews.json";
import type { ReviewItem } from "@/components/ReviewCarousel";

type StoredReview = {
  name: string;
  date: string;
  rating: number;
  text: string;
  sourceId: string;
  context?: string;
};

function withPlatform(reviews: StoredReview[], platform: "google" | "zillow"): ReviewItem[] {
  return reviews.map((review) => ({ ...review, platform }));
}

export const googleReviews = withPlatform(googleFile.reviews, "google");
export const zillowReviews = withPlatform(zillowFile.reviews, "zillow");

const byId = new Map([...googleReviews, ...zillowReviews].map((review) => [review.sourceId, review]));

export function reviewsById(ids: string[]): ReviewItem[] {
  return ids.map((id) => {
    const review = byId.get(id);
    if (!review) throw new Error(`Missing review ${id}`);
    return review;
  });
}

// 8 Google and 5 Zillow, interleaved so a row of three is usually two Google cards and one Zillow card.
// Duplicate texts that appear on both platforms are kept on one platform only.
const homepageMixIds = [
  "299104949",
  "296605887",
  "295226481",
  "263769076",
  "263277668",
  "259462579",
  "253973316",
  "253642972",
  "246465375",
  "253642973",
  "zillow-pradosh-2025-08-24",
  "245658406",
  "299626648",
];

export const homepageReviews = reviewsById(homepageMixIds);

export const buyerReviews = reviewsById([
  "263769076",
  "263277668",
  "zillow-pradosh-2025-08-24",
]);

export const sellerReviews = reviewsById([
  "253973316",
  "253642973",
  "259462579",
]);

export const zillowRating = zillowFile.rating;
export const zillowReviewCount = zillowFile.reviewCount;
export const reviewsChecked = googleFile.fetched;
