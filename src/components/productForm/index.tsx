"use client";
import axios from "axios";
import { FormEvent, useEffect, useMemo, useState } from "react";
import Field from "../ui/Field";
import { Button } from "../ui/baseButton";
import { Input, Textarea, Select, FileInput, Checkbox } from "../ui/Controls";
import { API, CATEGORIES, errorText } from "@/lib/products";
import { IProducts } from "@/types/products";

type Props = {
  product?: IProducts;
  onSaved: (p: IProducts) => void;
  onCancel: () => void;
};

export default function ProductForm({ product, onSaved, onCancel }: Props) {
  const [files, setFiles] = useState<File[]>([]);
  const [price, setPrice] = useState(String(product?.price ?? ""));
  const [discount, setDiscount] = useState(
    String(product?.discountPrice ?? ""),
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const previews = useMemo(
    () => files.map((f) => URL.createObjectURL(f)),
    [files],
  );
  useEffect(
    () => () => previews.forEach((u) => URL.revokeObjectURL(u)),
    [previews],
  );

  const discountError =
    discount && Number(discount) >= Number(price)
      ? "Must be lower than the price"
      : "";
  const categories = [
    ...new Set([...CATEGORIES, ...(product ? [product.category] : [])]),
  ];

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (discountError) return;
    const data = new FormData(e.currentTarget);
    data.set("isAvailable", String(data.has("isAvailable")));
    data.delete("images");
    files.forEach((f) => data.append("images", f));
    if (!product && !discount) data.delete("discountPrice");
    setSaving(true);
    setError("");

    if (product) {
      axios
        .patch(`${API}/api/products/slug/${product.slug}`, data)
        .then((res) => onSaved(res.data.product))
        .catch((err) => {
          setError(errorText(err));
          setSaving(false);
        });
    } else {
      axios
        .post(`${API}/api/products`, data)
        .then((res) => onSaved(res.data.product))
        .catch((err) => {
          setError(errorText(err));
          setSaving(false);
        });
    }
  };

  const pick = (list: File[]) => {
    const ok =
      list.length <= 10 &&
      list.every(
        (f) =>
          f.size <= 5 * 1024 * 1024 && /image\/(jpeg|png|webp)/.test(f.type),
      );
    setError(ok ? "" : "Choose up to 10 JPEG, PNG or WEBP images, 5 MB each.");
    setFiles(ok ? list : []);
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <Field label="Name" htmlFor="title">
        <Input
          id="title"
          name="title"
          required
          minLength={2}
          maxLength={120}
          defaultValue={product?.title}
          pattern=".*[A-Za-z0-9].*"
          title="Include at least one Latin letter or number"
        />
      </Field>
      <Field label="Description" htmlFor="description">
        <Textarea
          id="description"
          name="description"
          rows={3}
          required
          maxLength={2000}
          defaultValue={product?.description}
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Price (USD)" htmlFor="price">
          <Input
            id="price"
            name="price"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </Field>
        <Field
          label="Sale price"
          htmlFor="discountPrice"
          hint="Optional"
          error={discountError}
        >
          <Input
            id="discountPrice"
            name="discountPrice"
            type="number"
            inputMode="decimal"
            min={0}
            step="0.01"
            value={discount}
            aria-invalid={!!discountError}
            onChange={(e) => setDiscount(e.target.value)}
          />
        </Field>
        <Field label="Category" htmlFor="category">
          <Select
            id="category"
            name="category"
            required
            defaultValue={product?.category ?? ""}
          >
            <option value="" disabled>
              Choose one
            </option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c[0].toUpperCase() + c.slice(1)}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Stock" htmlFor="stock">
          <Input
            id="stock"
            name="stock"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            required
            defaultValue={product?.stock}
          />
        </Field>
      </div>
      <Field
        label="Photos"
        htmlFor="images"
        hint={
          product
            ? "New photos replace all current ones"
            : "Up to 10, 5 MB each"
        }
      >
        <FileInput
          id="images"
          name="images"
          multiple
          accept="image/jpeg,image/png,image/webp"
          onChange={(e) => pick(Array.from(e.target.files ?? []))}
        />
      </Field>
      {previews.length > 0 && (
        <div className="animate-fade-in flex gap-2 overflow-x-auto py-0.5">
          {previews.map((u, i) => (
            <img
              key={u}
              src={u}
              alt={files[i]?.name ?? ""}
              className="size-16 rounded-lg object-cover ring-1 ring-slate-200 dark:ring-slate-700"
            />
          ))}
        </div>
      )}
      <Checkbox
        id="isAvailable"
        name="isAvailable"
        label="Available for sale"
        defaultChecked={product?.isAvailable ?? true}
      />
      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:border dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-300"
        >
          {error}
        </p>
      )}
      <div className="flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={saving}>
          {saving ? "Saving…" : product ? "Save changes" : "Add product"}
        </Button>
      </div>
    </form>
  );
}
