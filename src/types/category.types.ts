export interface ICategory {
  id: string;

  name: {
    ru: string;
    uz: string;
    en: string;
  };

  slug: string;
  image: string;
  icon: string;

  isActive: boolean;
  order: number;
}
