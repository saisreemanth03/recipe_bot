"use client";

import React from "react";
import { Recipe } from "@/data/recipes";
import { getRegionalProfile } from "@/data/regionalProfiles";
import { getLocalizedRecipeTitle } from "@/lib/localizeRecipe";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface UserLocation {
  city: string;
  locality: string;
}

interface LocalizedRecipeTitleProps {
  recipe: Recipe;
  regionId?: string;
}

export default function LocalizedRecipeTitle({ recipe, regionId }: LocalizedRecipeTitleProps) {
  const [userLocation] = useLocalStorage<UserLocation | null>("recipe_user_location", null);
  const resolvedRegionId =
    regionId ??
    getRegionalProfile(
      userLocation?.city || "",
      userLocation?.locality || ""
    ).id;

  return <>{getLocalizedRecipeTitle(recipe, resolvedRegionId)}</>;
}
