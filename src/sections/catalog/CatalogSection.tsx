"use client";

import { useState } from "react";

import { useProducts } from "@/hooks/useProducts";
import { mockCategories, mockBrands } from "@/mocks";

import type { IProductFilters } from "@/types/product.types";

import CatalogHeader from "./CatalogHeader";
import CatalogFilters from "./CatalogFilters";
import CatalogProducts from "./CatalogProducts";

export default function CatalogSection() {
  const [filters, setFilters] = useState<IProductFilters>({});
  const [mobileOpen, setMobileOpen] = useState(false);

  const { data, isLoading, isError } = useProducts(filters, 1, 50);

  const products = data?.products ?? [];
  const total = data?.total ?? 0;

  const resetFilters = () => {
    setFilters({});
  };

  return (
    <main className="min-h-screen pb-24 md:pb-10">
      <div className="mx-auto w-full max-w-[1440px] px-4 pt-7 sm:px-6 lg:px-8">
        {/* Header */}

        <CatalogHeader
          search={filters.search ?? ""}
          onSearchChange={(value) =>
            setFilters((prev) => ({
              ...prev,
              search: value,
            }))
          }
          onClearSearch={() =>
            setFilters((prev) => ({
              ...prev,
              search: "",
            }))
          }
          onOpenFilters={() => setMobileOpen(true)}
          total={total}
        />

        {/* Catalog Layout */}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-8">
          {/* Filters */}

          <CatalogFilters
            filters={filters}
            categories={mockCategories}
            brands={mockBrands}
            onChange={setFilters}
            onReset={resetFilters}
            mobileOpen={mobileOpen}
            onClose={() => setMobileOpen(false)}
          />

          {/* Products */}

          <div>
            {isError ? (
              <div className="rounded-2xl border border-rose-100 bg-rose-50 p-8 text-center">
                <p className="font-semibold text-rose-600">
                  Не удалось загрузить товары
                </p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-3 text-sm font-semibold text-violet-600"
                >
                  Попробовать снова
                </button>
              </div>
            ) : (
              <CatalogProducts
                products={products}
                isLoading={isLoading}
                sort={filters.sort ?? ""}
                onSortChange={(value) =>
                  setFilters((prev) => ({
                    ...prev,
                    sort: value as IProductFilters["sort"],
                  }))
                }
              />
            )}

            {!isLoading && !isError && products.length > 0 && (
              <p className="mt-6 text-center text-xs text-gray-400">
                Показано {products.length} из {total} товаров
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
