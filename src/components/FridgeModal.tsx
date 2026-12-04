"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, Refrigerator, Plus, ArrowRight, Check, Sparkles } from "lucide-react";
import type { Recipe } from "@/data/recipes";

interface FridgeModalProps {
  isOpen: boolean;
  onClose: () => void;
  recipes: Recipe[];
}

const COMMON_FRIDGE_ITEMS = [
  "Onion",
  "Tomato",
  "Potato",
  "Garlic",
  "Ginger",
  "Green Chili",
  "Curry Leaves",
  "Paneer",
  "Chicken",
  "Eggs",
  "Toor Dal",
  "Basmati Rice",
  "Curd",
  "Butter",
  "Cheese",
  "Capsicum",
  "Carrot",
  "Coconut",
  "Tamarind",
  "Milk",
];

function ingredientMatchesPantry(ingName: string, searchQuery: string | undefined, selected: string[]): boolean {
  const haystack = `${ingName} ${searchQuery || ""}`.toLowerCase();
  return selected.some((item) => {
    const token = item.toLowerCase().trim();
    if (!token) return false;
    if (token === "onion") return haystack.includes("onion") || haystack.includes("shallot") || haystack.includes("kanda");
    if (token === "tomato") return haystack.includes("tomato");
    if (token === "potato") return haystack.includes("potato") || haystack.includes("aloo");
    if (token === "green chili") return haystack.includes("chili") || haystack.includes("chilli");
    if (token === "curd") return haystack.includes("curd") || haystack.includes("yogurt");
    if (token === "cheese") return haystack.includes("cheese") || haystack.includes("mozzarella");
    if (token === "capsicum") return haystack.includes("capsicum") || haystack.includes("pepper");
    return haystack.includes(token);
  });
}

export default function FridgeModal({ isOpen, onClose, recipes }: FridgeModalProps) {
  const [selectedItems, setSelectedItems] = useState<string[]>([
    "Onion",
    "Tomato",
    "Garlic",
  ]);
  const [customItem, setCustomItem] = useState("");

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleItem = (item: string) => {
    setSelectedItems((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleAddCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = customItem.trim();
    if (!clean) return;
    if (!selectedItems.some((i) => i.toLowerCase() === clean.toLowerCase())) {
      setSelectedItems((prev) => [...prev, clean]);
    }
    setCustomItem("");
  };

  const matchedRecipes = useMemo(() => {
    if (selectedItems.length === 0) return [];
    return recipes
      .map((recipe) => {
        const total = recipe.ingredients.length || 1;
        const matched = recipe.ingredients.filter((ing) =>
          ingredientMatchesPantry(ing.name, ing.searchQuery, selectedItems)
        ).length;
        const percent = Math.round((matched / total) * 100);
        const missingCount = Math.max(0, total - matched);
        return { recipe, matched, total, percent, missingCount };
      })
      .filter((entry) => entry.matched > 0)
      .sort((a, b) => b.percent - a.percent || a.missingCount - b.missingCount)
      .slice(0, 12);
  }, [recipes, selectedItems]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="fridge-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            className="relative z-10 w-full max-w-3xl bg-white dark:bg-neutral-900 rounded-3xl shadow-2xl border border-neutral-100 dark:border-neutral-800 overflow-hidden flex flex-col max-h-[88vh]"
          >
            <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-2xl bg-white/20 flex items-center justify-center">
                  <Refrigerator className="h-5 w-5" />
                </div>
                <div>
                  <h3 id="fridge-modal-title" className="font-bold text-lg">
                    What&apos;s in My Fridge?
                  </h3>
                  <p className="text-xs text-white/85">
                    Pick ingredients on hand to rank recipes you can cook right now
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close fridge matcher"
                className="p-2 rounded-full text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                    Select Ingredients ({selectedItems.length} selected)
                  </span>
                  {selectedItems.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedItems([])}
                      className="text-xs font-bold text-rose-500 hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {Array.from(new Set([...COMMON_FRIDGE_ITEMS, ...selectedItems])).map((item) => {
                    const active = selectedItems.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(item)}
                        className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition cursor-pointer ${
                          active
                            ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                            : "bg-neutral-50 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:border-emerald-400"
                        }`}
                      >
                        {active && <Check className="h-3 w-3 stroke-[3]" />}
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleAddCustom} className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={customItem}
                    onChange={(e) => setCustomItem(e.target.value)}
                    placeholder="Add custom ingredient (e.g. Gongura, Noodles, Okra)..."
                    className="flex-1 px-3.5 py-2 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-xs sm:text-sm text-neutral-800 dark:text-neutral-100 outline-none focus:border-emerald-500"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center space-x-1 px-4 py-2 rounded-xl bg-neutral-900 dark:bg-emerald-600 hover:opacity-90 text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add</span>
                  </button>
                </form>
              </div>

              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-neutral-800 dark:text-neutral-100 flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-emerald-500" />
                  Best Matches ({matchedRecipes.length})
                </h4>

                {matchedRecipes.length === 0 ? (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 py-6 text-center border border-dashed border-neutral-200 dark:border-neutral-800 rounded-2xl">
                    Select at least 1 ingredient above to discover matching recipes.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchedRecipes.map(({ recipe, percent, missingCount }) => (
                      <Link
                        key={recipe.id}
                        href={`/recipe/${recipe.id}`}
                        onClick={onClose}
                        className="flex items-center gap-3 p-3 rounded-2xl border border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/40 hover:border-emerald-400 dark:hover:border-emerald-700 transition group"
                      >
                        <div className="relative h-16 w-16 rounded-xl overflow-hidden shrink-0">
                          <Image
                            src={recipe.heroImage}
                            alt={recipe.title}
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1.5 flex-wrap mb-1">
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
                              {percent}% Match
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300">
                              {missingCount === 0
                                ? "All items ready!"
                                : `Missing ${missingCount} ${missingCount === 1 ? "item" : "items"}`}
                            </span>
                          </div>
                          <h5 className="text-xs sm:text-sm font-bold text-neutral-800 dark:text-neutral-100 truncate group-hover:text-emerald-600">
                            {recipe.title}
                          </h5>
                        </div>
                        <ArrowRight className="h-4 w-4 text-neutral-400 group-hover:text-emerald-500 shrink-0" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
