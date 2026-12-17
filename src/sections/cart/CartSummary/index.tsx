"use client";

import Link from "next/link";

import { ArrowRight, ShieldCheck, Truck } from "lucide-react";

interface CartSummaryProps {
  cartCount: number;
  cartTotal: number;
  language: "ru" | "uz" | "en";
}

const translations = {
  ru: {
    title: "Ваш заказ",
    products: "Товары",
    delivery: "Доставка",
    free: "Рассчитывается позже",
    total: "Итого",
    checkout: "Продолжить покупки",
    secure: "Безопасные покупки",
    deliveryInfo: "Удобная доставка",
  },
  uz: {
    title: "Buyurtmangiz",
    products: "Mahsulotlar",
    delivery: "Yetkazib berish",
    free: "Keyinroq hisoblanadi",
    total: "Jami",
    checkout: "Xaridni davom ettirish",
    secure: "Xavfsiz xarid",
    deliveryInfo: "Qulay yetkazib berish",
  },
  en: {
    title: "Your order",
    products: "Products",
    delivery: "Delivery",
    free: "Calculated later",
    total: "Total",
    checkout: "Continue shopping",
    secure: "Secure shopping",
    deliveryInfo: "Convenient delivery",
  },
};

export default function CartSummary({
  cartCount,
  cartTotal,
  language,
}: CartSummaryProps) {
  const t = translations[language];

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      language === "ru" ? "ru-RU" : language === "uz" ? "uz-UZ" : "en-US",
    ).format(price);

  return (
    <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6 lg:sticky lg:top-24">
      <h2 className="text-xl font-bold text-gray-900">{t.title}</h2>

      <div className="my-6 h-px bg-gray-100" />

      <div className="space-y-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-gray-500">
            {t.products} ({cartCount})
          </span>

          <span className="font-semibold text-gray-900">
            {formatPrice(cartTotal)} UZS
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-gray-500">{t.delivery}</span>

          <span className="text-xs text-gray-400">{t.free}</span>
        </div>
      </div>

      <div className="my-6 h-px bg-gray-100" />

      <div className="flex items-center justify-between gap-3">
        <span className="font-bold text-gray-900">{t.total}</span>

        <span className="text-xl font-black text-violet-600">
          {formatPrice(cartTotal)} UZS
        </span>
      </div>

      <Link
        href="/catalog"
        className="mt-6 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 font-semibold text-white transition hover:bg-violet-700 active:scale-[0.98]"
      >
        {t.checkout}
        <ArrowRight size={18} />
      </Link>

      <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <ShieldCheck size={18} className="shrink-0 text-emerald-500" />
          {t.secure}
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-500">
          <Truck size={18} className="shrink-0 text-violet-500" />
          {t.deliveryInfo}
        </div>
      </div>
    </aside>
  );
}
