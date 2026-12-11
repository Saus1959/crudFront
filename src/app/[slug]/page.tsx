"use client";
import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { IProducts } from "@/types/products";
import { useRouter } from "next/navigation";
import EditProductModal from "@/components/EditProductModal";

const API_URL = "http://localhost:5050";

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", { timeZone: "UTC" });

const getImageUrl = (path: string) =>
  path.startsWith("http") ? path : `${API_URL}${path}`;

const ProductDetails = () => {
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<IProducts | null>(null);
  const [error, setError] = useState("");
  const [isEditOpen, setIsEditOpen] = useState(false);

  useEffect(() => {
    axios
      .get(`${API_URL}/api/products/slug/${slug}`)
      .then((res) => {
        setProduct(res.data.product);
        console.log(res);
      })
      .catch((err) => setError(err.message));
  }, [slug]);

  const handleDelete = (slugName: string) => {
    if (!window.confirm("Do you want to delete?")) return;

    axios
      .delete(`${API_URL}/api/products/slug/${slugName}`)
      .then((res) => {
        router.replace("/");
      })
      .catch((err) => {
        console.log(err.message);
      });
  };

  if (error) return <p className="p-4 sm:p-8 text-red-600">{error}</p>;
  if (!product) return <p className="p-4 sm:p-8">Loading...</p>;

  const hasDiscount =
    product.discountPrice != null && product.discountPrice < product.price;
  const inStock = product.isAvailable && product.stock > 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
      {/* Top bar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Link href="/" className="text-sm text-gray-500 hover:text-gray-900">
          ← Back to Products
        </Link>

        <div className="grid grid-cols-2 gap-3 sm:flex">
          <button
            onClick={() => setIsEditOpen(true)}
            type="button"
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(slug)}
            type="button"
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
        {/* Images */}
        <div className="min-w-0 space-y-3 sm:space-y-4">
          <div className="aspect-square w-full overflow-hidden rounded-xl border bg-gray-50 sm:rounded-2xl">
            {product.images[0] && (
              <img
                src={getImageUrl(product.images[0])}
                alt={product.title}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          {product.images.length > 1 && (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3">
              {product.images.map((img, index) => (
                <div
                  key={img}
                  className="aspect-square overflow-hidden rounded-lg border bg-gray-50"
                >
                  <img
                    src={getImageUrl(img)}
                    alt={`${product.title} ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="flex min-w-0 flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-700">
                {product.category}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  inStock
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {inStock ? `In Stock (${product.stock})` : "Out of Stock"}
              </span>
            </div>

            <div className="break-words">
              <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                {product.title}
              </h1>
              <p className="mt-1 text-xs text-gray-400">Slug: {product.slug}</p>
            </div>

            {/* Price */}
            <div className="flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-bold text-gray-900 sm:text-3xl">
                ${hasDiscount ? product.discountPrice : product.price}
              </span>
              {hasDiscount && (
                <span className="text-base text-gray-400 line-through sm:text-lg">
                  ${product.price}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="border-t pt-4">
              <h2 className="mb-2 text-sm font-semibold text-gray-900">
                Description
              </h2>
              <p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600 sm:text-base">
                {product.description}
              </p>
            </div>
          </div>

          {/* Action & Metadata */}
          <div className="space-y-4 border-t pt-6">
            <button
              type="button"
              disabled={!inStock}
              className="w-full rounded-xl bg-black py-3.5 text-sm font-semibold text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              {inStock ? "Add to Cart" : "Unavailable"}
            </button>

            <div className="flex flex-col gap-1 text-xs text-gray-400 sm:flex-row sm:justify-between">
              <span>Added: {formatDate(product.createdAt)}</span>
              <span>Updated: {formatDate(product.updatedAt)}</span>
            </div>
          </div>
        </div>
      </div>

      {isEditOpen && (
        <EditProductModal
          product={product}
          onClose={() => setIsEditOpen(false)}
          onUpdated={(updated) => {
            setProduct(updated);
            setIsEditOpen(false);
          }}
        />
      )}
    </div>
  );
};

const ProductDetailsPage = () => (
  <Suspense fallback={<p className="p-4 sm:p-8">Loading...</p>}>
    <ProductDetails />
  </Suspense>
);

export default ProductDetailsPage;
