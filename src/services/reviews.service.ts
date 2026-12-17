import reviewsData from "@/mocks/data/reviews.json";

import type {
  IReview,
  IReviewFilters,
  IReviewResponse,
  ICreateReview,
} from "@/types/review.types";

const reviews = reviewsData as IReview[];

export const reviewsService = {
  async getAll(
    filters: IReviewFilters,
    page = 1,
    limit = 5,
  ): Promise<IReviewResponse> {
    let result = reviews.filter(
      (review) => review.productId === filters.productId,
    );

    const total = result.length;

    const ratingDistribution: Record<number, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    };

    result.forEach((review) => {
      ratingDistribution[review.rating]++;
    });

    const averageRating =
      total > 0
        ? result.reduce((sum, review) => sum + review.rating, 0) / total
        : 0;

    if (filters.rating) {
      result = result.filter((review) => review.rating === filters.rating);
    }

    switch (filters.sort) {
      case "oldest":
        result.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
        );
        break;

      case "highest":
        result.sort((a, b) => b.rating - a.rating);
        break;

      case "lowest":
        result.sort((a, b) => a.rating - b.rating);
        break;

      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
    }

    const start = (page - 1) * limit;

    return {
      reviews: result.slice(start, start + limit),
      total,
      averageRating,
      ratingDistribution,
    };
  },

  async create(data: ICreateReview): Promise<IReview> {
    const review: IReview = {
      id: `review-${Date.now()}`,
      productId: data.productId,
      user: {
        id: "guest",
        name: "Покупатель",
        avatar: null,
      },
      rating: data.rating,
      title: data.title,
      comment: data.comment,
      images: [],
      isVerified: false,
      helpfulCount: 0,
      createdAt: new Date().toISOString(),
    };

    return review;
  },
};
