import ruTexts from "./ruTexts";
import uzTexts from "./uzTexts";
import enTexts from "./enTexts";

export const texts = {
  ru: ruTexts,
  uz: uzTexts,
  en: enTexts,
};

export type Language = keyof typeof texts;

export type TranslationSchema = typeof ruTexts;
