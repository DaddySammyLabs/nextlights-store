"use client";

import { useCallback, useEffect, useState } from "react";

import { texts, type Language } from "@/i18n";

const LANGUAGE_KEY = "marketplace-language";

export function useAppState() {
  const [language, setLanguageState] = useState<Language>("ru");

  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem(LANGUAGE_KEY);

    if (savedLanguage && Object.hasOwn(texts, savedLanguage)) {
      setLanguageState(savedLanguage as Language);
    }

    setIsHydrated(true);
  }, []);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);

    localStorage.setItem(LANGUAGE_KEY, nextLanguage);
  }, []);

  return {
    language,
    setLanguage,
    t: texts[language],
    isHydrated,
  };
}
