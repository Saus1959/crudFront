"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import Field from "@/components/ui/Field";
import { Button } from "@/components/ui/baseButton";
import {
  Input,
  Textarea,
  Select,
  Checkbox,
  FileInput,
} from "@/components/ui/Controls";
import { IProducts } from "@/types/products";
import Router from "next/router";

const API_URL = "http://localhost:5050";

interface EditProductModalProps {
  product: IProducts;
  onClose: () => void;
  onUpdated: (product: IProducts) => void;
}

const EditProductModal = ({
  product,
  onClose,
  onUpdated,
}: EditProductModalProps) => {
  // числа храним строками, чтобы поле можно было очистить
  const [form, setForm] = useState({
    title: product.title,
    description: product.description,
    price: String(product.price),
    discountPrice:
      product.discountPrice != null ? String(product.discountPrice) : "",
    category: product.category,
    stock: String(product.stock),
    isAvailable: product.isAvailable,
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [newImages, setNewImages] = useState<File[]>([]);

  const setField = <K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K],
  ) => setForm((prev) => ({ ...prev, [key]: value }));

  // ошибка поля скидки считается на лету, отдельный стейт не нужен
  const discountError =
    form.discountPrice !== "" &&
    Number(form.discountPrice) >= Number(form.price)
      ? "Discount must be lower than the price"
      : "";

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (discountError) return;

    setSaving(true);
    setError("");

    try {
      const data = new FormData();
      data.append("title", form.title);
      data.append("description", form.description);
      data.append("price", form.price);
      data.append("discountPrice", form.discountPrice); // "" если пусто
      data.append("category", form.category);
      data.append("stock", form.stock);
      data.append("isAvailable", String(form.isAvailable));
      newImages.forEach((file) => data.append("images", file));

      const res = await axios.patch(
        `${API_URL}/api/products/slug/${product.slug}`,
        data,
      );
      /*       Router.reload(); */
      onUpdated(res.data.product);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.error ?? err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="edit-title"
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 shadow-xl sm:max-w-lg sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <h2 id="edit-title" className="text-xl font-semibold">
            Edit product
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg px-2 py-1 text-gray-500 hover:bg-gray-100"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Field label="Product Title" htmlFor="e-title">
            <Input
              id="e-title"
              name="title"
              type="text"
              value={form.title}
              onChange={(e) => setField("title", e.target.value)}
              required
            />
          </Field>

          <Field label="Description" htmlFor="e-desc">
            <Textarea
              id="e-desc"
              name="description"
              rows={4}
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              required
            />
          </Field>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Price" htmlFor="e-price">
              <Input
                id="e-price"
                name="price"
                type="number"
                min={0}
                step="0.01"
                value={form.price}
                onChange={(e) => setField("price", e.target.value)}
                required
              />
            </Field>

            <Field
              label="Discount Price"
              htmlFor="e-discount"
              hint="Optional"
              error={discountError}
            >
              <Input
                id="e-discount"
                name="discountPrice"
                type="number"
                min={0}
                step="0.01"
                value={form.discountPrice}
                onChange={(e) => setField("discountPrice", e.target.value)}
              />
            </Field>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Category" htmlFor="e-category">
              <Select
                id="e-category"
                name="category"
                value={form.category}
                onChange={(e) => setField("category", e.target.value)}
                required
              >
                <option value="electronics">Electronics</option>
                <option value="audio">Audio</option>
                <option value="accessories">Accessories</option>
              </Select>
            </Field>

            <Field label="Stock" htmlFor="e-stock">
              <Input
                id="e-stock"
                name="stock"
                type="number"
                min={0}
                step={1}
                value={form.stock}
                onChange={(e) => setField("stock", e.target.value)}
                required
              />
            </Field>

            <Field
              label="Images"
              htmlFor="images"
              hint="You can choose several files"
            >
              <FileInput
                id="images"
                name="images"
                accept="image/*"
                multiple
                onChange={(e) => setNewImages(Array.from(e.target.files ?? []))}
              />
            </Field>
          </div>

          <Checkbox
            id="e-available"
            name="isAvailable"
            label="Available for sale"
            checked={form.isAvailable}
            onChange={(e) => setField("isAvailable", e.target.checked)}
          />

          {error && (
            <p className="text-sm text-red-600" role="alert">
              {error}
            </p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-2 sm:flex sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <Button type="submit" disabled={saving || !!discountError}>
              {saving ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProductModal;
