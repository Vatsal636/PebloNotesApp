"use client";

import { useState } from "react";
import { registerUser } from "@/actions/auth";
import { useRouter } from "next/navigation";
import Link from "next/link";

export function RegisterForm() {
  const [error, setError] = useState<string | null>(null);
  const [isPending, setIsPending] = useState(false);
  const router = useRouter();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsPending(true);

    const formData = new FormData(event.currentTarget);
    const result = await registerUser(null, formData);

    if (result?.error) {
      setError(result.error);
      setIsPending(false);
    } else if (result?.success) {
      router.push("/login");
    }
  }

  return (
    <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl shadow-xl transition-all">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight">Create an account</h1>
        <p className="text-slate-500 dark:text-slate-400">Enter your information to get started</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium leading-none text-slate-700 dark:text-slate-300" htmlFor="name">
            Name
          </label>
          <input
            className="flex h-11 w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            id="name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            disabled={isPending}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium leading-none text-slate-700 dark:text-slate-300" htmlFor="email">
            Email
          </label>
          <input
            className="flex h-11 w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            disabled={isPending}
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium leading-none text-slate-700 dark:text-slate-300" htmlFor="password">
            Password
          </label>
          <input
            className="flex h-11 w-full rounded-lg border border-gray-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm text-slate-900 dark:text-slate-100 placeholder:text-gray-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
            id="password"
            name="password"
            type="password"
            required
            disabled={isPending}
            minLength={6}
          />
        </div>
        {error && (
          <div className="p-3 text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-md border border-red-100 dark:border-red-900/30">
            {error}
          </div>
        )}
        <button
          className="inline-flex items-center justify-center w-full h-11 px-4 py-2 text-sm font-semibold text-white transition-all bg-blue-600 dark:bg-blue-600 rounded-lg hover:bg-blue-700 dark:hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 dark:focus:ring-offset-slate-900 disabled:opacity-50 disabled:pointer-events-none shadow-md shadow-blue-500/20"
          type="submit"
          disabled={isPending}
        >
          {isPending ? "Creating account..." : "Sign up"}
        </button>
      </form>
      <div className="text-center text-sm text-slate-500 dark:text-slate-400">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline">
          Sign in
        </Link>
      </div>
    </div>
  );
}
