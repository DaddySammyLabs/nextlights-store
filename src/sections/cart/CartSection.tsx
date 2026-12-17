"use client";

import { useApp } from "@/context/AppContext";

import Container from "@/components/ui/Container";

import CartItems from "./CartItems";
import CartSummary from "./CartSummary";
import EmptyCart from "./EmptyCart";

import { Trash2, ShoppingCart } from "lucide-react";

const translations = {
  ru: {
    title: "Моя корзина",
    subtitle: "Все выбранные товары в одном месте",
    clear: "Очистить корзину",
    loading: "Загружаем корзину...",
    items: "товаров",
    confirm: "Вы действительно хотите очистить корзину?",
  },
  uz: {
    title: "Mening savatim",
    subtitle: "Barcha tanlangan mahsulotlar bir joyda",
    clear: "Savatni tozalash",
    loading: "Savat yuklanmoqda...",
    items: "mahsulot",
    confirm: "Savatni tozalashni xohlaysizmi?",
  },
  en: {
    title: "My cart",
    subtitle: "All your selected products in one place",
    clear: "Clear cart",
    loading: "Loading cart...",
    items: "items",
    confirm: "Are you sure you want to clear your cart?",
  },
};

export default function CartSection() {
  const {
    language,
    cartItems,
    cartCount,
    cartTotal,
    isCartHydrated,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useApp();

  const t = translations[language];

  if (!isCartHydrated) {
    return (
      <main className="min-h-screen bg-gray-50 pb-28">
        <Container>
          <div className="flex min-h-[50vh] items-center justify-center">
            <div className="text-center">
              <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-100 border-t-violet-600" />

              <p className="mt-4 text-sm text-gray-500">{t.loading}</p>
            </div>
          </div>
        </Container>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 pb-28 md:pb-12">
      <Container>
        {/* Header */}

        <section className="py-7 sm:py-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="mb-3 flex items-center gap-2 text-violet-600">
                <ShoppingCart size={21} />
                <span className="text-sm font-semibold">
                  Violet Marketplace
                </span>
              </div>

              <h1 className="text-3xl font-black tracking-tight text-gray-900 sm:text-4xl">
                {t.title}
                {cartCount > 0 && (
                  <span className="ml-3 text-xl font-semibold text-gray-400">
                    {cartCount}
                  </span>
                )}
              </h1>

              <p className="mt-2 text-sm text-gray-500">{t.subtitle}</p>
            </div>

            {cartItems.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  if (window.confirm(t.confirm)) {
                    clearCart();
                  }
                }}
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-500 transition hover:border-rose-200 hover:text-rose-500"
              >
                <Trash2 size={16} />
                {t.clear}
              </button>
            )}
          </div>
        </section>

        {/* Cart content */}

        {cartItems.length === 0 ? (
          <EmptyCart language={language} />
        ) : (
          <div className="grid items-start gap-6 lg:grid-cols-[1fr_360px] lg:gap-8">
            <CartItems
              items={cartItems}
              language={language}
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />

            <CartSummary
              cartCount={cartCount}
              cartTotal={cartTotal}
              language={language}
            />
          </div>
        )}
      </Container>
    </main>
  );
}
