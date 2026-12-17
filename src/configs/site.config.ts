export const SITE_CONFIG = {
  name: "Violet",
  description: "Your marketplace. Everything in one place.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  defaultLanguage: "ru",

  languages: ["ru", "uz", "en"] as const,

  theme: {
    primary: "#7655E8",
    primaryDark: "#6040D0",
    background: "#F8F8FC",
  },
} as const;
