import Link from "next/link";
import { finalPrice, imageUrl, money, onSale, stockInfo } from "@/lib/products";
import { IProducts } from "@/types/products";

export default function ProductCard({
  product: p,
  index = 0,
}: {
  product: IProducts;
  index?: number;
}) {
  const s = stockInfo(p);
  const src = imageUrl(p.images?.[0]);
  return (
    <Link
      href={`/${p.slug}`}
      style={{ animationDelay: `${Math.min(index, 12) * 55}ms` }}
      className="animate-fade-up group flex flex-col rounded-2xl border border-transparent bg-white p-2 outline-blue-700 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-slate-900/10 hover:ring-2 hover:ring-blue-700 focus-visible:outline-3 dark:border-slate-800 dark:bg-slate-900 dark:outline-blue-500 dark:hover:shadow-black/45 dark:hover:ring-blue-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
        {src ? (
          <img
            src={src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <span className="grid h-full place-items-center text-sm text-slate-500 dark:text-slate-400">
            No photo
          </span>
        )}
        {onSale(p) && (
          <span className="absolute left-2 top-2 rounded-md bg-red-600 px-2 py-0.5 text-xs font-bold text-white shadow-xs">
            {Math.round((1 - p.discountPrice! / p.price) * 100)}% off
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-2">
        <p className="text-sm capitalize text-slate-500 dark:text-slate-400">
          {p.category}
        </p>
        <h3 className="line-clamp-2 break-words font-semibold transition-colors duration-200 group-hover:text-blue-700 dark:group-hover:text-blue-400">
          {p.title}
        </h3>
        <p className="mt-auto pt-2">
          <span className="font-display text-2xl font-bold">
            {money(finalPrice(p))}
          </span>
          {onSale(p) && (
            <s className="ml-2 text-sm text-slate-500 dark:text-slate-400">
              {money(p.price)}
            </s>
          )}
        </p>
        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className={`h-full transition-all duration-500 ${s.bar}`}
            style={{ width: `${Math.min(100, (p.stock / 50) * 100)}%` }}
          />
        </div>
        <p className={`text-sm ${s.text}`}>{s.label}</p>
      </div>
    </Link>
  );
}
