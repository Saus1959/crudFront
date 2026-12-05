"use client";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import axios from "axios";
import { IProducts } from "../types/products";

const ProductsContainer = () => {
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

  return (
    <div className="grid grid-cols-4 gap-5 py-10 ">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} />
      ))}
    </div>
  );
};

export default ProductsContainer;
