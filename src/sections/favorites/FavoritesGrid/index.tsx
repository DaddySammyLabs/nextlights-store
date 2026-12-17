"use client";

import type { IProduct } from "@/types/product.types";

import ProductGrid from "@/components/product/ProductGrid";

interface FavoritesGridProps {
  products: IProduct[];
}

export default function FavoritesGrid({ products }: FavoritesGridProps) {
  return <ProductGrid products={products} />;
}
