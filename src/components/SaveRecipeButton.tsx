"use client";

import React from "react";
import { Heart } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const EMPTY_SAVED: string[] = [];

interface SaveRecipeButtonProps {
  recipeId: string;
  recipeTitle: string;
  variant?: "icon" | "pill";
}

export default function SaveRecipeButton({
  recipeId,
  recipeTitle,
  variant = "icon",
}: SaveRecipeButtonProps) {
  const [savedIds, setSavedIds] = useLocalStorage<string[]>(
    "recipe_saved_ids",
    EMPTY_SAVED
  );

  const isSaved = savedIds.includes(recipeId);

  const toggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setSavedIds((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  if (variant === "pill") {
    return (
      <button
        type="button"
        onClick={toggleSave}
        aria-pressed={isSaved}
        aria-label={isSaved ? `Remove ${recipeTitle} from saved` : `Save ${recipeTitle}`}
        className={`inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
          isSaved
            ? "bg-rose-500 text-white border-rose-500 shadow-sm"
            : "bg-white/15 hover:bg-white/25 text-white border-white/20 backdrop-blur-md"
        }`}
      >
        <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-white" : ""}`} />
        <span>{isSaved ? "Saved" : "Save Recipe"}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleSave}
      aria-pressed={isSaved}
      aria-label={isSaved ? `Remove ${recipeTitle} from saved` : `Save ${recipeTitle}`}
      title={isSaved ? "Remove bookmark" : "Save recipe"}
      className={`h-8 w-8 rounded-full flex items-center justify-center backdrop-blur-md border transition-all cursor-pointer shadow-sm ${
        isSaved
          ? "bg-rose-500 text-white border-rose-500 scale-105"
          : "bg-white/90 dark:bg-neutral-900/90 text-neutral-600 dark:text-neutral-300 border-neutral-200/70 dark:border-neutral-700 hover:text-rose-500"
      }`}
    >
      <Heart className={`h-4 w-4 ${isSaved ? "fill-white" : ""}`} />
    </button>
  );
}
