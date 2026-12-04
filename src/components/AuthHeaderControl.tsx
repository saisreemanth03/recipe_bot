"use client";

import React from "react";
import Link from "next/link";
import { LogIn, LogOut, User } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function AuthHeaderControl() {
  const { user, isClient, logout } = useAuth();

  if (!isClient) {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href="/login"
          className="px-3 py-1.5 rounded-xl text-xs font-bold border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:border-rose-400 hover:text-rose-500 transition"
        >
          Log In
        </Link>
      </div>
    );
  }

  if (user) {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200/70 dark:border-rose-900/50 text-xs font-bold text-rose-600 dark:text-rose-300">
          <User className="w-3.5 h-3.5 shrink-0" />
          <span className="max-w-[110px] truncate">{user.name}</span>
        </div>
        <button
          type="button"
          onClick={logout}
          title="Log out"
          className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-rose-500 transition cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Log Out</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 shrink-0">
      <Link
        href="/login"
        className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200 hover:border-rose-400 hover:text-rose-500 transition"
      >
        <LogIn className="w-3.5 h-3.5" />
        <span>Log In</span>
      </Link>
      <Link
        href="/signup"
        className="px-3 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-rose-500 to-orange-500 text-white hover:opacity-95 shadow-2xs transition"
      >
        Sign Up
      </Link>
    </div>
  );
}
