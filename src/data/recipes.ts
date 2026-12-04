import { SOUTH_RECIPES } from "./recipes/south";
import { NORTH_RECIPES } from "./recipes/north";
import { WEST_RECIPES } from "./recipes/west";
import { EAST_NORTHEAST_RECIPES } from "./recipes/east-northeast";
import { CENTRAL_RECIPES } from "./recipes/central";
import { GLOBAL_FASTFOOD_RECIPES } from "./recipes/global-fastfood";
import { DESSERTS_BEVERAGES_RECIPES } from "./recipes/desserts-beverages";
import type { Recipe } from "./recipes/types";

export type { Ingredient, Step, SpiceLevel, RegionId, Recipe } from "./recipes/types";

export const PRESEEDED_RECIPES: Recipe[] = [
  ...SOUTH_RECIPES,
  ...NORTH_RECIPES,
  ...WEST_RECIPES,
  ...EAST_NORTHEAST_RECIPES,
  ...CENTRAL_RECIPES,
  ...GLOBAL_FASTFOOD_RECIPES,
  ...DESSERTS_BEVERAGES_RECIPES,
];

const ALL_RECIPE_IMAGE_FILES = [
  "alugadda-fry.jpg",
  "amritsari-kulcha-wiki.jpg",
  "andhra-bobbatlu-wiki.jpg",
  "andhra-fry-biryani.jpg",
  "andhra-pesarattu-upma-wiki.jpg",
  "andhra-potato-kurma.jpg",
  "andhra-punugulu-wiki.jpg",
  "andhra-tomato-pappu.jpg",
  "andhra-ulavacharu-biryani-wiki.jpg",
  "aratikaya-fry.jpg",
  "assamese-masor-tenga-wiki.jpg",
  "awadhi-mutton-biryani-wiki.jpg",
  "banarasi-tamatar-chaat-wiki.jpg",
  "bbq-chicken-pizza.jpg",
  "beerakaya-pachadi.jpg",
  "beerakaya-pappu.jpg",
  "beetroot-fry.jpg",
  "bendakaya-fry.jpg",
  "bendakaya-pachadi.jpg",
  "bendakaya-pulusu.jpg",
  "bengali-kosha-mangsho-wiki.jpg",
  "bengali-luchi-aloor-dum-wiki.jpg",
  "bengali-macher-jhol-wiki.jpg",
  "bengali-rasgulla-wiki.jpg",
  "bihari-litti-chokha-wiki.jpg",
  "bisibelebath-ai.jpg",
  "bread-upma-ai.jpg",
  "brownie.jpg",
  "burger.jpg",
  "butter-chicken.jpg",
  "cabbage-fry.jpg",
  "carrot-curry.jpg",
  "cheese-dosa.jpg",
  "chicken-chettinad-ai.jpg",
  "chicken-momos.jpg",
  "chicken-shawarma-wiki.jpg",
  "chicken-tikka-masala.jpg",
  "chilli-garlic-noodles.jpg",
  "chilli-idli-ai.jpg",
  "creamy-alfredo-pasta.jpg",
  "crispy-ghee-podi-idli-wiki.jpg",
  "curd-rice-ai.jpg",
  "dal-makhani.jpg",
  "delhi-chole-bhature-wiki.jpg",
  "dhaba-aloo-paratha-wiki.jpg",
  "dondakaya-fry.jpg",
  "dondakaya-pachadi.jpg",
  "dosakaya-pachadi.jpg",
  "dosakaya-pappu-ai.jpg",
  "drumstick-curry.jpg",
  "egg-fried-rice.jpg",
  "falafel.jpg",
  "farmhouse-pizza-wiki.jpg",
  "filter-coffee.jpg",
  "fried-kurkure-momos-wiki.jpg",
  "gajar-halwa.jpg",
  "goan-fish-curry-wiki.jpg",
  "goan-prawn-balchao-wiki.jpg",
  "goan-sol-kadhi-wiki.jpg",
  "gobi-curry.jpg",
  "gongura-mutton.jpg",
  "gongura-pachadi-ai.jpg",
  "gongura-pappu.jpg",
  "gujarati-fafda-jalebi-wiki.jpg",
  "gujarati-khaman-dhokla-wiki.jpg",
  "gujarati-khandvi-wiki.jpg",
  "gujarati-methi-thepla-wiki.jpg",
  "gujarati-undhiyu-wiki.jpg",
  "gulab-jamun.jpg",
  "gutti-vankaya.jpg",
  "hakka-noodles.jpg",
  "himachali-siddu-wiki.jpg",
  "hyderabadi-biryani.jpg",
  "idli-sambar-ai.jpg",
  "indori-poha-jalebi-wiki.jpg",
  "kadai-paneer.jpg",
  "kadak-masala-chai-wiki.jpg",
  "kakarakaya-fry.jpg",
  "kakarakaya-pulusu.jpg",
  "karnataka-maddur-vada-wiki.jpg",
  "karnataka-neer-dosa-wiki.jpg",
  "kashmiri-dum-aloo-wiki.jpg",
  "kashmiri-kahwa-wiki.jpg",
  "kashmiri-rogan-josh-wiki.jpg",
  "kashmiri-yakhni-pulao-wiki.jpg",
  "kerala-appam-veg-stew-wiki.jpg",
  "kerala-avial-wiki.jpg",
  "kerala-karimeen-pollichathu-wiki.jpg",
  "kerala-malabar-parotta-egg-roast-wiki.jpg",
  "kerala-palada-payasam-wiki.jpg",
  "kesar-kheer-wiki.jpg",
  "kolkata-biryani.jpg",
  "kolkata-chicken-kathi-roll-wiki.jpg",
  "lucknowi-galouti-kebab-wiki.jpg",
  "madurai-kothu-parotta-wiki.jpg",
  "maharashtrian-kanda-poha-wiki.jpg",
  "maharashtrian-misal-pav-wiki.jpg",
  "maharashtrian-puran-poli-wiki.jpg",
  "mamidikaya-pappu.jpg",
  "mangalorean-chicken-ghee-roast-wiki.jpg",
  "mango-lassi-wiki.jpg",
  "manipuri-eromba-wiki.jpg",
  "margherita-pizza-ai.jpg",
  "masala-dosa.jpg",
  "medu-vada-ai.jpg",
  "momos.jpg",
  "mp-bhutte-ka-kees-wiki.png",
  "mp-dal-bafla-wiki.jpg",
  "mp-malpua-wiki.jpg",
  "mumbai-pani-puri-wiki.jpg",
  "mumbai-vada-pav-wiki.jpg",
  "mushroom-curry.jpg",
  "mutton-biryani.jpg",
  "mysore-masala-dosa.jpg",
  "mysore-pak-wiki.jpg",
  "nagaland-bamboo-shoot-chicken-wiki.jpg",
  "natu-kodi-pulusu.jpg",
  "nellore-fish-curry.jpg",
  "northeast-thukpa-wiki.jpg",
  "oats-upma-ai.jpg",
  "odisha-chhena-poda-wiki.jpg",
  "odisha-dalma-wiki.jpg",
  "pad-thai-noodles.jpg",
  "palak-paneer.jpg",
  "paneer-butter-masala.jpg",
  "paneer-makhani-pizza-wiki.jpg",
  "pav-bhaji-ai.jpg",
  "pepperoni-pizza.jpg",
  "punjabi-rajma-chawal-wiki.jpg",
  "punjabi-sarson-ka-saag-wiki.jpg",
  "punjabi-sweet-lassi-wiki.jpg",
  "punjabi-tandoori-chicken-wiki.jpg",
  "rajasthani-dal-baati-churma-wiki.jpg",
  "rajasthani-gatte-ki-sabzi-wiki.jpg",
  "rajasthani-ghewar-wiki.jpg",
  "rajasthani-laal-maas-wiki.jpg",
  "rajasthani-pyaz-kachori-wiki.jpg",
  "ramen.jpg",
  "rava-dosa.jpg",
  "rava-idli.jpg",
  "royal-rasmalai-wiki.jpg",
  "royyala-iguru.jpg",
  "samosa.jpg",
  "sandwich.jpg",
  "schezwan-chicken-noodles-wiki.jpg",
  "semiya-upma-ai.jpg",
  "shahi-tukda-wiki.jpg",
  "singapore-egg-noodles-wiki.jpg",
  "sorakaya-pulusu.jpg",
  "tacos.jpg",
  "tamil-sambar-vadai-wiki.jpg",
  "tandoori-momos-wiki.jpg",
  "telangana-mutton.jpg",
  "tomato-pachadi.jpg",
  "tomato-pasta.jpg",
  "upma.jpg",
  "vankaya-pachadi.jpg",
  "vankaya-vepudu-ai.jpg",
  "veg-dum-biryani.jpg",
  "ven-pongal-wiki.jpg",
] as const;

