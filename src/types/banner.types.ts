export interface IBanner {
  id: string;

  title: {
    ru: string;
    uz: string;
    en: string;
  };

  subtitle: {
    ru: string;
    uz: string;
    en: string;
  };

  image: string;
  background: string;
  link: string;

  isActive: boolean;
  order: number;
}
