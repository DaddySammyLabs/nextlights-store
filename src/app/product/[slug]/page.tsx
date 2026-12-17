import { notFound } from "next/navigation";

import { productsService } from "@/services/products.service";

import ProductDetails from "@/sections/product/ProductDetails";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await productsService.getBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetails product={product} />;
}
