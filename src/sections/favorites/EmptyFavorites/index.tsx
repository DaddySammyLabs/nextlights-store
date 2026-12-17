"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/Button";

export default function EmptyFavorites() {
  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-6 text-center">
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-violet-50">
        <Heart size={42} className="text-violet-500" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900">Здесь пока пусто</h2>

      <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
        Добавляйте понравившиеся товары в избранное, чтобы не потерять их.
      </p>

      <Link href="/catalog" className="mt-7">
        <Button size="lg">
          Перейти в каталог
          <ArrowRight size={18} />
        </Button>
      </Link>
    </div>
  );
}
