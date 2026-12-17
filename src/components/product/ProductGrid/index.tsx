import type { IProduct } from "@/types/product.types";

import ProductCard from "../ProductCard";

interface ProductGridProps {
  products: IProduct[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  if (!products.length) {
    return (
      <div className="py-16 text-center">
        <p className="text-gray-500">Товары не найдены</p>
      </div>
    );
  }

  return (
    <div
      className="
      grid grid-cols-2 gap-3
      sm:grid-cols-3 sm:gap-4
      lg:grid-cols-4 lg:gap-5
    "
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
