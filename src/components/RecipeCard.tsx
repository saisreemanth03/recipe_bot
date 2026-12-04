"use client";

import React from "react";
import Link from "next/link";
import { Clock, BarChart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Recipe } from "@/data/recipes";
import { getLocalizedRecipeTitle } from "@/lib/localizeRecipe";
import SaveRecipeButton from "@/components/SaveRecipeButton";
import RecipeImage from "@/components/RecipeImage";

interface RecipeCardProps {
  recipe: Recipe;
  regionId?: string;
}

export default function RecipeCard({ recipe, regionId }: RecipeCardProps) {
  const isVeg = recipe.isVeg;
  const totalTime = recipe.prepMinutes + recipe.cookMinutes;
  const displayTitle = getLocalizedRecipeTitle(recipe, regionId);

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="flex flex-col bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-100 dark:border-neutral-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow group h-full"
    >
      {/* Recipe Image with zoom hover effect */}
      <Link href={`/recipe/${recipe.id}`} className="relative h-48 overflow-hidden block">
        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {/* Veg/Non-Veg Zomato Style Icon */}
          <div className="bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm p-1 rounded-md shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center justify-center h-6 w-6">
            <div className={`h-3.5 w-3.5 border-2 rounded-sm flex items-center justify-center p-0.5 ${isVeg ? "border-emerald-600" : "border-red-600"}`}>
              <div className={`h-1.5 w-1.5 rounded-full ${isVeg ? "bg-emerald-600" : "bg-red-600"}`} />
            </div>
          </div>
          {/* Cuisine Badge */}
          <span className="bg-black/60 dark:bg-neutral-900/80 backdrop-blur-sm text-[10px] font-bold text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
            {recipe.cuisine.split("/")[0].trim()}
          </span>
        </div>

        <div className="absolute top-3 right-3 z-10">
          <SaveRecipeButton recipeId={recipe.id} recipeTitle={displayTitle} />
        </div>

        <RecipeImage
          src={recipe.heroImage}
          alt={displayTitle}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        {/* Vignette Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
      </Link>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title & Category */}
        <span className="text-[11px] font-extrabold text-rose-500 uppercase tracking-widest mb-1.5 block">
          {recipe.category}
        </span>
        <Link href={`/recipe/${recipe.id}`} className="block group-hover:text-rose-500 transition-colors">
          <h4 className="text-md font-bold text-neutral-800 dark:text-neutral-100 leading-snug line-clamp-2 mb-2">
            {displayTitle}
          </h4>
        </Link>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mb-4 leading-relaxed flex-1">
          {recipe.description}
        </p>

        {/* Info stats */}
        <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-800 pt-3.5 mt-auto text-[11px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
          <div className="flex items-center space-x-1">
            <Clock className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <span>{totalTime} mins</span>
          </div>
          <div className="flex items-center space-x-1">
            <BarChart className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
            <span className={`${
              recipe.difficulty === "Easy" ? "text-emerald-600 dark:text-emerald-400" :
              recipe.difficulty === "Medium" ? "text-orange-500 dark:text-orange-400" :
              "text-rose-500"
            }`}>
              {recipe.difficulty}
            </span>
          </div>

          <Link
            href={`/recipe/${recipe.id}`}
            className="flex items-center space-x-0.5 text-rose-500 hover:text-rose-600 group/btn transition-colors"
          >
            <span>Cook</span>
            <ArrowRight className="h-3.5 w-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
