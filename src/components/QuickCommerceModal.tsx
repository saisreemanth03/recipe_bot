"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  X,
  ShoppingCart,
  ExternalLink,
  ShieldCheck,
  Copy,
  Check,
  Share2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Ingredient } from "@/data/recipes";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface QuickCommerceModalProps {
  isOpen: boolean;
  onClose: () => void;
  ingredients: Ingredient[];
  recipeTitle: string;
  checkedIngredients: Record<string, boolean>;
  multiplier: number;
}

type Provider = "blinkit" | "zepto" | "instamart";

const PROVIDERS: Record<
  Provider,
  {
    name: string;
    color: string;
    url: (q: string) => string;
  }
> = {
  blinkit: {
    name: "Blinkit",
    color: "bg-[#F7EC13] hover:bg-[#e0d610] text-[#1c1c1c] border-yellow-300",
    url: (q: string) => `https://blinkit.com/s/?q=${encodeURIComponent(q)}`,
  },
  zepto: {
    name: "Zepto",
    color: "bg-[#5c218a] hover:bg-[#4a1a6f] text-white border-purple-800",
    url: (q: string) => `https://www.zeptonow.com/search?query=${encodeURIComponent(q)}`,
  },
  instamart: {
    name: "Swiggy Instamart",
    color: "bg-[#FC8019] hover:bg-[#e06f10] text-white border-orange-500",
    url: (q: string) => `https://www.swiggy.com/instamart/search?query=${encodeURIComponent(q)}`,
  },
};

function isPantryStaple(name: string): boolean {
  const nameLower = name.toLowerCase();
  return (
    nameLower.includes("water") ||
    nameLower.includes("salt") ||
    nameLower.includes("oil for frying")
  );
}

