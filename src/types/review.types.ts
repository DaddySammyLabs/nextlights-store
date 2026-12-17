export interface IReview {
  id: string;
  productId: string;

  user: {
    id: string;
    name: string;
    avatar: string | null;
  };

  rating: 1 | 2 | 3 | 4 | 5;

  title: string;

  comment: string;

  images: string[];

  isVerified: boolean;

  helpfulCount: number;

  createdAt: string;
}

export interface IReviewFilters {
  productId: string;
  rating?: number;
  sort?: "newest" | "oldest" | "highest" | "lowest";
}

export interface IReviewResponse {
  reviews: IReview[];
  total: number;
  averageRating: number;
  ratingDistribution: Record<number, number>;
}

export interface ICreateReview {
  productId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  title: string;
  comment: string;
}
