import React from "react";
import { PRESEEDED_RECIPES } from "@/data/recipes";
import HomeClient from "@/components/HomeClient";

export default function HomePage() {
  return <HomeClient initialRecipes={PRESEEDED_RECIPES} />;
}