export default function QuickCommerceModal({
  isOpen,
  onClose,
  ingredients,
  recipeTitle,
  checkedIngredients,
  multiplier,
}: QuickCommerceModalProps) {
  const [overrides, setOverrides] = useState<Record<string, boolean>>({});
  const [queueIndex, setQueueIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [preferredStore, setPreferredStore] = useLocalStorage<Provider>(
    "recipe_preferred_store",
    "blinkit"
  );

  const handleClose = useCallback(() => {
    setOverrides({});
    setQueueIndex(0);
    setCopied(false);
    onClose();
  }, [onClose]);

  const isItemSelected = useCallback(
    (ingName: string): boolean => {
      if (ingName in overrides) return overrides[ingName];
      if (checkedIngredients[ingName]) return false;
      return !isPantryStaple(ingName);
    },
    [overrides, checkedIngredients]
  );

  const toggleItem = (name: string) => {
    setOverrides((prev) => ({
      ...prev,
      [name]: !isItemSelected(name),
    }));
    setQueueIndex(0);
  };

  const formatQuantity = useCallback(
    (amount: number | null) => {
      if (amount === null) return "";
      const scaled = amount * multiplier;
      return scaled.toFixed(1).replace(/\.0$/, "");
    },
    [multiplier]
  );

  const selectedItems = useMemo(
    () => ingredients.filter((ing) => isItemSelected(ing.name)),
    [ingredients, isItemSelected]
  );

  const clampedQueueIndex =
    selectedItems.length > 0 ? Math.min(queueIndex, selectedItems.length - 1) : 0;
  const activeQueueItem = selectedItems[clampedQueueIndex];

  const handleShopQueueItem = (providerKey: Provider, ing: Ingredient) => {
    setPreferredStore(providerKey);
    const url = PROVIDERS[providerKey].url(ing.searchQuery || ing.name);
    window.open(url, "_blank", "noopener,noreferrer");
    if (clampedQueueIndex < selectedItems.length - 1) {
      setQueueIndex(clampedQueueIndex + 1);
    }
  };

  const handleSingleShop = (providerKey: Provider, query: string) => {
    setPreferredStore(providerKey);
    window.open(PROVIDERS[providerKey].url(query), "_blank", "noopener,noreferrer");
  };

  const buildFormattedGroceryText = () => {
    const lines = selectedItems.map((ing) => {
      const qty = ing.amount !== null ? ` — ${formatQuantity(ing.amount)} ${ing.unit}` : "";
      return `• ${ing.name}${qty}`;
    });
    return `Grocery List for ${recipeTitle} (${multiplier}x):\n${lines.join("\n")}`;
  };

  const handleCopyList = async () => {
    if (selectedItems.length === 0) return;
    try {
      await navigator.clipboard.writeText(buildFormattedGroceryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleShareWhatsApp = () => {
    if (selectedItems.length === 0) return;
    const text = buildFormattedGroceryText();
    window.open(
      `https://wa.me/?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, handleClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-commerce-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 flex flex-col max-h-[88vh]"
          >
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="quick-commerce-title" className="font-bold text-lg">
                    Shop Missing Ingredients
                  </h3>
                  <p className="text-xs text-white/80">
                    {recipeTitle} ({multiplier}x batch)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Guided Shopping Queue */}
              {activeQueueItem ? (
                <div className="rounded-2xl border border-orange-200 dark:border-orange-900/50 bg-gradient-to-br from-orange-50/70 to-rose-50/50 dark:from-neutral-800 dark:to-rose-950/20 p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="text-[11px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">
                      Guided Shopping Queue • Item {clampedQueueIndex + 1} of {selectedItems.length}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={clampedQueueIndex === 0}
                        onClick={() => setQueueIndex(Math.max(0, clampedQueueIndex - 1))}
                        className="p-1 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 disabled:opacity-40 cursor-pointer"
                        aria-label="Previous queue item"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={clampedQueueIndex >= selectedItems.length - 1}
                        onClick={() =>
                          setQueueIndex(Math.min(selectedItems.length - 1, clampedQueueIndex + 1))
                        }
                        className="p-1 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 disabled:opacity-40 cursor-pointer"
                        aria-label="Next queue item"
                      >
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setQueueIndex(0)}
                        className="p-1 rounded-lg bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 cursor-pointer"
                        title="Restart queue"
                        aria-label="Restart queue"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-base font-extrabold text-neutral-900 dark:text-neutral-100">
                        {activeQueueItem.name}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400">
                        Search term: <strong>{activeQueueItem.searchQuery || activeQueueItem.name}</strong>
                        {activeQueueItem.amount !== null && (
                          <> ({formatQuantity(activeQueueItem.amount)} {activeQueueItem.unit})</>
                        )}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      {(["blinkit", "zepto", "instamart"] as const).map((storeKey) => {
                        const isPref = preferredStore === storeKey;
                        return (
                          <button
                            key={storeKey}
                            type="button"
                            onClick={() => handleShopQueueItem(storeKey, activeQueueItem)}
                            className={`inline-flex items-center space-x-1 px-3 py-2 rounded-xl text-xs font-bold border shadow-xs transition cursor-pointer ${
                              PROVIDERS[storeKey].color
                            } ${isPref ? "ring-2 ring-offset-1 ring-rose-500" : ""}`}
                          >
                            <span>{PROVIDERS[storeKey].name}</span>
                            <ExternalLink className="h-3 w-3" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-neutral-200 dark:border-neutral-800 p-4 text-center text-xs text-neutral-500">
                  All ingredients are checked off or excluded. Select items below to shop.
                </div>
              )}

              <div className="border border-neutral-100 dark:border-neutral-800 rounded-xl overflow-hidden bg-neutral-50/30 dark:bg-neutral-900/30 divide-y divide-neutral-100 dark:divide-neutral-800">
                {ingredients.map((ing) => {
                  const isChecked = isItemSelected(ing.name);
                  const shopTerm = ing.searchQuery || ing.name;
                  return (
                    <div
                      key={ing.name}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 transition-colors ${
                        isChecked
                          ? "bg-rose-50/5 dark:bg-rose-950/5"
                          : "opacity-60 bg-white dark:bg-neutral-900"
                      }`}
                    >
                      <label className="flex items-center space-x-3 cursor-pointer select-none mb-2.5 sm:mb-0">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleItem(ing.name)}
                          className="h-4.5 w-4.5 rounded border-neutral-300 dark:border-neutral-700 text-rose-500 focus:ring-rose-500 focus:ring-offset-0 cursor-pointer"
                        />
                        <div className="text-sm">
                          <span
                            className={`font-semibold ${
                              isChecked
                                ? "text-neutral-800 dark:text-neutral-200"
                                : "text-neutral-400 line-through"
                            }`}
                          >
                            {ing.name}
                          </span>
                          {ing.amount !== null && (
                            <span className="text-xs text-neutral-400 dark:text-neutral-500 ml-1.5 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full font-mono">
                              {formatQuantity(ing.amount)} {ing.unit}
                            </span>
                          )}
                        </div>
                      </label>

                      {isChecked && (
                        <div className="flex items-center space-x-1 pl-7 sm:pl-0">
                          <span className="text-[10px] text-neutral-400 dark:text-neutral-500 mr-1.5 uppercase font-bold tracking-wider">
                            Open:
                          </span>
                          <button
                            type="button"
                            onClick={() => handleSingleShop("blinkit", shopTerm)}
                            className="text-[11px] font-bold bg-[#F7EC13] hover:bg-[#e0d610] text-[#1c1c1c] px-2 py-1 rounded transition-colors cursor-pointer"
                          >
                            Blinkit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSingleShop("zepto", shopTerm)}
                            className="text-[11px] font-bold bg-[#5c218a] hover:bg-[#4a1a6f] text-white px-2 py-1 rounded transition-colors cursor-pointer"
                          >
                            Zepto
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSingleShop("instamart", shopTerm)}
                            className="text-[11px] font-bold bg-[#FC8019] hover:bg-[#e06f10] text-white px-2 py-1 rounded transition-colors cursor-pointer"
                          >
                            Swiggy
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-neutral-50 dark:bg-neutral-900/60 p-4 sm:p-5 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  <strong className="text-neutral-800 dark:text-neutral-200">{selectedItems.length}</strong> of{" "}
                  {ingredients.length} items queued • Preferred:{" "}
                  <strong className="text-neutral-800 dark:text-neutral-200">
                    {PROVIDERS[preferredStore].name}
                  </strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={selectedItems.length === 0}
                  onClick={handleCopyList}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 disabled:opacity-50 cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied!" : "Copy Scaled Grocery List"}</span>
                </button>
                <button
                  type="button"
                  disabled={selectedItems.length === 0}
                  onClick={handleShareWhatsApp}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold bg-[#25D366] hover:bg-[#1ebe5d] text-white shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  <Share2 className="h-3.5 w-3.5" />
                  <span>Share on WhatsApp</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
