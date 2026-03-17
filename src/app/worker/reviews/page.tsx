"use client";

import { useEffect, useState } from "react";
import WorkerLayout from "@/components/worker/WorkerLayout";
import { Card, StarRating } from "@/components/ui";
import { workersAPI } from "@/lib/api";
import type { Review } from "@/types";

export default function WorkerReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    workersAPI.getMyReviews().then((data) => {
      setReviews(data);
      setLoading(false);
    });
  }, []);

  const avgRating = reviews.length > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  if (loading) return (
    <WorkerLayout>
      <div className="space-y-3">
        {[1, 2].map((i) => <div key={i} className="h-28 bg-warm-100 rounded-2xl animate-pulse" />)}
      </div>
    </WorkerLayout>
  );

  return (
    <WorkerLayout>
      <div className="space-y-4 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-warm-900">My Reviews</h1>
          <p className="text-warm-500 text-sm mt-1">Feedback from employers</p>
        </div>

        {/* Summary */}
        {reviews.length > 0 && (
          <Card className="flex items-center gap-6">
            <div className="text-center">
              <div className="font-display text-4xl font-bold text-warm-900">{avgRating.toFixed(1)}</div>
              <StarRating rating={avgRating} size="sm" />
              <div className="text-warm-400 text-xs mt-1">{reviews.length} reviews</div>
            </div>
            <div className="flex-1 space-y-1">
              {[5, 4, 3, 2, 1].map((star) => {
                const count = reviews.filter((r) => r.rating === star).length;
                const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                return (
                  <div key={star} className="flex items-center gap-2">
                    <span className="text-xs text-warm-500 w-3">{star}</span>
                    <div className="flex-1 h-1.5 bg-warm-100 rounded-full overflow-hidden">
                      <div className="h-full bg-saffron-400 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-xs text-warm-400 w-4">{count}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        )}

        {/* Review cards */}
        <div className="space-y-3">
          {reviews.length === 0 ? (
            <Card className="text-center py-10">
              <div className="text-4xl mb-3">⭐</div>
              <p className="text-warm-600 font-medium">No reviews yet</p>
              <p className="text-warm-400 text-sm mt-1">Reviews appear after completing a job</p>
            </Card>
          ) : (
            reviews.map((review) => (
              <Card key={review._id}>
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-warm-800 text-sm">{review.employer_name}</p>
                    <p className="text-warm-400 text-xs">{review.employer_locality}</p>
                  </div>
                  <div className="text-right">
                    <StarRating rating={review.rating} size="sm" />
                    <p className="text-warm-400 text-xs mt-1">
                      {new Date(review.created_at).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>
                <p className="text-warm-600 text-sm italic leading-relaxed">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </Card>
            ))
          )}
        </div>
      </div>
    </WorkerLayout>
  );
}
