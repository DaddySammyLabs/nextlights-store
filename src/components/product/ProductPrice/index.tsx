interface ProductPriceProps {
  price: number;
  oldPrice?: number | null;
}

export default function ProductPrice({ price, oldPrice }: ProductPriceProps) {
  const formatPrice = (value: number) =>
    new Intl.NumberFormat("ru-RU").format(value);

  return (
    <div className="flex flex-wrap items-baseline gap-2">
      <span className="text-lg font-bold text-gray-950">
        {formatPrice(price)} сум
      </span>

      {oldPrice && oldPrice > price && (
        <span className="text-sm text-gray-400 line-through">
          {formatPrice(oldPrice)} сум
        </span>
      )}
    </div>
  );
}
