import { api } from "./api";

import type {
  IProduct,
  IProductFilters,
  IPaginatedResponse,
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

    return api.get<IPaginatedResponse<IProduct>>(
      `/products${query ? `?${query}` : ""}`,
    );
  },

  getBySlug(slug: string) {
    return api.get<IProduct>(`/products/${encodeURIComponent(slug)}`);
  },
};
