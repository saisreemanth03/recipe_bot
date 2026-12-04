"use client";

import React from "react";
import {
  generateRecipeMockAi,
  PRESEEDED_RECIPES,
  type Recipe,
} from "@/data/recipes";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import RecipeDetailView from "@/components/RecipeDetailView";

const EMPTY_AI_CACHE: Record<string, Recipe> = {};

export default function ClientCachedRecipeLoader({ id }: { id: string }) {
  const [aiCache] = useLocalStorage<Record<string, Recipe>>(
    "recipe_ai_cache",
    EMPTY_AI_CACHE
  );

  const cachedRecipe = aiCache[id];
  const recipe =
    cachedRecipe ||
    generateRecipeMockAi(id.replace(/^(mock-ai-|ai-)/, "").replace(/-/g, " "));

  const variants = (recipe.variants || [])
    .map((vid) => PRESEEDED_RECIPES.find((r) => r.id === vid))
    .filter((v): v is Recipe => !!v);

  return <RecipeDetailView recipe={recipe} variants={variants} />;
}
