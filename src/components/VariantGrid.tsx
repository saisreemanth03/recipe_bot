"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, ChefHat } from "lucide-react";
import { motion } from "framer-motion";
import { Recipe } from "@/data/recipes";
import { getRegionalProfile } from "@/data/regionalProfiles";
import { getLocalizedRecipeTitle } from "@/lib/localizeRecipe";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import RecipeImage from "@/components/RecipeImage";

const DEFAULT_LOCATION = { city: "Hyderabad", locality: "Hitech City" };

interface VariantGridProps {
  variants: Recipe[];
  title?: string;
  currentRecipeId?: string;
  regionId?: string;
}

const VARIANT_HIGHLIGHTS: Record<string, string> = {
  "bangalore-rava-idli": "Steamed rava cakes with ghee tempering, served with spicy veg Sagu",
  "idli-sambar-delight": "Cloud-soft fermented rice-urad idlis dipped in hotel-style drumstick sambar",
  "crispy-ghee-podi-idli": "Tawa ghee-roasted bite-sized idlis crusted with spicy gunpowder",
  "mysore-masala-dosa": "Crispy golden crepe with fiery red garlic kempu chutney and potato palya",
  "classic-masala-dosa": "Crispy fermented crepe, potato palya filling, coconut chutney",
  "classic-rava-upma": "Fluffy ghee-roasted semolina with mustard, cashews and lemon",
  "hyderabadi-dum-biryani": "Slow dum cooked, layered saffron basmati rice, rich spiced chicken gravy",
  "andhra-fry-piece-biryani": "Fiery spiced fried chicken pieces topped on aromatic ghee rice",
  "gutti-vankaya-kura": "Small brinjals stuffed with roasted peanut, sesame and coconut paste",
  "bendakaya-pulusu-okra": "Tender okra pieces simmered in tangy tamarind and jaggery broth",
  "andhra-tomato-pappu": "Creamy toor dal and juicy tomatoes with sizzling desi ghee popu",
  "mumbai-pav-bhaji": "Spiced butter-mashed mixed veggies on iron tawa with hot butter pav",
  "delhi-chole-bhature": "Dark slow-cooked tea-infused chickpeas with balloon-puffed crispy bhature",
  "butter-chicken": "Rich tandoori grilled chicken in velvety sweet-spiced tomato-butter cream gravy",
  "paneer-butter-masala": "Fresh malai paneer cubes in creamy, sweet cashew-tomato gravy",
  "south-indian-filter-coffee": "Strong dark chicory-coffee decoction frothed with whole milk in brass dabara"
};

export default function VariantGrid({ variants, title = "Explore Variants", currentRecipeId, regionId }: VariantGridProps) {
  const [userLocation] = useLocalStorage("recipe_user_location", DEFAULT_LOCATION);
  const resolvedRegionId =
    regionId ??
    getRegionalProfile(
      userLocation?.city || DEFAULT_LOCATION.city,
      userLocation?.locality || DEFAULT_LOCATION.locality
    ).id;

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
          const displayTitle = getLocalizedRecipeTitle(v, resolvedRegionId);
          const highlight = VARIANT_HIGHLIGHTS[v.id] || v.description || `${v.cuisine} authentic specialty`;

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
                <RecipeImage
                  src={v.heroImage}
                  alt={displayTitle}
                  sizes="(max-width: 640px) 100vw, 96px"
                  className="object-cover"
                  compact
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
                    {displayTitle}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1.5 leading-relaxed line-clamp-2 italic">
                    &ldquo;{highlight}&rdquo;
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
