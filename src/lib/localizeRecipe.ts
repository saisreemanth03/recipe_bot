import { Recipe, RegionId } from "@/data/recipes/types";

const KNOWN_REGION_IDS: ReadonlySet<string> = new Set<RegionId>([
  "hyderabad",
  "delhi",
  "mumbai",
  "bengaluru",
  "chennai",
  "kolkata",
  "kerala",
  "gujarat",
  "rajasthan",
  "punjab",
  "goa",
  "up-bihar",
  "odisha",
  "mp",
  "northeast",
]);

/**
 * Words that can appear in recipe titles without being self-explanatory across Indian cities.
 * Used as a fallback safeguard when a title has no explicit bracketed English gloss.
 */
const VERNACULAR_ENGLISH_HINTS: Array<[RegExp, string]> = [
  [/\bvankaya\b/i, "Brinjal"],
  [/\bbendakaya\b/i, "Okra"],
  [/\bdosakaya\b/i, "Yellow Cucumber"],
  [/\bmamidikaya\b/i, "Raw Mango"],
  [/\bgongura\b/i, "Sorrel Leaves"],
  [/\bpappu\b/i, "Dal"],
  [/\bpachadi\b/i, "Chutney"],
  [/\bmamsam\b/i, "Mutton"],
  [/\bchepala\b/i, "Fish"],
  [/\broyyala\b/i, "Prawns"],
  [/\bkodi\b/i, "Chicken"],
  [/\bpulusu\b/i, "Tangy Stew"],
  [/\bvepudu\b/i, "Crispy Fry"],
  [/\bmacher\s+jhol\b/i, "Fish Curry"],
  [/\bkanda\s+poha\b/i, "Flattened Rice"],
  [/\bbisi\s+bele\s+bath\b/i, "Spiced Lentil Rice"],
  [/\bcurd\s+rice\b/i, "Yogurt Rice"],
  [/\bkarimeen\b/i, "Pearl Spot Fish"],
  [/\bavial\b/i, "Mixed Veg Coconut Stew"],
  [/\bpesarattu\b/i, "Green Moong Crepe"],
  [/\bpunugulu\b/i, "Crispy Rice-Lentil Fritters"],
  [/\bundhiyu\b/i, "Spiced Winter Veg Medley"],
  [/\bkhandvi\b/i, "Gram Flour Rolls"],
  [/\bla{1,2}l\s+maas\b/i, "Fiery Rajasthani Mutton Curry"],
  [/\bxitti\s+kodi\b/i, "Goan Fish Curry"],
  [/\bkosha\s+mangsho\b/i, "Slow-Braised Mutton"],
  [/\bmasor\s+tenga\b/i, "Tangy Tomato Fish Curry"],
  [/\blitti\s+chokha\b/i, "Stuffed Wheat Balls & Smoky Mash"],
  [/\beromba\b/i, "Smoky Fermented Bamboo-Fish Mash"],
];

