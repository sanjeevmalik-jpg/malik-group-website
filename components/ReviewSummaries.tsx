import { GoogleWordmark, ZillowWordmark } from "@/components/ReviewMarks";
import { StarRating } from "@/components/StarRating";
import { zillowRating, zillowReviewCount } from "@/lib/reviews";
import { site } from "@/lib/site";

const linkClass = "mt-3 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4";

export function ReviewSummaries() {
  return (
    <div className="mx-auto grid max-w-3xl gap-8 text-center sm:grid-cols-2 sm:gap-6">
      <div>
        <p className="flex justify-center">
          <GoogleWordmark large />
        </p>
        <p className="mt-3 font-display text-4xl font-bold text-navy">160+</p>
        <p className="text-slate">Client reviews</p>
        <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Read Google Reviews
        </a>
      </div>
      <div>
        <p className="flex justify-center">
          <ZillowWordmark large />
        </p>
        <p className="mt-3 font-display text-4xl font-bold text-navy">{zillowRating}/5</p>
        <p className="mt-2 flex justify-center">
          <StarRating rating={zillowRating} color="#e0a106" sizeClass="h-5 w-5" label={`${zillowRating} out of 5 stars on Zillow`} />
        </p>
        <p className="mt-1 text-slate">{zillowReviewCount} reviews</p>
        <a href={site.zillowUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
          Read Zillow Reviews
        </a>
      </div>
    </div>
  );
}
