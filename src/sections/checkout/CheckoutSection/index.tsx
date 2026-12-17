"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShoppingBag } from "lucide-react";

import Container from "@/components/ui/Container";
import { useApp } from "@/context/AppContext";

interface CheckoutForm {
  name: string;
  phone: string;
  address: string;
  comment: string;
  delivery: "courier" | "pickup";
  payment: "cash" | "transfer";
}

const ORDER_KEY = "violet-last-order";

const translations = {
  ru: {
    title: "Оформление заказа",
    subtitle: "Заполните данные для доставки",
    customer: "Данные покупателя",
    name: "Ваше имя",
    phone: "Номер телефона",
    address: "Адрес доставки",
    comment: "Комментарий к заказу",
    delivery: "Способ доставки",
    courier: "Курьерская доставка",
    pickup: "Самовывоз",
    payment: "Способ оплаты",
    cash: "Наличными при получении",
    transfer: "Перевод при получении",
    summary: "Ваш заказ",
    total: "Итого",
    submit: "Подтвердить заказ",
    empty: "Ваша корзина пуста",
    back: "Вернуться в корзину",
    required: "Заполните все обязательные поля",
  },
  uz: {
    title: "Buyurtmani rasmiylashtirish",
    subtitle: "Yetkazib berish ma'lumotlarini kiriting",
    customer: "Xaridor ma'lumotlari",
    name: "Ismingiz",
    phone: "Telefon raqamingiz",
    address: "Yetkazib berish manzili",
    comment: "Buyurtma izohi",
    delivery: "Yetkazib berish usuli",
    courier: "Kuryer orqali",
    pickup: "Olib ketish",
    payment: "To'lov usuli",
    cash: "Qabul qilishda naqd",
    transfer: "Qabul qilishda o'tkazma",
    summary: "Buyurtmangiz",
    total: "Jami",
    submit: "Buyurtmani tasdiqlash",
    empty: "Savatingiz bo'sh",
    back: "Savatga qaytish",
    required: "Majburiy maydonlarni to'ldiring",
  },
  en: {
    title: "Checkout",
    subtitle: "Enter your delivery details",
    customer: "Customer information",
    name: "Your name",
    phone: "Phone number",
    address: "Delivery address",
    comment: "Order comment",
    delivery: "Delivery method",
    courier: "Courier delivery",
    pickup: "Pickup",
    payment: "Payment method",
    cash: "Cash on delivery",
    transfer: "Transfer on delivery",
    summary: "Your order",
    total: "Total",
    submit: "Confirm order",
    empty: "Your cart is empty",
    back: "Back to cart",
    required: "Please fill in all required fields",
  },
};

