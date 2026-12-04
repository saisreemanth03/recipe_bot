"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  MapPin,
  ChefHat,
  Sparkles,
  Filter,
  ChevronDown,
  Flame,
  Utensils,
  ArrowRight,
  Heart,
  Refrigerator,
} from "lucide-react";
import {
  Recipe,
  filterPreseededRecipes,
  generateRecipeMockAi,
} from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";
import VariantGrid from "@/components/VariantGrid";
import FridgeModal from "@/components/FridgeModal";
import { LocationModal, UserLocation } from "@/components/LocationModal";
import AuthHeaderControl from "@/components/AuthHeaderControl";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useIsClient } from "@/hooks/useAuth";
import { getRegionalProfile } from "@/data/regionalProfiles";

const CATEGORIES = [
  "All",
  "Andhra & Telangana",
  "Breakfast",
  "Breads",
  "Biryani",
  "Dosa",
  "Idli",
  "Upma",
  "Noodles",
  "Momos",
  "Pizza",
  "Curries",
  "Street Food",
  "Desserts",
  "Beverages",
];

const STATE_OPTIONS = [
  "All States",
  "Andhra & Telangana",
  "Kerala",
  "Tamil Nadu",
  "Karnataka",
  "Maharashtra & Goa",
  "Gujarat",
  "Rajasthan",
  "Punjab & Delhi",
  "Kashmir",
  "UP & Bihar",
  "Bengal & Odisha",
  "MP",
  "Northeast",
];

const TIME_OPTIONS = ["All", "<15 mins", "<30 mins", "45+ mins"];

const EMPTY_SAVED_IDS: string[] = [];
const EMPTY_AI_CACHE: Record<string, Recipe> = {};

interface HomeClientProps {
  initialRecipes: Recipe[];
}

