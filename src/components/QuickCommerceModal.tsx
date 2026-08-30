"use client";

import React, { useState, useEffect } from "react";
import { X, ShoppingCart, Info, ExternalLink, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Ingredient } from "@/data/recipes";

interface QuickCommerceModalProps {
  isOpen: boolean;
  onClose: () => void;
  ingredients: Ingredient[];
  recipeTitle: string;
}

type Provider = "blinkit" | "zepto" | "instamart";

const PROVIDERS = {
  blinkit: {
    name: "Blinkit",
    color: "bg-[#F7EC13] hover:bg-[#e0d610] text-[#1c1c1c] border-yellow-300",
    logoColor: "text-amber-950 font-black",
    url: (q: string) => `https://blinkit.com/s/?q=${encodeURIComponent(q)}`
  },
  zepto: {
    name: "Zepto",
    color: "bg-[#5c218a] hover:bg-[#4a1a6f] text-white border-purple-800",
    logoColor: "text-purple-200 font-bold",
    url: (q: string) => `https://www.zeptonow.com/search?query=${encodeURIComponent(q)}`
  },
  instamart: {
    name: "Swiggy Instamart",
    color: "bg-[#FC8019] hover:bg-[#e06f10] text-white border-orange-500",
    logoColor: "text-orange-100 font-bold",
    url: (q: string) => `https://www.swiggy.com/instamart/search?query=${encodeURIComponent(q)}`
  }
};

