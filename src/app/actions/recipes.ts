"use server";

import { Recipe, searchRecipes, getRecipeById } from "@/data/recipes";

export async function getRecipesAction(
  query: string = "",
  category: string = "All",
  cookingTime: string = "All",
  isVeg: boolean = false
): Promise<Recipe[]> {
  try {
    return searchRecipes(query, category, cookingTime, isVeg);
  } catch (error) {
    console.error("Error in getRecipesAction:", error);
    return [];
  }
}

export async function getRecipeByIdAction(id: string): Promise<Recipe | null> {
  try {
    return getRecipeById(id) || null;
  } catch (error) {
    console.error("Error in getRecipeByIdAction:", error);
    return null;
  }
}
