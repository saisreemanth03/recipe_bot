"use client";

import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChefHat, Mail, Lock, User, ArrowLeft, ArrowRight, PlayCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

function LoginFormContent({ defaultMode = "login" }: { defaultMode?: "login" | "signup" }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, login, signup, logout } = useAuth();

  const paramMode = searchParams.get("mode") === "signup" ? "signup" : defaultMode;
  const redirectTarget = searchParams.get("next") || "/";
  const reason = searchParams.get("reason");

  const [mode, setMode] = useState<"login" | "signup">(paramMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsSubmitting(true);

    const res =
      mode === "signup"
        ? await signup(name, email, password)
        : await login(email, password);

    setIsSubmitting(false);
    if (!res.ok) {
      setError(res.error || "Authentication failed.");
      return;
    }

    router.push(redirectTarget.startsWith("/") ? redirectTarget : "/");
  };

  if (user) {
    return (
      <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 shadow-xl p-8 w-full max-w-md text-center space-y-5">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 flex items-center justify-center">
          <ChefHat className="w-7 h-7" />
        </div>
        <div>
          <h1 className="text-2xl font-black text-neutral-900 dark:text-neutral-100">
            Signed in as {user.name}
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">{user.email}</p>
        </div>
        <p className="text-xs text-neutral-500 dark:text-neutral-400">
          You have full access to Pan-India recipes, YouTube video guides, and personalized kitchen tools.
        </p>
        <div className="flex flex-col gap-2.5">
          <Link
            href={redirectTarget.startsWith("/") ? redirectTarget : "/"}
            className="w-full py-3 bg-gradient-to-r from-rose-500 to-orange-500 text-white text-sm font-bold rounded-xl shadow-sm hover:opacity-95 transition"
          >
            Back to Recipes
          </Link>
          <button
            type="button"
            onClick={logout}
            className="w-full py-2.5 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 text-xs font-bold rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800 transition cursor-pointer"
          >
            Log Out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 shadow-xl overflow-hidden w-full max-w-md">
      <div className="h-2 bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500" />
      <div className="p-7 sm:p-8">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0">
            {reason ? <PlayCircle className="w-6 h-6" /> : <ChefHat className="w-6 h-6" />}
          </div>
          <div>
            <h1 className="text-2xl font-black text-neutral-900 dark:text-neutral-100">
              {mode === "login" ? "Welcome Back" : "Join RecipeBot"}
            </h1>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {reason || "Log in or sign up to watch YouTube recipe guides and save preferences."}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5 p-1 bg-neutral-100 dark:bg-neutral-800 rounded-xl mb-6">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === "login"
                ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs"
                : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800"
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setError("");
            }}
            className={`py-2 rounded-lg text-xs font-bold transition cursor-pointer ${
              mode === "signup"
                ? "bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-xs"
                : "text-neutral-500 dark:text-neutral-400 hover:text-neutral-800"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === "signup" && (
            <div className="relative">
              <User className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
              />
            </div>
          )}

          <div className="relative">
            <Mail className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (min 6 characters)"
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-sm text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            />
          </div>

          {error && (
            <p className="text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-rose-500 to-orange-500 hover:opacity-95 text-white text-sm font-bold rounded-xl shadow-sm transition cursor-pointer disabled:opacity-60"
          >
            <span>
              {isSubmitting
                ? "Please wait..."
                : mode === "login"
                ? "Log In"
                : "Create Account"}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AuthPageView({ defaultMode = "login" }: { defaultMode?: "login" | "signup" }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50/60 via-[#FCFCFC] to-orange-50/50 dark:from-neutral-950 dark:via-neutral-950 dark:to-neutral-900 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md mb-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-neutral-600 hover:text-rose-500 dark:text-neutral-300 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to RecipeBot (Browse Openly)</span>
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 shadow-xl p-8 w-full max-w-md text-center text-sm text-neutral-500">
            Loading...
          </div>
        }
      >
        <LoginFormContent defaultMode={defaultMode} />
      </Suspense>
    </div>
  );
}
