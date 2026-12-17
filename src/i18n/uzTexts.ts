import type ruTexts from "./ruTexts";

const uzTexts = {
  common: {
    search: "Mahsulotlarni qidirish",
    catalog: "Katalog",
    cart: "Savatcha",
    favorites: "Sevimlilar",
    profile: "Profil",
    orders: "Buyurtmalar",
    login: "Kirish",
    logout: "Chiqish",
    addToCart: "Savatchaga",
    buyNow: "Hozir xarid qilish",
    viewAll: "Barchasini ko'rish",
    loading: "Yuklanmoqda...",
    checkout: "Buyurtmani rasmiylashtirish",
  },

  navigation: {
    home: "Bosh sahifa",
    catalog: "Katalog",
    favorites: "Sevimlilar",
    cart: "Savatcha",
    profile: "Profil",
  },

  home: {
    greeting: "Xush kelibsiz!",
    title: "Sizga kerak bo'lgan hamma narsa bir joyda",
    subtitle: "Xarid qilishning yangi imkoniyatlarini kashf eting.",
    popular: "Mashhur mahsulotlar",
    newArrivals: "Yangi mahsulotlar",
    promotions: "Maxsus takliflar",
    categories: "Mashhur kategoriyalar",
    recommendations: "Siz uchun tavsiyalar",
  },

  language: {
    title: "Tilni tanlang",
    description: "Interfeys tili",
    ru: "Русский",
    uz: "O'zbekcha",
    en: "English",
  },

  errors: {
    general: "Nimadir noto'g'ri ketdi",
    notFound: "Sahifa topilmadi",
    tryAgain: "Qayta urinib ko'ring",
  },
  checkout: "Buyurtmani rasmiylashtirish",
} satisfies typeof ruTexts;

export default uzTexts;
