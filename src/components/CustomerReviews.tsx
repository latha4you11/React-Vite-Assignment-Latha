import type { ProductReview } from "../api/types";
import { RatingStars } from "./RatingStars";

interface CustomerReviewsProps {
  reviews: ProductReview[];
}

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;

  return new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

export function CustomerReviews({ reviews }: CustomerReviewsProps) {
  return (
    <section>
      <h2 className="mb-5 text-3xl text-product-primary md:text-2xl">
        Customer Reviews
      </h2>
      <div className="md:space-y-4 space-y-2">
        {reviews.length ? (
          reviews.map((review, index) => (
            <article
              className="rounded-2xl border border-slate-300 bg-white p-4 md:p-6"
              key={`${review.reviewerEmail}-${index}`}
            >
              <div className="mb-3 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h3 className="text-xs text-product-primary md:text-sm">
                    {review.reviewerName}
                  </h3>
                  <p className="text-xs text-product-secondary md:text-sm">
                    {review.reviewerEmail}
                  </p>
                </div>
                <div className="md:text-right">
                  <div className="mb-1 inline-flex">
                    <RatingStars
                      rating={review.rating}
                      showValue={false}
                      className="flex items-center"
                    />
                  </div>
                  <p className="text-xs text-product-secondary md:text-sm">
                    {formatDate(review.date)}
                  </p>
                </div>
              </div>
              <p className="text-sm text-slate-700 md:text-base">
                {review.comment}
              </p>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-slate-300 bg-white p-6 text-lg text-product-secondary">
            No reviews yet.
          </div>
        )}
      </div>
    </section>
  );
}
