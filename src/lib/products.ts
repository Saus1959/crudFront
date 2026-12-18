import axios from "axios";
import { IProducts } from "@/types/products";
import "@/lib/auth";

export const API = "http://localhost:5050";
export const CATEGORIES = ["accessories", "audio", "electronics", "furniture", "monitors", "peripherals", "storage"];

export const imageUrl = (p?: string) => (!p ? "" : p.startsWith("http") ? p : API + p);
export const money = (n: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);
export const onSale = (p: IProducts) => p.discountPrice != null && p.discountPrice < p.price;
export const finalPrice = (p: IProducts) => (onSale(p) ? p.discountPrice! : p.price);
export const stockInfo = (p: IProducts) =>
  !p.isAvailable ? { label: "Unavailable", text: "text-slate-500 dark:text-slate-400", bar: "bg-slate-300 dark:bg-slate-600" }
  : p.stock === 0 ? { label: "Out of stock", text: "text-red-700 dark:text-red-400", bar: "bg-red-500" }
  : p.stock <= 10 ? { label: `Only ${p.stock} left`, text: "text-amber-700 dark:text-amber-400", bar: "bg-amber-500" }
  : { label: `${p.stock} in stock`, text: "text-green-700 dark:text-green-400", bar: "bg-green-600 dark:bg-green-500" };
export const errorText = (e: unknown) =>
  axios.isAxiosError(e)
    ? e.response?.data?.error ?? e.response?.data?.message ?? "Can’t reach the server. Check that the backend is running."
    : "Something went wrong. Try again.";
