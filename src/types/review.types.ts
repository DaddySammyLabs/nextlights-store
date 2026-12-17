export interface IReview {
  id: string;
  productId: string;

  user: {
    name: string;
    avatar: string;
  };

  rating: number;

  text: {
    ru: string;
    uz: string;
    en: string;
  };

  createdAt: string;
  isVerified: boolean;
}
