"use client";
import axios from "axios";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import ProductForm from "@/components/productForm";
import Modal from "@/components/ui/Modal";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { Button } from "@/components/ui/baseButton";
import { getUser } from "@/lib/auth";
import {
  API,
  errorText,
  finalPrice,
  imageUrl,
  money,
  onSale,
  stockInfo,
} from "@/lib/products";
import { IProducts } from "@/types/products";

const date = (d: string) =>
  new Date(d).toLocaleDateString("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  });

function Details() {
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<IProducts | null>(null);
  const [error, setError] = useState("");
  const [photo, setPhoto] = useState(0);
  const [modal, setModal] = useState<"edit" | "delete" | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    axios
      .get(`${API}/api/products/slug/${slug}`)
      .then((r) => {
        setProduct(r.data.product);
        setError("");
      })
      .catch((e) => setError(errorText(e)));
  }, [slug]);

  const remove = async () => {
    setBusy(true);
    try {
      await axios.delete(`${API}/api/products/slug/${slug}`);
      router.replace("/");
    } catch (e) {
      setError(errorText(e));
      setModal(null);
      setBusy(false);
    }
  };

  const topBar = (
    <div className="flex items-center justify-between gap-4">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 py-2 font-medium text-blue-700 transition-colors hover:underline dark:text-blue-400"
      >
        ← Back to all products
      </Link>
      <ThemeToggle />
    </div>
  );

  if (!product || product.slug !== slug)
    return (
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
        {topBar}
        <p role="status" className="mt-4 text-slate-600 dark:text-slate-400">
          {error || "Loading product…"}
        </p>
      </div>
    );

  const s = stockInfo(product);
  const mine = !product.createdBy || product.createdBy === getUser()?.id;
  const src = imageUrl(product.images[photo] ?? product.images[0]);
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      {topBar}
      {error && (
        <p
          role="alert"
          className="animate-fade-in my-3 rounded-lg bg-red-50 p-3 text-red-700 dark:border dark:border-red-900/60 dark:bg-red-950/50 dark:text-red-300"
        >
          {error}
        </p>
      )}
      <div className="animate-fade-up mt-4 grid gap-6 rounded-2xl bg-white p-4 shadow-xs transition-colors duration-300 dark:border dark:border-slate-800 dark:bg-slate-900 sm:p-6 md:grid-cols-2">
        <div className="min-w-0">
          <div className="aspect-square overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
            {src ? (
              <img
                key={src}
                src={src}
                alt={product.title}
                className="animate-fade-in h-full w-full object-contain"
              />
            ) : (
              <span className="grid h-full place-items-center text-slate-500 dark:text-slate-400">
                No photo
              </span>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto p-1">
              {product.images.map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setPhoto(i)}
                  aria-label={`Show photo ${i + 1}`}
                  aria-pressed={i === photo}
                  className="size-16 shrink-0 overflow-hidden rounded-lg transition-all duration-200 hover:scale-105 aria-pressed:ring-2 aria-pressed:ring-blue-700 dark:aria-pressed:ring-blue-500"
                >
                  <img
                    src={imageUrl(img)}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex min-w-0 flex-col gap-4 break-words">
          <p className="capitalize text-slate-500 dark:text-slate-400">
            {product.category}
          </p>
          <h1 className="font-display text-3xl font-extrabold sm:text-4xl">
            {product.title}
          </h1>
          <p>
            <span className="font-display text-3xl font-bold">
              {money(finalPrice(product))}
            </span>
            {onSale(product) && (
              <s className="ml-3 text-slate-500 dark:text-slate-400">
                {money(product.price)}
              </s>
            )}
          </p>
          <p className={`font-semibold ${s.text}`}>{s.label}</p>
          <p className="whitespace-pre-line leading-relaxed text-slate-600 dark:text-slate-300">
            {product.description}
          </p>
          {mine && (
            <div className="mt-auto flex gap-3 pt-4">
              <Button onClick={() => setModal("edit")}>Edit product</Button>
              <Button
                variant="secondary"
                className="!text-red-700 dark:!text-red-400"
                onClick={() => setModal("delete")}
              >
                Delete
              </Button>
            </div>
          )}
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Added {date(product.createdAt)}. Updated {date(product.updatedAt)}.
          </p>
        </div>
      </div>
      {modal === "edit" && (
        <Modal title="Edit product" onClose={() => setModal(null)}>
          <ProductForm
            product={product}
            onCancel={() => setModal(null)}
            onSaved={(p) => {
              setProduct(p);
              setPhoto(0);
              setModal(null);
            }}
          />
        </Modal>
      )}
      {modal === "delete" && (
        <Modal title="Delete product?" onClose={() => setModal(null)}>
          <p className="mb-5 break-words text-slate-700 dark:text-slate-300">
            “{product.title}” will be removed permanently.
          </p>
          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setModal(null)}>
              Keep it
            </Button>
            <Button variant="danger" disabled={busy} onClick={remove}>
              {busy ? "Deleting…" : "Delete"}
            </Button>
          </div>
        </Modal>
      )}
    </main>
  );
}

export default function Page() {
  return (
    <Suspense
      fallback={
        <p className="p-6 text-slate-600 dark:text-slate-400">
          Loading product…
        </p>
      }
    >
      <Details />
    </Suspense>
  );
}
