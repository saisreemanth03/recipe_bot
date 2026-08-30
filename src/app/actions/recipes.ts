"use server";

import { Recipe, searchRecipes, getRecipeById } from "@/data/recipes";

export async function getRecipesAction(
  query: string = "",
  category: string = "All",
  cookingTime: string = "All",
  isVeg: boolean = false
): Promise<Recipe[]> {
  try {
    // Simulating slight network latency for premium skeleton loading experience!
    await new Promise((resolve) => setTimeout(resolve, 300));
    return searchRecipes(query, category, cookingTime, isVeg);
  } catch (error) {
    console.error("Error in getRecipesAction:", error);
    return [];
  }
}

export async function getRecipeByIdAction(id: string): Promise<Recipe | null> {
  try {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const recipe = getRecipeById(id);
    return recipe || null;
  } catch (error) {
    console.error("Error in getRecipeByIdAction:", error);
    return null;
  }
}
