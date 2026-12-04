"use client";

import { useCallback, useSyncExternalStore } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

const emptySubscribe = () => () => {};

/**
 * Returns true on the client after hydration and false during SSR.
 */
export function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

async function hashPassword(password: string): Promise<string> {
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    const data = new TextEncoder().encode(password);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }
  // Fallback deterministic encoding when subtle crypto is unavailable in insecure contexts
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) - hash + password.charCodeAt(i);
    hash |= 0;
  }
  return `fb_${Math.abs(hash).toString(16)}`;
}

const EMPTY_ACCOUNTS: StoredAccount[] = [];

export function useAuth() {
  const isClient = useIsClient();
  const [user, setUser] = useLocalStorage<AuthUser | null>("recipe_auth_user", null);
  const [accounts, setAccounts] = useLocalStorage<StoredAccount[]>(
    "recipe_auth_accounts",
    EMPTY_ACCOUNTS
  );

  const signup = useCallback(
    async (
      name: string,
      email: string,
      password: string
    ): Promise<{ ok: boolean; error?: string }> => {
      const cleanName = name.trim();
      const cleanEmail = email.trim().toLowerCase();

      if (cleanName.length < 2) {
        return { ok: false, error: "Please enter your full name (at least 2 characters)." };
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      if (password.length < 6) {
        return { ok: false, error: "Password must be at least 6 characters long." };
      }

      const existing = accounts.find((acc) => acc.email === cleanEmail);
      if (existing) {
        return {
          ok: false,
          error: "An account with this email already exists. Please log in instead.",
        };
      }

      const passwordHash = await hashPassword(password);
      const newAccount: StoredAccount = {
        id: `usr_${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        passwordHash,
        createdAt: new Date().toISOString(),
      };

      setAccounts((prev) => [...prev, newAccount]);
      setUser({ id: newAccount.id, name: newAccount.name, email: newAccount.email });
      return { ok: true };
    },
    [accounts, setAccounts, setUser]
  );

  const login = useCallback(
    async (
      email: string,
      password: string
    ): Promise<{ ok: boolean; error?: string }> => {
      const cleanEmail = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        return { ok: false, error: "Please enter a valid email address." };
      }
      if (!password) {
        return { ok: false, error: "Please enter your password." };
      }

      const account = accounts.find((acc) => acc.email === cleanEmail);
      if (!account) {
        return {
          ok: false,
          error: "No account found with this email. Please sign up first.",
        };
      }

      const passwordHash = await hashPassword(password);
      if (account.passwordHash !== passwordHash) {
        return { ok: false, error: "Incorrect password. Please try again." };
      }

      setUser({ id: account.id, name: account.name, email: account.email });
      return { ok: true };
    },
    [accounts, setUser]
  );

  const logout = useCallback(() => {
    setUser(null);
  }, [setUser]);

  return {
    user,
    isAuthenticated: Boolean(user),
    isClient,
    login,
    signup,
    logout,
  };
}
