"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import Field from "../ui/Field";
import { Button } from "../ui/baseButton";
import { Checkbox, Input } from "../ui/Controls";
import { API, errorText } from "@/lib/products";

export default function SignUpForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (data.get("password") !== data.get("confirmPassword")) {
      return setError("Passwords don’t match");
    }
    setLoading(true);
    setError("");
    try {
      await axios.post(`${API}/api/auth/register`, {
        username: data.get("username"),
        password: data.get("password"),
      });
      router.replace("/login");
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
          Create an account
        </h1>
        <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
          Set up your profile to start managing products and inventory.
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
            minLength={2}
            maxLength={80}
            required
          />
        </Field>

        <Field label="Password" htmlFor="password" hint="At least 8 characters">
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            minLength={8}
            required
          />
        </Field>

        <Field label="Confirm password" htmlFor="confirmPassword">
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            minLength={8}
            required
          />
        </Field>

        <div className="pt-1">
          <Checkbox
            id="terms"
            name="terms"
            label="I agree to the terms and privacy policy"
            required
          />
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:border dark:border-red-900/60 dark:bg-red-950/60 dark:text-red-300">
            {error}
          </p>
        )}

        <div className="pt-2">
          <Button type="submit" size="lg" fullWidth disabled={loading}>
            {loading ? "Creating…" : "Create account"}
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-sm text-slate-600 dark:text-slate-400">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-blue-700 hover:underline dark:text-blue-400"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}
