"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";

interface CatalogHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  onOpenFilters: () => void;
  onClearSearch: () => void;
  total: number;
}

export default function CatalogHeader({
  search,
  onSearchChange,
  onOpenFilters,
  onClearSearch,
  total,
}: CatalogHeaderProps) {
  return (
    <section className="mb-7">
      <div className="mb-6">
        <h1 className="text-3xl font-black tracking-tight text-gray-950 sm:text-4xl">
          Каталог товаров
        </h1>

        <p className="mt-2 text-sm text-gray-500">Найдите всё, что вам нужно</p>
      </div>

      <div className="flex gap-3">
        <div className="relative min-w-0 flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Поиск товаров..."
            className="
              h-12 w-full rounded-xl
              border border-gray-200 bg-white
              pl-11 pr-10 text-sm outline-none
              transition focus:border-violet-400
              focus:ring-4 focus:ring-violet-100
            "
          />

          {search && (
            <button
              onClick={onClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
              aria-label="Очистить поиск"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button
          onClick={onOpenFilters}
          className="
            flex h-12 shrink-0 items-center gap-2
            rounded-xl bg-violet-600 px-4
            text-sm font-semibold text-white
            transition hover:bg-violet-700
            lg:hidden
          "
        >
          <SlidersHorizontal size={18} />
          Фильтры
        </button>
      </div>

      <p className="mt-3 text-xs text-gray-400">Найдено товаров: {total}</p>
    </section>
  );
}
