"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Field from "../ui/Field";
import { Button } from "../ui/baseButton";
import { Checkbox, Input } from "../ui/Controls";
import { saveAuth } from "@/lib/auth";
import { API, errorText } from "@/lib/products";

export default function LoginForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`${API}/api/auth/login`, {
        username: data.get("username"),
        password: data.get("password"),
      });
      saveAuth(res.data.token, res.data.user);
      router.replace("/main");
    } catch (err) {
      setError(errorText(err));
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-up w-full max-w-md rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl shadow-slate-900/5 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/40 sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
          Kenny&apos;s Stockroom
        </p>
        <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
          Sign in
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Enter your credentials to manage the product catalog.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-4">
        <Field label="Username" htmlFor="username">
          <Input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            placeholder="alex"
            required
          />
        </Field>

        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              Password
            </label>
            <Link
              href="#"
              className="text-xs font-medium text-blue-700 hover:underline dark:text-blue-400"
            >
              Forgot password?
            </Link>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            required
          />
        </div>

        <div className="pt-1">
          <Checkbox id="remember" name="remember" label="Remember me" />
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:border dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-300">
            {error}
          </p>
        )}

        <div className="pt-2">
          <Button type="submit" size="lg" fullWidth disabled={loading}>
            {loading ? "Signing in…" : "Sign in"}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Don&apos;t have an account?{" "}
        <Link
          href="/signup"
          className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
        >
          Request access
        </Link>
      </p>
    </div>
  );
}
