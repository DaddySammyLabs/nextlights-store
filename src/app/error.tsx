"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-bold text-gray-900">Что-то пошло не так</h1>

      <p className="mt-3 text-gray-500">Попробуйте обновить страницу.</p>

      <button
        onClick={reset}
        className="mt-6 rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:bg-primary-dark"
      >
        Попробовать снова
      </button>
    </div>
  );
}
