"use client";
import axios from "axios";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import ProductForm from "@/components/productForm";
import Modal from "@/components/ui/Modal";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/baseButton";
import { Input, Select } from "@/components/ui/Controls";
import { API, errorText, finalPrice } from "@/lib/products";
import { IProducts } from "@/types/products";

export default function Home() {
  const [products, setProducts] = useState<IProducts[] | null>(null);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("new");
  const [low, setLow] = useState(false);
  const [adding, setAdding] = useState(false);
  const [notice, setNotice] = useState("");

  const load = useCallback(() => {
    axios
      .get(`${API}/api/products`)
      .then((r) => {
        setProducts(r.data.products);
        setError("");
      })
      .catch((e) => setError(errorText(e)));
  }, []);
  useEffect(load, [load]);

  const all = products ?? [];
  const q = query.trim().toLowerCase();
  const shown = all
    .filter(
      (p) =>
        (!category || p.category === category) &&
        (!low || p.stock <= 10) &&
        `${p.title} ${p.description}`.toLowerCase().includes(q),
    )
    .sort((a, b) =>
      sort === "cheap"
        ? finalPrice(a) - finalPrice(b)
        : sort === "dear"
          ? finalPrice(b) - finalPrice(a)
          : sort === "stock"
            ? a.stock - b.stock
            : b.createdAt.localeCompare(a.createdAt),
    );
  const lowCount = all.filter((p) => p.stock <= 10).length;
  const reset = () => {
    setQuery("");
    setCategory("");
    setLow(false);
  };

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10">
      <header className="animate-fade-up flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Kenny&apos;s
          </h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            {products
              ? `${all.length} products, ${lowCount} low or out of stock`
              : "Your product catalog"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-lg font-semibold text-slate-900 transition-all duration-200 hover:bg-slate-50 active:scale-[0.97] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 dark:focus-visible:outline-blue-500"
          >
            Log in
          </Link>
          <Button size="lg" onClick={() => setAdding(true)}>
            Add product
          </Button>
        </div>
      </header>

      <div
        style={{ animationDelay: "60ms" }}
        className="animate-fade-up my-6 grid gap-3 sm:grid-cols-[1fr_12rem_13rem]"
      >
        <Input
          type="search"
          aria-label="Search products"
          placeholder="Search by name or description"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Select
          aria-label="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">All categories</option>
          {[...new Set(all.map((p) => p.category))].sort().map((c) => (
            <option key={c}>{c}</option>
          ))}
        </Select>
        <Select
          aria-label="Sort by"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="new">Newest first</option>
          <option value="cheap">Price: low to high</option>
          <option value="dear">Price: high to low</option>
          <option value="stock">Lowest stock first</option>
        </Select>
        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-slate-800 dark:text-slate-200">
          <input
            type="checkbox"
            className="size-5 cursor-pointer accent-blue-700 dark:accent-blue-500"
            checked={low}
            onChange={(e) => setLow(e.target.checked)}
          />
          Only low stock
        </label>
      </div>
      {notice && (
        <p
          role="status"
          className="animate-fade-in mb-3 text-sm font-medium text-green-700 dark:text-green-400"
        >
          {notice}
        </p>
      )}

      {error && (
        <div
          role="alert"
          className="animate-fade-in mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-red-50 p-4 text-red-700 dark:border dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
        >
          {error}
          <Button variant="secondary" onClick={load}>
            Try again
          </Button>
        </div>
      )}
      {!products ? (
        !error && (
          <div
            aria-label="Loading products"
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="h-72 rounded-2xl bg-white dark:border dark:border-slate-800 dark:bg-slate-900 motion-safe:animate-pulse"
              />
            ))}
          </div>
        )
      ) : shown.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((p, i) => (
            <ProductCard key={p._id} product={p} index={i} />
          ))}
        </div>
      ) : (
        <div className="animate-fade-up rounded-2xl bg-white p-10 text-center dark:border dark:border-slate-800 dark:bg-slate-900">
          <p className="mb-4 text-slate-700 dark:text-slate-300">
            {all.length
              ? "No products match these filters."
              : "The shelves are empty. Add your first product."}
          </p>
          <Button onClick={all.length ? reset : () => setAdding(true)}>
            {all.length ? "Clear filters" : "Add product"}
          </Button>
        </div>
      )}

      {adding && (
        <Modal title="Add product" onClose={() => setAdding(false)}>
          <ProductForm
            onCancel={() => setAdding(false)}
            onSaved={(p) => {
              setProducts([p, ...all]);
              reset();
              setSort("new");
              setAdding(false);
              setNotice(`Added “${p.title}”.`);
            }}
          />
        </Modal>
      )}
    </main>
  );
}
