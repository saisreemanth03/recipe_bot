"use client";

import React, { useState, useEffect, useTransition } from "react";
import { Search, MapPin, ChefHat, Sparkles, Filter, RefreshCw, ChevronDown, Flame, Utensils } from "lucide-react";
import { getRecipesAction } from "@/app/actions/recipes";
import { Recipe } from "@/data/recipes";
import RecipeCard from "@/components/RecipeCard";
import VariantGrid from "@/components/VariantGrid";
import { LocationModal, UserLocation } from "@/components/LocationModal";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const CATEGORIES = [
  "All",
  "Andhra & Telangana",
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

const POPULAR_SEARCH_PROMPTS = [
  "Natu Kodi Pulusu",
  "Gongura Mamsam",
  "Gutti Vankaya Kura",
  "Nellore Chepala Pulusu",
  "Andhra Tomato Pappu",
  "Hyderabadi Biryani",
  "Mysore Masala Dosa",
  "Schezwan Noodles",
  "Steamed Momos",
  "Butter Chicken",
  "Filter Coffee",
  "Gajar Ka Halwa",
];

const TIME_OPTIONS = ["All", "<15 mins", "<30 mins", "45+ mins"];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTime, setSelectedTime] = useState("All");
  const [isVegOnly, setIsVegOnly] = useState(false);

  // User location state with persistent storage
  const [userLocation, setUserLocation] = useLocalStorage<UserLocation>(
    "recipe_user_location",
    { city: "Hyderabad", locality: "Hitech City" }
  );
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);

  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isPending, startTransition] = useTransition();

  // Load initial recipes & on state changes
  useEffect(() => {
    startTransition(async () => {
      const results = await getRecipesAction(searchQuery, selectedCategory, selectedTime, isVegOnly);
      setRecipes(results);
    });
  }, [searchQuery, selectedCategory, selectedTime, isVegOnly]);

  // Quick category selection from chips
  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category === selectedCategory ? "All" : category);
  };

  // Quick time selection from chips
  const handleTimeSelect = (time: string) => {
    setSelectedTime(time === selectedTime ? "All" : time);
  };

  // Determine active category for Variant Grid
  const queryLower = searchQuery.toLowerCase().trim();
  const activeCategory =
    selectedCategory !== "All"
      ? selectedCategory
      : queryLower.includes("andhra") || queryLower.includes("telangana") || queryLower.includes("pappu") || queryLower.includes("pulusu") || queryLower.includes("kodi") || queryLower.includes("mamsam") || queryLower.includes("vankaya")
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
      : queryLower.includes("curry") || queryLower.includes("paneer") || queryLower.includes("butter chicken")
      ? "Curries"
      : "";

  const categoryVariants = activeCategory
    ? recipes.filter((r) => r.category.toLowerCase() === activeCategory.toLowerCase() && !r.isMockAi)
    : [];

  const isSearching = searchQuery.trim() !== "" || selectedCategory !== "All" || selectedTime !== "All" || isVegOnly;

  // Curated lists for Homepage Carousels
  const trendingRecipes = recipes.filter(
    (r) =>
      r.id === "andhra-natu-kodi-pulusu" ||
      r.id === "gongura-mamsam-mutton" ||
      r.id === "hyderabadi-dum-biryani" ||
      r.id === "gutti-vankaya-kura" ||
      r.id === "classic-masala-dosa" ||
      r.id === "margherita-pizza"
  );

  const andhraClassics = recipes.filter(
    (r) =>
      r.id === "telangana-mutton-curry" ||
      r.id === "nellore-chepala-pulusu" ||
      r.id === "andhra-tomato-pappu" ||
      r.id === "andhra-gongura-pappu" ||
      r.id === "bendakaya-pulusu-okra" ||
      r.id === "andhra-royyala-iguru" ||
      r.id === "mamidikaya-pappu-mango"
  );

  const quickRecipes = recipes.filter(
    (r) =>
      r.id === "andhra-tomato-pappu" ||
      r.id === "crispy-ghee-podi-idli" ||
      r.id === "veg-hakka-noodles" ||
      r.id === "steamed-dimsum-momos" ||
      r.id === "classic-rava-upma" ||
      r.id === "south-indian-filter-coffee"
  );

  return (
    <div className="flex-1 bg-[#FCFCFC] dark:bg-neutral-950 pb-16">
      {/* Geolocation Top Bar - Zomato / Swiggy Style */}
      <header className="sticky top-0 z-40 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-800 shadow-xs transition-colors">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Logo & Location */}
          <div className="flex items-center space-x-4 w-full sm:w-auto">
            <div
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedTime("All");
                setIsVegOnly(false);
              }}
              className="flex items-center space-x-2 text-rose-500 hover:scale-102 transition-transform cursor-pointer"
            >
              <ChefHat className="h-7 w-7 text-zomato-red" />
              <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-rose-500 to-orange-500 bg-clip-text text-transparent">
                RecipeBot
              </span>
            </div>

            {/* Interactive Location Selector */}
            <button
              onClick={() => setIsLocationModalOpen(true)}
              className="flex items-center space-x-1.5 border-l border-neutral-200 dark:border-neutral-700 pl-4 py-1 text-xs font-semibold text-neutral-700 dark:text-neutral-200 hover:text-rose-500 group transition"
              title="Click to change your delivery city / locality"
            >
              <MapPin className="h-4 w-4 text-zomato-red group-hover:scale-110 transition shrink-0" />
              <div className="flex flex-col text-left">
                <span className="truncate max-w-[130px] sm:max-w-[200px] font-bold text-slate-900 dark:text-white group-hover:text-zomato-red transition">
                  {userLocation.locality}, {userLocation.city}
                </span>
                <span className="text-[10px] text-slate-400 font-normal">Change location</span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 text-neutral-400 group-hover:text-zomato-red transition ml-0.5" />
            </button>
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Natu Kodi, Gongura Mamsam, Gutti Vankaya..."
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl bg-neutral-100/80 hover:bg-neutral-100 focus:bg-white border border-transparent focus:border-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-800/80 dark:focus:bg-neutral-900 dark:focus:border-neutral-700 text-sm font-medium transition-all shadow-inner outline-none text-neutral-800 dark:text-neutral-200"
            />
            {isPending && (
              <RefreshCw className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-rose-500" />
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-rose-50 to-[#FCFCFC] dark:from-neutral-900 dark:to-neutral-950 px-4 py-8 sm:py-10 border-b border-neutral-50 dark:border-neutral-900 transition-colors">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center space-x-2 bg-orange-100/70 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Andhra & Telangana Special Curries, Grocery Cart & Video Guides</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-neutral-900 dark:text-neutral-50 leading-tight">
            Authentic Telugu & Global Curries. <br />
            <span className="bg-gradient-to-r from-rose-500 via-orange-500 to-amber-500 bg-clip-text text-transparent">
              Cooked At Home In Minutes.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed">
            From fiery <strong>Natu Kodi Pulusu</strong> & <strong>Gongura Mamsam</strong> to royal <strong>Gutti Vankaya</strong> & <strong>Tomato Pappu</strong>, get instant ingredient checklists in <strong>{userLocation.city}</strong>!
          </p>

          {/* Quick Popular Suggestions */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-1.5 max-w-3xl mx-auto">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1 mr-1">
              <Flame className="w-3.5 h-3.5 text-rose-500" /> Popular in Telugu States:
            </span>
            {POPULAR_SEARCH_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                onClick={() => setSearchQuery(prompt)}
                className="px-2.5 py-1 bg-white hover:bg-rose-50 dark:bg-neutral-800 dark:hover:bg-neutral-700 border border-slate-200/80 dark:border-neutral-700 rounded-full text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-rose-600 transition shadow-2xs"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Chips Bar */}
      <section className="max-w-6xl mx-auto px-4 py-5">
        <div className="flex flex-wrap items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-4">
          {/* Veg Only Toggle */}
          <button
            onClick={() => setIsVegOnly(!isVegOnly)}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
              isVegOnly
                ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-950/50 dark:bg-emerald-950/20 dark:text-emerald-400 shadow-xs"
                : "border-neutral-200 hover:border-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400"
            }`}
          >
            <div className={`h-3.5 w-3.5 border-2 rounded-md flex items-center justify-center p-0.5 ${isVegOnly ? "border-emerald-600" : "border-neutral-400"}`}>
              <div className={`h-1.5 w-1.5 rounded-full ${isVegOnly ? "bg-emerald-600" : "bg-transparent"}`} />
            </div>
            <span>Pure Veg</span>
          </button>

          <div className="h-6 w-[1px] bg-neutral-200 dark:bg-neutral-800 hidden sm:block" />

          {/* Categories */}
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
                  onClick={() => handleCategorySelect(cat)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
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

          {/* Time Filters */}
          <span className="text-[11px] font-extrabold text-neutral-400 uppercase tracking-wider">Time:</span>
          <div className="flex flex-wrap gap-1.5">
            {TIME_OPTIONS.map((time) => {
              const active = selectedTime === time;
              return (
                <button
                  key={time}
                  onClick={() => handleTimeSelect(time)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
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
      </section>

      {/* Main Results or Carousel Listings */}
      <main className="max-w-6xl mx-auto px-4 space-y-8">
        {/* Loading Skeletons */}
        {isPending ? (
          <div className="space-y-4">
            <div className="h-6 w-48 bg-neutral-200 dark:bg-neutral-800 rounded-lg animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-white dark:bg-neutral-900 rounded-3xl p-5 border border-neutral-100 dark:border-neutral-800 space-y-4 shadow-sm animate-pulse">
                  <div className="h-44 w-full bg-neutral-200 dark:bg-neutral-800 rounded-2xl" />
                  <div className="h-5 w-2/3 bg-neutral-200 dark:bg-neutral-800 rounded" />
                  <div className="h-4 w-full bg-neutral-200 dark:bg-neutral-800 rounded" />
                  <div className="h-8 w-full bg-neutral-200 dark:bg-neutral-800 rounded-xl" />
                </div>
              ))}
            </div>
          </div>
        ) : isSearching ? (
          /* Search Results Grid */
          <div className="space-y-6">
            {/* Dynamic Variant comparison header for active category */}
            {categoryVariants.length > 1 && (
              <div className="mb-8">
                <VariantGrid
                  variants={categoryVariants}
                  title={`Explore ${activeCategory} Varieties (${categoryVariants.length})`}
                />
              </div>
            )}

            {/* Smart AI Indicator if dynamic AI recipe was generated */}
            {recipes.some((r) => r.isMockAi) && (
              <div className="rounded-2xl border border-rose-100 bg-rose-50/40 dark:border-rose-950/20 dark:bg-rose-950/10 p-4 flex items-center space-x-3 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-rose-500 text-white shrink-0 shadow-sm">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-neutral-800 dark:text-neutral-200">
                    Universal AI Recipe Engine Active
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                    We dynamically crafted a recipe with precise Telugu spices, step timers, and quick commerce routing on-the-fly!
                  </p>
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-rose-500" />
                  {recipes.length > 0
                    ? `Curries & Recipes Found (${recipes.length})`
                    : "No recipes found. Try searching for 'Natu Kodi', 'Gongura Mamsam', 'Gutti Vankaya', or 'Tomato Pappu'."}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {recipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Default Page: Carousels */
          <div className="space-y-10">
            {/* Carousel 1: Trending Now */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-neutral-800 dark:text-neutral-100">
                  Trending Now in {userLocation.city}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Most cooked dishes around <strong>{userLocation.locality}</strong> this week
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {trendingRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>

            {/* Carousel 2: Andhra & Telangana Heritage Curries */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-neutral-800 dark:text-neutral-100">
                  Andhra & Telangana Signature Curries (Veg & Non-Veg)
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Authentic recipes with Guntur chilies, Gongura, poppy seeds, and traditional tempering
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {andhraClassics.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>

            {/* Carousel 3: Under 20 Minutes Quick Meals */}
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-black text-neutral-800 dark:text-neutral-100">
                  Quick 15-Minute Meals & Comfort Food
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">
                  Fast, delicious meals you can whip up in under 20 minutes
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {quickRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Location Selector Modal */}
      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        currentLocation={userLocation}
        onSelectLocation={(loc) => setUserLocation(loc)}
      />
    </div>
  );
}
