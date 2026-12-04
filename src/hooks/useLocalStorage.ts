"use client";

import { useCallback, useEffect, useRef, useSyncExternalStore } from "react";

const STORAGE_EVENT = "recipebot-storage-change";

function createStorageHook(getStorage: () => Storage | null) {
  return function useBrowserStorage<T>(
    key: string,
    initialValue: T
  ): [T, (value: T | ((val: T) => T)) => void] {
    const initialValueRef = useRef(initialValue);
    useEffect(() => {
      initialValueRef.current = initialValue;
    }, [initialValue]);

    const subscribe = useCallback(
      (onStoreChange: () => void) => {
        if (typeof window === "undefined") return () => {};
        const handleStorage = (e: Event) => {
          if (e instanceof StorageEvent && e.key !== null && e.key !== key) return;
          if (e instanceof CustomEvent && e.detail?.key !== key) return;
          onStoreChange();
        };
        window.addEventListener("storage", handleStorage);
        window.addEventListener(STORAGE_EVENT, handleStorage);
        return () => {
          window.removeEventListener("storage", handleStorage);
          window.removeEventListener(STORAGE_EVENT, handleStorage);
        };
      },
      [key]
    );

    const getSnapshot = useCallback((): string | null => {
      try {
        const storage = getStorage();
        return storage ? storage.getItem(key) : null;
      } catch {
        return null;
      }
    }, [key]);

    const getServerSnapshot = useCallback((): string | null => null, []);

    const rawValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

    let parsedValue: T = initialValue;
    if (rawValue !== null) {
      try {
        parsedValue = JSON.parse(rawValue) as T;
      } catch {
        parsedValue = initialValue;
      }
    }

    const setValue = useCallback(
      (value: T | ((val: T) => T)) => {
        try {
          const storage = getStorage();
          if (!storage) return;
          const currentRaw = storage.getItem(key);
          let current: T = initialValueRef.current;
          if (currentRaw !== null) {
            try {
              current = JSON.parse(currentRaw) as T;
            } catch {
              current = initialValueRef.current;
            }
          }
          const nextValue = value instanceof Function ? value(current) : value;
          storage.setItem(key, JSON.stringify(nextValue));
          window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
        } catch (error) {
          console.warn(`Error setting storage key "${key}":`, error);
        }
      },
      [key]
    );

    return [parsedValue, setValue];
  };
}

export const useLocalStorage = createStorageHook(() =>
  typeof window !== "undefined" ? window.localStorage : null
);

export const useSessionStorage = createStorageHook(() =>
  typeof window !== "undefined" ? window.sessionStorage : null
);
