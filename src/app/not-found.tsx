import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-8xl font-black tracking-tight text-primary">404</h1>

      <h2 className="mt-4 text-2xl font-bold text-gray-900">
        Страница не найдена
      </h2>

      <p className="mt-2 text-gray-500">
        Возможно, страница была перемещена или удалена.
      </p>

      <Link
        href="/"
        className="mt-7 rounded-xl bg-primary px-6 py-3 font-semibold text-white"
      >
        На главную
      </Link>
    </div>
  );
}
