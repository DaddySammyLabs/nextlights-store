"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";

import Container from "@/components/ui/Container";

export default function OrderSuccess() {
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("violet-last-order");

      if (saved) {
        const order = JSON.parse(saved);
        setOrderId(order.id ?? "");
      }
    } catch {
      setOrderId("");
    }
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <Container>
        <div className="flex min-h-[75vh] items-center justify-center py-16">
          <div className="w-full max-w-xl rounded-3xl border border-gray-100 bg-white p-7 text-center shadow-sm sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
              <CheckCircle2 size={43} className="text-emerald-500" />
            </div>

            <h1 className="mt-7 text-3xl font-black text-gray-900">
              Спасибо за заказ!
            </h1>

            <p className="mt-3 leading-7 text-gray-500">
              Ваш заказ успешно оформлен. Мы сохранили информацию о заказе.
            </p>

            {orderId && (
              <div className="mt-7 rounded-2xl bg-violet-50 p-5">
                <p className="text-sm text-gray-500">Номер вашего заказа</p>
                <p className="mt-2 text-xl font-black text-violet-700">
                  {orderId}
                </p>
              </div>
            )}

            <div className="mt-7 flex items-center justify-center gap-3 text-sm text-gray-500">
              <Package size={19} className="text-violet-600" />
              Violet Marketplace
            </div>

            <Link
              href="/catalog"
              className="mt-9 flex h-14 items-center justify-center gap-2 rounded-xl bg-violet-600 font-bold text-white transition hover:bg-violet-700"
            >
              <ShoppingBag size={19} />
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
