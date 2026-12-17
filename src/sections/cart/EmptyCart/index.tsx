"use client";

import Link from "next/link";

import { ShoppingBag, ArrowRight } from "lucide-react";

const translations = {
  ru: {
    title: "Корзина пока пуста",
    description: "Самое время найти что-нибудь интересное!",
    button: "Перейти в каталог",
  },
  uz: {
    title: "Savatingiz hozircha bo'sh",
    description: "Qiziqarli mahsulotlarni topish vaqti keldi!",
    button: "Katalogga o'tish",
  },
  en: {
    title: "Your cart is empty",
    description: "It's time to find something interesting!",
    button: "Explore catalog",
  },
};

export default function EmptyCart({
  language,
}: {
  language: "ru" | "uz" | "en";
}) {
  const t = translations[language];

  return (
    <div className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl border border-gray-100 bg-white px-6 py-12 text-center">
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-violet-50">
        <ShoppingBag size={42} strokeWidth={1.4} className="text-violet-600" />
      </div>

      <h2 className="mt-7 text-2xl font-black text-gray-900">{t.title}</h2>

      <p className="mt-3 max-w-sm text-sm leading-6 text-gray-500">
        {t.description}
      </p>

      <Link
        href="/catalog"
        className="mt-7 inline-flex h-12 items-center gap-2 rounded-xl bg-violet-600 px-6 font-semibold text-white transition hover:bg-violet-700"
      >
        {t.button}
        <ArrowRight size={17} />
      </Link>
    </div>
  );
}
