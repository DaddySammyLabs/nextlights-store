"use client";

import Link from "next/link";
import { Suspense } from "react";
import { usePathname } from "next/navigation";

import { MOBILE_NAV } from "@/configs/navigation.config";
import { useApp } from "@/context/AppContext";

function MobileNavigationContent() {
  const pathname = usePathname();

  const { t, cartCount, favoritesCount } = useApp();

  const translations = {
    home: t.navigation.home,
    catalog: t.navigation.catalog,
    favorites: t.navigation.favorites,
    cart: t.navigation.cart,
    profile: t.navigation.profile,
  };

  return (
    <nav
      className="
        fixed inset-x-0 bottom-0 z-50 md:hidden
        border-t border-gray-100 bg-white/95
        backdrop-blur-xl
        pb-[env(safe-area-inset-bottom)]
      "
    >
      <div className="flex h-[66px] items-center justify-around px-1">
        {MOBILE_NAV.map((item) => {
          const Icon = item.icon;

          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          const count =
            item.key === "favorites"
              ? favoritesCount
              : item.key === "cart"
                ? cartCount
                : 0;

          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`
                flex min-w-0 flex-1 flex-col items-center
                justify-center gap-1 transition-colors
                ${active ? "text-primary" : "text-gray-400 hover:text-gray-700"}
              `}
            >
              <span className="relative">
                <Icon size={21} strokeWidth={active ? 2.5 : 1.8} />

                {count > 0 && (
                  <span
                    className={`
                      absolute -right-3 -top-2
                      flex h-[17px] min-w-[17px]
                      items-center justify-center
                      rounded-full px-1
                      text-[9px] font-bold text-white
                      ${
                        item.key === "favorites"
                          ? "bg-rose-500"
                          : "bg-violet-600"
                      }
                    `}
                  >
                    {count > 99 ? "99+" : count}
                  </span>
                )}
              </span>

              <span className="text-[10px] font-medium">
                {translations[item.key]}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function MobileNavigation() {
  return (
    <Suspense fallback={null}>
      <MobileNavigationContent />
    </Suspense>
  );
}
