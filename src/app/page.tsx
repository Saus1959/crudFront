"use client";
import ProductsContainer from "@/components/ProductsContainer/index";
import ProductForm from "@/components/productForm";
import { IProducts } from "@/types/products";
import axios from "axios";
import { useEffect, useState } from "react";

const Home = () => {
  const [products, setProducts] = useState<IProducts[]>([]);

  useEffect(() => {
    axios
      .get("http://localhost:5050/api/products")
      .then((res) => {
        console.log(res);
        setProducts(res.data.products);
      })
      .catch((err) => {
        console.log(err.message);
      });
  }, []);

  const renderNewProduct = (product: IProducts) => {
    setProducts([product, ...products]);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-center text-3xl font-bold tracking-tight">
            FullStack Crud
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          <section className="lg:col-span-1">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 id="create-post-title" className="mb-4 text-xl font-semibold">
                Create a product
              </h2>
              <div id="post-form-container">
                <ProductForm onCreated={renderNewProduct} />
              </div>
            </div>
          </section>

          {/* Список товаров */}
          <section aria-labelledby="products-title" className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 id="products-title" className="mb-4 text-xl font-semibold">
                Products:
              </h2>
              <ProductsContainer products={products} />
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default Home;