export default function HomeClient({ initialRecipes }: HomeClientProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedState, setSelectedState] = useState("All States");
  const [selectedTime, setSelectedTime] = useState("All");
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [isSavedOnly, setIsSavedOnly] = useState(false);

  const [generatedRecipe, setGeneratedRecipe] = useState<Recipe | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isFridgeModalOpen, setIsFridgeModalOpen] = useState(false);

  const isClient = useIsClient();
  const [userLocation, setUserLocation] = useLocalStorage<UserLocation | null>(
    "recipe_user_location",
    null
  );
  const [locationPromptDismissed, setLocationPromptDismissed] = useLocalStorage<boolean>(
    "recipe_location_prompt_dismissed",
    false
  );
  const [savedIds] = useLocalStorage<string[]>("recipe_saved_ids", EMPTY_SAVED_IDS);
  const [aiCache, setAiCache] = useLocalStorage<Record<string, Recipe>>(
    "recipe_ai_cache",
    EMPTY_AI_CACHE
  );
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const shouldShowFirstVisitLocationPrompt =
    isClient && userLocation === null && !locationPromptDismissed;
  const effectiveLocationModalOpen = isLocationModalOpen || shouldShowFirstVisitLocationPrompt;

  const dismissLocationModal = () => {
    setIsLocationModalOpen(false);
    setLocationPromptDismissed(true);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const regionalProfile = useMemo(
    () =>
      getRegionalProfile(
        userLocation?.city || "",
        userLocation?.locality || ""
      ),
    [userLocation?.city, userLocation?.locality]
  );

  const allAvailableRecipes = useMemo(() => {
    const cachedList = Object.values(aiCache);
    if (cachedList.length === 0) return initialRecipes;
    const existingIds = new Set(initialRecipes.map((r) => r.id));
    return [...initialRecipes, ...cachedList.filter((r) => !existingIds.has(r.id))];
  }, [initialRecipes, aiCache]);

  const filteredRecipes = useMemo(() => {
    const basePool = isSavedOnly
      ? allAvailableRecipes.filter((r) => savedIds.includes(r.id))
      : initialRecipes;
    return filterPreseededRecipes(
      basePool,
      debouncedQuery,
      selectedCategory,
      selectedTime,
      isVegOnly,
      selectedState
    );
  }, [
    isSavedOnly,
    allAvailableRecipes,
    savedIds,
    initialRecipes,
    debouncedQuery,
    selectedCategory,
    selectedTime,
    isVegOnly,
    selectedState,
  ]);

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category === selectedCategory ? "All" : category);
    setGeneratedRecipe(null);
  };

  const handleStateSelect = (state: string) => {
    setSelectedState(state === selectedState ? "All States" : state);
    setGeneratedRecipe(null);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time === selectedTime ? "All" : time);
    setGeneratedRecipe(null);
  };

  const handleResetAll = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setSelectedCategory("All");
    setSelectedState("All States");
    setSelectedTime("All");
    setIsVegOnly(false);
    setIsSavedOnly(false);
    setGeneratedRecipe(null);
  };

  const handleGenerateAiRecipe = async () => {
    const clean = debouncedQuery.trim();
    if (!clean || isGenerating) return;
    setIsGenerating(true);

    try {
      const res = await fetch("/api/recipes/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: clean }),
      });

      if (res.ok) {
        const data = (await res.json()) as { recipe?: Recipe };
        if (data.recipe) {
          const generated = data.recipe;
          setAiCache((prev) => ({ ...prev, [generated.id]: generated }));
          setGeneratedRecipe(generated);
          setIsGenerating(false);
          return;
        }
      }
    } catch {
      // Fall through to client fallback
    }

    const fallback = generateRecipeMockAi(clean);
    setAiCache((prev) => ({ ...prev, [fallback.id]: fallback }));
    setGeneratedRecipe(fallback);
    setIsGenerating(false);
  };

  const queryLower = debouncedQuery.toLowerCase().trim();
  const activeCategory =
    selectedCategory !== "All"
      ? selectedCategory
      : queryLower.includes("andhra") ||
        queryLower.includes("telangana") ||
        queryLower.includes("pappu") ||
        queryLower.includes("pulusu") ||
        queryLower.includes("kodi") ||
        queryLower.includes("mamsam") ||
        queryLower.includes("vankaya")
      ? "Andhra & Telangana"
      : queryLower.includes("biryani")
      ? "Biryani"
      : queryLower.includes("noodle")
      ? "Noodles"
      : queryLower.includes("momo")
      ? "Momos"
      : queryLower.includes("pizza")
      ? "Pizza"
      : queryLower.includes("upma")
      ? "Upma"
      : queryLower.includes("idli")
      ? "Idli"
      : queryLower.includes("dosa")
      ? "Dosa"
      : queryLower.includes("pav") ||
        queryLower.includes("bhaji") ||
        queryLower.includes("vada") ||
        queryLower.includes("poha") ||
        queryLower.includes("chaat")
      ? "Street Food"
      : queryLower.includes("curry") ||
        queryLower.includes("paneer") ||
        queryLower.includes("butter chicken")
      ? "Curries"
      : "";

  const categoryVariants = activeCategory
    ? filteredRecipes.filter(
        (r) => r.category.toLowerCase() === activeCategory.toLowerCase() && !r.isMockAi
      )
    : [];

  const isSearching =
    debouncedQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedState !== "All States" ||
    selectedTime !== "All" ||
    isVegOnly ||
    isSavedOnly;

  const displayedResults =
    filteredRecipes.length > 0
      ? filteredRecipes
      : !isSavedOnly &&
        generatedRecipe &&
        generatedRecipe.title.toLowerCase().includes(debouncedQuery.trim().toLowerCase())
      ? [generatedRecipe]
      : [];

  const trendingRecipes = useMemo(() => {
    const list = regionalProfile.trendingRecipeIds
      .map((id) => initialRecipes.find((r) => r.id === id))
      .filter((r): r is Recipe => !!r);

    if (list.length > 0) return list;
    return initialRecipes.slice(0, 6);
  }, [regionalProfile, initialRecipes]);

  const regionalSignatureClassics = useMemo(() => {
    const list = regionalProfile.signatureRecipeIds
      .map((id) => initialRecipes.find((r) => r.id === id))
      .filter((r): r is Recipe => !!r);

    if (list.length > 0) return list;
    return initialRecipes.filter((r) => r.category === "Andhra & Telangana").slice(0, 6);
  }, [regionalProfile, initialRecipes]);

  const quickRecipes = useMemo(() => {
    return initialRecipes.filter(
      (r) =>
        r.id === "mumbai-pav-bhaji" ||
        r.id === "maharashtrian-kanda-poha" ||
        r.id === "andhra-tomato-pappu" ||
        r.id === "crispy-ghee-podi-idli" ||
        r.id === "veg-hakka-noodles" ||
        r.id === "steamed-dimsum-momos" ||
        r.id === "classic-rava-upma" ||
        r.id === "south-indian-filter-coffee"
    );
  }, [initialRecipes]);

  return (
    <div className="flex-1 bg-[#FCFCFC] dark:bg-neutral-950 pb-16">
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800 shadow-xs transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-4 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleResetAll}
              className="flex items-center space-x-2 text-rose-500 hover:scale-102 transition-transform cursor-pointer"
            >
              <ChefHat className="h-7 w-7 text-zomato-red" />
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                RecipeBot
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center space-x-1.5 border-l border-neutral-200 dark:border-neutral-700 pl-4 py-1 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:text-rose-500 group transition cursor-pointer"
              title="Click to auto-detect or change your city / locality"
            >
              <MapPin className="h-4 w-4 text-zomato-red group-hover:scale-110 transition shrink-0" />
              <div className="flex flex-col text-left">
                <span className="truncate max-w-[140px] sm:max-w-[210px] font-bold text-slate-900 dark:text-white group-hover:text-zomato-red transition">
                  {userLocation ? `${userLocation.locality}, ${userLocation.city}` : "Detect / Select City"}
                </span>
                <span className="text-[10px] text-slate-400 font-normal">
                  {userLocation ? "Change location" : "Auto-detect or choose location"}
                </span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-neutral-400 group-hover:text-zomato-red transition ml-0.5" />
            </button>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto sm:flex-1 sm:justify-end">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setGeneratedRecipe(null);
                }}
                placeholder={regionalProfile.searchPlaceholder}
                aria-label="Search recipes, ingredients, or cuisines"
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-neutral-100/80 hover:bg-neutral-100 focus:bg-white border border-transparent focus:border-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-800/80 dark:focus:bg-neutral-900 dark:focus:border-neutral-700 text-sm font-medium transition-all shadow-inner outline-none text-neutral-800 dark:text-neutral-200"
              />
            </div>

            <AuthHeaderControl />
          </div>
        </div>
      </header>

      <section className="bg-gradient-to-b from-rose-50 to-[#FCFCFC] dark:from-neutral-900 dark:to-neutral-950 px-4 py-8 sm:py-10 border-b border-neutral-50 dark:border-neutral-900 transition-colors">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-orange-100/70 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-orange-500 animate-pulse" />
            <span>{regionalProfile.badge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-neutral-50 leading-tight">
            {regionalProfile.headlinePrefix} <br />
            <span className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              {regionalProfile.headlineHighlight}
            </span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
            {regionalProfile.subtitle} <strong>{userLocation?.city || "your kitchen"}</strong>!
          </p>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-1.5 max-w-3xl mx-auto">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-1">
              <Flame className="w-3.5 h-3.5 text-rose-500" /> {regionalProfile.popularPromptLabel}
            </span>
            {regionalProfile.popularPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => {
                  setSearchQuery(prompt);
                  setDebouncedQuery(prompt);
                  setGeneratedRecipe(null);
                }}
                className="px-2.5 py-1 bg-white hover:bg-rose-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 border border-slate-200/80 dark:border-neutral-700 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-600 transition shadow-2xs cursor-pointer hover:border-rose-300"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          <button
            type="button"
            onClick={() => setIsVegOnly(!isVegOnly)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              isVegOnly
                ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-950/50 dark:bg-emerald-950/20 dark:text-emerald-400 shadow-xs"
                : "border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400"
            }`}
          >
            <div
              className={`h-3.5 w-3.5 border-2 rounded-md flex items-center justify-center p-0.5 ${
                isVegOnly ? "border-emerald-600" : "border-neutral-400"
              }`}
            >
              <div
                className={`h-1.5 w-1.5 rounded-full ${
                  isVegOnly ? "bg-emerald-600" : "bg-transparent"
                }`}
              />
            </div>
            <span>Pure Veg</span>
          </button>

          <button
            type="button"
            onClick={() => setIsSavedOnly(!isSavedOnly)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              isSavedOnly
                ? "border-rose-500 bg-rose-50 text-rose-700 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-300 shadow-xs"
                : "border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isSavedOnly ? "fill-rose-500 text-rose-500" : "text-rose-500"}`} />
            <span>Saved ({savedIds.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setIsFridgeModalOpen(true)}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border border-teal-500/40 bg-teal-50/70 hover:bg-teal-100/70 dark:bg-teal-950/30 dark:hover:bg-teal-950/50 text-teal-700 dark:text-teal-300 transition-all cursor-pointer shadow-2xs"
          >
            <Refrigerator className="h-3.5 w-3.5" />
            <span>What&apos;s in My Fridge?</span>
          </button>

          <div className="h-6 w-[1px] bg-neutral-200 dark:bg-neutral-800 hidden sm:block" />

          <span className="text-[11px] font-extrabold text-neutral-400 uppercase tracking-wider flex items-center">
            <Filter className="h-3 w-3 mr-1" />
            Categories:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? "bg-rose-500 text-white border-rose-500 shadow-xs scale-102"
                      : "bg-white hover:bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="h-6 w-[1px] bg-neutral-200 dark:bg-neutral-800 hidden sm:block" />

          <span className="text-[11px] font-extrabold text-neutral-400 uppercase tracking-wider">
            Time:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {TIME_OPTIONS.map((time) => {
              const active = selectedTime === time;
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => handleTimeSelect(time)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                    active
                      ? "bg-amber-500 text-white border-amber-500 shadow-xs"
                      : "bg-white hover:bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700"
                  }`}
                >
                  {time}
                </button>
              );
            })}
          </div>
        </div>

        {/* Browse by State / Region Filter Bar */}
        <div className="flex items-center gap-2 pt-3 border-b border-neutral-100 dark:border-neutral-800 pb-3.5 overflow-x-auto no-scrollbar">
          <span className="text-[11px] font-extrabold text-neutral-400 uppercase tracking-wider flex items-center shrink-0">
            <MapPin className="h-3 w-3 mr-1 text-rose-500" />
            By State:
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {STATE_OPTIONS.map((stateName) => {
              const active = selectedState === stateName;
              return (
                <button
                  key={stateName}
                  type="button"
                  onClick={() => handleStateSelect(stateName)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-neutral-900 text-white border-neutral-900 dark:bg-rose-500 dark:border-rose-500 shadow-xs"
                      : "bg-white hover:bg-neutral-50 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:border-neutral-300 dark:hover:border-neutral-700"
                  }`}
                >
                  {stateName}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 space-y-8">
        {isSearching ? (
          <div className="space-y-6">
            {categoryVariants.length > 1 && (
              <div className="mb-8">
                <VariantGrid
                  variants={categoryVariants}
                  title={`Explore ${activeCategory} Varieties (${categoryVariants.length})`}
                  regionId={regionalProfile.id}
                />
              </div>
            )}

            {displayedResults.length === 0 && !isSavedOnly && debouncedQuery.trim().length > 1 ? (
              <div className="rounded-3xl border border-rose-200 dark:border-rose-950/40 bg-gradient-to-br from-rose-50/70 to-orange-50/50 dark:from-neutral-900 dark:to-rose-950/20 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 text-white shrink-0 shadow-md">
                    <Sparkles className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-neutral-900 dark:text-neutral-100">
                      No exact preseeded match for &ldquo;{debouncedQuery.trim()}&rdquo;
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 mt-1">
                      Generate a custom recipe with AI—complete with scaled grocery terms and step timers.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  disabled={isGenerating}
                  onClick={handleGenerateAiRecipe}
                  className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white text-sm font-bold shadow-md transition-all cursor-pointer shrink-0 disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>{isGenerating ? "Generating..." : "Generate with AI"}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            ) : null}

            {displayedResults.some((r) => r.isMockAi) && (
              <div className="rounded-2xl border border-rose-100 bg-rose-50/40 dark:border-rose-950/20 dark:bg-rose-950/10 p-4 flex items-center justify-between gap-4 shadow-xs">
                <div className="flex items-center space-x-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500 text-white shrink-0 shadow-sm">
                    <Sparkles className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-neutral-800 dark:text-neutral-200">
                      AI Recipe Engine Active
                    </h4>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                      Crafted and cached locally with regional spices, step timers, and grocery routing!
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => router.push(`/recipe/${displayedResults[0].id}`)}
                  className="text-xs font-bold text-rose-600 dark:text-rose-400 hover:underline shrink-0 cursor-pointer"
                >
                  Open Full Recipe &rarr;
                </button>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-rose-500" />
                  {displayedResults.length > 0
                    ? isSavedOnly
                      ? `Saved Recipes (${displayedResults.length})`
                      : `Curries & Recipes Found (${displayedResults.length})`
                    : isSavedOnly
                    ? "No saved recipes match your filters yet. Tap the heart icon on any recipe card to bookmark it!"
                    : "No recipes matched your current filters. Try clearing a filter or searching for a dish."}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {displayedResults.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} regionId={regionalProfile.id} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-neutral-800 dark:text-neutral-100">
                  {userLocation ? `Trending Now in ${userLocation.city}` : "Trending Now Across India"}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  {userLocation ? (
                    <>
                      Most cooked dishes around <strong>{userLocation.locality}</strong> this week
                    </>
                  ) : (
                    "Most cooked dishes across Indian kitchens this week"
                  )}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {trendingRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} regionId={regionalProfile.id} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-neutral-800 dark:text-neutral-100">
                  {regionalProfile.signatureCarouselTitle}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  {regionalProfile.signatureCarouselSubtitle}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {regionalSignatureClassics.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} regionId={regionalProfile.id} />
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-neutral-800 dark:text-neutral-100">
                  Quick 15-Minute Meals &amp; Comfort Food
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Fast, delicious meals you can whip up in under 20 minutes
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {quickRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} regionId={regionalProfile.id} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <LocationModal
        isOpen={effectiveLocationModalOpen}
        onClose={dismissLocationModal}
        currentLocation={userLocation}
        isFirstVisitPrompt={shouldShowFirstVisitLocationPrompt}
        onSkip={dismissLocationModal}
        onSelectLocation={(loc) => {
          setUserLocation(loc);
          setLocationPromptDismissed(true);
        }}
      />

      <FridgeModal
        isOpen={isFridgeModalOpen}
        onClose={() => setIsFridgeModalOpen(false)}
        recipes={allAvailableRecipes}
      />
    </div>
  );
}