export default function QuickCommerceModal({ isOpen, onClose, ingredients, recipeTitle }: QuickCommerceModalProps) {
  // Local state to keep track of missing ingredients (checked means "to buy")
  const [itemsToBuy, setItemsToBuy] = useState<Record<string, boolean>>({});
  const [popupWarning, setPopupWarning] = useState(false);

  // Initialize all ingredients as "to buy" (checked) except water and salt (which people always have!)
  useEffect(() => {
    if (isOpen) {
      const initial: Record<string, boolean> = {};
      ingredients.forEach((ing) => {
        const nameLower = ing.name.toLowerCase();
        const isCommon = nameLower.includes("water") || nameLower.includes("salt") || nameLower.includes("oil for frying");
        initial[ing.name] = !isCommon;
      });
      setItemsToBuy(initial);
      setPopupWarning(false);
    }
  }, [isOpen, ingredients]);

  const toggleItem = (name: string) => {
    setItemsToBuy((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const handleBulkShop = (providerKey: Provider) => {
    const selectedItems = Object.keys(itemsToBuy).filter((name) => itemsToBuy[name]);
    if (selectedItems.length === 0) return;

    // Show popup warning since opening multiple tabs will trigger the blocker
    if (selectedItems.length > 1) {
      setPopupWarning(true);
    }

    const provider = PROVIDERS[providerKey];
    // Open the first search in the current window or a new tab
    selectedItems.forEach((item, index) => {
      const url = provider.url(item);
      // Stagger window.open slightly to bypass some simple popup filters
      setTimeout(() => {
        window.open(url, `_blank_shop_${index}`, "noopener,noreferrer");
      }, index * 300);
    });
  };

  const handleSingleShop = (providerKey: Provider, itemName: string) => {
    const provider = PROVIDERS[providerKey];
    window.open(provider.url(itemName), "_blank", "noopener,noreferrer");
  };

  const selectedCount = Object.values(itemsToBuy).filter(Boolean).length;

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 flex flex-col max-h-[85vh]"
          >
            {/* Header branding */}
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-5 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20">
                  <ShoppingCart className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Shop Missing Ingredients</h3>
                  <p className="text-xs text-white/80">Ingredients for {recipeTitle}</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="rounded-full p-2 text-white/80 hover:bg-white/10 hover:text-white transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Content area - scrollable */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              <p className="text-sm text-neutral-500 dark:text-neutral-400">
                Uncheck the ingredients you already have at home. We will search for the rest on your favorite quick-commerce grocery app.
              </p>

              {/* Popup Warning */}
              {popupWarning && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl border border-amber-200 bg-amber-50 dark:border-amber-950/40 dark:bg-amber-950/20 p-3.5 flex items-start space-x-3"
                >
                  <Info className="h-5 w-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-amber-800 dark:text-amber-300">
                    <p className="font-bold">Browser Popups Blocked?</p>
                    <p className="mt-1">
                      Because you are searching multiple ingredients at once, your browser might block these tabs. Please <strong>enable popups</strong> or use the individual shopping buttons next to each ingredient below.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Ingredients Checklist */}
              <div className="border border-neutral-100 dark:border-neutral-800 rounded-xl overflow-hidden bg-neutral-50/30 dark:bg-neutral-900/30 divide-y divide-neutral-100 dark:divide-neutral-800">
                {ingredients.map((ing) => {
                  const isChecked = !!itemsToBuy[ing.name];
                  return (
                    <div
                      key={ing.name}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between p-3.5 transition-colors ${
                        isChecked
                          ? "bg-rose-50/5 dark:bg-rose-950/5"
                          : "opacity-60 bg-white dark:bg-neutral-900"
                      }`}
                    >
                      {/* Left: Checkbox and Name */}
                      <label className="flex items-center space-x-3 cursor-pointer select-none mb-2.5 sm:mb-0">
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleItem(ing.name)}
                          className="h-4.5 w-4.5 rounded border-neutral-300 dark:border-neutral-700 text-rose-500 focus:ring-rose-500 focus:ring-offset-0 cursor-pointer"
                        />
                        <div className="text-sm">
                          <span className={`font-semibold ${isChecked ? "text-neutral-800 dark:text-neutral-200" : "text-neutral-400 line-through"}`}>
                            {ing.name}
                          </span>
                          {ing.amount && (
                            <span className="text-xs text-neutral-400 dark:text-neutral-500 ml-1.5 bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-full font-mono">
                              {ing.amount} {ing.unit}
                            </span>
                          )}
                        </div>
                      </label>

                      {/* Right: Individual Search Shortcuts */}
                      {isChecked && (
                        <div className="flex items-center space-x-1 pl-7 sm:pl-0">
                          <span className="text-[10px] text-neutral-400 dark:text-neutral-500 mr-1.5 uppercase font-bold tracking-wider">Search:</span>
                          <button
                            onClick={() => handleSingleShop("blinkit", ing.name)}
                            className="text-[11px] font-bold bg-[#F7EC13] hover:bg-[#e0d610] text-[#1c1c1c] px-2 py-1 rounded transition-colors"
                            title="Search on Blinkit"
                          >
                            Blinkit
                          </button>
                          <button
                            onClick={() => handleSingleShop("zepto", ing.name)}
                            className="text-[11px] font-bold bg-[#5c218a] hover:bg-[#4a1a6f] text-white px-2 py-1 rounded transition-colors"
                            title="Search on Zepto"
                          >
                            Zepto
                          </button>
                          <button
                            onClick={() => handleSingleShop("instamart", ing.name)}
                            className="text-[11px] font-bold bg-[#FC8019] hover:bg-[#e06f10] text-white px-2 py-1 rounded transition-colors"
                            title="Search on Instamart"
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

            {/* Footer with Bulk Actions */}
            <div className="bg-neutral-50 dark:bg-neutral-900/60 p-5 border-t border-neutral-100 dark:border-neutral-800 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0" />
                <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Selected <span className="font-bold text-neutral-800 dark:text-neutral-200">{selectedCount}</span> of {ingredients.length} items to shop.
                </span>
              </div>

              {/* Provider CTAs */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  disabled={selectedCount === 0}
                  onClick={() => handleBulkShop("blinkit")}
                  className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all border disabled:opacity-50 disabled:cursor-not-allowed ${PROVIDERS.blinkit.color}`}
                >
                  <span>Bulk Buy on</span>
                  <span className={PROVIDERS.blinkit.logoColor}>Blinkit</span>
                  <ExternalLink className="h-3 w-3 ml-0.5" />
                </button>
                <button
                  disabled={selectedCount === 0}
                  onClick={() => handleBulkShop("zepto")}
                  className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all border disabled:opacity-50 disabled:cursor-not-allowed ${PROVIDERS.zepto.color}`}
                >
                  <span>Bulk Buy on</span>
                  <span className={PROVIDERS.zepto.logoColor}>Zepto</span>
                  <ExternalLink className="h-3 w-3 ml-0.5" />
                </button>
                <button
                  disabled={selectedCount === 0}
                  onClick={() => handleBulkShop("instamart")}
                  className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-xl text-xs font-bold shadow-sm transition-all border disabled:opacity-50 disabled:cursor-not-allowed ${PROVIDERS.instamart.color}`}
                >
                  <span>Bulk Buy on</span>
                  <span className={PROVIDERS.instamart.logoColor}>Swiggy</span>
                  <ExternalLink className="h-3 w-3 ml-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
