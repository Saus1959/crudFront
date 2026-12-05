import { IProducts } from "../types/products";

const formatPrice = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(
    value,
  );

export default function ProductCard({ product }: { product: IProducts }) {
  const {
    title,
    description,
    price,
    discountPrice,
    category,
    images = [],
    stock,
    isAvailable = true,
  } = product;

  const hasDiscount = discountPrice != null && discountPrice < price;
  const discountPercent = hasDiscount
    ? Math.round(((price - discountPrice) / price) * 100)
    : 0;

  const inStock = isAvailable && stock > 0;
  const lowStock = inStock && stock <= 10;

  let stockLabel = "Out of stock";
  if (lowStock) stockLabel = `Only ${stock} left`;
  else if (inStock) stockLabel = "In stock";

  const stockColor = lowStock
    ? "text-red-600"
    : inStock
      ? "text-emerald-700"
      : "text-slate-500";

  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-900">
      <div className="relative aspect-[3/2] bg-slate-100">
        <img
          src={images[0] || "https://placehold.co/600x400?text=No+image"}
          alt={title}
          loading="lazy"
          className={`h-full w-full object-cover ${
            inStock ? "" : "opacity-60 grayscale"
          }`}
        />
        {hasDiscount && (
          <span className="absolute left-2.5 top-2.5 rounded-full bg-red-600 px-2.5 py-0.5 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="text-sm capitalize text-slate-500">{category}</p>
        <h3 className="text-lg font-semibold leading-snug">{title}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-500">
          {description}
        </p>

        <div className="mt-auto flex items-baseline justify-between gap-2 pt-2.5">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold">
              {formatPrice(hasDiscount ? discountPrice : price)}
            </span>
            {hasDiscount && (
              <s className="text-sm text-slate-500">{formatPrice(price)}</s>
            )}
          </div>
          <span className={`text-sm ${stockColor}`}>{stockLabel}</span>
        </div>

        <button
          type="button"
          disabled={!inStock}
          className="mt-2.5 rounded-lg bg-slate-900 px-3.5 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
        >
          {inStock ? "Add to cart" : "Unavailable"}
        </button>
      </div>
    </article>
  );
}
