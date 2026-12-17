"use client";

import { useQuery } from "@tanstack/react-query";

import { productsService } from "@/services/products.service";
import type { IProductFilters } from "@/types/product.types";

export function useProducts(
  filters: IProductFilters = {},
  page = 1,
  limit = 12,
) {
  return useQuery({
    queryKey: ["products", filters, page, limit],
    queryFn: () => productsService.getAll(filters, page, limit),
    staleTime: 1000 * 60 * 5,
  });
}

export function useFeaturedProducts() {
  return useQuery({
    queryKey: ["products", "featured"],
    queryFn: productsService.getFeatured,
    staleTime: 1000 * 60 * 5,
  });
}

export function useNewArrivals() {
  return useQuery({
    queryKey: ["products", "new-arrivals"],
    queryFn: productsService.getNewArrivals,
    staleTime: 1000 * 60 * 5,
  });
}