function capitalizeWords(str: string): string {
  return str
    .split(" ")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

export function getAccurateFoodImage(lowerQuery: string, category: string): string {
  const normalized = lowerQuery.toLowerCase().trim();
  const querySlug = normalized.replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  const queryTokens = new Set(querySlug.split("-").filter((t) => t.length > 2));

  // 1. Direct or best token-overlap match across all 102 files in public/images/recipes/
  let bestFile: string | null = null;
  let bestScore = 0;

  for (const file of ALL_RECIPE_IMAGE_FILES) {
    const stem = file.replace(/\.jpg$/, "");
    if (querySlug === stem || querySlug.includes(stem) || stem.includes(querySlug)) {
      const score = stem.length + 100;
      if (score > bestScore) {
        bestScore = score;
        bestFile = file;
      }
      continue;
    }

    const stemTokens = stem.split("-").filter((t) => t.length > 2);
    let overlap = 0;
    for (const token of stemTokens) {
      if (queryTokens.has(token) || normalized.includes(token)) {
        overlap += token.length;
      }
    }
    if (overlap > 0 && overlap === stemTokens.reduce((sum, t) => sum + t.length, 0)) {
      const score = overlap + 50;
      if (score > bestScore) {
        bestScore = score;
        bestFile = file;
      }
    } else if (overlap >= 5 && overlap > bestScore) {
      bestScore = overlap;
      bestFile = file;
    }
  }

  if (bestFile) {
    return `/images/recipes/${bestFile}`;
  }

  // 2. Semantic aliases for regional terms & pan-India dishes
  if (normalized.includes("parotta")) {
    if (normalized.includes("kothu")) return "/images/recipes/madurai-kothu-parotta-wiki.jpg";
    return "/images/recipes/kerala-malabar-parotta-egg-roast-wiki.jpg";
  }
  if (normalized.includes("appam")) return "/images/recipes/kerala-appam-veg-stew-wiki.jpg";
  if (normalized.includes("avial")) return "/images/recipes/kerala-avial-wiki.jpg";
  if (normalized.includes("karimeen") || normalized.includes("pollichathu")) return "/images/recipes/kerala-karimeen-pollichathu-wiki.jpg";
  if (normalized.includes("pongal")) return "/images/recipes/ven-pongal-wiki.jpg";
  if (normalized.includes("ghee roast")) return "/images/recipes/mangalorean-chicken-ghee-roast-wiki.jpg";
  if (normalized.includes("neer dosa")) return "/images/recipes/karnataka-neer-dosa-wiki.jpg";
  if (normalized.includes("maddur")) return "/images/recipes/karnataka-maddur-vada-wiki.jpg";
  if (normalized.includes("pesarattu")) return "/images/recipes/andhra-pesarattu-upma-wiki.jpg";
  if (normalized.includes("punugulu")) return "/images/recipes/andhra-punugulu-wiki.jpg";
  if (normalized.includes("ulavacharu")) return "/images/recipes/andhra-ulavacharu-biryani-wiki.jpg";
  if (normalized.includes("dhokla") || normalized.includes("khaman")) return "/images/recipes/gujarati-khaman-dhokla-wiki.jpg";
  if (normalized.includes("undhiyu")) return "/images/recipes/gujarati-undhiyu-wiki.jpg";
  if (normalized.includes("thepla")) return "/images/recipes/gujarati-methi-thepla-wiki.jpg";
  if (normalized.includes("khandvi")) return "/images/recipes/gujarati-khandvi-wiki.jpg";
  if (normalized.includes("fafda") || normalized.includes("jalebi")) {
    if (normalized.includes("poha")) return "/images/recipes/indori-poha-jalebi-wiki.jpg";
    return "/images/recipes/gujarati-fafda-jalebi-wiki.jpg";
  }
  if (normalized.includes("baati") || normalized.includes("churma")) return "/images/recipes/rajasthani-dal-baati-churma-wiki.jpg";
  if (normalized.includes("bafla")) return "/images/recipes/mp-dal-bafla-wiki.jpg";
  if (normalized.includes("laal maas")) return "/images/recipes/rajasthani-laal-maas-wiki.jpg";
  if (normalized.includes("gatte")) return "/images/recipes/rajasthani-gatte-ki-sabzi-wiki.jpg";
  if (normalized.includes("kachori")) return "/images/recipes/rajasthani-pyaz-kachori-wiki.jpg";
  if (normalized.includes("misal")) return "/images/recipes/maharashtrian-misal-pav-wiki.jpg";
  if (normalized.includes("balchao")) return "/images/recipes/goan-prawn-balchao-wiki.jpg";
  if (normalized.includes("xitti kodi") || (normalized.includes("goan") && normalized.includes("fish"))) return "/images/recipes/goan-fish-curry-wiki.jpg";
  if (normalized.includes("sol kadhi")) return "/images/recipes/goan-sol-kadhi-wiki.jpg";
  if (normalized.includes("sarson") || normalized.includes("makki")) return "/images/recipes/punjabi-sarson-ka-saag-wiki.jpg";
  if (normalized.includes("kulcha")) return "/images/recipes/amritsari-kulcha-wiki.jpg";
  if (normalized.includes("tandoori")) return "/images/recipes/punjabi-tandoori-chicken-wiki.jpg";
  if (normalized.includes("rajma")) return "/images/recipes/punjabi-rajma-chawal-wiki.jpg";
  if (normalized.includes("dum aloo")) return "/images/recipes/kashmiri-dum-aloo-wiki.jpg";
  if (normalized.includes("yakhni")) return "/images/recipes/kashmiri-yakhni-pulao-wiki.jpg";
  if (normalized.includes("siddu")) return "/images/recipes/himachali-siddu-wiki.jpg";
  if (normalized.includes("galouti") || normalized.includes("kebab")) return "/images/recipes/lucknowi-galouti-kebab-wiki.jpg";
  if (normalized.includes("awadhi")) return "/images/recipes/awadhi-mutton-biryani-wiki.jpg";
  if (normalized.includes("tamatar chaat") || normalized.includes("banarasi")) return "/images/recipes/banarasi-tamatar-chaat-wiki.jpg";
  if (normalized.includes("litti") || normalized.includes("chokha")) return "/images/recipes/bihari-litti-chokha-wiki.jpg";
  if (normalized.includes("kosha")) return "/images/recipes/bengali-kosha-mangsho-wiki.jpg";
  if (normalized.includes("luchi") || normalized.includes("aloor dum")) return "/images/recipes/bengali-luchi-aloor-dum-wiki.jpg";
  if (normalized.includes("dalma")) return "/images/recipes/odisha-dalma-wiki.jpg";
  if (normalized.includes("masor tenga")) return "/images/recipes/assamese-masor-tenga-wiki.jpg";
  if (normalized.includes("bamboo shoot")) return "/images/recipes/nagaland-bamboo-shoot-chicken-wiki.jpg";
  if (normalized.includes("thukpa")) return "/images/recipes/northeast-thukpa-wiki.jpg";
  if (normalized.includes("eromba")) return "/images/recipes/manipuri-eromba-wiki.jpg";
  if (normalized.includes("bhutte")) return "/images/recipes/mp-bhutte-ka-kees-wiki.png";
  if (normalized.includes("palada")) return "/images/recipes/kerala-palada-payasam-wiki.jpg";
  if (normalized.includes("mysore pak")) return "/images/recipes/mysore-pak-wiki.jpg";
  if (normalized.includes("bobbatlu") || normalized.includes("bakshalu")) return "/images/recipes/andhra-bobbatlu-wiki.jpg";
  if (normalized.includes("puran poli")) return "/images/recipes/maharashtrian-puran-poli-wiki.jpg";
  if (normalized.includes("ghewar") || normalized.includes("ghevar")) return "/images/recipes/rajasthani-ghewar-wiki.jpg";
  if (normalized.includes("lassi")) {
    if (normalized.includes("mango")) return "/images/recipes/mango-lassi-wiki.jpg";
    return "/images/recipes/punjabi-sweet-lassi-wiki.jpg";
  }
  if (normalized.includes("kahwa")) return "/images/recipes/kashmiri-kahwa-wiki.jpg";
  if (normalized.includes("shahi tukda") || normalized.includes("double ka meetha")) return "/images/recipes/shahi-tukda-wiki.jpg";
  if (normalized.includes("chhena poda")) return "/images/recipes/odisha-chhena-poda-wiki.jpg";
  if (normalized.includes("rasgulla") || normalized.includes("roshogolla")) return "/images/recipes/bengali-rasgulla-wiki.jpg";
  if (normalized.includes("malpua")) return "/images/recipes/mp-malpua-wiki.jpg";
  if (normalized.includes("idli") || normalized.includes("idly")) {
    if (normalized.includes("chilli")) return "/images/recipes/chilli-idli-ai.jpg";
    if (normalized.includes("podi") || normalized.includes("ghee")) return "/images/recipes/crispy-ghee-podi-idli-wiki.jpg";
    if (normalized.includes("rava")) return "/images/recipes/rava-idli.jpg";
    return "/images/recipes/idli-sambar-ai.jpg";
  }
  if (normalized.includes("dosa") || normalized.includes("dosai")) {
    if (normalized.includes("mysore")) return "/images/recipes/mysore-masala-dosa.jpg";
    if (normalized.includes("rava")) return "/images/recipes/rava-dosa.jpg";
    if (normalized.includes("cheese")) return "/images/recipes/cheese-dosa.jpg";
    return "/images/recipes/masala-dosa.jpg";
  }
  if (normalized.includes("upma")) return "/images/recipes/upma.jpg";
  if (normalized.includes("momo") || normalized.includes("dimsum") || normalized.includes("dumpling")) return "/images/recipes/momos.jpg";
  if (normalized.includes("noodle") || normalized.includes("chowmein")) return "/images/recipes/hakka-noodles.jpg";
  if (normalized.includes("pizza")) return "/images/recipes/margherita-pizza-ai.jpg";
  if (normalized.includes("pasta") || normalized.includes("spaghetti") || normalized.includes("penne")) {
    return normalized.includes("white") || normalized.includes("alfredo")
      ? "/images/recipes/creamy-alfredo-pasta.jpg"
      : "/images/recipes/tomato-pasta.jpg";
  }
  if (normalized.includes("golgappa") || normalized.includes("puchka")) return "/images/recipes/mumbai-pani-puri-wiki.jpg";
  if (normalized.includes("biryani") || normalized.includes("pulao")) return "/images/recipes/hyderabadi-biryani.jpg";
  if (normalized.includes("prawn") || normalized.includes("shrimp")) return "/images/recipes/royyala-iguru.jpg";
  if (normalized.includes("brinjal") || normalized.includes("eggplant") || normalized.includes("baingan")) return "/images/recipes/gutti-vankaya.jpg";
  if (normalized.includes("okra") || normalized.includes("bhindi")) return "/images/recipes/bendakaya-fry.jpg";
  if (normalized.includes("ridge gourd") || normalized.includes("beerakaya")) return "/images/recipes/beerakaya-pappu.jpg";
  if (normalized.includes("bitter gourd") || normalized.includes("karela")) return "/images/recipes/kakarakaya-fry.jpg";
  if (normalized.includes("bottle gourd") || normalized.includes("lauki")) return "/images/recipes/sorakaya-pulusu.jpg";
  if (normalized.includes("ivy gourd") || normalized.includes("tindora")) return "/images/recipes/dondakaya-fry.jpg";
  if (normalized.includes("banana") && normalized.includes("fry")) return "/images/recipes/aratikaya-fry.jpg";
  if (normalized.includes("potato") || normalized.includes("aloo") || normalized.includes("alugadda")) return "/images/recipes/andhra-potato-kurma.jpg";
  if (normalized.includes("cauliflower") || normalized.includes("gobi")) return "/images/recipes/gobi-curry.jpg";
  if (normalized.includes("cabbage")) return "/images/recipes/cabbage-fry.jpg";
  if (normalized.includes("carrot")) return "/images/recipes/carrot-curry.jpg";
  if (normalized.includes("beetroot")) return "/images/recipes/beetroot-fry.jpg";
  if (normalized.includes("drumstick") || normalized.includes("moringa")) return "/images/recipes/drumstick-curry.jpg";
  if (normalized.includes("mushroom")) return "/images/recipes/mushroom-curry.jpg";
  if (normalized.includes("paneer")) return "/images/recipes/paneer-butter-masala.jpg";
  if (normalized.includes("mutton") || normalized.includes("lamb") || normalized.includes("gosht")) return "/images/recipes/telangana-mutton.jpg";
  if (normalized.includes("chicken")) return "/images/recipes/butter-chicken.jpg";
  if (normalized.includes("fish") || normalized.includes("macher") || normalized.includes("chepala")) return "/images/recipes/nellore-fish-curry.jpg";
  if (normalized.includes("tea") || normalized.includes("chai")) return "/images/recipes/kadak-masala-chai-wiki.jpg";
  if (normalized.includes("coffee")) return "/images/recipes/filter-coffee.jpg";
  if (normalized.includes("halwa")) return "/images/recipes/gajar-halwa.jpg";

  // 3. Category fallback
  if (category === "Idli") return "/images/recipes/rava-idli.jpg";
  if (category === "Dosa") return "/images/recipes/masala-dosa.jpg";
  if (category === "Upma") return "/images/recipes/upma.jpg";
  if (category === "Breakfast") return "/images/recipes/idli-sambar-ai.jpg";
  if (category === "Breads") return "/images/recipes/amritsari-kulcha-wiki.jpg";
  if (category === "Biryani") return "/images/recipes/hyderabadi-biryani.jpg";
  if (category === "Momos") return "/images/recipes/momos.jpg";
  if (category === "Noodles") return "/images/recipes/hakka-noodles.jpg";
  if (category === "Pizza") return "/images/recipes/margherita-pizza-ai.jpg";
  if (category === "Desserts") return "/images/recipes/gulab-jamun.jpg";
  if (category === "Street Food") return "/images/recipes/pav-bhaji-ai.jpg";
  if (category === "Beverages") return "/images/recipes/filter-coffee.jpg";

  return "/images/recipes/gutti-vankaya.jpg";
}

export function generateRecipeMockAi(query: string): Recipe {
  const cleanQuery = query.trim();
  const rawTitle = capitalizeWords(cleanQuery) || "Chef Special";
  const lowerQuery = cleanQuery.toLowerCase();

  const isIdli = lowerQuery.includes("idli") || lowerQuery.includes("idly");
  const isDosa = lowerQuery.includes("dosa") || lowerQuery.includes("dosai");
  const isUpma = lowerQuery.includes("upma");
  const isBiryani = lowerQuery.includes("biryani");
  const isMomos = lowerQuery.includes("momo") || lowerQuery.includes("dumpling");
  const isNoodles = lowerQuery.includes("noodle") || lowerQuery.includes("chowmein");
  const isPizza = lowerQuery.includes("pizza");
  const isDessert =
    lowerQuery.includes("halwa") ||
    lowerQuery.includes("kheer") ||
    lowerQuery.includes("jamun") ||
    lowerQuery.includes("rasmalai") ||
    lowerQuery.includes("brownie");
  const isBeverage =
    lowerQuery.includes("coffee") ||
    lowerQuery.includes("chai") ||
    lowerQuery.includes("lassi") ||
    lowerQuery.includes("tea");

  let category = "Curries";
  if (isIdli) category = "Idli";
  else if (isDosa) category = "Dosa";
  else if (isUpma) category = "Upma";
  else if (isBiryani) category = "Biryani";
  else if (isMomos) category = "Momos";
  else if (isNoodles) category = "Noodles";
  else if (isPizza) category = "Pizza";
  else if (isDessert) category = "Desserts";
  else if (isBeverage) category = "Beverages";

  const heroImage = getAccurateFoodImage(lowerQuery, category);
  const isVeg = !/(chicken|egg|fish|mutton|meat|prawn|kodi|mamsam|chepala|royyala|keema|gosht|pepperoni|sausage|bacon|pork|beef|lamb|seafood|crab)/i.test(
    lowerQuery
  );

  return {
    id: `mock-ai-${lowerQuery.replace(/[^a-z0-9]+/g, "-")}`,
    title: `Authentic ${rawTitle}`,
    description: `Traditional home-style preparation for ${rawTitle} with balanced aromatics, step timers, and grocery search support.`,
    cuisine: "Regional / Homemade",
    category,
    isVeg,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    prepMinutes: 10,
    cookMinutes: 15,
    spiceLevel: "Medium",
    servings: 3,
    heroImage,
    ingredients: [
      { name: `Fresh ${rawTitle} Base Ingredients`, amount: 500, unit: "g", searchQuery: rawTitle },
      { name: "Onions, Ginger & Garlic", amount: 1, unit: "cup", searchQuery: "Red Onion" },
      { name: "Aromatic Spices & Herbs", amount: 2, unit: "tbsp", searchQuery: "Garam Masala" },
      { name: "Desi Ghee or Cooking Oil", amount: 2, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prep & Wash Base Ingredients",
        instruction: `Measure, rinse, and dice the ${rawTitle.toLowerCase()} base ingredients into even pieces along with finely chopped onions, ginger, and garlic.`,
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Heat Ghee & Sauté Aromatics",
        instruction:
          "Heat desi ghee or oil in a heavy pan on medium flame and sauté onions, ginger, and garlic for 4 minutes until translucent and lightly golden.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Bloom Spices & Sear Base",
        instruction: `Stir in aromatic spices for 30 seconds until fragrant, then add the ${rawTitle.toLowerCase()} base ingredients and sear on medium heat for 4 minutes.`,
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Simmer Covered Until Tender",
        instruction:
          "Add a splash of warm water if needed, cover with a lid, and simmer on medium-low flame for 6–8 minutes until tender and rich.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Garnish & Serve Hot",
        instruction:
          "Finish with fresh chopped herbs and a light drizzle of ghee, and serve steaming hot.",
        duration: 0,
      },
    ],
    variants: ["hyderabadi-dum-biryani", "paneer-butter-masala", "classic-masala-dosa"],
    isMockAi: true,
  };
}

export function matchesStateFilter(recipe: Recipe, stateFilter: string): boolean {
  if (!stateFilter || stateFilter === "All States") return true;
  const hay = `${recipe.cuisine} ${recipe.title} ${recipe.id}`.toLowerCase();
  switch (stateFilter) {
    case "Andhra & Telangana":
      return (
        hay.includes("andhra") ||
        hay.includes("telangana") ||
        hay.includes("hyderabad") ||
        hay.includes("nellore") ||
        hay.includes("guntur")
      );
    case "Kerala":
      return hay.includes("kerala") || hay.includes("malabar") || hay.includes("karimeen");
    case "Tamil Nadu":
      return (
        hay.includes("tamil") ||
        hay.includes("chettinad") ||
        hay.includes("madurai") ||
        recipe.id === "ven-pongal" ||
        recipe.id === "idli-sambar-delight" ||
        recipe.id === "medu-vada-sambar" ||
        recipe.id === "south-indian-filter-coffee"
      );
    case "Karnataka":
      return (
        hay.includes("karnataka") ||
        hay.includes("bangalore") ||
        hay.includes("mysore") ||
        hay.includes("mangalorean") ||
        hay.includes("maddur") ||
        hay.includes("neer dosa")
      );
    case "Maharashtra & Goa":
      return (
        hay.includes("maharashtrian") ||
        hay.includes("mumbai") ||
        hay.includes("bombay") ||
        hay.includes("goan") ||
        hay.includes("konkani") ||
        hay.includes("kolhapuri")
      );
    case "Gujarat":
      return hay.includes("gujarat") || hay.includes("surti");
    case "Rajasthan":
      return hay.includes("rajasthan") || hay.includes("jodhpuri") || hay.includes("jaipuri");
    case "Punjab & Delhi":
      return (
        hay.includes("punjabi") ||
        hay.includes("delhi") ||
        hay.includes("amritsari") ||
        hay.includes("dhaba") ||
        recipe.id === "butter-chicken" ||
        recipe.id === "paneer-butter-masala"
      );
    case "Kashmir":
      return hay.includes("kashmiri") || hay.includes("himachali");
    case "UP & Bihar":
      return (
        hay.includes("uttar pradesh") ||
        hay.includes("bihari") ||
        hay.includes("lucknowi") ||
        hay.includes("awadhi") ||
        hay.includes("banarasi")
      );
    case "Bengal & Odisha":
      return (
        hay.includes("bengali") ||
        hay.includes("kolkata") ||
        hay.includes("odisha") ||
        hay.includes("royal-rasmalai")
      );
    case "MP":
      return hay.includes("madhya pradesh") || hay.includes("indori") || hay.includes("mp-");
    case "Northeast":
      return (
        hay.includes("assam") ||
        hay.includes("nagaland") ||
        hay.includes("sikkim") ||
        hay.includes("manipur") ||
        hay.includes("northeast") ||
        hay.includes("thukpa") ||
        hay.includes("eromba")
      );
    default:
      return true;
  }
}

export function filterPreseededRecipes(
  recipesList: Recipe[],
  query: string,
  categoryFilter?: string,
  timeFilter?: string,
  vegFilter?: boolean,
  stateFilter?: string
): Recipe[] {
  const term = query.toLowerCase().trim();
  let results = recipesList;

  if (term) {
    const exactTitleMatches = results.filter(
      (r) =>
        r.title.toLowerCase().includes(term) ||
        Boolean(r.englishName && r.englishName.toLowerCase().includes(term)) ||
        Object.values(r.regionalTitles || {}).some((rt) =>
          Boolean(rt && rt.toLowerCase().includes(term))
        ) ||
        Boolean(r.searchAliases?.some((alias) => alias.toLowerCase().includes(term)))
    );
    const categoryMatches = results.filter(
      (r) =>
        (r.category.toLowerCase().includes(term) || r.cuisine.toLowerCase().includes(term)) &&
        !exactTitleMatches.includes(r)
    );
    const ingredientMatches = results.filter(
      (r) =>
        r.ingredients.some((ing) => ing.name.toLowerCase().includes(term)) &&
        !exactTitleMatches.includes(r) &&
        !categoryMatches.includes(r)
    );

    results = [...exactTitleMatches, ...categoryMatches, ...ingredientMatches];
  }

  if (categoryFilter && categoryFilter !== "All") {
    results = results.filter((r) => r.category.toLowerCase() === categoryFilter.toLowerCase());
  }

  if (vegFilter) {
    results = results.filter((r) => r.isVeg === true);
  }

  if (timeFilter && timeFilter !== "All") {
    results = results.filter((r) => {
      const total = r.prepMinutes + r.cookMinutes;
      if (timeFilter === "<15 mins") return total <= 15;
      if (timeFilter === "<30 mins") return total <= 30;
      if (timeFilter === "45+ mins") return total >= 45;
      return true;
    });
  }

  if (stateFilter && stateFilter !== "All States") {
    results = results.filter((r) => matchesStateFilter(r, stateFilter));
  }

  return results;
}

export function searchRecipes(
  query: string,
  categoryFilter?: string,
  timeFilter?: string,
  vegFilter?: boolean,
  stateFilter?: string
): Recipe[] {
  const term = query.toLowerCase().trim();
  const results = filterPreseededRecipes(
    PRESEEDED_RECIPES,
    query,
    categoryFilter,
    timeFilter,
    vegFilter,
    stateFilter
  );

  if (results.length === 0 && term.length > 1) {
    return [generateRecipeMockAi(query)];
  }

  return results;
}

export function getRecipeById(id: string): Recipe | undefined {
  const preseeded = PRESEEDED_RECIPES.find((r) => r.id === id);
  if (preseeded) return preseeded;

  if (id.startsWith("mock-ai-")) {
    const rawQuery = id.replace("mock-ai-", "").replace(/-/g, " ");
    return generateRecipeMockAi(rawQuery);
  }

  const slugMatch = PRESEEDED_RECIPES.find(
    (r) => r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") === id
  );
  if (slugMatch) return slugMatch;

  return undefined;
}