export default function CheckoutSection() {
  const router = useRouter();

  const { language, cartItems, cartTotal, isCartHydrated, clearCart } =
    useApp();

  const t = translations[language];

  const [form, setForm] = useState<CheckoutForm>({
    name: "",
    phone: "",
    address: "",
    comment: "",
    delivery: "courier",
    payment: "cash",
  });

  const [error, setError] = useState("");

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(
      language === "ru" ? "ru-RU" : language === "uz" ? "uz-UZ" : "en-US",
    ).format(price);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.phone.trim()) {
      setError(t.required);
      return;
    }

    if (form.delivery === "courier" && !form.address.trim()) {
      setError(t.required);
      return;
    }

    if (!cartItems.length) return;

    const orderId = `VIOLET-${Date.now()}`;

    const order = {
      id: orderId,
      customer: form,
      items: cartItems,
      total: cartTotal,
      status: "pending",
      createdAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(ORDER_KEY, JSON.stringify(order));
      clearCart();
      router.push("/order-success");
    } catch {
      setError("Не удалось сохранить заказ. Попробуйте ещё раз.");
    }
  };

  if (!isCartHydrated) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Container>
          <div className="py-24 text-center text-gray-500">Loading...</div>
        </Container>
      </main>
    );
  }

  if (!cartItems.length) {
    return (
      <main className="min-h-screen bg-gray-50">
        <Container>
          <div className="py-24 text-center">
            <ShoppingBag size={48} className="mx-auto text-gray-300" />
            <h1 className="mt-5 text-2xl font-bold">{t.empty}</h1>
            <Link
              href="/catalog"
              className="mt-6 inline-flex rounded-xl bg-violet-600 px-6 py-3 font-semibold text-white"
            >
              {t.back}
            </Link>
          </div>
        </Container>
      </main>
    );
  }

  //   const update = (key: keyof CheckoutForm, value: string) => {
  //     setForm((prev) => ({ ...prev, [key]: value }));
  //   };
  const update = <K extends keyof CheckoutForm>(
    key: K,
    value: CheckoutForm[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <main className="min-h-screen bg-gray-50 pb-20">
      <Container>
        <div className="py-8">
          <Link
            href="/cart"
            className="mb-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-600"
          >
            <ArrowLeft size={17} />
            {t.back}
          </Link>

          <h1 className="text-3xl font-black text-gray-900">{t.title}</h1>
          <p className="mt-2 text-gray-500">{t.subtitle}</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid items-start gap-6 lg:grid-cols-[1fr_380px]"
        >
          <div className="space-y-6">
            <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-7">
              <h2 className="mb-6 text-xl font-bold">{t.customer}</h2>

              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700">
                  {t.name} *
                  <input
                    required
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 outline-none focus:border-violet-500"
                    placeholder={t.name}
                  />
                </label>

                <label className="block text-sm font-medium text-gray-700">
                  {t.phone} *
                  <input
                    required
                    type="tel"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-gray-200 px-4 outline-none focus:border-violet-500"
                    placeholder="+998 90 123 45 67"
                  />
                </label>

                <label className="block text-sm font-medium text-gray-700">
                  {t.address}
                  {form.delivery === "courier" && " *"}
                  <textarea
                    required={form.delivery === "courier"}
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    rows={3}
                    className="mt-2 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-violet-500"
                    placeholder={t.address}
                  />
                </label>

                <label className="block text-sm font-medium text-gray-700">
                  {t.comment}
                  <textarea
                    value={form.comment}
                    onChange={(e) => update("comment", e.target.value)}
                    rows={2}
                    className="mt-2 w-full rounded-xl border border-gray-200 p-4 outline-none focus:border-violet-500"
                  />
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-7">
              <h2 className="mb-5 text-xl font-bold">{t.delivery}</h2>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4">
                  <input
                    type="radio"
                    name="delivery"
                    checked={form.delivery === "courier"}
                    onChange={() => update("delivery", "courier")}
                    className="accent-violet-600"
                  />
                  {t.courier}
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4">
                  <input
                    type="radio"
                    name="delivery"
                    checked={form.delivery === "pickup"}
                    onChange={() => update("delivery", "pickup")}
                    className="accent-violet-600"
                  />
                  {t.pickup}
                </label>
              </div>
            </section>

            <section className="rounded-2xl border border-gray-100 bg-white p-5 sm:p-7">
              <h2 className="mb-5 text-xl font-bold">{t.payment}</h2>

              <div className="space-y-3">
                <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4">
                  <input
                    type="radio"
                    name="payment"
                    checked={form.payment === "cash"}
                    onChange={() => update("payment", "cash")}
                    className="accent-violet-600"
                  />
                  {t.cash}
                </label>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border p-4">
                  <input
                    type="radio"
                    name="payment"
                    checked={form.payment === "transfer"}
                    onChange={() => update("payment", "transfer")}
                    className="accent-violet-600"
                  />
                  {t.transfer}
                </label>
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border border-gray-100 bg-white p-5 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-xl font-bold">{t.summary}</h2>

            <div className="my-5 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between gap-3 text-sm"
                >
                  <span className="text-gray-600">
                    {item.product.title[language]} × {item.quantity}
                  </span>
                  <span className="shrink-0 font-semibold">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-5">
              <div className="flex justify-between gap-3">
                <span className="font-bold">{t.total}</span>
                <span className="text-xl font-black text-violet-600">
                  {formatPrice(cartTotal)} UZS
                </span>
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-4 text-sm text-rose-600">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-4 font-bold text-white transition hover:bg-violet-700"
            >
              <CheckCircle2 size={19} />
              {t.submit}
            </button>

            <p className="mt-4 text-center text-xs text-gray-400">
              Violet Marketplace
            </p>
          </aside>
        </form>
      </Container>
    </main>
  );
}
