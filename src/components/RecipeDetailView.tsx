import React from "react";
import Link from "next/link";
import { ArrowLeft, Clock, BarChart, ChefHat, Flame } from "lucide-react";
import type { Recipe } from "@/data/recipes";
import IngredientSection from "@/components/IngredientSection";
import VariantGrid from "@/components/VariantGrid";
import SaveRecipeButton from "@/components/SaveRecipeButton";
import LocalizedRecipeTitle from "@/components/LocalizedRecipeTitle";
import RecipeImage from "@/components/RecipeImage";
import AuthHeaderControl from "@/components/AuthHeaderControl";
import StepByStepWrapper from "@/app/recipe/[id]/StepByStepWrapper";

interface RecipeDetailViewProps {
  recipe: Recipe;
  variants: Recipe[];
}

export default function RecipeDetailView({ recipe, variants }: RecipeDetailViewProps) {
  const isVeg = recipe.isVeg;

  return (
    <div className="flex-1 bg-[#FCFCFC] dark:bg-neutral-950 pb-20">
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800 shadow-sm transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between gap-3">
          <Link
            href="/"
            className="flex items-center space-x-2 text-neutral-600 hover:text-rose-500 dark:text-neutral-300 dark:hover:text-rose-400 font-bold transition-colors group shrink-0"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm">Back to Search</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-4">
            <Link href="/" className="hidden sm:flex items-center space-x-2 text-rose-500">
              <ChefHat className="h-6 w-6 animate-pulse" />
              <span className="text-lg font-black tracking-tight bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                RecipeBot
              </span>
            </Link>
            <AuthHeaderControl />
          </div>
        </div>
      </header>

      <section className="relative h-64 sm:h-[400px] overflow-hidden bg-neutral-900">
        <RecipeImage
          src={recipe.heroImage}
          alt={recipe.title}
          priority
          sizes="100vw"
          className="object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />

        <div className="absolute bottom-0 inset-x-0 max-w-6xl mx-auto px-4 py-6 sm:py-8 flex flex-col justify-end h-full text-white">
          <div className="flex items-center justify-between gap-3 mb-2.5 flex-wrap">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1 rounded shadow-sm flex items-center justify-center h-6.5 w-6.5">
                <div
                  className={`h-4.5 w-4.5 border-2 rounded-sm flex items-center justify-center p-0.5 ${
                    isVeg ? "border-emerald-600" : "border-red-600"
                  }`}
                >
                  <div
                    className={`h-2 w-2 rounded-full ${
                      isVeg ? "bg-emerald-600" : "bg-red-600"
                    }`}
                  />
                </div>
              </div>
              <span className="bg-rose-500/90 text-[10px] font-bold text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {recipe.cuisine}
              </span>
            </div>

            <SaveRecipeButton
              recipeId={recipe.id}
              recipeTitle={recipe.title}
              variant="pill"
            />
          </div>

          <h1 className="text-2xl sm:text-4xl font-black mb-3.5 tracking-tight leading-tight">
            <LocalizedRecipeTitle recipe={recipe} />
          </h1>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-xs sm:text-sm font-semibold text-white/90">
            <div className="flex items-center space-x-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <Clock className="h-4 w-4 text-orange-400" />
              <span>Prep: {recipe.prepTime}</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <Clock className="h-4 w-4 text-rose-400" />
              <span>Cook: {recipe.cookTime}</span>
            </div>
            <div className="flex items-center space-x-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <BarChart className="h-4 w-4 text-amber-400" />
              <span>
                Difficulty: <span className="text-amber-300">{recipe.difficulty}</span>
              </span>
            </div>
            <div className="flex items-center space-x-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
              <Flame className="h-4 w-4 text-rose-400" />
              <span>Spice: {recipe.spiceLevel}</span>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 p-6 shadow-sm">
              <h3 className="font-bold text-md mb-2 text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">
                About this recipe
              </h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {recipe.description}
              </p>
            </div>

            <IngredientSection
              recipeId={recipe.id}
              recipeTitle={recipe.title}
              ingredients={recipe.ingredients}
              baseServings={recipe.servings}
            />

            {variants.length > 0 && (
              <VariantGrid
                variants={variants}
                currentRecipeId={recipe.id}
                title="Select Another Variant"
              />
            )}
          </div>

          <div className="lg:col-span-5">
            <StepByStepWrapper recipe={recipe} />
          </div>
        </div>
      </main>
    </div>
  );
}
