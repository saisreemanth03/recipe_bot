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

const DEFAULT_LOCATION: UserLocation = {
  city: "Hyderabad",
  locality: "Hitech City",
};

interface LocalizedRecipeTitleProps {
  recipe: Recipe;
  regionId?: string;
}

export default function LocalizedRecipeTitle({ recipe, regionId }: LocalizedRecipeTitleProps) {
  const [userLocation] = useLocalStorage<UserLocation>("recipe_user_location", DEFAULT_LOCATION);
  const resolvedRegionId =
    regionId ??
    getRegionalProfile(
      userLocation?.city || DEFAULT_LOCATION.city,
      userLocation?.locality || DEFAULT_LOCATION.locality
    ).id;

  return <>{getLocalizedRecipeTitle(recipe, resolvedRegionId)}</>;
}
