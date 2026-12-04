import { NextResponse } from "next/server";
import {
  generateRecipeMockAi,
  getAccurateFoodImage,
  type Recipe,
  type SpiceLevel,
} from "@/data/recipes";

interface GenerateRequestBody {
  query?: string;
}

interface GeminiRecipePayload {
  title?: string;
  description?: string;
  cuisine?: string;
  category?: string;
  isVeg?: boolean;
  difficulty?: "Easy" | "Medium" | "Hard";
  prepMinutes?: number;
  cookMinutes?: number;
  spiceLevel?: SpiceLevel;
  servings?: number;
  videoQuery?: string;
  ingredients?: Array<{
    name?: string;
    amount?: number | null;
    unit?: string;
    searchQuery?: string;
  }>;
  steps?: Array<{
    stepNumber?: number;
    title?: string;
    instruction?: string;
    duration?: number;
  }>;
}

const VALID_CATEGORIES = [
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

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function POST(request: Request) {
  let query = "";
  try {
    const body = (await request.json()) as GenerateRequestBody;
    query = (body.query || "").trim();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (query.length < 2) {
    return NextResponse.json(
      { error: "Query must be at least 2 characters" },
      { status: 400 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const fallback = generateRecipeMockAi(query);
    return NextResponse.json({ recipe: fallback, source: "fallback" });
  }

  const prompt = `Create an authentic, practical home-cooking recipe for "${query}".
Return ONLY valid JSON matching this exact shape:
{
  "title": "string",
  "description": "string (1-2 concise sentences)",
  "cuisine": "string (e.g. South Indian / Andhra / Vegetarian)",
  "category": "one of: ${VALID_CATEGORIES.join(", ")}",
  "isVeg": boolean,
  "difficulty": "Easy" | "Medium" | "Hard",
  "prepMinutes": number,
  "cookMinutes": number,
  "spiceLevel": "Mild" | "Medium" | "Spicy" | "Fiery",
  "servings": number (2-4),
  "videoQuery": "string (best YouTube search phrase)",
  "ingredients": [
    {
      "name": "human-readable ingredient name",
      "amount": number or null,
      "unit": "cups | tbsp | tsp | g | ml | pcs | pinch",
      "searchQuery": "clean grocery store SKU name like Fresh Coconut or Basmati Rice"
    }
  ],
  "steps": [
    {
      "stepNumber": 1,
      "title": "short step title",
      "instruction": "clear cooking instruction",
      "duration": number (seconds, 60-1800)
    }
  ]
}`;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
        apiKey
      )}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.5,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API returned ${response.status}`);
    }

    const data = (await response.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };

    const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) {
      throw new Error("Empty Gemini response");
    }

    const parsed = JSON.parse(rawText) as GeminiRecipePayload;
    const category = VALID_CATEGORIES.includes(parsed.category || "")
      ? (parsed.category as string)
      : "Curries";
    const prepMinutes = Math.max(5, Math.round(Number(parsed.prepMinutes) || 15));
    const cookMinutes = Math.max(0, Math.round(Number(parsed.cookMinutes) || 20));
    const difficulty =
      parsed.difficulty === "Easy" ||
      parsed.difficulty === "Medium" ||
      parsed.difficulty === "Hard"
        ? parsed.difficulty
        : "Medium";
    const spiceLevel: SpiceLevel =
      parsed.spiceLevel === "Mild" ||
      parsed.spiceLevel === "Medium" ||
      parsed.spiceLevel === "Spicy" ||
      parsed.spiceLevel === "Fiery"
        ? parsed.spiceLevel
        : "Medium";

    const title = (parsed.title || query).trim();
    const slug = slugify(title) || slugify(query) || "chef-special";

    const recipe: Recipe = {
      id: `ai-${slug}`,
      title,
      description:
        parsed.description ||
        `Home-style recipe for ${title} with scaled ingredients and step timers.`,
      cuisine: parsed.cuisine || "Indian / Homemade",
      category,
      isVeg: typeof parsed.isVeg === "boolean" ? parsed.isVeg : true,
      difficulty,
      prepTime: `${prepMinutes} mins`,
      cookTime: `${cookMinutes} mins`,
      prepMinutes,
      cookMinutes,
      spiceLevel,
      servings: Math.max(1, Math.round(Number(parsed.servings) || 3)),
      heroImage: getAccurateFoodImage(`${query} ${title}`.toLowerCase(), category),
      ingredients:
        Array.isArray(parsed.ingredients) && parsed.ingredients.length > 0
          ? parsed.ingredients.map((ing) => ({
              name: ing.name || "Ingredient",
              amount: typeof ing.amount === "number" ? ing.amount : null,
              unit: ing.unit || "",
              searchQuery: ing.searchQuery || ing.name || "Grocery",
            }))
          : generateRecipeMockAi(query).ingredients,
      steps:
        Array.isArray(parsed.steps) && parsed.steps.length > 0
          ? parsed.steps.map((s, idx) => ({
              stepNumber: s.stepNumber || idx + 1,
              title: s.title || `Step ${idx + 1}`,
              instruction: s.instruction || "Continue cooking carefully.",
              duration: Math.max(30, Math.round(Number(s.duration) || 180)),
            }))
          : generateRecipeMockAi(query).steps,
      variants: ["hyderabadi-dum-biryani", "paneer-butter-masala", "classic-masala-dosa"],
      videoQuery: parsed.videoQuery || title,
      isMockAi: true,
    };

    return NextResponse.json({ recipe, source: "gemini" });
  } catch (error) {
    console.warn("Gemini generation failed, using fallback:", error);
    const fallback = generateRecipeMockAi(query);
    return NextResponse.json({ recipe: fallback, source: "fallback" });
  }
}
