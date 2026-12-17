"use client";

import Link from "next/link";

import {
  ArrowRight,
  Sparkles,
  ShoppingBag,
  Truck,
  ShieldCheck,
} from "lucide-react";

import { useApp } from "@/context/AppContext";

import Container from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export default function HomeSection() {
  const { t } = useApp();

  return (
    <main className="pb-24 md:pb-0">
      <Container>
        {/* Hero */}

        <section className="relative mt-6 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#7655E8] via-[#6948D7] to-[#4830AC] px-6 py-12 text-white sm:px-12 sm:py-16 lg:mt-8 lg:py-24">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10 blur-2xl" />

          <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-purple-300/20 blur-3xl" />

          <div className="relative z-10 max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              <Sparkles size={16} />
              Marketplace нового поколения
            </div>

            <h1 className="text-4xl font-black leading-[1.1] tracking-tight sm:text-5xl lg:text-7xl">
              {t.home.title}
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-white/75 sm:text-lg">
              {t.home.subtitle}
            </p>

            <Link href="/catalog">
              <Button
                variant="outline"
                size="lg"
                className="mt-8 border-transparent bg-white text-primary hover:bg-violet-50"
              >
                {t.common.catalog}
                <ArrowRight size={18} />
              </Button>
            </Link>
          </div>

          <div className="pointer-events-none absolute -bottom-8 -right-8 hidden opacity-20 lg:block">
            <ShoppingBag size={300} strokeWidth={0.7} />
          </div>
        </section>

        {/* Benefits */}

        <section className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-3">
          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5">
            <div className="rounded-xl bg-violet-50 p-3 text-primary">
              <ShoppingBag size={23} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Удобные покупки</h3>
              <p className="mt-1 text-xs text-gray-500">
                Всё необходимое в одном месте
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5">
            <div className="rounded-xl bg-violet-50 p-3 text-primary">
              <Truck size={23} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Быстрая доставка</h3>
              <p className="mt-1 text-xs text-gray-500">
                Удобная доставка заказов
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5">
            <div className="rounded-xl bg-violet-50 p-3 text-primary">
              <ShieldCheck size={23} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">Надёжные покупки</h3>
              <p className="mt-1 text-xs text-gray-500">
                Комфорт и безопасность
              </p>
            </div>
          </div>
        </section>

        {/* Categories placeholder */}

        <section className="py-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900">
              {t.home.categories}
            </h2>

            <Link
              href="/catalog"
              className="flex items-center gap-2 text-sm font-semibold text-primary"
            >
              {t.common.viewAll}
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
            {[
              "Электроника",
              "Одежда",
              "Обувь",
              "Дом",
              "Красота",
              "Аксессуары",
            ].map((category, index) => (
              <Link
                key={category}
                href="/catalog"
                className="
                  flex min-h-28 items-end rounded-2xl
                  border border-gray-100 bg-white p-4
                  transition duration-200 hover:-translate-y-1
                  hover:border-violet-200 hover:shadow-lg
                "
              >
                <div>
                  <span className="mb-2 block text-2xl">
                    {["📱", "👕", "👟", "🏠", "✨", "🎒"][index]}
                  </span>

                  <span className="text-sm font-semibold text-gray-800">
                    {category}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Future product sections */}

        <section className="py-10">
          <h2 className="text-2xl font-bold text-gray-900">{t.home.popular}</h2>

          <div className="mt-5 flex min-h-40 items-center justify-center rounded-2xl border border-dashed border-gray-200 bg-white">
            <p className="text-sm text-gray-400">
              Здесь появятся популярные товары
            </p>
          </div>
        </section>
      </Container>
    </main>
  );
}
