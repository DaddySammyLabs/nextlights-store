import productsData from "@/mocks/data/products.json";

import type {
  IProduct,
  IProductFilters,
  IProductResponse,
} from "@/types/product.types";

const products = productsData as IProduct[];

const DEFAULT_LIMIT = 12;

export const productsService = {
  async getAll(
    filters: IProductFilters = {},
    page = 1,
    limit = DEFAULT_LIMIT,
  ): Promise<IProductResponse> {
    let result = [...products];

    if (filters.categoryId) {
      result = result.filter((item) => item.categoryId === filters.categoryId);
    }

    if (filters.brandId) {
      result = result.filter((item) => item.brandId === filters.brandId);
    }

    if (filters.isFeatured !== undefined) {
      result = result.filter((item) => item.isFeatured === filters.isFeatured);
    }

    if (filters.isNew !== undefined) {
      result = result.filter((item) => item.isNew === filters.isNew);
    }

    if (filters.minPrice !== undefined) {
      result = result.filter((item) => item.price >= filters.minPrice!);
    }

    if (filters.maxPrice !== undefined) {
      result = result.filter((item) => item.price <= filters.maxPrice!);
    }

    if (filters.search?.trim()) {
      const search = filters.search.toLowerCase().trim();

      result = result.filter((item) =>
        Object.values(item.title).some((title) =>
          title.toLowerCase().includes(search),
        ),
      );
    }

    switch (filters.sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;

      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;

      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
        );
        break;

      case "popular":
        result.sort((a, b) => b.reviewsCount - a.reviewsCount);
        break;
    }

    const total = result.length;
    const start = (page - 1) * limit;

    return {
      products: result.slice(start, start + limit),
      total,
      page,
      limit,
    };
  },

  async getBySlug(slug: string): Promise<IProduct | null> {
    return products.find((item) => item.slug === slug) ?? null;
  },

  async getById(id: string): Promise<IProduct | null> {
    return products.find((item) => item.id === id) ?? null;
  },

  async getFeatured(): Promise<IProduct[]> {
    return products.filter((item) => item.isFeatured);
  },

  async getNewArrivals(): Promise<IProduct[]> {
    return products
      .filter((item) => item.isNew)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  },
};
