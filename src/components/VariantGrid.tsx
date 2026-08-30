"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ChefHat } from "lucide-react";
import { motion } from "framer-motion";
import { Recipe } from "@/data/recipes";

interface VariantGridProps {
  variants: Recipe[];
  title?: string;
  currentRecipeId?: string;
}

// Key highlights representing what makes each variant unique!
const VARIANT_HIGHLIGHTS: Record<string, string> = {
  "hyderabadi-dum-biryani": "Slow dum cooked, layered saffron rice, rich spicy gravy",
  "andhra-fry-piece-biryani": "Fiery spiced fried chicken pieces topped on ghee rice",
  "kolkata-chicken-biryani": "Subtle spices, rose water aroma, featuring boiled potato & egg",
  "veg-dum-biryani": "Layered garden-fresh vegetables, paneer cubes, and fresh herbs",
  "classic-masala-dosa": "Crispy fermented crepe, potato palya filling, garlic chutney spread",
  "butter-chicken": "Rich tandoori grilled chicken, velvety sweet-spiced cream gravy",
  "paneer-butter-masala": "Fresh paneer chunks in a creamy, sweet cashew-tomato gravy",
  "paneer-tikka-kathi-roll": "Smoked paneer tikka, spicy green chutney wrapped in flaky paratha",
  "egg-fried-rice": "High-heat stir fry, scrambled egg ribbons, toasted sesame aroma",
  "tomato-garlic-pasta": "Blistered cherry tomatoes, olive oil base, fresh shredded basil",
  "gajar-ka-halwa": "Carrot halwa reduced in whole milk, topped with roasted cashews"
};

export default function VariantGrid({ variants, title = "Explore Variants", currentRecipeId }: VariantGridProps) {
  // Filter out current recipe if desired, but we can also display it with an "Active" badge
  if (variants.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-neutral-50 to-orange-50/20 dark:from-neutral-900 dark:to-orange-950/5 rounded-3xl p-6 border border-orange-100/50 dark:border-neutral-800">
      <div className="flex items-center space-x-2 mb-5">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-950/50 text-orange-500">
          <ChefHat className="h-4.5 w-4.5 animate-pulse" />
        </div>
        <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {variants.map((v) => {
          const isCurrent = v.id === currentRecipeId;
          const highlight = VARIANT_HIGHLIGHTS[v.id] || "AI-generated custom recipe cooking variant";

          return (
            <motion.div
              key={v.id}
              whileHover={isCurrent ? {} : { scale: 1.01, y: -2 }}
              className={`relative flex flex-col sm:flex-row items-stretch rounded-2xl border overflow-hidden p-4 gap-4 transition-all ${
                isCurrent
                  ? "border-orange-500 bg-white dark:bg-neutral-800 ring-2 ring-orange-500/10 shadow-sm"
                  : "border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900/50 hover:bg-white dark:hover:bg-neutral-900 shadow-sm hover:shadow-md"
              }`}
            >
              {/* Variant Image */}
              <div className="w-full sm:w-24 h-24 rounded-xl overflow-hidden shrink-0 relative">
                <img
                  src={v.heroImage}
                  alt={v.title}
                  className="w-full h-full object-cover"
                />
                {isCurrent && (
                  <span className="absolute inset-0 bg-black/40 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">
                    Viewing
                  </span>
                )}
              </div>

              {/* Variant Details */}
              <div className="flex flex-col justify-between flex-1">
                <div>
                  <div className="flex items-center space-x-2 flex-wrap">
                    <span className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                      {v.cuisine.split("/")[0].trim()}
                    </span>
                    {isCurrent && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold bg-orange-500 text-white uppercase tracking-wide">
                        Active Recipe
                      </span>
                    )}
                  </div>

                  <h4 className="text-sm font-bold text-neutral-800 dark:text-neutral-200 mt-1">
                    {v.title}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5 leading-relaxed line-clamp-2 italic">
                    "{highlight}"
                  </p>
                </div>

                {!isCurrent ? (
                  <Link
                    href={`/recipe/${v.id}`}
                    className="flex items-center space-x-1 text-xs font-bold text-rose-500 hover:text-rose-600 mt-3 group/link"
                  >
                    <span>Switch Recipe</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-0.5 transition-transform" />
                  </Link>
                ) : (
                  <span className="flex items-center space-x-1 text-xs font-bold text-emerald-500 mt-3">
                    <Sparkles className="h-3.5 w-3.5 animate-spin-slow" />
                    <span>Selected</span>
                  </span>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
