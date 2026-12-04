import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getRecipeById, PRESEEDED_RECIPES, Recipe } from "@/data/recipes";
import RecipeDetailView from "@/components/RecipeDetailView";
import ClientCachedRecipeLoader from "@/components/ClientCachedRecipeLoader";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PRESEEDED_RECIPES.map((recipe) => ({ id: recipe.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) {
    if (id.startsWith("ai-")) {
      const label = id.replace(/^ai-/, "").replace(/-/g, " ");
      return {
        title: `${label} (AI Recipe) | RecipeBot`,
        description: "Custom AI-crafted recipe with scaled ingredients and step timers.",
      };
    }
    return {
      title: "Recipe Not Found | RecipeBot",
    };
  }

  return {
    title: `${recipe.title} | RecipeBot`,
    description: recipe.description,
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      images: [
        {
          url: recipe.heroImage,
          alt: recipe.title,
        },
      ],
    },
  };
}

export default async function RecipeDetailPage({ params }: PageProps) {
  const { id } = await params;
  const recipe = getRecipeById(id);

  if (!recipe) {
    if (id.startsWith("ai-") || id.startsWith("mock-ai-")) {
      return <ClientCachedRecipeLoader id={id} />;
    }
    notFound();
  }

  const variants: Recipe[] = (recipe.variants || [])
    .map((vid) => getRecipeById(vid))
    .filter((v): v is Recipe => !!v);

  return <RecipeDetailView recipe={recipe} variants={variants} />;
}
