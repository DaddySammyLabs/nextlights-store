# Nextlights Store

## 🚀 Live Demo

**Live Demo**: [Nextlights Store URL](https://pizza-shop-peach-two.vercel.app)

Repository: [GitHub repository URL](https://github.com/DaddySammyLabs/nextlights-store)

## 📸 Preview

![Store - PK](src/assets/images/nextlights-PK.jpeg)
![Store - PK](src/assets/images/nextlights-desc.jpeg)
![Store - Mobile](src/assets/images/nextlights-mobile.jpeg)
![Store - Mobile](src/assets/images/nextlights-prodCard.jpeg)

## Технологический стек | Must have

- Next.js (App Router)
  Основной фреймворк, SSR, SEO, маршрутизация

- TypeScript
  Типизация и поддержка масштабируемости

- Tailwind CSS
  Стилизация и адаптивная сетка

- React
  Компонентная архитектура

- Motion (Framer Motion)
  Анимации переходов и интерфейса

- Lucide React
  Иконки интерфейса

### Дополнительно:

    Zustand — если понадобится более сложное глобальное состояние.
    TanStack Query — работа с API и серверными данными.
    Zod — валидация данных.
    React Hook Form — формы.
    shadcn/ui — база UI-компонентов.

### Настройки

- TypeScript: Yes
- ESLint: Yes
- React Compiler: No
- Tailwind CSS: Yes
- src/ directory: Yes
- App Router: Yes
- Import alias: @/\*

```
bun add motion lucide-react
bun add @tanstack/react-query zustand zod
bun add react-hook-form @hookform/resolvers
bunx shadcn@latest init
bun add @tanstack/react-query
```

- App Router и базовые страницы.
- AppContext и управление языком.
- API Client.
- products.service.ts.
- JSON Database, которую мы подготовили ранее.

## Multilanguages

import ruTexts from "./ruTexts";
import uzTexts from "./uzTexts";
import enTexts from "./enTexts";

export const texts = {
ru: ruTexts,
uz: uzTexts,
en: enTexts,
};

export type Language = keyof typeof texts;

## API Architecture

```
Component
    ↓
Hook
    ↓
Service
    ↓
API Client
    ↓
Backend
```

## Архитектура проекта

```
src/
│
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   │
│   ├── (shop)/
│   │   ├── catalog/
│   │   │   └── page.tsx
│   │   ├── product/
│   │   │   └── [slug]/
│   │   │       └── page.tsx
│   │   ├── search/
│   │   │   └── page.tsx
│   │   └── category/
│   │       └── [slug]/
│   │           └── page.tsx
│   │
│   ├── (user)/
│   │   ├── login/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── orders/page.tsx
│   │   ├── favorites/page.tsx
│   │   └── cart/page.tsx
│   │
│   └── loading.tsx
│
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   └── Skeleton.tsx
│   │
│   ├── layout/
│   │   ├── Header/
│   │   ├── Footer/
│   │   ├── DesktopNavigation/
│   │   ├── MobileNavigation/
│   │   └── PageTransition/
│   │
│   ├── product/
│   │   ├── ProductCard.tsx
│   │   ├── ProductPrice.tsx
│   │   ├── ProductGallery.tsx
│   │   └── ProductRating.tsx
│   │
│   └── common/
│       ├── SearchBar.tsx
│       ├── LanguageSwitcher.tsx
│       └── EmptyState.tsx
│
├── sections/
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── CategoriesSection.tsx
│   │   ├── PopularProductsSection.tsx
│   │   ├── NewArrivalsSection.tsx
│   │   └── PromotionsSection.tsx
│   │
│   ├── catalog/
│   │   ├── CatalogSidebar.tsx
│   │   ├── CatalogFilters.tsx
│   │   └── CatalogProducts.tsx
│   │
│   └── product/
│       └── components/
│           └── ProductReviews/
│               ├── index.tsx
│               ├── ReviewsSummary/
│               │   └── index.tsx
│               ├── ReviewsList/
│               │   └── index.tsx
│               └── ReviewForm/
│                   └── index.tsx
│
├── context/
│   └── AppContext.tsx
│
├── hooks/
│   ├── useApp.ts
│   ├── useLanguage.ts
│   ├── useCart.ts
│   ├── useFavorites.ts
│   ├── useMediaQuery.ts
│   └── useDebounce.ts
│   └── useReviews.ts
│
├── configs/
│   ├── pages.config.ts
│   ├── navigation.config.ts
│   ├── languages.config.ts
│   └── site.config.ts
│
├── i18n/
│   ├── index.ts
│   ├── ruTexts.ts
│   ├── uzTexts.ts
│   └── enTexts.ts
│
├── services/
│   ├── api.ts
│   ├── products.service.ts
│   ├── categories.service.ts
│   └── orders.service.ts
│   └── reviews.service.ts
│
├── store/
│   ├── cart.store.ts
│   └── favorites.store.ts
│
├── types/
│   ├── product.types.ts
│   ├── user.types.ts
│   └── common.types.ts
│   └── review.types.ts
│
└── lib/
    ├── utils.ts
    └── formatters.ts
```

#### Остановить dev-сервер

`Ctrl + C`

#### Проверка типов

`bunx tsc --noEmit`

#### Удалить старый build cache

`rm -rf .next`

#### Проверка production build

`bun run build`

#### Запуск

`bun dev`

### Отлично! 🔥

- TypeScript — без ошибок.
- Production Build — успешно.
- Главная страница — работает.
- Каталог — работает.
- Страница товара /product/[slug] — работает.
- Мобильная навигация — подключена.
- Корзина и избранное — интегрированы через AppContext.
- Мультиязычность — RU / UZ / EN.

`find src/sections src/app src/components -maxdepth 3 -type f`

### BUILD SUCCESS TypeScript OK

- Главную страницу.
- Каталог товаров.
- Страницы отдельных товаров.
- Корзину с сохранением данных.
- Избранное.
- Фильтры и сортировку.
- Три языка: RU / UZ / EN.
- Адаптивную мобильную навигацию.

_Начнём с проверки структуры проекта._

`find src -maxdepth 3 -type f | sort`
