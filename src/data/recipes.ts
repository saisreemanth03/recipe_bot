export interface Ingredient {
  name: string;
  amount: number | null;
  unit: string;
}

export interface Step {
  stepNumber: number;
  title: string;
  instruction: string;
  duration: number;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  cuisine: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  prepTime: string;
  cookTime: string;
  servings: number;
  heroImage: string;
  ingredients: Ingredient[];
  steps: Step[];
  variants: string[];
  videoQuery?: string;
  isMockAi?: boolean;
}

export const PRESEEDED_RECIPES: Recipe[] = [
  // =========================================================================
  // 1. BENDAKAYA (OKRA / BHINDI) VARIETIES: Pulusu, Fry, Chutney
  // =========================================================================
  {
    id: "bendakaya-pulusu-okra",
    title: "Andhra Bendakaya Pulusu (Okra Tamarind Stew)",
    description: "Tender whole okra pieces slow-simmered in a sweet, tangy, and fiery tamarind broth with jaggery, fenugreek, shallots, and green chilies.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/bendakaya-pulusu.jpg",
    ingredients: [
      { name: "Okra / Bendakaya (cut into 2-inch pieces)", amount: 300, unit: "g" },
      { name: "Thick Tamarind Extract (Chintapandu)", amount: 1, unit: "cup" },
      { name: "Jaggery (Bellam)", amount: 1, unit: "tbsp" },
      { name: "Methi-Mustard Seeds", amount: 1, unit: "tsp" },
      { name: "Shallots & Slit Green Chilies", amount: 1, unit: "cup" },
      { name: "Curry Leaves & Coriander", amount: 0.5, unit: "cup" }
    ],
    steps: [
      { stepNumber: 1, title: "Sauté Okra", instruction: "Lightly sauté okra in 1 tbsp oil to eliminate stickiness.", duration: 300 },
      { stepNumber: 2, title: "Simmer Pulusu", instruction: "Add tamarind extract, jaggery, turmeric, chili powder, and water. Simmer on medium-low heat for 15 mins.", duration: 900 }
    ],
    variants: ["bendakaya-vepudu-fry", "bendakaya-roti-pachadi"]
  },
  {
    id: "bendakaya-vepudu-fry",
    title: "Andhra Bendakaya Vepudu (Crispy Okra Fry)",
    description: "Crispy thinly sliced okra roundels pan-fried to non-slimy perfection, tossed with golden roasted peanuts, crushed garlic cloves, curry leaves, and spicy red chili podi.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 3,
    heroImage: "/images/recipes/bendakaya-fry.jpg",
    ingredients: [
      { name: "Fresh Okra / Bendakaya (sliced into thin rounds)", amount: 350, unit: "g" },
      { name: "Roasted Peanuts (Pallilu)", amount: 3, unit: "tbsp" },
      { name: "Crushed Garlic Cloves", amount: 6, unit: "pcs" },
      { name: "Spicy Red Chili Podi & Cumin", amount: 1.5, unit: "tbsp" },
      { name: "Curry Leaves & Oil", amount: 3, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Crisp Okra Slices", instruction: "Sauté sliced okra on medium flame in oil until crisp and deep green without covering.", duration: 600 },
      { stepNumber: 2, title: "Toss with Peanuts & Podi", instruction: "Add crushed garlic, roasted peanuts, curry leaves, and spicy podi. Toss for 3 minutes.", duration: 180 }
    ],
    variants: ["bendakaya-pulusu-okra", "bendakaya-roti-pachadi"]
  },
  {
    id: "bendakaya-roti-pachadi",
    title: "Andhra Bendakaya Roti Pachadi (Roasted Okra Chutney)",
    description: "Authentic village-style roti chutney made with roasted okra, green chilies, garlic, and tamarind pounded coarsely in a stone mortar and tempered with ghee.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 4,
    heroImage: "/images/recipes/bendakaya-pachadi.jpg",
    ingredients: [
      { name: "Okra / Bendakaya (chopped)", amount: 250, unit: "g" },
      { name: "Green Chilies (roasted)", amount: 6, unit: "pcs" },
      { name: "Tamarind & Garlic Cloves", amount: 1, unit: "tbsp" },
      { name: "Desi Ghee Popu (Mustard, Cumin, Red Chili)", amount: 1.5, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast Ingredients", instruction: "Sauté okra, green chilies, and garlic until tender.", duration: 360 },
      { stepNumber: 2, title: "Coarsely Grind & Temper", instruction: "Pulse in a mixer with tamarind and salt. Pour hot ghee popu on top.", duration: 120 }
    ],
    variants: ["bendakaya-pulusu-okra", "bendakaya-vepudu-fry"]
  },

  // =========================================================================
  // 2. VANKAYA (BRINJAL / EGGPLANT) VARIETIES: Gutti Kura, Fry, Chutney
  // =========================================================================
  {
    id: "gutti-vankaya-kura",
    title: "Andhra Gutti Vankaya Kura (Stuffed Brinjal Curry)",
    description: "Tender small purple baby brinjals slit and stuffed with a rich roasted peanut, white sesame, desiccated coconut, and tamarind masala paste.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "25 mins",
    servings: 3,
    heroImage: "/images/recipes/gutti-vankaya.jpg",
    ingredients: [
      { name: "Small Purple Brinjals (Vankayalu)", amount: 8, unit: "pcs" },
      { name: "Roasted Peanuts (Pallilu)", amount: 3, unit: "tbsp" },
      { name: "White Sesame Seeds (Nuvvulu)", amount: 2, unit: "tbsp" },
      { name: "Grated Coconut & Tamarind", amount: 3, unit: "tbsp" },
      { name: "Groundnut Oil", amount: 4, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Grind Masala & Stuff", instruction: "Roast peanuts, sesame, coconut, spices. Grind with tamarind, stuff into brinjals.", duration: 480 },
      { stepNumber: 2, title: "Simmer in Gravy", instruction: "Slow-cook stuffed brinjals in pan with remaining masala and 1 cup water for 15 mins.", duration: 900 }
    ],
    variants: ["vankaya-vepudu-fry", "vankaya-roti-pachadi"]
  },
  {
    id: "vankaya-vepudu-fry",
    title: "Andhra Vankaya Vepudu (Spicy Brinjal Fry)",
    description: "Diced purple eggplants roasted on tawa until tender and caramelized, tossed with crushed garlic, roasted peanut powder, and Andhra red chili podi.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 3,
    heroImage: "/images/recipes/vankaya-vepudu.jpg",
    ingredients: [
      { name: "Brinjals (cubed)", amount: 350, unit: "g" },
      { name: "Garlic & Peanut Podi", amount: 2.5, unit: "tbsp" },
      { name: "Curry Leaves & Mustard Seeds", amount: 1, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast Brinjal", instruction: "Sauté brinjal cubes in oil on medium heat until golden brown. Sprinkle podi and toss for 2 mins.", duration: 600 }
    ],
    variants: ["gutti-vankaya-kura", "vankaya-roti-pachadi"]
  },
  {
    id: "vankaya-roti-pachadi",
    title: "Andhra Vankaya Roti Pachadi (Smoky Roasted Brinjal Chutney)",
    description: "Fire-roasted whole brinjal mashed with roasted green chilies, garlic, tamarind, and tempered with crunchy mustard seeds and curry leaves.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 3,
    heroImage: "/images/recipes/vankaya-pachadi.jpg",
    ingredients: [
      { name: "Large Eggplant (fire-roasted & peeled)", amount: 1, unit: "large" },
      { name: "Green Chilies & Garlic", amount: 6, unit: "pcs" },
      { name: "Ghee Popu Tempering", amount: 1.5, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast & Mash", instruction: "Roast eggplant on open flame. Mash with roasted green chilies, garlic, and add ghee tempering.", duration: 480 }
    ],
    variants: ["gutti-vankaya-kura", "vankaya-vepudu-fry"]
  },

  // =========================================================================
  // 3. KAKARAKAYA (BITTER GOURD) VARIETIES: Fry & Pulusu
  // =========================================================================
  {
    id: "kakarakaya-vepudu-fry",
    title: "Andhra Kakarakaya Vepudu (Crispy Bitter Gourd Fry)",
    description: "Thinly sliced bitter gourd roundels pan-fried until golden and crunchy, tossed with roasted peanut powder, garlic, and spicy red chili podi.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 2,
    heroImage: "/images/recipes/kakarakaya-fry.jpg",
    ingredients: [
      { name: "Bitter Gourd (Kakarakaya sliced thin)", amount: 300, unit: "g" },
      { name: "Garlic & Peanut Podi", amount: 3, unit: "tbsp" },
      { name: "Curry Leaves & Oil", amount: 3, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Crisp Bitter Gourd", instruction: "Sauté bitter gourd in oil until crisp and golden. Mix in garlic peanut podi.", duration: 600 }
    ],
    variants: ["kakarakaya-pulusu-stew", "bendakaya-vepudu-fry"]
  },
  {
    id: "kakarakaya-pulusu-stew",
    title: "Andhra Kakarakaya Pulusu (Sweet & Tangy Bitter Gourd Stew)",
    description: "Sliced bitter gourd cooked in rich jaggery-tamarind sauce with fenugreek and shallots, balancing bitterness into an addictive sweet-sour curry.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/kakarakaya-pulusu.jpg",
    ingredients: [
      { name: "Bitter Gourd (sliced)", amount: 300, unit: "g" },
      { name: "Tamarind Extract & Jaggery", amount: 1.5, unit: "cups" },
      { name: "Methi Powder & Onions", amount: 1, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer Pulusu", instruction: "Cook bitter gourd in jaggery tamarind water with spices for 15 minutes.", duration: 900 }
    ],
    variants: ["kakarakaya-vepudu-fry", "bendakaya-pulusu-okra"]
  },

  // =========================================================================
  // 4. DOSAKAYA (YELLOW CUCUMBER) VARIETIES: Dal & Chutney
  // =========================================================================
  {
    id: "dosakaya-pappu-dal",
    title: "Andhra Dosakaya Pappu (Yellow Cucumber Dal)",
    description: "Creamy toor dal cooked with crisp, tangy yellow cucumber (Dosakaya) cubes and finished with a sizzling desi ghee and garlic popu.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/dosakaya-pappu.jpg",
    ingredients: [
      { name: "Toor Dal", amount: 1, unit: "cup" },
      { name: "Yellow Cucumber / Dosakaya (diced)", amount: 1.5, unit: "cups" },
      { name: "Green Chilies, Garlic & Ghee", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Cook Dal with Dosakaya", instruction: "Pressure cook toor dal with cucumber cubes and green chilies. Mash lightly and add ghee popu.", duration: 600 }
    ],
    variants: ["dosakaya-roti-pachadi", "andhra-tomato-pappu"]
  },
  {
    id: "dosakaya-roti-pachadi",
    title: "Andhra Dosakaya Roti Pachadi (Crunchy Cucumber Chutney)",
    description: "A beloved Andhra classic featuring crunchy raw yellow cucumber cubes mixed into a fiery roasted green chili, garlic, and tamarind chutney base.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "5 mins",
    servings: 4,
    heroImage: "/images/recipes/dosakaya-pachadi.jpg",
    ingredients: [
      { name: "Yellow Cucumber (finely diced)", amount: 2, unit: "cups" },
      { name: "Roasted Green Chili-Garlic Paste", amount: 3, unit: "tbsp" },
      { name: "Ghee Popu Tempering", amount: 1.5, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Mix with Chutney Base", instruction: "Pound roasted chilies with garlic and tamarind. Fold in crunchy raw dosakaya pieces and add popu.", duration: 300 }
    ],
    variants: ["dosakaya-pappu-dal", "andhra-tomato-pachadi"]
  },

  // =========================================================================
  // 5. DONDAKAYA (IVY GOURD / TINDORA) VARIETIES: Fry & Chutney
  // =========================================================================
  {
    id: "dondakaya-vepudu-fry",
    title: "Andhra Dondakaya Vepudu (Crispy Ivy Gourd Fry with Cashews)",
    description: "Thinly sliced tindora (ivy gourd) pan-fried until crisp and caramelized, tossed with crunchy roasted cashews, crushed garlic, and spicy podi.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 3,
    heroImage: "/images/recipes/dondakaya-fry.jpg",
    ingredients: [
      { name: "Dondakaya / Tindora (sliced thin lengthwise)", amount: 350, unit: "g" },
      { name: "Cashews (split & roasted)", amount: 3, unit: "tbsp" },
      { name: "Garlic, Chili Powder & Curry Leaves", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast Dondakaya", instruction: "Fry sliced dondakaya in oil on medium flame until crispy. Toss with roasted cashews and podi.", duration: 600 }
    ],
    variants: ["dondakaya-roti-pachadi", "bendakaya-vepudu-fry"]
  },
  {
    id: "dondakaya-roti-pachadi",
    title: "Andhra Dondakaya Roti Pachadi (Ivy Gourd Chutney)",
    description: "Roasted ivy gourd cooked with green chilies, coriander, tamarind, and crushed into a rustic chutney tempered with ghee.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 3,
    heroImage: "/images/recipes/dondakaya-pachadi.jpg",
    ingredients: [
      { name: "Dondakaya (chopped & sautéed)", amount: 250, unit: "g" },
      { name: "Green Chilies, Garlic & Tamarind", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Grind & Temper", instruction: "Sauté dondakaya and green chilies. Grind coarsely and temper with mustard and curry leaves.", duration: 360 }
    ],
    variants: ["dondakaya-vepudu-fry", "beerakaya-roti-pachadi"]
  },

  // =========================================================================
  // 6. BEERAKAYA & SORAKAYA VARIETIES
  // =========================================================================
  {
    id: "beerakaya-pappu-dal",
    title: "Andhra Beerakaya Pappu (Ridge Gourd Dal)",
    description: "Mild, sweet, and comforting toor dal cooked with tender ridge gourd cubes, green chilies, and garlic ghee popu.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/beerakaya-pappu.jpg",
    ingredients: [
      { name: "Toor Dal", amount: 1, unit: "cup" },
      { name: "Ridge Gourd / Beerakaya (peeled & cubed)", amount: 2, unit: "cups" }
    ],
    steps: [
      { stepNumber: 1, title: "Cook Dal & Ridge Gourd", instruction: "Pressure cook dal with ridge gourd pieces. Add garlic ghee popu.", duration: 600 }
    ],
    variants: ["beerakaya-roti-pachadi", "sorakaya-pulusu-stew"]
  },
  {
    id: "beerakaya-roti-pachadi",
    title: "Andhra Beerakaya Roti Pachadi (Ridge Gourd Peel & Flesh Chutney)",
    description: "Wholesome chutney made by roasting tender ridge gourd and fiber-rich peel with green chilies, tamarind, and garlic.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 3,
    heroImage: "/images/recipes/beerakaya-pachadi.jpg",
    ingredients: [
      { name: "Ridge Gourd (chopped)", amount: 300, unit: "g" },
      { name: "Roasted Green Chilies & Garlic", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast & Grind", instruction: "Sauté ridge gourd with green chilies. Grind into coarse chutney and add popu.", duration: 360 }
    ],
    variants: ["beerakaya-pappu-dal", "dondakaya-roti-pachadi"]
  },
  {
    id: "sorakaya-pulusu-stew",
    title: "Andhra Sorakaya Pulusu (Bottle Gourd Tamarind Stew)",
    description: "Melt-in-mouth tender bottle gourd (Lauki / Anapakaya) chunks cooked in a sweet-tangy tamarind broth with jaggery, onions, and curry leaves.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/sorakaya-pulusu.jpg",
    ingredients: [
      { name: "Bottle Gourd / Sorakaya (cubed)", amount: 350, unit: "g" },
      { name: "Tamarind Extract & Jaggery", amount: 1.5, unit: "cups" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer Bottle Gourd", instruction: "Cook bottle gourd cubes in tamarind-jaggery water for 15 mins.", duration: 900 }
    ],
    variants: ["bendakaya-pulusu-okra", "kakarakaya-pulusu-stew"]
  },

  // =========================================================================
  // 7. ALUGADDA (POTATO) VARIETIES: Kurma & Fry
  // =========================================================================
  {
    id: "andhra-aloo-kurma",
    title: "Andhra Style Alugadda Korma (Potato Kurma)",
    description: "Creamy coconut and poppy seed potato kurma cooked with whole spices, perfect with hot Poori, Chapati, or Baghara Rice.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 3,
    heroImage: "/images/recipes/andhra-potato-kurma.jpg",
    ingredients: [
      { name: "Boiled Potatoes (diced)", amount: 3, unit: "large" },
      { name: "Coconut & Poppy Seed Paste", amount: 0.5, unit: "cup" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer Kurma", instruction: "Simmer coconut paste, spices, and boiled potatoes for 8 mins.", duration: 480 }
    ],
    variants: ["alugadda-vepudu-fry", "gutti-vankaya-kura"]
  },
  {
    id: "alugadda-vepudu-fry",
    title: "Andhra Alugadda Vepudu (Crispy Potato Roast Fry)",
    description: "Diced potatoes pan-roasted on high heat until golden brown and crispy, tossed with crushed garlic, roasted cumin, and Andhra red chili podi.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 3,
    heroImage: "/images/recipes/alugadda-fry.jpg",
    ingredients: [
      { name: "Potatoes (cubed)", amount: 400, unit: "g" },
      { name: "Garlic, Red Chili Podi & Curry Leaves", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Crisp Potatoes", instruction: "Roast potato cubes in oil until crisp and golden. Toss with garlic podi.", duration: 600 }
    ],
    variants: ["andhra-aloo-kurma", "bendakaya-vepudu-fry"]
  },

  // =========================================================================
  // 8. TOMATO & GONGURA VARIETIES: Dals & World-Famous Pachadis
  // =========================================================================
  {
    id: "andhra-tomato-pappu",
    title: "Andhra Tomato Pappu (Tomato Dal)",
    description: "The ultimate Telugu comfort food. Creamy toor dal cooked with ripe juicy tomatoes, garlic, and tempered with sizzling ghee, mustard seeds, cumin, and whole red chilies.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/andhra-tomato-pappu.jpg",
    ingredients: [
      { name: "Toor Dal (Kandi Pappu)", amount: 1, unit: "cup" },
      { name: "Ripe Red Tomatoes (chopped)", amount: 3, unit: "large" },
      { name: "Garlic Cloves & Desi Ghee", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Cook Dal & Tomatoes", instruction: "Pressure cook toor dal with tomatoes and green chilies. Add sizzling garlic ghee popu.", duration: 600 }
    ],
    variants: ["andhra-tomato-pachadi", "andhra-gongura-pappu"]
  },
  {
    id: "andhra-tomato-pachadi",
    title: "Andhra Tomato Roti Pachadi (Fiery Tomato Chutney)",
    description: "Fiery red Andhra street-style tomato chutney made with roasted tomatoes, dried red chilies, garlic, tamarind, and a sizzling mustard-curry leaf tempering.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "10 mins",
    servings: 4,
    heroImage: "/images/recipes/tomato-pachadi.jpg",
    ingredients: [
      { name: "Ripe Tomatoes (chopped)", amount: 4, unit: "large" },
      { name: "Dry Guntur Red Chilies & Garlic", amount: 8, unit: "pcs" },
      { name: "Mustard, Cumin & Ghee", amount: 1.5, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Sauté & Grind", instruction: "Cook tomatoes and red chilies until mushy. Grind coarsely with garlic and add hot ghee popu.", duration: 360 }
    ],
    variants: ["andhra-tomato-pappu", "andhra-gongura-pachadi"]
  },
  {
    id: "andhra-gongura-pappu",
    title: "Andhra Gongura Pappu (Sorrel Leaves Dal)",
    description: "Sour, spicy, iron-rich toor dal cooked with freshly picked green sorrel leaves (Gongura) and tempered with garlic and red chilies in ghee.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/gongura-pappu.jpg",
    ingredients: [
      { name: "Toor Dal", amount: 1, unit: "cup" },
      { name: "Fresh Gongura Leaves", amount: 2, unit: "bunches" }
    ],
    steps: [
      { stepNumber: 1, title: "Cook Dal & Gongura", instruction: "Pressure cook dal and gongura leaves together. Add garlic ghee tempering.", duration: 600 }
    ],
    variants: ["andhra-gongura-pachadi", "gongura-mamsam-mutton"]
  },
  {
    id: "andhra-gongura-pachadi",
    title: "World Famous Andhra Gongura Pachadi (Sorrel Chutney)",
    description: "The pride of Telugu cuisine. A deeply flavorful, spicy, and tangy pickle/chutney made with slow-roasted Gongura leaves, garlic, roasted spices, and hot oil tempering.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "15 mins",
    servings: 6,
    heroImage: "/images/recipes/gongura-pachadi.jpg",
    ingredients: [
      { name: "Red Sorrel / Gongura Leaves", amount: 4, unit: "bunches" },
      { name: "Dry Guntur Red Chilies & Garlic", amount: 10, unit: "pcs" },
      { name: "Fenugreek & Coriander Seeds", amount: 1.5, unit: "tbsp" },
      { name: "Groundnut Oil Popu", amount: 4, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast Gongura", instruction: "Roast gongura leaves in oil until thick paste. Grind roasted spices and garlic. Mix thoroughly with hot oil tempering.", duration: 600 }
    ],
    variants: ["andhra-gongura-pappu", "gongura-mamsam-mutton"]
  },
  {
    id: "mamidikaya-pappu-mango",
    title: "Andhra Mamidikaya Pappu (Raw Mango Dal)",
    description: "Classic summer delicacy made by simmering toor dal with tart green raw mango cubes, green chilies, and tempered with aromatic ghee and hing.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/mamidikaya-pappu.jpg",
    ingredients: [
      { name: "Toor Dal", amount: 1, unit: "cup" },
      { name: "Raw Green Mango (diced)", amount: 1, unit: "medium" }
    ],
    steps: [
      { stepNumber: 1, title: "Cook Mango Dal", instruction: "Cook dal and green mango pieces until tender. Add ghee tempering.", duration: 600 }
    ],
    variants: ["andhra-tomato-pappu", "andhra-gongura-pappu"]
  },

  // =========================================================================
  // 9. NON-VEG ANDHRA & TELANGANA CURRIES
  // =========================================================================
  {
    id: "andhra-natu-kodi-pulusu",
    title: "Andhra Natu Kodi Pulusu (Country Chicken Curry)",
    description: "Fiery, robust Andhra country chicken curry slow-cooked with poppy seed paste, shallots, garlic, and fresh ground spices, traditionally savored with hot Ragi Sankati or Ghee Rice.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Andhra & Telangana",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "40 mins",
    servings: 4,
    heroImage: "/images/recipes/natu-kodi-pulusu.jpg",
    ingredients: [
      { name: "Natu Kodi (Country Chicken with bone)", amount: 750, unit: "g" },
      { name: "Poppy Seeds & Coconut Paste (Gasa Gasalu)", amount: 3, unit: "tbsp" },
      { name: "Ginger Garlic Paste & Guntur Chili", amount: 2, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Marinate Chicken", instruction: "Marinate chicken with turmeric, ginger-garlic, and chili powder.", duration: 1200 },
      { stepNumber: 2, title: "Simmer in Poppy Seed Gravy", instruction: "Sauté shallots, add chicken, poppy paste, and pressure cook for 4 whistles.", duration: 1200 }
    ],
    variants: ["gongura-mamsam-mutton", "telangana-mutton-curry", "nellore-chepala-pulusu"]
  },
  {
    id: "gongura-mamsam-mutton",
    title: "Andhra Gongura Mamsam (Sorrel Leaf Mutton)",
    description: "Succulent pieces of tender mutton simmered in a tangy, spicy, aromatic paste of red sorrel leaves (Gongura), garlic, and roasted coriander.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Andhra & Telangana",
    difficulty: "Hard",
    prepTime: "25 mins",
    cookTime: "45 mins",
    servings: 4,
    heroImage: "/images/recipes/gongura-mutton.jpg",
    ingredients: [
      { name: "Mutton Curry Cut", amount: 600, unit: "g" },
      { name: "Fresh Red Gongura Leaves", amount: 3, unit: "bunches" },
      { name: "Garlic Cloves & Guntur Chilies", amount: 10, unit: "pcs" }
    ],
    steps: [
      { stepNumber: 1, title: "Cook Mutton & Gongura", instruction: "Cook mutton tender. Sauté gongura, combine with mutton gravy and simmer.", duration: 1800 }
    ],
    variants: ["andhra-natu-kodi-pulusu", "telangana-mutton-curry", "andhra-gongura-pachadi"]
  },
  {
    id: "telangana-mutton-curry",
    title: "Telangana Baghara Style Mutton Curry",
    description: "Authentic Telangana wedding-style rich mutton curry cooked in fragrant peanut-sesame seed gravy, crushed dry coriander, and robust Telangana garam masala.",
    cuisine: "South Indian / Telangana / Non-Veg",
    category: "Andhra & Telangana",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "45 mins",
    servings: 4,
    heroImage: "/images/recipes/telangana-mutton.jpg",
    ingredients: [
      { name: "Tender Mutton", amount: 700, unit: "g" },
      { name: "Roasted Peanut & Sesame Paste", amount: 3, unit: "tbsp" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer in Spiced Nut Gravy", instruction: "Brown mutton with shallots, add sesame-peanut paste, cook for 4 whistles.", duration: 1800 }
    ],
    variants: ["gongura-mamsam-mutton", "andhra-natu-kodi-pulusu"]
  },
  {
    id: "nellore-chepala-pulusu",
    title: "Nellore Chepala Pulusu (Tangy Fish Curry)",
    description: "Legendary Andhra fish curry cooked in a traditional clay pot with aged tamarind pulp, green raw mango slices, roasted fenugreek, and mustard seeds.",
    cuisine: "South Indian / Andhra / Seafood",
    category: "Andhra & Telangana",
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "25 mins",
    servings: 3,
    heroImage: "/images/recipes/nellore-fish-curry.jpg",
    ingredients: [
      { name: "Korameenu / Rohu Fish Steaks", amount: 600, unit: "g" },
      { name: "Tamarind Extract & Raw Mango", amount: 1.5, unit: "cups" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer in Clay Pot", instruction: "Boil tamarind-mango broth, slide fish steaks, simmer for 12 mins.", duration: 900 }
    ],
    variants: ["andhra-royyala-iguru", "andhra-natu-kodi-pulusu"]
  },
  {
    id: "andhra-royyala-iguru",
    title: "Andhra Royyala Iguru (Prawns Masala Roast)",
    description: "Plump tiger prawns cooked in a semi-thick caramelized onion gravy with spicy green chilies, coriander seeds, and fresh curry leaves.",
    cuisine: "South Indian / Andhra / Seafood",
    category: "Andhra & Telangana",
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/royyala-iguru.jpg",
    ingredients: [
      { name: "Fresh Tiger Prawns", amount: 450, unit: "g" },
      { name: "Caramelized Onions & Spices", amount: 2, unit: "cups" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast Prawns Masala", instruction: "Cook prawns in caramelized onion masala on medium-high heat for 8 mins.", duration: 480 }
    ],
    variants: ["nellore-chepala-pulusu", "andhra-fry-piece-biryani"]
  },

  // =========================================================================
  // 10. BIRYANI & OTHER REGIONAL MASTERPIECES
  // =========================================================================
  {
    id: "hyderabadi-dum-biryani",
    title: "Hyderabadi Chicken Dum Biryani",
    description: "The crown jewel of Hyderabadi cuisine. Fragrant basmati rice layered with marinated chicken, fried onions, mint, coriander, saffron, and ghee, slow-cooked under dum steam.",
    cuisine: "South Indian / Hyderabadi / Non-Veg",
    category: "Biryani",
    difficulty: "Hard",
    prepTime: "30 mins",
    cookTime: "50 mins",
    servings: 4,
    heroImage: "/images/recipes/hyderabadi-biryani.jpg",
    ingredients: [
      { name: "Chicken & Basmati Rice", amount: 750, unit: "g" },
      { name: "Ghee, Saffron & Birista", amount: 1.5, unit: "cups" }
    ],
    steps: [
      { stepNumber: 1, title: "Dum Layer & Cook", instruction: "Layer chicken and rice. Seal pot and dum cook for 35 mins.", duration: 2100 }
    ],
    variants: ["andhra-fry-piece-biryani", "kolkata-chicken-biryani", "veg-dum-biryani"]
  },
  {
    id: "andhra-fry-piece-biryani",
    title: "Andhra Chicken Fry Piece Biryani",
    description: "Fiery Andhra specialty with spicy golden deep-fried chicken boneless cubes served atop a bed of aromatic flavored ghee biryani rice.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Biryani",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "40 mins",
    servings: 4,
    heroImage: "/images/recipes/andhra-fry-biryani.jpg",
    ingredients: [
      { name: "Chicken Cubes & Ghee Rice", amount: 500, unit: "g" }
    ],
    steps: [
      { stepNumber: 1, title: "Fry & Assemble", instruction: "Deep fry spiced chicken cubes, serve over aromatic ghee biryani rice.", duration: 600 }
    ],
    variants: ["hyderabadi-dum-biryani", "andhra-natu-kodi-pulusu"]
  },
  {
    id: "veg-dum-biryani",
    title: "Hyderabadi Veg Dum Biryani",
    description: "Authentic vegetarian dum biryani layered with spiced paneer cubes, carrots, green beans, peas, saffron, and fresh mint in clay handi.",
    cuisine: "Indian / Vegetarian",
    category: "Biryani",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "35 mins",
    servings: 4,
    heroImage: "/images/recipes/veg-dum-biryani.jpg",
    ingredients: [
      { name: "Basmati Rice & Paneer", amount: 450, unit: "g" }
    ],
    steps: [
      { stepNumber: 1, title: "Dum Cook", instruction: "Layer marinated vegetables, paneer, and rice. Steam for 25 mins.", duration: 1500 }
    ],
    variants: ["hyderabadi-dum-biryani", "gutti-vankaya-kura"]
  },
  {
    id: "classic-masala-dosa",
    title: "Classic Karnataka Masala Dosa",
    description: "Crispy, golden rice-lentil crepes coated with spicy red chutney (kempu chutney) and stuffed with a seasoned potato smash, served with coconut chutney and piping hot sambar.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Dosa",
    difficulty: "Medium",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 2,
    heroImage: "/images/recipes/masala-dosa.jpg",
    ingredients: [
      { name: "Dosa Batter & Potato Palya", amount: 500, unit: "ml" }
    ],
    steps: [
      { stepNumber: 1, title: "Roast & Fold", instruction: "Spread thin crepe, smear red chutney, add potato filling, fold crisp.", duration: 180 }
    ],
    variants: ["rava-dosa", "cheese-dosa"]
  },
  {
    id: "butter-chicken",
    title: "Classic Murgh Makhani (Butter Chicken)",
    description: "Tender pieces of smoky tandoori-grilled chicken submerged in a luxurious, creamy, mildly sweet tomato-butter gravy scented with kasuri methi.",
    cuisine: "North Indian / Non-Veg",
    category: "Curries",
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "30 mins",
    servings: 3,
    heroImage: "/images/recipes/butter-chicken.jpg",
    ingredients: [
      { name: "Chicken & Butter Gravy", amount: 500, unit: "g" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer Gravy", instruction: "Sear chicken, simmer tomato-butter gravy with cream and kasuri methi.", duration: 1200 }
    ],
    variants: ["paneer-butter-masala", "andhra-natu-kodi-pulusu"]
  },
  {
    id: "paneer-butter-masala",
    title: "Restaurant Style Paneer Butter Masala",
    description: "Rich, creamy, and restaurant-style cottage cheese gravy. Fresh paneer cubes simmered in a spiced tomato-cashew sauce, enriched with butter and fresh cream.",
    cuisine: "North Indian / Vegetarian",
    category: "Curries",
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "20 mins",
    servings: 3,
    heroImage: "/images/recipes/paneer-butter-masala.jpg",
    ingredients: [
      { name: "Paneer & Makhani Gravy", amount: 250, unit: "g" }
    ],
    steps: [
      { stepNumber: 1, title: "Simmer Gravy", instruction: "Simmer cashew-tomato base with butter, paneer, and cream.", duration: 480 }
    ],
    variants: ["butter-chicken", "gutti-vankaya-kura"]
  }
];

function capitalizeWords(str: string): string {
  return str
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

// Map any user search query to accurate local high-definition food photograph
export function getAccurateFoodImage(lowerQuery: string, category: string): string {
  // Bendakaya (Okra)
  if (lowerQuery.includes("bendakaya fry") || lowerQuery.includes("bendakaya vepudu") || lowerQuery.includes("okra fry") || lowerQuery.includes("bhindi fry")) {
    return "/images/recipes/bendakaya-fry.jpg";
  }
  if (lowerQuery.includes("bendakaya pachadi") || lowerQuery.includes("bendakaya chutney") || lowerQuery.includes("okra chutney") || lowerQuery.includes("bhindi chutney")) {
    return "/images/recipes/bendakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("bendakaya") || lowerQuery.includes("okra") || lowerQuery.includes("bhindi")) {
    return "/images/recipes/bendakaya-pulusu.jpg";
  }

  // Vankaya (Brinjal)
  if (lowerQuery.includes("vankaya fry") || lowerQuery.includes("vankaya vepudu") || lowerQuery.includes("brinjal fry") || lowerQuery.includes("baingan fry")) {
    return "/images/recipes/vankaya-vepudu.jpg";
  }
  if (lowerQuery.includes("vankaya pachadi") || lowerQuery.includes("vankaya chutney") || lowerQuery.includes("baingan chutney") || lowerQuery.includes("brinjal pachadi")) {
    return "/images/recipes/vankaya-pachadi.jpg";
  }
  if (lowerQuery.includes("gutti vankaya") || lowerQuery.includes("vankaya") || lowerQuery.includes("brinjal") || lowerQuery.includes("eggplant") || lowerQuery.includes("baingan")) {
    return "/images/recipes/gutti-vankaya.jpg";
  }

  // Kakarakaya (Bitter Gourd)
  if (lowerQuery.includes("kakarakaya pulusu") || lowerQuery.includes("bitter gourd stew") || lowerQuery.includes("karela pulusu")) {
    return "/images/recipes/kakarakaya-pulusu.jpg";
  }
  if (lowerQuery.includes("kakarakaya") || lowerQuery.includes("bitter gourd") || lowerQuery.includes("karela")) {
    return "/images/recipes/kakarakaya-fry.jpg";
  }

  // Dosakaya (Yellow Cucumber)
  if (lowerQuery.includes("dosakaya pachadi") || lowerQuery.includes("dosakaya chutney") || lowerQuery.includes("cucumber chutney")) {
    return "/images/recipes/dosakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("dosakaya") || lowerQuery.includes("yellow cucumber")) {
    return "/images/recipes/dosakaya-pappu.jpg";
  }

  // Dondakaya (Ivy Gourd / Tindora)
  if (lowerQuery.includes("dondakaya pachadi") || lowerQuery.includes("dondakaya chutney") || lowerQuery.includes("tindora chutney")) {
    return "/images/recipes/dondakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("dondakaya") || lowerQuery.includes("tindora") || lowerQuery.includes("ivy gourd")) {
    return "/images/recipes/dondakaya-fry.jpg";
  }

  // Beerakaya (Ridge Gourd)
  if (lowerQuery.includes("beerakaya pachadi") || lowerQuery.includes("beerakaya chutney") || lowerQuery.includes("ridge gourd chutney")) {
    return "/images/recipes/beerakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("beerakaya") || lowerQuery.includes("ridge gourd") || lowerQuery.includes("turai")) {
    return "/images/recipes/beerakaya-pappu.jpg";
  }

  // Sorakaya (Bottle Gourd)
  if (lowerQuery.includes("sorakaya") || lowerQuery.includes("bottle gourd") || lowerQuery.includes("lauki") || lowerQuery.includes("anapakaya")) {
    return "/images/recipes/sorakaya-pulusu.jpg";
  }

  // Alugadda / Aloo (Potato)
  if (lowerQuery.includes("alugadda vepudu") || lowerQuery.includes("aloo fry") || lowerQuery.includes("potato fry") || lowerQuery.includes("potato roast")) {
    return "/images/recipes/alugadda-fry.jpg";
  }
  if (lowerQuery.includes("alugadda") || lowerQuery.includes("potato kurma") || lowerQuery.includes("aloo kurma")) {
    return "/images/recipes/andhra-potato-kurma.jpg";
  }

  // Chutneys & Pachadis
  if (lowerQuery.includes("gongura") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/gongura-pachadi.jpg";
  }
  if (lowerQuery.includes("tomato") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/tomato-pachadi.jpg";
  }
  if (lowerQuery.includes("bendakaya") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/bendakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("vankaya") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/vankaya-pachadi.jpg";
  }
  if (lowerQuery.includes("dosakaya") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/dosakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("beerakaya") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/beerakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("dondakaya") && (lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("cuttney"))) {
    return "/images/recipes/dondakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("mint") || lowerQuery.includes("pudina") || lowerQuery.includes("coriander") || lowerQuery.includes("kothimeera")) {
    return "/images/recipes/beerakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("coconut") || lowerQuery.includes("kobbari") || lowerQuery.includes("peanut") || lowerQuery.includes("palli")) {
    return "/images/recipes/dosakaya-pachadi.jpg";
  }
  if (lowerQuery.includes("chutney") || lowerQuery.includes("pachadi") || lowerQuery.includes("cuttney") || lowerQuery.includes("chuttney")) {
    return "/images/recipes/tomato-pachadi.jpg";
  }

  // Mamidikaya
  if (lowerQuery.includes("mamidikaya") || lowerQuery.includes("raw mango")) {
    return "/images/recipes/mamidikaya-pappu.jpg";
  }

  // Specific Vegetables
  if (lowerQuery.includes("carrot") || lowerQuery.includes("gajar")) {
    if (lowerQuery.includes("halwa") || lowerQuery.includes("sweet") || lowerQuery.includes("dessert")) {
      return "/images/recipes/gajar-halwa.jpg";
    }
    return "/images/recipes/carrot-curry.jpg";
  }
  if (lowerQuery.includes("cabbage") || lowerQuery.includes("patta gobi")) {
    return "/images/recipes/cabbage-fry.jpg";
  }
  if (lowerQuery.includes("gobi") || lowerQuery.includes("cauliflower")) {
    return "/images/recipes/gobi-curry.jpg";
  }
  if (lowerQuery.includes("mushroom")) {
    return "/images/recipes/mushroom-curry.jpg";
  }
  if (lowerQuery.includes("beetroot")) {
    return "/images/recipes/beetroot-fry.jpg";
  }
  if (lowerQuery.includes("drumstick") || lowerQuery.includes("munakkaya")) {
    return "/images/recipes/drumstick-curry.jpg";
  }
  if (lowerQuery.includes("aratikaya") || lowerQuery.includes("raw banana") || lowerQuery.includes("plantain")) {
    return "/images/recipes/aratikaya-fry.jpg";
  }

  // Non-Veg Telugu Dishes
  if (lowerQuery.includes("natu kodi") || lowerQuery.includes("kodi kura") || lowerQuery.includes("country chicken")) {
    return "/images/recipes/natu-kodi-pulusu.jpg";
  }
  if (lowerQuery.includes("telangana mutton") || lowerQuery.includes("mutton curry") || lowerQuery.includes("mamsam")) {
    return "/images/recipes/telangana-mutton.jpg";
  }
  if (lowerQuery.includes("nellore") || lowerQuery.includes("chepala pulusu") || lowerQuery.includes("fish pulusu")) {
    return "/images/recipes/nellore-fish-curry.jpg";
  }
  if (lowerQuery.includes("royyala") || lowerQuery.includes("prawns iguru") || lowerQuery.includes("prawn")) {
    return "/images/recipes/royyala-iguru.jpg";
  }

  // Biryani & Classics
  if (lowerQuery.includes("biryani")) return "/images/recipes/hyderabadi-biryani.jpg";
  if (lowerQuery.includes("dosa")) return "/images/recipes/masala-dosa.jpg";
  if (lowerQuery.includes("butter chicken")) return "/images/recipes/butter-chicken.jpg";
  if (lowerQuery.includes("paneer")) return "/images/recipes/paneer-butter-masala.jpg";

  if (category === "Andhra & Telangana") return "/images/recipes/carrot-curry.jpg";
  return "/images/recipes/gutti-vankaya.jpg";
}

// Universal AI Recipe Knowledge Engine with dynamic preparation styles (Pulusu, Fry, Chutney, Pappu, Kurma)
export function generateRecipeMockAi(query: string): Recipe {
  const cleanQuery = query.trim();
  const rawTitle = capitalizeWords(cleanQuery);
  const lowerQuery = cleanQuery.toLowerCase();

  const isNonVeg = Boolean(
    lowerQuery.match(/(chicken|egg|mutton|meat|fish|prawn|beef|pork|bacon|seafood|kebab|fry piece|pepperoni|sausage|keema|lamb|kodi|mamsam|chepala|royyala)/i)
  );

  const isFry = lowerQuery.includes("fry") || lowerQuery.includes("vepudu") || lowerQuery.includes("roast");
  const isChutney = lowerQuery.includes("pachadi") || lowerQuery.includes("chutney") || lowerQuery.includes("chuttney") || lowerQuery.includes("cuttney") || lowerQuery.includes("thuvaiyal");
  const isPulusu = lowerQuery.includes("pulusu") || lowerQuery.includes("stew") || lowerQuery.includes("rasam") || lowerQuery.includes("charu");
  const isDal = lowerQuery.includes("pappu") || lowerQuery.includes("dal") || lowerQuery.includes("kootu");

  let category = "Andhra & Telangana";
  let cuisine = isNonVeg ? "South Indian / Telugu / Non-Veg" : "South Indian / Telugu / Vegetarian";

  const heroImage = getAccurateFoodImage(lowerQuery, category);

  const coreItem = rawTitle.replace(/(Pulusu|Vepudu|Fry|Pachadi|Chutney|Chuttney|Cuttney|Pappu|Kura|Curry|Kurma|Roast|Masala|Stew|Soup)/gi, "").trim();
  const mainVegName = coreItem || rawTitle;

  // Build clean, authentic title
  let title = rawTitle;
  if (!rawTitle.toLowerCase().match(/(curry|kura|vepudu|fry|pachadi|chutney|cuttney|pulusu|pappu|masala|roast|soup|stew|halwa|rice|biryani|dosa|idli|pizza|burger|pasta|noodles|momo)/i)) {
    title = `Andhra ${mainVegName} Curry (Vepudu)`;
  } else if (isChutney && !rawTitle.toLowerCase().includes("pachadi")) {
    title = `Andhra ${mainVegName} Roti Pachadi (Chutney)`;
  } else if (isFry && !rawTitle.toLowerCase().includes("vepudu")) {
    title = `Crispy Andhra ${mainVegName} Fry (Vepudu)`;
  } else if (isPulusu && !rawTitle.toLowerCase().includes("pulusu")) {
    title = `Andhra ${mainVegName} Pulusu (Tamarind Stew)`;
  } else if (isDal && !rawTitle.toLowerCase().includes("pappu")) {
    title = `Andhra ${mainVegName} Pappu (Dal)`;
  }

  const ingredients: Ingredient[] = [];

  if (isFry) {
    ingredients.push(
      { name: `Fresh ${mainVegName} (chopped/sliced)`, amount: 400, unit: "g" },
      { name: "Roasted Peanuts or Cashews", amount: 3, unit: "tbsp" },
      { name: "Crushed Garlic Cloves", amount: 6, unit: "pcs" },
      { name: "Andhra Red Chili Podi & Cumin", amount: 2, unit: "tbsp" },
      { name: "Curry Leaves & Oil", amount: 3, unit: "tbsp" },
      { name: "Salt", amount: null, unit: "to taste" }
    );
  } else if (isChutney) {
    ingredients.push(
      { name: `Fresh ${mainVegName} (roasted)`, amount: 300, unit: "g" },
      { name: "Roasted Green Chilies & Garlic", amount: 6, unit: "pcs" },
      { name: "Tamarind Pulp (Chintapandu)", amount: 1.5, unit: "tbsp" },
      { name: "Desi Ghee Popu (Mustard, Cumin, Red Chili)", amount: 2, unit: "tbsp" },
      { name: "Salt", amount: null, unit: "to taste" }
    );
  } else if (isPulusu) {
    ingredients.push(
      { name: `Fresh ${mainVegName} (cut into pieces)`, amount: 350, unit: "g" },
      { name: "Thick Tamarind Extract", amount: 1.5, unit: "cups" },
      { name: "Jaggery (Bellam)", amount: 1, unit: "tbsp" },
      { name: "Shallots, Green Chilies & Fenugreek Seeds", amount: 1, unit: "cup" },
      { name: "Guntur Chili Powder & Turmeric", amount: 1.5, unit: "tbsp" }
    );
  } else if (isDal) {
    ingredients.push(
      { name: "Toor Dal (Kandi Pappu)", amount: 1, unit: "cup" },
      { name: `Fresh ${mainVegName} (diced)`, amount: 1.5, unit: "cups" },
      { name: "Green Chilies & Garlic", amount: 6, unit: "pcs" },
      { name: "Desi Ghee Popu Tempering", amount: 2, unit: "tbsp" }
    );
  } else {
    ingredients.push(
      { name: `Fresh ${mainVegName} (chopped)`, amount: 400, unit: "g" },
      { name: "Onion & Tomato Gravy Base", amount: 1.5, unit: "cups" },
      { name: "Ground Spices, Garlic & Curry Leaves", amount: 2, unit: "tbsp" },
      { name: "Oil or Ghee", amount: 3, unit: "tbsp" }
    );
  }

  const prepType = isFry ? "Crispy Fry" : isChutney ? "Roti Pachadi (Chutney)" : isPulusu ? "Tamarind Pulusu" : "Home-Style Curry";

  const steps: Step[] = [
    {
      stepNumber: 1,
      title: `Prepare the ${mainVegName}`,
      instruction: `Wash, peel, and chop the ${mainVegName.toLowerCase()}. Season with turmeric, salt, and spices.`,
      duration: 300
    },
    {
      stepNumber: 2,
      title: isFry ? "Roast on Pan" : isChutney ? "Roast & Pound" : "Build Gravy Base",
      instruction: isFry
        ? `Heat oil in a heavy kadai. Add chopped ${mainVegName.toLowerCase()} and sauté on medium heat until golden and crispy without covering.`
        : isChutney
        ? `Sauté the ${mainVegName.toLowerCase()}, green chilies, and garlic in oil. Grind coarsely in a stone mortar with tamarind and salt.`
        : `Heat oil, splutter mustard seeds and curry leaves. Sauté shallots, add ${mainVegName.toLowerCase()}, and simmer for 12 mins until tender.`,
      duration: 600
    },
    {
      stepNumber: 3,
      title: "Finish with Tempering",
      instruction: `Pour sizzling ghee popu with garlic, mustard seeds, cumin, and curry leaves over the ${prepType.toLowerCase()}. Serve steaming hot with rice!`,
      duration: 180
    }
  ];

  const variants = [
    `${mainVegName} Pulusu (Tamarind Stew)`,
    `${mainVegName} Vepudu (Crispy Fry)`,
    `${mainVegName} Roti Pachadi (Chutney)`,
    `${mainVegName} Pappu (Dal)`
  ];

  return {
    id: `mock-ai-${lowerQuery.replace(/[^a-z0-9]+/g, "-")}`,
    title: `Authentic ${title}`,
    description: `A traditional Andhra & Telangana ${prepType.toLowerCase()} preparation for ${mainVegName}. Crafted by our Smart Recipe Engine with authentic regional tempering and spice balance.`,
    cuisine,
    category,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    servings: 3,
    heroImage,
    ingredients,
    steps,
    variants,
    isMockAi: true
  };
}

// Search and retrieve recipes with title match prioritization
export function searchRecipes(query: string, categoryFilter?: string, timeFilter?: string, vegFilter?: boolean): Recipe[] {
  const term = query.toLowerCase().trim();

  let results = PRESEEDED_RECIPES;

  if (term) {
    const exactTitleMatches = results.filter((r) => r.title.toLowerCase().includes(term));
    const categoryMatches = results.filter((r) =>
      (r.category.toLowerCase().includes(term) || r.cuisine.toLowerCase().includes(term)) &&
      !exactTitleMatches.includes(r)
    );
    const ingredientMatches = results.filter((r) =>
      r.ingredients.some((ing) => ing.name.toLowerCase().includes(term)) &&
      !exactTitleMatches.includes(r) &&
      !categoryMatches.includes(r)
    );

    results = [...exactTitleMatches, ...categoryMatches, ...ingredientMatches];
  }

  if (categoryFilter && categoryFilter !== "All") {
    results = results.filter((r) => r.category.toLowerCase() === categoryFilter.toLowerCase());
  }

  if (timeFilter && timeFilter !== "All") {
    results = results.filter((r) => {
      const totalMin = parseInt(r.prepTime) + parseInt(r.cookTime);
      if (timeFilter === "<15 mins") return totalMin <= 15;
      if (timeFilter === "<30 mins") return totalMin <= 30;
      if (timeFilter === "45+ mins") return totalMin >= 45;
      return true;
    });
  }

  if (vegFilter) {
    results = results.filter((r) => {
      const titleLower = r.title.toLowerCase();
      const descLower = r.description.toLowerCase();
      const cuisineLower = r.cuisine.toLowerCase();
      const hasNonVegIng = r.ingredients.some((ing) => {
        const name = ing.name.toLowerCase();
        return (
          name.includes("chicken") ||
          name.includes("egg") ||
          name.includes("mutton") ||
          name.includes("prawn") ||
          name.includes("fish") ||
          name.includes("pepperoni") ||
          name.includes("sausage") ||
          name.includes("keema") ||
          name.includes("kodi") ||
          name.includes("mamsam") ||
          name.includes("chepala") ||
          name.includes("royyala")
        );
      });
      const hasNonVegKeywords =
        titleLower.includes("chicken") ||
        titleLower.includes("egg") ||
        titleLower.includes("mutton") ||
        titleLower.includes("fry piece") ||
        titleLower.includes("pepperoni") ||
        titleLower.includes("sausage") ||
        titleLower.includes("natu kodi") ||
        titleLower.includes("mamsam") ||
        titleLower.includes("chepala") ||
        titleLower.includes("royyala") ||
        descLower.includes("chicken") ||
        descLower.includes("mutton") ||
        descLower.includes("fish") ||
        descLower.includes("prawn");
      return !hasNonVegIng && !hasNonVegKeywords;
    });
  }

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

  const slugMatch = PRESEEDED_RECIPES.find((r) => r.title.toLowerCase().replace(/[^a-z0-9]+/g, "-") === id);
  if (slugMatch) return slugMatch;

  return undefined;
}
