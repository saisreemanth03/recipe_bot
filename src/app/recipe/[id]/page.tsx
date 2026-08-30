import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, BarChart, ChefHat, Play, CheckCircle } from "lucide-react";
import { getRecipeByIdAction } from "@/app/actions/recipes";
import { getRecipeById, Recipe } from "@/data/recipes";
import IngredientSection from "@/components/IngredientSection";
import VariantGrid from "@/components/VariantGrid";
import StepByStepWrapper from "./StepByStepWrapper"; // Client wrapper for interactive steps & YouTube modal

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { id } = await params;
  
  // Fetch recipe details on the server
  const recipe = await getRecipeByIdAction(id);

  if (!recipe) {
    notFound();
  }

  // Resolve recipe variants
  const variants: Recipe[] = (recipe.variants || [])
    .map((vid) => getRecipeById(vid))
    .filter((v): v is Recipe => !!v);

  const isVeg =
    !recipe.title.toLowerCase().match(/(chicken|egg|fish|mutton|meat|prawn|fry piece|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|bacon|pork|beef|lamb|seafood|crab)/i) &&
    !recipe.description.toLowerCase().match(/(chicken|egg|fish|mutton|meat|prawn|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|lamb|seafood)/i) &&
    !recipe.ingredients.some(ing =>
      ing.name.toLowerCase().match(/(chicken|egg|fish|mutton|meat|prawn|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|bacon|pork|beef|lamb|seafood|crab)/i)
    );

  const totalTime = parseInt(recipe.prepTime) + parseInt(recipe.cookTime);

  return (
    <div className="flex-1 bg-[#FCFCFC] dark:bg-neutral-950 pb-20">
      {/* Detail Page Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800 shadow-sm transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center space-x-2 text-neutral-600 hover:text-rose-500 dark:text-neutral-300 dark:hover:text-rose-400 font-bold transition-colors group"
          >
            <ArrowLeft className="h-5 w-5 group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm">Back to Search</span>
          </Link>

          <Link href="/" className="flex items-center space-x-2 text-rose-500">
            <ChefHat className="h-6 w-6 animate-pulse" />
            <span className="text-lg font-black tracking-tight bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
              RecipeBot
            </span>
          </Link>
        </div>
      </header>

      {/* Hero Section Banner */}
      <section className="relative h-64 sm:h-[400px] overflow-hidden bg-neutral-900">
        <img
          src={recipe.heroImage}
          alt={recipe.title}
          className="w-full h-full object-cover opacity-80"
        />
        {/* Shadow gradients for text legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
        
        {/* Hero Meta Details */}
        <div className="absolute bottom-0 inset-x-0 max-w-6xl mx-auto px-4 py-6 sm:py-8 flex flex-col justify-end h-full text-white">
          <div className="flex items-center space-x-3 mb-2.5">
            {/* Veg/Nonveg tag */}
            <div className="bg-white p-1 rounded shadow-sm flex items-center justify-center h-6.5 w-6.5">
              <div className={`h-4.5 w-4.5 border-2 rounded-sm flex items-center justify-center p-0.5 ${isVeg ? "border-emerald-600" : "border-red-600"}`}>
                <div className={`h-2 w-2 rounded-full ${isVeg ? "bg-emerald-600" : "bg-red-600"}`} />
              </div>
            </div>
            <span className="bg-rose-500/90 text-[10px] font-bold text-white px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              {recipe.cuisine}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black mb-3.5 tracking-tight leading-tight">
            {recipe.title}
          </h1>

          {/* Quick Info Bar */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-white/90">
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
              <span>Difficulty: <span className="text-amber-300">{recipe.difficulty}</span></span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Splits layout */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Metadata, Checklist, and Variants (Lg: 7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            {/* Dish Description Card */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-100 dark:border-neutral-800 p-6 shadow-sm">
              <h3 className="font-bold text-md mb-2 text-neutral-800 dark:text-neutral-200 uppercase tracking-wider">About this recipe</h3>
              <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                {recipe.description}
              </p>
            </div>

            {/* Ingredient Checklist Component */}
            <IngredientSection
              recipeTitle={recipe.title}
              ingredients={recipe.ingredients}
              baseServings={recipe.servings}
            />

            {/* Variant exploration Grid */}
            {variants.length > 0 && (
              <VariantGrid variants={variants} currentRecipeId={recipe.id} title="Select Another Variant" />
            )}
          </div>

          {/* RIGHT COLUMN: Interactive Step By Step Cooking Guide (Lg: 5 cols) */}
          <div className="lg:col-span-5">
            <StepByStepWrapper recipe={recipe} />
          </div>
        </div>
      </main>
    </div>
  );
}
