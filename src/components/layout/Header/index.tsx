"use client";

import Link from "next/link";

import { Heart, ShoppingCart, UserRound, Search } from "lucide-react";

import { PAGES } from "@/configs/pages.config";

import Container from "@/components/ui/Container";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher";

import { useApp } from "@/context/AppContext";

export default function Header() {
  const { t, cartCount, favoritesCount } = useApp();

  return (
    <header className="sticky top-0 z-40 hidden border-b border-gray-100 bg-white/95 backdrop-blur-xl md:block">
      <Container>
        <div className="flex h-[76px] items-center gap-8">
          <Link
            href={PAGES.HOME}
            className="shrink-0 text-2xl font-black tracking-tight text-primary"
          >
            violet<span className="text-gray-900">.</span>
          </Link>

          <Link
            href={PAGES.CATALOG}
            className="rounded-xl bg-violet-50 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-violet-100"
          >
            {t.common.catalog}
          </Link>

          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              placeholder={t.common.search}
              className="
                h-12 w-full rounded-xl border border-gray-200
                bg-gray-50 pl-12 pr-4 text-sm outline-none
                transition focus:border-primary focus:bg-white
              "
            />
          </div>

          <div className="flex items-center gap-5">
            {/* Favorites */}

            <Link
              href={PAGES.FAVORITES}
              className="flex flex-col items-center gap-1 text-gray-600 transition hover:text-primary"
            >
              <span className="relative">
                <Heart size={21} />

                {favoritesCount > 0 && (
                  <span className="absolute -right-3 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white">
                    {favoritesCount > 99 ? "99+" : favoritesCount}
                  </span>
                )}
              </span>

              <span className="text-[11px]">{t.common.favorites}</span>
            </Link>

            {/* Cart */}

            <Link
              href={PAGES.CART}
              className="flex flex-col items-center gap-1 text-gray-600 transition hover:text-primary"
            >
              <span className="relative">
                <ShoppingCart size={21} />

                {cartCount > 0 && (
                  <span className="absolute -right-3 -top-2 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-violet-600 px-1 text-[10px] font-bold text-white">
                    {cartCount > 99 ? "99+" : cartCount}
                  </span>
                )}
              </span>

              <span className="text-[11px]">{t.common.cart}</span>
            </Link>

            {/* Profile */}

            <Link
              href={PAGES.PROFILE}
              className="flex flex-col items-center gap-1 text-gray-600 transition hover:text-primary"
            >
              <UserRound size={21} />
              <span className="text-[11px]">{t.common.profile}</span>
            </Link>

            <LanguageSwitcher />
          </div>
        </div>
      </Container>
    </header>
  );
}
