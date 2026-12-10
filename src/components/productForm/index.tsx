"use client";
import React, { useState } from "react";
import Field from "../ui/Field";
import { Button } from "../ui/baseButton";
import { Input, Textarea, Select, FileInput, Checkbox } from "../ui/Controls";
import { IProducts, ProductFormValues } from "@/types/products";
import axios from "axios";

const initialProduct: ProductFormValues = {
  title: "",
  slug: "",
  description: "",
  price: 0,
  discountPrice: undefined, // необязательное поле
  category: "",
  stock: 0,
  images: [],
  isAvailable: true,
};

const endpoint = "http://localhost:5050";

const ProductForm = ({ onCreated }: { onCreated: (p: IProducts) => void }) => {
  const [productInput, setProductInput] =
    useState<ProductFormValues>(initialProduct);

  const setInputVal = <K extends keyof ProductFormValues>(
    key: K,
    val: ProductFormValues[K],
  ) => {
    setProductInput({
      ...productInput,
      [key]: val,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    const data = new FormData();

    let key: keyof ProductFormValues; // обьявляем что кей это один из ключей данного интерфейса
    for (key in productInput) {
      const val = productInput[key];

      if (val === undefined) continue;

      if (Array.isArray(val)) {
        // если массив файлов то делаем аппенд на элементы массива а не на целый массив так как аппенд сам по себе не может аппендить массив
        val.forEach((file) => data.append(key, file));
      } else {
        data.append(key, String(val)); // была ошибка типов и надо было привести к стрингу так как аппенд принимает только стринг
      }
    }

    axios
      .post(endpoint + "/api/products", data)
      .then((res) => {
        console.log("Created: ", res.data.product);
        onCreated(res.data.product);
        form.reset();
        setProductInput(initialProduct);
      })
      .catch((err) => {
        console.log(err.message);
      });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl space-y-5">
      <Field label="Product Title" htmlFor="title">
        <Input
          id="title"
          name="title"
          type="text"
          placeholder="Wireless Headphones"
          onChange={(e) => setInputVal("title", e.target.value)}
          required
        />
      </Field>

      {/*   <Field
        label="Slug"
        htmlFor="slug"
        hint="Автоматически формируется из названия"
      >
        <Input
          id="slug"
          name="slug"
          type="text"
          placeholder="wireless-headphones"
        />
      </Field> */}

      <Field label="Description" htmlFor="desc">
        <Textarea
          id="desc"
          name="description"
          rows={4}
          placeholder="These headphones are from Thailand..."
          onChange={(e) => setInputVal("description", e.target.value)}
          required
        />
      </Field>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Price" htmlFor="price">
          <Input
            id="price"
            name="price"
            type="number"
            min={0}
            step="0.01"
            placeholder="199.99"
            onChange={(e) => setInputVal("price", +e.target.value)}
            required
          />
        </Field>

        <Field
          label="Discount Price"
          htmlFor="discountPrice"
          hint="Not must have"
        >
          <Input
            id="discountPrice"
            name="discountPrice"
            type="number"
            min={0}
            step="0.01"
            placeholder="149.99"
            onChange={(e) => setInputVal("discountPrice", +e.target.value)}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field label="Category" htmlFor="category">
          <Select
            id="category"
            name="category"
            required
            defaultValue=""
            onChange={(e) => setInputVal("category", e.target.value)}
          >
            <option value="" disabled>
              Select category
            </option>
            <option value="electronics">Electronics</option>
            <option value="audio">Audio</option>
            <option value="accessories">Accessories</option>
          </Select>
        </Field>

        <Field label="Stock" htmlFor="stock">
          <Input
            id="stock"
            name="stock"
            type="number"
            min={0}
            step={1}
            placeholder="50"
            onChange={(e) => setInputVal("stock", +e.target.value)}
            required
          />
        </Field>
      </div>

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
          onChange={(e) =>
            setInputVal("images", Array.from(e.target.files ?? []))
          }
        />
      </Field>

      <Checkbox
        id="isAvailable"
        name="isAvailable"
        label="Available for sale"
        onChange={(e) => setInputVal("isAvailable", e.target.checked)}
        defaultChecked
      />

      <Button type="submit" size="lg" fullWidth>
        Create product
      </Button>
    </form>
  );
};

export default ProductForm;
