import { Star } from "lucide-react";

interface ProductRatingProps {
  rating: number;
  reviewsCount: number;
}

export default function ProductRating({
  rating,
  reviewsCount,
}: ProductRatingProps) {
  return (
    <div className="flex items-center gap-1.5">
      <Star size={14} className="fill-amber-400 text-amber-400" />

      <span className="text-xs font-semibold text-gray-700">
        {rating.toFixed(1)}
      </span>

      <span className="text-xs text-gray-400">({reviewsCount})</span>
    </div>
  );
}
