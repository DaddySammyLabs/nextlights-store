"use client";

import { Heart } from "lucide-react";

import Container from "@/components/ui/Container";
import { useApp } from "@/context/AppContext";

import FavoritesGrid from "./FavoritesGrid";
import EmptyFavorites from "./EmptyFavorites";

export default function FavoritesSection() {
  const { favoriteItems } = useApp();

  return (
    <main className="min-h-screen bg-gray-50 pb-28 pt-8 md:pb-12">
      <Container>
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
              <Heart size={24} />
            </div>

            <div>
              <h1 className="text-3xl font-black text-gray-900">Избранное</h1>

              <p className="mt-1 text-sm text-gray-500">Ваши любимые товары</p>
            </div>
          </div>

          <p className="mt-5 text-sm text-gray-500">
            {favoriteItems.length} товаров
          </p>
        </div>

        {favoriteItems.length > 0 ? (
          <FavoritesGrid products={favoriteItems} />
        ) : (
          <EmptyFavorites />
        )}
      </Container>
    </main>
  );
}
