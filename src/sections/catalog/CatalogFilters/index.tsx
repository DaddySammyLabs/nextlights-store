"use client";

import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, X, RotateCcw } from "lucide-react";

import type { IProductFilters } from "@/types/product.types";

interface CatalogCategory {
  id: string;
  name: {
    ru: string;
    uz: string;
    en: string;
  };
}

interface CatalogBrand {
  id: string;
  name: string;
}

interface CatalogFiltersProps {
  filters: IProductFilters;
  categories: CatalogCategory[];
  brands: CatalogBrand[];
  onChange: (filters: IProductFilters) => void;
  onReset: () => void;
  mobileOpen: boolean;
  onClose: () => void;
}

export default function CatalogFilters({
  filters,
  categories,
  brands,
  onChange,
  onReset,
  mobileOpen,
  onClose,
}: CatalogFiltersProps) {
  const content = (
    <div className="space-y-7">
      {/* Categories */}

      <div>
        <h3 className="mb-4 font-bold text-gray-900">Категории</h3>

        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category.id}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="checkbox"
                checked={filters.categoryId === category.id}
                onChange={() =>
                  onChange({
                    ...filters,
                    categoryId:
                      filters.categoryId === category.id
                        ? undefined
                        : category.id,
                  })
                }
                className="h-4 w-4 accent-violet-600"
              />

              {category.name.ru}
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Brands */}

      <div>
        <h3 className="mb-4 font-bold text-gray-900">Бренды</h3>

        <div className="space-y-3">
          {brands.map((brand) => (
            <label
              key={brand.id}
              className="flex cursor-pointer items-center gap-3 text-sm text-gray-600"
            >
              <input
                type="checkbox"
                checked={filters.brandId === brand.id}
                onChange={() =>
                  onChange({
                    ...filters,
                    brandId:
                      filters.brandId === brand.id ? undefined : brand.id,
                  })
                }
                className="h-4 w-4 accent-violet-600"
              />

              {brand.name}
            </label>
          ))}
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Price */}

      <div>
        <h3 className="mb-4 font-bold text-gray-900">Цена (UZS)</h3>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-2 block text-xs text-gray-400">От</label>

            <input
              type="number"
              min={0}
              value={filters.minPrice ?? ""}
              onChange={(event) =>
                onChange({
                  ...filters,
                  minPrice:
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value),
                })
              }
              placeholder="0"
              className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-violet-400"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs text-gray-400">До</label>

            <input
              type="number"
              min={0}
              value={filters.maxPrice ?? ""}
              onChange={(event) =>
                onChange({
                  ...filters,
                  maxPrice:
                    event.target.value === ""
                      ? undefined
                      : Number(event.target.value),
                })
              }
              placeholder="∞"
              className="h-11 w-full rounded-xl border border-gray-200 px-3 text-sm outline-none focus:border-violet-400"
            />
          </div>
        </div>
      </div>

      <div className="h-px bg-gray-100" />

      {/* Additional filters */}

      <div className="space-y-4">
        <h3 className="font-bold text-gray-900">Дополнительно</h3>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={filters.isFeatured === true}
            onChange={(event) =>
              onChange({
                ...filters,
                isFeatured: event.target.checked ? true : undefined,
              })
            }
            className="h-4 w-4 accent-violet-600"
          />
          Популярные товары
        </label>

        <label className="flex cursor-pointer items-center gap-3 text-sm text-gray-600">
          <input
            type="checkbox"
            checked={filters.isNew === true}
            onChange={(event) =>
              onChange({
                ...filters,
                isNew: event.target.checked ? true : undefined,
              })
            }
            className="h-4 w-4 accent-violet-600"
          />
          Новинки
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}

      <aside className="hidden h-fit rounded-2xl border border-gray-100 bg-white p-5 lg:block">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-gray-900">
            <SlidersHorizontal size={18} />
            Фильтры
          </div>

          <button
            onClick={onReset}
            className="text-xs font-semibold text-violet-600 hover:text-violet-800"
          >
            Сбросить
          </button>
        </div>

        {content}
      </aside>

      {/* Mobile Bottom Sheet */}

      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Overlay */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm lg:hidden"
            />

            {/* Bottom Sheet */}

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{
                type: "spring",
                damping: 28,
                stiffness: 260,
              }}
              className="fixed inset-x-0 bottom-0 z-[101] max-h-[85dvh] overflow-y-auto rounded-t-[28px] bg-white p-6 pb-10 lg:hidden"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">Фильтры</h2>

                <button
                  onClick={onClose}
                  aria-label="Закрыть фильтры"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100"
                >
                  <X size={19} />
                </button>
              </div>

              {content}

              <div className="mt-7 flex gap-3">
                <button
                  onClick={onReset}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 py-3 text-sm font-semibold text-gray-700"
                >
                  <RotateCcw size={16} />
                  Сбросить
                </button>

                <button
                  onClick={onClose}
                  className="flex-1 rounded-xl bg-violet-600 py-3 text-sm font-semibold text-white"
                >
                  Показать товары
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
