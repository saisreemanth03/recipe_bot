export interface Ingredient {
  name: string;
  amount: number | null;
  unit: string;
  searchQuery?: string;
}

export interface Step {
  stepNumber: number;
  title: string;
  instruction: string;
  duration: number;
}

export type SpiceLevel = "Mild" | "Medium" | "Spicy" | "Fiery";

export type RegionId =
  | "hyderabad"
  | "delhi"
  | "mumbai"
  | "bengaluru"
  | "chennai"
  | "kolkata"
  | "kerala"
  | "gujarat"
  | "rajasthan"
  | "punjab"
  | "goa"
  | "up-bihar"
  | "odisha"
  | "mp"
  | "northeast";

export interface Recipe {
  id: string;
  title: string;
  englishName?: string;
  regionalTitles?: Partial<Record<RegionId, string>>;
  searchAliases?: string[];
  description: string;
  cuisine: string;
  category: string;
  isVeg: boolean;
  difficulty: "Easy" | "Medium" | "Hard";
  prepTime: string;
  cookTime: string;
  prepMinutes: number;
  cookMinutes: number;
  spiceLevel: SpiceLevel;
  servings: number;
  heroImage: string;
  ingredients: Ingredient[];
  steps: Step[];
  variants: string[];
  videoQuery?: string;
  youtubeVideoIds?: Partial<Record<string, string>>;
  isMockAi?: boolean;
}
