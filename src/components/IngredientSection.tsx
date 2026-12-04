"use client";

import React, { useState } from "react";
import { Check, ShoppingCart, ShoppingBag, ExternalLink } from "lucide-react";
import { Ingredient } from "@/data/recipes";
import { useSessionStorage } from "@/hooks/useLocalStorage";
import QuickCommerceModal from "./QuickCommerceModal";

interface IngredientSectionProps {
  recipeId: string;
  recipeTitle: string;
  ingredients: Ingredient[];
  baseServings: number;
}

export default function IngredientSection({
  recipeId,
  recipeTitle,
  ingredients,
  baseServings,
}: IngredientSectionProps) {
  const [multiplier, setMultiplier] = useState<1 | 2 | 4>(1);
  const [checkedIngredients, setCheckedIngredients] = useSessionStorage<Record<string, boolean>>(
    `recipe_ingredients_${recipeId}`,
    {}
  );
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);

  const handleToggleCheck = (name: string) => {
    setCheckedIngredients((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const formatQuantity = (amount: number | null) => {
    if (amount === null) return "";
    const scaled = amount * multiplier;
    return scaled.toFixed(1).replace(/\.0$/, "");
  };

  const handleSingleShop = (provider: "blinkit" | "zepto" | "instamart", query: string) => {
    let url = "";
    if (provider === "blinkit") {
      url = `https://blinkit.com/s/?q=${encodeURIComponent(query)}`;
    } else if (provider === "zepto") {
      url = `https://www.zeptonow.com/search?query=${encodeURIComponent(query)}`;
    } else if (provider === "instamart") {
      url = `https://www.swiggy.com/instamart/search?query=${encodeURIComponent(query)}`;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-neutral-100 dark:border-neutral-800 pb-5 mb-5 gap-4">
        <div>
          <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 flex items-center">
            <ShoppingBag className="h-5 w-5 mr-2 text-rose-500" />
            Ingredients Checklist
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
            Check off what you have at home. Scaled for{" "}
            <span className="font-bold text-rose-500">{baseServings * multiplier} servings</span>
          </p>
        </div>

        <div className="flex items-center space-x-1.5 bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl w-fit">
          {([1, 2, 4] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMultiplier(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                multiplier === m
                  ? "bg-white dark:bg-neutral-700 text-rose-600 dark:text-rose-400 shadow-sm"
                  : "text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
              }`}
            >
              {m}x
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {ingredients.map((ing) => {
          const isChecked = !!checkedIngredients[ing.name];
          const shopTerm = ing.searchQuery || ing.name;
          return (
            <div
              key={ing.name}
              className={`flex items-center justify-between p-3 rounded-xl border transition-all duration-200 group ${
                isChecked
                  ? "border-emerald-100 bg-emerald-50/20 dark:border-emerald-950/20 dark:bg-emerald-950/5"
                  : "border-neutral-100 dark:border-neutral-800 hover:bg-neutral-50/50 dark:hover:bg-neutral-800/30"
              }`}
            >
              <label className="flex items-center space-x-3 cursor-pointer select-none flex-1">
                <div className="relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleCheck(ing.name)}
                    className="sr-only"
                  />
                  <div
                    className={`h-5 w-5 rounded-md border flex items-center justify-center transition-all ${
                      isChecked
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 group-hover:border-rose-400"
                    }`}
                  >
                    {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-baseline">
                  <span
                    className={`text-sm font-semibold transition-all ${
                      isChecked
                        ? "text-neutral-400 line-through decoration-neutral-300 dark:decoration-neutral-700"
                        : "text-neutral-700 dark:text-neutral-200"
                    }`}
                  >
                    {ing.name}
                  </span>
                  {ing.amount !== null && (
                    <span
                      className={`text-xs font-mono font-bold ml-1 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full ${
                        isChecked
                          ? "text-neutral-400/70"
                          : "text-rose-500 dark:text-rose-400"
                      }`}
                    >
                      {formatQuantity(ing.amount)} {ing.unit}
                    </span>
                  )}
                </div>
              </label>

              <div className="flex items-center space-x-1 shrink-0 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity pl-2">
                <button
                  type="button"
                  onClick={() => handleSingleShop("blinkit", shopTerm)}
                  className="px-2 py-1 text-[10px] font-bold rounded bg-[#F7EC13] text-[#1c1c1c] hover:opacity-90 active:scale-95 transition-all shadow-sm"
                  title={`Buy ${shopTerm} on Blinkit`}
                >
                  Blinkit
                </button>
                <button
                  type="button"
                  onClick={() => handleSingleShop("zepto", shopTerm)}
                  className="px-2 py-1 text-[10px] font-bold rounded bg-[#5c218a] text-white hover:opacity-90 active:scale-95 transition-all shadow-sm"
                  title={`Buy ${shopTerm} on Zepto`}
                >
                  Zepto
                </button>
                <button
                  type="button"
                  onClick={() => handleSingleShop("instamart", shopTerm)}
                  className="px-2 py-1 text-[10px] font-bold rounded bg-[#FC8019] text-white hover:opacity-90 active:scale-95 transition-all shadow-sm"
                  title={`Buy ${shopTerm} on Swiggy Instamart`}
                >
                  Swiggy
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setIsShopModalOpen(true)}
        className="w-full flex items-center justify-center space-x-2 py-3.5 bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 active:scale-[0.99] text-white font-bold rounded-2xl shadow-md transition-all group"
      >
        <ShoppingCart className="h-5 w-5 group-hover:animate-bounce" />
        <span>Buy Missing Ingredients</span>
        <ExternalLink className="h-4 w-4 opacity-75" />
      </button>

      <QuickCommerceModal
        isOpen={isShopModalOpen}
        onClose={() => setIsShopModalOpen(false)}
        ingredients={ingredients}
        recipeTitle={recipeTitle}
        checkedIngredients={checkedIngredients}
        multiplier={multiplier}
      />
    </div>
  );
}
