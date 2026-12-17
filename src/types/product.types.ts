export interface IProduct {
  id: string;
  slug: string;

  title: {
    ru: string;
    uz: string;
    en: string;
  };

  description: {
    ru: string;
    uz: string;
    en: string;
  };

  price: number;
  oldPrice: number | null;
  currency: "UZS";

  images: string[];

  categoryId: string;
  brandId: string;

  rating: number;
  reviewsCount: number;

  discount: number;

  isAvailable: boolean;
  isFeatured: boolean;
  isNew: boolean;

  stock: number;

  createdAt: string;
}

export interface IProductFilters {
  search?: string;
  categoryId?: string;
  brandId?: string;
  minPrice?: number;
  maxPrice?: number;
  isFeatured?: boolean;
  isNew?: boolean;
  sort?: "price-asc" | "price-desc" | "newest" | "popular";
}

export interface IProductResponse {
  products: IProduct[];
  total: number;
  page: number;
  limit: number;
}
