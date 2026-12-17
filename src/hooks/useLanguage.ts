"use client";

import { useApp } from "@/context/AppContext";

export function useLanguage() {
  const { language, setLanguage, t } = useApp();

  return {
    language,
    setLanguage,
    t,
  };
}
