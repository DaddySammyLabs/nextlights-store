"use client";

import type { IProduct } from "@/types/product.types";

import ProductGrid from "@/components/product/ProductGrid";

interface CatalogProductsProps {
  products: IProduct[];
  isLoading: boolean;
  sort: string;
  onSortChange: (value: string) => void;
}

export default function CatalogProducts({
  products,
  isLoading,
  sort,
  onSortChange,
}: CatalogProductsProps) {
  return (
    <section className="min-w-0">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-gray-900">Все товары</h2>

        <select
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          className="h-10 max-w-[190px] rounded-xl border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-violet-400"
        >
          <option value="">По умолчанию</option>
          <option value="popular">Популярные</option>
          <option value="price-asc">Сначала дешевле</option>
          <option value="price-desc">Сначала дороже</option>
          <option value="newest">Сначала новинки</option>
        </select>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[3/4] animate-pulse rounded-2xl bg-gray-100"
            />
          ))}
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </section>
  );
}
