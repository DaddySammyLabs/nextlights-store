import { api } from "./api";

import type {
  IProduct,
  IProductFilters,
  IProductResponse,
} from "@/types/product.types";

export const productsService = {
  getAll(filters?: IProductFilters) {
    const params = new URLSearchParams();

    Object.entries(filters ?? {}).forEach(([key, value]) => {
      if (value !== undefined && value !== "") {
        params.set(key, String(value));
      }
    });

    const query = params.toString();

    return api.get<IProductResponse>(`/products${query ? `?${query}` : ""}`);
  },

  getBySlug(slug: string) {
    return api.get<IProduct>(`/products/${encodeURIComponent(slug)}`);
  },
};
