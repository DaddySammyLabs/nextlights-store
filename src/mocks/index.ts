import brandsData from "./data/brands.json";
import bannersData from "./data/banners.json";
import reviewsData from "./data/reviews.json";

import type { IBrand } from "@/types/brand.types";
import type { IBanner } from "@/types/banner.types";
import type { IReview } from "@/types/review.types";

export { mockProducts } from "./products.mock";
export { mockCategories } from "./categories.mock";

export const mockBrands = brandsData as IBrand[];
export const mockBanners = bannersData as IBanner[];
export const mockReviews = reviewsData as IReview[];
