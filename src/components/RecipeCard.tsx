"use client";

import React from "react";
import Link from "next/link";
import { Clock, BarChart, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Recipe } from "@/data/recipes";

interface RecipeCardProps {
  recipe: Recipe;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  const isVeg =
    !recipe.title.toLowerCase().match(/(chicken|egg|fish|mutton|meat|prawn|fry piece|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|bacon|pork|beef|lamb|seafood|crab)/i) &&
    !recipe.description.toLowerCase().match(/(chicken|egg|fish|mutton|meat|prawn|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|lamb|seafood)/i) &&
    !recipe.ingredients.some(ing =>
      ing.name.toLowerCase().match(/(chicken|egg|fish|mutton|meat|prawn|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|bacon|pork|beef|lamb|seafood|crab)/i)
    );

  const totalTime = parseInt(recipe.prepTime) + parseInt(recipe.cookTime);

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

        <img
          src={recipe.heroImage}
          alt={recipe.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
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
            {recipe.title}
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