function isNativeRegion(recipe: Recipe, regionId: string): boolean {
  const cuisine = recipe.cuisine.toLowerCase();
  const title = recipe.title.toLowerCase();
  if (regionId === "hyderabad") {
    return (
      cuisine.includes("andhra") ||
      cuisine.includes("telangana") ||
      cuisine.includes("hyderabadi") ||
      title.includes("andhra") ||
      title.includes("hyderabadi") ||
      title.includes("telangana") ||
      title.includes("nellore")
    );
  }
  if (regionId === "bengaluru") {
    return (
      cuisine.includes("karnataka") ||
      cuisine.includes("mangalorean") ||
      title.includes("bangalore") ||
      title.includes("mysore") ||
      title.includes("karnataka") ||
      title.includes("mangalorean")
    );
  }
  if (regionId === "chennai") {
    return cuisine.includes("tamil") || cuisine.includes("chettinad") || title.includes("chettinad") || title.includes("madurai");
  }
  if (regionId === "kerala") {
    return cuisine.includes("kerala") || title.includes("kerala") || title.includes("malabar") || title.includes("karimeen");
  }
  if (regionId === "mumbai") {
    return cuisine.includes("maharashtrian") || title.includes("mumbai") || title.includes("bombay") || title.includes("maharashtrian");
  }
  if (regionId === "goa") {
    return cuisine.includes("goan") || cuisine.includes("konkan") || title.includes("goan");
  }
  if (regionId === "gujarat") {
    return cuisine.includes("gujarat") || title.includes("gujarat") || title.includes("surti");
  }
  if (regionId === "rajasthan") {
    return cuisine.includes("rajasthan") || title.includes("rajasthan") || title.includes("jodhpur");
  }
  if (regionId === "delhi" || regionId === "punjab") {
    return (
      cuisine.includes("north indian") ||
      cuisine.includes("punjabi") ||
      cuisine.includes("kashmiri") ||
      cuisine.includes("himachal") ||
      title.includes("delhi") ||
      title.includes("punjabi") ||
      title.includes("amritsari") ||
      title.includes("dhaba")
    );
  }
  if (regionId === "up-bihar") {
    return (
      cuisine.includes("uttar pradesh") ||
      cuisine.includes("awadhi") ||
      cuisine.includes("lucknow") ||
      cuisine.includes("bihar") ||
      title.includes("lucknowi") ||
      title.includes("banarasi") ||
      title.includes("bihari")
    );
  }
  if (regionId === "kolkata") {
    return cuisine.includes("bengali") || title.includes("kolkata") || title.includes("bengali");
  }
  if (regionId === "odisha") {
    return cuisine.includes("odisha") || title.includes("odisha");
  }
  if (regionId === "mp") {
    return cuisine.includes("madhya pradesh") || cuisine.includes("malwa") || title.includes("indori");
  }
  if (regionId === "northeast") {
    return (
      cuisine.includes("assam") ||
      cuisine.includes("northeast") ||
      cuisine.includes("nagaland") ||
      cuisine.includes("manipur") ||
      cuisine.includes("sikkim") ||
      title.includes("assamese") ||
      title.includes("thukpa") ||
      title.includes("eromba")
    );
  }
  return false;
}

/**
 * Ensures any title containing regional vernacular terms always displays an English gloss in brackets
 * if one is not already present.
 */
function ensureEnglishBracket(title: string, englishName?: string): string {
  if (title.includes("(") && title.includes(")")) {
    return title;
  }
  const hasVernacular = VERNACULAR_ENGLISH_HINTS.some(([pattern]) => pattern.test(title));
  if (!hasVernacular) {
    return title;
  }
  if (englishName && !title.toLowerCase().includes(englishName.toLowerCase())) {
    return `${title} (${englishName})`;
  }
  return title;
}

/**
 * Returns the clearest dish title for the user's selected city/region.
 * - Uses explicit `regionalTitles[regionId]` when provided.
 * - When outside the dish's native region and `englishName` exists, leads with `englishName`
 *   and puts the authentic regional title in brackets.
 * - Guarantees vernacular words always appear alongside a clear English equivalent in brackets.
 */
export function getLocalizedRecipeTitle(recipe: Recipe, regionId?: string): string {
  const normalizedRegion = regionId && KNOWN_REGION_IDS.has(regionId)
    ? (regionId as RegionId)
    : undefined;

  if (normalizedRegion && recipe.regionalTitles?.[normalizedRegion]) {
    const regional = recipe.regionalTitles[normalizedRegion]!;
    return ensureEnglishBracket(regional, recipe.englishName);
  }

  if (normalizedRegion && recipe.englishName && !isNativeRegion(recipe, normalizedRegion)) {
    return `${recipe.englishName} (${recipe.title})`;
  }

  return ensureEnglishBracket(recipe.title, recipe.englishName);
}
