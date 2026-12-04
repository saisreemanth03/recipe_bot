import type { Recipe } from "./types";

export const GLOBAL_FASTFOOD_RECIPES: Recipe[] = [
  {
    id: "steamed-dimsum-momos",
    title: "Steamed Himalayan Veg Dimsum Momos",
    description:
      "Delicate thin-wrapper steamed dumplings stuffed with finely minced seasoned cabbage, carrots, and spring onions, served with fiery garlic-red chili chutney.",
    cuisine: "Tibetan / Indo-Chinese / Street Food",
    category: "Momos",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "15 mins",
    prepMinutes: 20,
    cookMinutes: 15,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/momos.jpg",
    ingredients: [
      { name: "Finely Minced Cabbage, Carrots & Onions", amount: 2, unit: "cups", searchQuery: "Green Cabbage" },
      { name: "Maida (All Purpose Flour)", amount: 1.5, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Minced Ginger, Garlic, Black Pepper & Soy Sauce", amount: 1.5, unit: "tbsp", searchQuery: "Soy Sauce" },
      { name: "Spicy Fire-Roasted Tomato-Chili Dip", amount: 0.5, unit: "cup", searchQuery: "Red Tomatoes" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Smooth Pliable Momo Dough",
        instruction:
          "Knead maida with a pinch of salt and water gradually into a firm yet smooth dough, cover with a damp kitchen cloth, and rest for 20 minutes so the gluten relaxes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Prep & Squeeze Crunchy Veggie Filling",
        instruction:
          "Toss finely minced cabbage, carrots, and onions with a pinch of salt for 5 minutes, squeeze out excess water cleanly, then mix with minced ginger, garlic, black pepper, soy sauce, and 1 tsp sesame oil.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Roll Thin-Edged Wrappers",
        instruction:
          "Divide dough into marble-sized balls and roll each into a 3.5-inch disc keeping the outer rim paper-thin and the center slightly thicker so the dumplings hold their shape.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Stuff & Pleat Crescent Momos",
        instruction:
          "Place 1 tbsp veggie filling in the center of each wrapper, moisten the edge lightly with water, and pleat evenly into neat crescent or round potli dumplings.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Steam Until Glossy & Translucent",
        instruction:
          "Arrange momos with half-inch gaps on an oiled steamer rack over briskly boiling water, cover tightly, and steam on medium-high flame for 10–12 minutes until wrappers turn glossy and translucent.",
        duration: 720,
      },
      {
        stepNumber: 6,
        title: "Serve Hot with Fiery Tomato-Chili Dip",
        instruction:
          "Transfer steamed momos immediately onto a serving platter and serve piping hot alongside fire-roasted tomato-garlic red chili chutney.",
        duration: 0,
      },
    ],
    variants: ["chicken-momos", "tandoori-momos", "fried-kurkure-momos", "veg-hakka-noodles"],
  },
  {
    id: "chicken-momos",
    title: "Juicy Steamed Chicken Momos",
    description:
      "Plump Himalayan dumplings filled with seasoned juicy minced chicken, spring onions, ginger, and melted butter, steamed to tender perfection.",
    cuisine: "Tibetan / Indo-Chinese",
    category: "Momos",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "15 mins",
    prepMinutes: 20,
    cookMinutes: 15,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/chicken-momos.jpg",
    ingredients: [
      { name: "Minced Chicken (Keema)", amount: 350, unit: "g", searchQuery: "Chicken Keema" },
      { name: "Spring Onions, Ginger, Garlic & Melted Butter", amount: 1.5, unit: "cups", searchQuery: "Spring Onion" },
      { name: "Maida Flour for Momo Wrappers", amount: 1.5, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Soy Sauce & Crushed Black Pepper", amount: 1.5, unit: "tbsp", searchQuery: "Soy Sauce" },
      { name: "Spicy Red Chili-Garlic Chutney", amount: 0.5, unit: "cup", searchQuery: "Red Chilli Sauce" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead & Rest Wrapper Dough",
        instruction:
          "Knead maida with salt and water into a smooth medium-stiff dough and cover with a damp towel for 20 minutes so wrappers roll effortlessly without shrinking.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Season Juicy Minced Chicken Filling",
        instruction:
          "Combine minced chicken with finely chopped spring onions, grated ginger, minced garlic, soy sauce, crushed black pepper, and 2 tbsp melted butter so the filling stays broth-rich inside.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Roll Discs with Thin Edges",
        instruction:
          "Roll small dough portions into thin 3.5-inch rounds, keeping the edges extra thin and the center slightly thicker to prevent tearing during steaming.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Fill & Pleat Plump Dumplings",
        instruction:
          "Spoon 1 tbsp chicken keema into the center, dab water along the border, and pleat tightly into sealed round or half-moon dumplings.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Steam Over Brisk Boiling Water",
        instruction:
          "Place dumplings on a well-oiled steamer plate with space between each, cover tightly, and steam on medium-high flame for 12–14 minutes until chicken cooks through and wrappers turn translucent.",
        duration: 840,
      },
      {
        stepNumber: 6,
        title: "Serve Steaming Hot with Chili Dip",
        instruction:
          "Lift momos gently onto a warm plate and serve immediately with fiery red chili-garlic momo chutney.",
        duration: 0,
      },
    ],
    variants: ["steamed-dimsum-momos", "tandoori-momos", "fried-kurkure-momos"],
  },
  {
    id: "tandoori-momos",
    title: "Smoky Charcoal Tandoori Momos",
    description:
      "Steamed momos marinated in spiced hung curd, Kashmiri chili, and kasuri methi, charred on high heat and tossed with melted butter and chaat masala.",
    cuisine: "North Indian / Indo-Chinese Fusion",
    category: "Momos",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "15 mins",
    prepMinutes: 20,
    cookMinutes: 15,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/tandoori-momos-wiki.jpg",
    ingredients: [
      { name: "Steamed Veg Momos", amount: 12, unit: "pcs", searchQuery: "Frozen Veg Momos" },
      { name: "Thick Hung Curd & Tandoori Masala", amount: 0.75, unit: "cup", searchQuery: "Hung Curd" },
      { name: "Kashmiri Chili, Kasuri Methi & Mustard Oil", amount: 2, unit: "tbsp", searchQuery: "Kasuri Methi" },
      { name: "Amul Butter & Chaat Masala", amount: 2, unit: "tbsp", searchQuery: "Amul Butter" },
      { name: "Mint Coriander Chutney & Onion Rings", amount: 0.5, unit: "cup", searchQuery: "Fresh Mint Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pan-Crisp Steamed Momos Lightly",
        instruction:
          "Shallow pan-fry steamed veg momos in 1 tbsp oil on medium heat for 2–3 minutes until lightly crisp so the outer wrapper holds up cleanly in the thick marinade.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Whisk Smoky Tandoori Marinade",
        instruction:
          "Whisk hung curd with mustard oil, Kashmiri red chili powder, tandoori masala, ginger-garlic paste, crushed kasuri methi, lemon juice, and salt until thick and vibrant red.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Coat & Rest Momos in Marinade",
        instruction:
          "Gently fold the pan-crisped momos into the spiced yogurt marinade until evenly coated and let them absorb flavor for 10 minutes.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Char on Hot Grill Pan with Butter",
        instruction:
          "Brush a grill pan or heavy cast-iron skillet with butter, sear marinated momos on high heat for 5–6 minutes turning carefully until smoky charred blisters appear.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Toss in Melted Butter & Chaat Masala",
        instruction:
          "Transfer charred momos to a mixing bowl, toss with melted Amul butter and a generous pinch of chaat masala, and serve hot with mint chutney and crisp onion rings.",
        duration: 0,
      },
    ],
    variants: ["steamed-dimsum-momos", "fried-kurkure-momos", "chicken-momos"],
  },
  {
    id: "fried-kurkure-momos",
    title: "Crispy Kurkure Fried Momos",
    description:
      "Ultra-crunchy Delhi street-style momos coated in spiced cornflakes crumb batter and deep-fried golden, served with fiery momo chutney.",
    cuisine: "Street Food / Indo-Chinese / Vegetarian",
    category: "Momos",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "12 mins",
    prepMinutes: 15,
    cookMinutes: 12,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/fried-kurkure-momos-wiki.jpg",
    ingredients: [
      { name: "Steamed Veg Momos", amount: 12, unit: "pcs", searchQuery: "Frozen Veg Momos" },
      { name: "Crushed Cornflakes (Kurkure Coating)", amount: 1.5, unit: "cups", searchQuery: "Cornflakes" },
      { name: "Maida, Cornflour & Chili Flakes Slurry", amount: 0.5, unit: "cup", searchQuery: "Cornflour" },
      { name: "Chaat Masala & Spicy Momo Chutney", amount: 3, unit: "tbsp", searchQuery: "Chaat Masala" },
      { name: "Cooking Oil for Deep Frying", amount: 2, unit: "cups", searchQuery: "Sunflower Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Whisk Seasoned Batter Slurry",
        instruction:
          "Whisk maida, cornflour, red chili flakes, oregano, and salt with cold water into a smooth pouring batter thick enough to cling to the back of a spoon.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Crush Cornflakes into Coarse Crumb",
        instruction:
          "Crush plain cornflakes in a zip bag or by hand into jagged coarse crumbs (not fine powder) and spread evenly on a wide tray.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Double-Coat Momos in Slurry & Crumbs",
        instruction:
          "Dip each cooled steamed momo completely into the cornflour slurry, let excess drip off, and press firmly into the crushed cornflakes until encrusted on all sides.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Deep Fry Until Golden Crunchy",
        instruction:
          "Heat cooking oil to medium-hot (180°C) and deep fry coated momos in batches for 3–4 minutes, turning occasionally until deeply golden and shatteringly crisp.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Dust Chaat Masala & Serve Hot",
        instruction:
          "Drain on a wire rack, immediately dust with tangy chaat masala while piping hot, and serve alongside spicy red momo chutney.",
        duration: 0,
      },
    ],
    variants: ["steamed-dimsum-momos", "tandoori-momos", "chicken-momos"],
  },
  {
    id: "veg-hakka-noodles",
    title: "Indo-Chinese Street Style Veg Hakka Noodles",
    description:
      "Wok-tossed noodles with crunchy julienned cabbage, bell peppers, carrots, spring onions, dark soy sauce, and aromatic garlic chili oil.",
    cuisine: "Indo-Chinese / Vegetarian",
    category: "Noodles",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/hakka-noodles.jpg",
    ingredients: [
      { name: "Hakka Noodles (boiled al dente)", amount: 300, unit: "g", searchQuery: "Hakka Noodles" },
      { name: "Julienned Cabbage, Bell Peppers & Carrots", amount: 2, unit: "cups", searchQuery: "Capsicum" },
      { name: "Minced Garlic, Ginger & Green Chilies", amount: 2, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Dark Soy Sauce, Green Chili Sauce & Vinegar", amount: 2, unit: "tbsp", searchQuery: "Dark Soy Sauce" },
      { name: "Spring Onion Greens & Black Pepper", amount: 0.5, unit: "cup", searchQuery: "Spring Onion" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Boil Hakka Noodles Al Dente",
        instruction:
          "Boil hakka noodles in plenty of salted water on high heat for 4 minutes until 90% tender with a slight bite, drain immediately, rinse in cold water, and toss with 1 tsp oil.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Flash-Fry Aromatics in Smoking Wok",
        instruction:
          "Heat 2 tbsp oil in a wide carbon-steel wok on highest flame until lightly smoking, then flash-fry minced garlic, ginger, and slit green chilies for 30 seconds until fragrant.",
        duration: 60,
      },
      {
        stepNumber: 3,
        title: "High-Heat Stir-Fry Crunchy Veggies",
        instruction:
          "Toss in julienned carrots, cabbage, and bell peppers and stir-fry continuously on high flame for 2 minutes so the edges char slightly while veggies remain crisp.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Toss Noodles with Sauces & Pepper",
        instruction:
          "Add the cooled noodles, dark soy sauce, green chili sauce, vinegar, crushed black pepper, and salt; toss vigorously with tongs for 3 minutes until evenly coated and smoky.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Finish with Spring Onions & Serve",
        instruction:
          "Kill the heat, scatter chopped spring onion greens across the wok, give one final toss, and serve piping hot immediately.",
        duration: 0,
      },
    ],
    variants: ["chilli-garlic-noodles", "schezwan-chicken-noodles", "singapore-egg-noodles"],
  },
  {
    id: "chilli-garlic-noodles",
    title: "Spicy Street Style Chilli Garlic Noodles",
    description:
      "Fiery wok-tossed noodles coated in crispy golden burnt garlic and red chili paste with crunchy julienned vegetables and scallions.",
    cuisine: "Indo-Chinese / Vegetarian",
    category: "Noodles",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/chilli-garlic-noodles.jpg",
    ingredients: [
      { name: "Boiled Noodles", amount: 300, unit: "g", searchQuery: "Hakka Noodles" },
      { name: "Minced Garlic & Red Chili Paste", amount: 3, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Shredded Cabbage, Carrots & Capsicum", amount: 2, unit: "cups", searchQuery: "Green Cabbage" },
      { name: "Soy Sauce, Vinegar & White Pepper", amount: 2, unit: "tbsp", searchQuery: "Soy Sauce" },
      { name: "Chopped Spring Onions", amount: 0.5, unit: "cup", searchQuery: "Spring Onion" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Boil Noodles & Coat Lightly in Oil",
        instruction:
          "Cook noodles in salted boiling water for 4 minutes until al dente, drain thoroughly, cool under cold running water, and toss with 1 tsp oil so strands stay separate.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Crisp Garlic in Hot Wok Oil",
        instruction:
          "Heat 2 tbsp oil in a wok on medium heat and fry the generous minced garlic for 90 seconds until aromatic and pale golden without burning.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Bloom Red Chili Paste & Veggies",
        instruction:
          "Raise flame to high, stir in the red chili paste for 20 seconds until oil turns bright red, then toss shredded cabbage, carrots, and capsicum for 2 minutes.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Wok-Toss Noodles on High Flame",
        instruction:
          "Add boiled noodles, dark soy sauce, vinegar, white pepper, and salt; lift and toss rapidly on high heat for 3 minutes until every strand glistens with fiery garlic oil.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Garnish with Scallions & Serve",
        instruction:
          "Sprinkle freshly chopped spring onion greens over the smoking noodles and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["veg-hakka-noodles", "schezwan-chicken-noodles", "pad-thai-noodles"],
  },
  {
    id: "schezwan-chicken-noodles",
    title: "Fiery Schezwan Chicken Noodles",
    description:
      "Smoky wok-tossed noodles with tender pan-seared chicken strips, scrambled eggs, crunchy bell peppers, and bold Schezwan chili-garlic sauce.",
    cuisine: "Indo-Chinese / Non-Veg",
    category: "Noodles",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "15 mins",
    prepMinutes: 15,
    cookMinutes: 15,
    spiceLevel: "Fiery",
    servings: 3,
    heroImage: "/images/recipes/schezwan-chicken-noodles-wiki.jpg",
    ingredients: [
      { name: "Boneless Chicken Strips", amount: 300, unit: "g", searchQuery: "Boneless Chicken" },
      { name: "Boiled Hakka Noodles", amount: 300, unit: "g", searchQuery: "Hakka Noodles" },
      { name: "Schezwan Chutney & Soy Sauce", amount: 3, unit: "tbsp", searchQuery: "Schezwan Chutney" },
      { name: "Eggs, Spring Onions & Bell Peppers", amount: 2, unit: "pcs", searchQuery: "Eggs" },
      { name: "Minced Garlic, Cornflour & Vinegar", amount: 2, unit: "tbsp", searchQuery: "Garlic" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate & Sear Chicken Strips",
        instruction:
          "Toss chicken strips with soy sauce, black pepper, and 1 tsp cornflour; sear in 1.5 tbsp hot oil on high flame for 4 minutes until cooked and lightly browned.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Scramble Eggs & Sauté Garlic",
        instruction:
          "Push chicken to one side of the wok, pour beaten eggs into the center, scramble softly into bite-sized curds, and stir in minced garlic for 30 seconds.",
        duration: 150,
      },
      {
        stepNumber: 3,
        title: "Stir-Fry Crunchy Bell Peppers",
        instruction:
          "Toss in julienned bell peppers and spring onion whites on high heat for 2 minutes so they sear cleanly without turning soggy.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Toss Noodles in Schezwan Sauce",
        instruction:
          "Add boiled hakka noodles, generous Schezwan chutney, soy sauce, and vinegar; toss vigorously over high flame for 3 minutes until smoky and glossy red.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Finish with Spring Onion Greens",
        instruction:
          "Top with chopped spring onion greens and serve piping hot straight from the wok.",
        duration: 0,
      },
    ],
    variants: ["veg-hakka-noodles", "chilli-garlic-noodles", "singapore-egg-noodles"],
  },
  {
    id: "singapore-egg-noodles",
    title: "Curry-Spiced Singapore Egg Noodles",
    description:
      "Fragrant golden rice vermicelli or thin egg noodles stir-fried with fluffy scrambled eggs, crisp bell peppers, bean sprouts, Madras curry powder, and sesame oil.",
    cuisine: "Asian Street Food / Non-Veg",
    category: "Noodles",
    isVeg: false,
    difficulty: "Easy",
    prepTime: "12 mins",
    cookTime: "12 mins",
    prepMinutes: 12,
    cookMinutes: 12,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/singapore-egg-noodles-wiki.jpg",
    ingredients: [
      { name: "Thin Egg Noodles or Rice Vermicelli", amount: 250, unit: "g", searchQuery: "Egg Noodles" },
      { name: "Fresh Eggs (beaten)", amount: 3, unit: "pcs", searchQuery: "Eggs" },
      { name: "Madras Curry Powder & Turmeric", amount: 1.5, unit: "tbsp", searchQuery: "Curry Powder" },
      { name: "Sliced Bell Peppers, Onions & Carrots", amount: 2, unit: "cups", searchQuery: "Capsicum" },
      { name: "Light Soy Sauce, Garlic & Sesame Oil", amount: 2, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Par-Cook Thin Noodles Al Dente",
        instruction:
          "Boil or soak thin egg noodles according to package directions for 3–4 minutes until tender yet springy, drain well, and toss with 1 tsp sesame oil.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Scramble Soft Golden Egg Ribbons",
        instruction:
          "Heat 1 tbsp oil in a hot wok on medium-high flame, pour in beaten eggs, scramble gently into soft ribbons, and transfer briefly to a side plate.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Bloom Curry Powder with Aromatics",
        instruction:
          "Add 1 tbsp oil to the wok, sauté minced garlic and sliced onions for 2 minutes, then stir in Madras curry powder and turmeric for 20 seconds until fragrant.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Toss Peppers, Noodles & Egg Together",
        instruction:
          "Add sliced bell peppers, carrots, drained noodles, light soy sauce, and reserved scrambled eggs; toss briskly on high heat for 3 minutes until evenly golden.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Drizzle Sesame Oil & Serve",
        instruction:
          "Finish with a final drizzle of toasted sesame oil and sliced scallions, and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["veg-hakka-noodles", "pad-thai-noodles", "egg-fried-rice"],
  },
  {
    id: "pad-thai-noodles",
    title: "Authentic Tamarind-Peanut Pad Thai",
    description:
      "Flat rice noodles wok-tossed in a sweet-tangy-savory tamarind, palm sugar, and soy glaze with golden tofu, scrambled egg, crunchy crushed peanuts, and lime.",
    cuisine: "Thai / Asian / Street Food",
    category: "Noodles",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "12 mins",
    prepMinutes: 15,
    cookMinutes: 12,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/pad-thai-noodles.jpg",
    ingredients: [
      { name: "Flat Pad Thai Rice Noodles", amount: 200, unit: "g", searchQuery: "Rice Noodles" },
      { name: "Tamarind Paste, Jaggery & Soy Sauce", amount: 4, unit: "tbsp", searchQuery: "Tamarind Paste" },
      { name: "Firm Tofu Cubes & Fresh Eggs", amount: 150, unit: "g", searchQuery: "Tofu" },
      { name: "Roasted Crushed Peanuts & Spring Onions", amount: 0.5, unit: "cup", searchQuery: "Roasted Peanuts" },
      { name: "Garlic, Chili Flakes & Fresh Lime", amount: 2, unit: "tbsp", searchQuery: "Lemon" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Soak Flat Rice Noodles in Warm Water",
        instruction:
          "Soak flat rice noodles in warm (not boiling) water for 15–20 minutes until pliable with a firm core, then drain completely.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Whisk Sweet-Tangy Pad Thai Sauce",
        instruction:
          "Simmer tamarind paste, grated jaggery or palm sugar, soy sauce, and chili flakes in a small bowl or pan for 2 minutes until sugar dissolves into a glossy amber sauce.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Crisp Tofu Cubes & Scramble Eggs",
        instruction:
          "Heat 2 tbsp oil in a hot wok, sear diced tofu for 3 minutes until golden, push aside, and scramble beaten eggs directly in the wok.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Glaze Noodles in Tamarind Sauce",
        instruction:
          "Toss soaked rice noodles and the prepared tamarind sauce into the wok on high heat for 3 minutes, adding 2 tbsp water if needed until noodles absorb the sauce and turn tender.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Fold Spring Onions, Peanuts & Lime",
        instruction:
          "Turn off heat, fold in chopped spring onions and half the crushed roasted peanuts, plate hot, and serve topped with remaining peanuts and fresh lime wedges.",
        duration: 0,
      },
    ],
    variants: ["singapore-egg-noodles", "veg-hakka-noodles", "ramen"],
  },
  {
    id: "ramen",
    title: "Rich Umami Spicy Miso Ramen Bowl",
    description:
      "Steaming bowl of springy wheat ramen noodles bathed in a deeply savory garlic-ginger miso sesame broth, topped with jammy soft-boiled egg, charred corn, and scallions.",
    cuisine: "Japanese / Asian",
    category: "Noodles",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "20 mins",
    prepMinutes: 15,
    cookMinutes: 20,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/ramen.jpg",
    ingredients: [
      { name: "Fresh or Dried Ramen Noodles", amount: 200, unit: "g", searchQuery: "Ramen Noodles" },
      { name: "Red or White Miso Paste & Soy Sauce", amount: 3, unit: "tbsp", searchQuery: "Miso Paste" },
      { name: "Vegetable or Chicken Broth", amount: 4, unit: "cups", searchQuery: "Vegetable Stock" },
      { name: "Fresh Eggs (for 6.5-Min Jammy Egg)", amount: 2, unit: "pcs", searchQuery: "Eggs" },
      { name: "Sweet Corn, Mushrooms, Garlic & Sesame Oil", amount: 1, unit: "cup", searchQuery: "Button Mushrooms" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Boil 6.5-Minute Jammy Ramen Eggs",
        instruction:
          "Lower room-temperature eggs gently into boiling water, simmer exactly 6.5 minutes on medium heat, plunge immediately into an ice bath for 5 minutes, then peel and halve.",
        duration: 420,
      },
      {
        stepNumber: 2,
        title: "Sauté Aromatics & Mushrooms in Sesame Oil",
        instruction:
          "Heat sesame oil in a soup pot on medium flame, sauté sliced mushrooms, minced garlic, and grated ginger for 4 minutes until fragrant and browned.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Simmer Broth & Dissolve Miso Paste",
        instruction:
          "Pour in 4 cups broth and soy sauce, simmer 6 minutes, lower heat to gentle, and whisk miso paste in a ladle of hot broth before stirring back in (never boil miso hard).",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Boil Ramen Noodles Separately",
        instruction:
          "Cook ramen noodles in a separate pot of boiling water for 2–3 minutes until springy al dente, drain well, and divide into two deep warm bowls.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Assemble Steaming Ramen Bowls",
        instruction:
          "Ladle the hot umami miso broth and mushrooms over the noodles, crown with halved jammy eggs, sweet corn, chopped scallions, and a drizzle of chili-sesame oil.",
        duration: 0,
      },
    ],
    variants: ["pad-thai-noodles", "steamed-dimsum-momos", "chilli-garlic-noodles"],
  },
  {
    id: "margherita-pizza",
    title: "Artisan Wood-Fired Margherita Pizza",
    description:
      "Hand-stretched crust topped with San Marzano herb tomato sauce, fresh mozzarella cheese, extra virgin olive oil, and fresh sweet basil leaves.",
    cuisine: "Italian / Vegetarian",
    category: "Pizza",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "12 mins",
    prepMinutes: 15,
    cookMinutes: 12,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/margherita-pizza-ai.jpg",
    ingredients: [
      { name: "Hand-Stretched Pizza Dough Ball", amount: 1, unit: "pc", searchQuery: "Pizza Base" },
      { name: "San Marzano Herb Tomato Sauce", amount: 0.5, unit: "cup", searchQuery: "Pizza Pasta Sauce" },
      { name: "Fresh Mozzarella Cheese", amount: 1.5, unit: "cups", searchQuery: "Mozzarella Cheese" },
      { name: "Fresh Basil Leaves & Extra Virgin Olive Oil", amount: 2, unit: "tbsp", searchQuery: "Fresh Basil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Preheat Oven & Baking Stone Hot",
        instruction:
          "Place an inverted heavy baking tray or pizza stone on the top rack and preheat the oven to 250°C (480°F) for at least 15 minutes so the bottom crisps fast.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Stretch Dough Leaving Puffy Rim",
        instruction:
          "Dust your counter with flour or fine semolina and press the pizza dough gently from center outward into a 10-inch round, keeping a slightly raised outer rim.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Spread Tomato Sauce & Tear Mozzarella",
        instruction:
          "Ladle San Marzano tomato sauce in thin spirals leaving a 1-inch border, scatter torn fresh mozzarella evenly, and drizzle with extra virgin olive oil.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Bake at High Heat Until Blistered",
        instruction:
          "Slide pizza onto the scorching hot baking stone and bake for 9–11 minutes until the crust blisters golden brown and mozzarella bubbles gently.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Crown with Fresh Basil & Slice",
        instruction:
          "Remove from oven, tear fresh sweet basil leaves over the molten cheese, add a final drop of olive oil, slice into 6 wedges, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["paneer-makhani-pizza", "farmhouse-pizza", "cheese-burst-dosa"],
  },
  {
    id: "paneer-makhani-pizza",
    title: "Desi Fusion Paneer Makhani Pizza",
    description:
      "Crispy thin crust smeared with spiced butter makhani gravy, topped with tandoori-spiced paneer cubes, crisp capsicum, red onions, and bubbly mozzarella.",
    cuisine: "Fusion Italian-Indian / Vegetarian",
    category: "Pizza",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "12 mins",
    prepMinutes: 15,
    cookMinutes: 12,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/paneer-makhani-pizza-wiki.jpg",
    ingredients: [
      { name: "Pizza Base (Thin crust)", amount: 1, unit: "pc", searchQuery: "Pizza Base" },
      { name: "Spiced Paneer Makhani Gravy Sauce", amount: 0.5, unit: "cup", searchQuery: "Makhani Gravy" },
      { name: "Marinated Paneer Tikka Cubes", amount: 150, unit: "g", searchQuery: "Malai Paneer" },
      { name: "Mozzarella Cheese, Diced Capsicum & Onions", amount: 1.5, unit: "cups", searchQuery: "Mozzarella Cheese" },
      { name: "Oregano, Chili Flakes & Kasuri Methi", amount: 1, unit: "tbsp", searchQuery: "Oregano Seasoning" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Preheat Oven & Spiced Paneer Toss",
        instruction:
          "Preheat the oven to 230°C (450°F) and toss fresh paneer cubes with Kashmiri chili powder, garam masala, a pinch of salt, and 1 tsp oil so they roast evenly.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Spread Velvety Makhani Sauce Base",
        instruction:
          "Place the pizza base on a parchment-lined baking sheet and spread warm, thick makhani gravy sauce evenly up to half an inch from the edge.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Layer Mozzarella, Paneer & Crunchy Veggies",
        instruction:
          "Sprinkle half the shredded mozzarella first, arrange spiced paneer cubes, diced capsicum, and sliced red onions across the pie, and top with remaining cheese.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Bake Until Golden & Bubbly",
        instruction:
          "Bake in the hot oven for 10–12 minutes until the mozzarella melts into golden bubbling patches and the thin crust turns crisp underneath.",
        duration: 660,
      },
      {
        stepNumber: 5,
        title: "Dust Kasuri Methi & Oregano to Serve",
        instruction:
          "Finish hot out of the oven with crushed kasuri methi, Italian oregano, and chili flakes; slice into wedges and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["margherita-pizza", "farmhouse-pizza", "paneer-butter-masala"],
  },
  {
    id: "farmhouse-pizza",
    title: "Loaded Veggie Farmhouse Pizza",
    description:
      "Crispy pizzeria-style crust layered with tangy herb marinara, stretchy mozzarella, sweet bell peppers, crunchy red onions, sautéed mushrooms, and sweet corn.",
    cuisine: "Italian / Vegetarian",
    category: "Pizza",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "12 mins",
    cookTime: "14 mins",
    prepMinutes: 12,
    cookMinutes: 14,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/farmhouse-pizza-wiki.jpg",
    ingredients: [
      { name: "Fresh Pizza Base", amount: 1, unit: "pc", searchQuery: "Pizza Base" },
      { name: "Herb Marinara Pizza Sauce", amount: 0.5, unit: "cup", searchQuery: "Pizza Pasta Sauce" },
      { name: "Mozzarella Cheese Blend", amount: 1.5, unit: "cups", searchQuery: "Mozzarella Cheese" },
      { name: "Sliced Mushrooms, Bell Peppers, Onion & Sweet Corn", amount: 1.5, unit: "cups", searchQuery: "Button Mushrooms" },
      { name: "Olive Oil, Oregano & Chili Flakes", amount: 1, unit: "tbsp", searchQuery: "Olive Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Preheat Oven & Sauté Mushrooms Dry",
        instruction:
          "Preheat the oven to 230°C (450°F). Heat 1 tsp olive oil in a skillet on high flame and sauté sliced mushrooms for 3 minutes until moisture evaporates so the pizza doesn't get soggy.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Spread Herb Marinara Sauce",
        instruction:
          "Brush the pizza crust rim lightly with olive oil and spread a thin, even layer of herb marinara sauce across the base.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Arrange Cheese & Farmhouse Toppings",
        instruction:
          "Cover with mozzarella cheese blend, then scatter sautéed mushrooms, crisp bell pepper strips, red onion rings, and sweet corn kernels evenly.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Bake Crispy Golden",
        instruction:
          "Bake on the middle-lower rack for 10–12 minutes until the crust edges turn golden crisp and the mozzarella bubbles.",
        duration: 660,
      },
      {
        stepNumber: 5,
        title: "Season & Slice Hot",
        instruction:
          "Dust with dried oregano and red chili flakes, slice into 6 crisp wedges, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["margherita-pizza", "paneer-makhani-pizza", "bbq-chicken-pizza"],
  },
  {
    id: "bbq-chicken-pizza",
    title: "Smoky BBQ Chicken & Red Onion Pizza",
    description:
      "Golden crisp crust glazed with tangy hickory barbecue sauce, topped with tender BBQ-tossed chicken chunks, sweet red onions, cilantro, and melted mozzarella.",
    cuisine: "American / Cafe / Non-Veg",
    category: "Pizza",
    isVeg: false,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "15 mins",
    prepMinutes: 15,
    cookMinutes: 15,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/bbq-chicken-pizza.jpg",
    ingredients: [
      { name: "Fresh Pizza Dough or Base", amount: 1, unit: "pc", searchQuery: "Pizza Base" },
      { name: "Boneless Chicken Breast (diced)", amount: 200, unit: "g", searchQuery: "Boneless Chicken Breast" },
      { name: "Smoky Barbecue Sauce", amount: 0.5, unit: "cup", searchQuery: "BBQ Sauce" },
      { name: "Shredded Mozzarella & Gouda Blend", amount: 1.5, unit: "cups", searchQuery: "Mozzarella Cheese" },
      { name: "Thinly Sliced Red Onions & Fresh Coriander", amount: 0.75, unit: "cup", searchQuery: "Red Onion" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Preheat Oven & Pan-Sear Chicken",
        instruction:
          "Preheat the oven to 235°C (455°F). Season diced chicken with salt, pepper, and garlic powder, and sear in 1 tbsp oil on medium-high heat for 5 minutes until cooked through.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Glaze Chicken in Smoky BBQ Sauce",
        instruction:
          "Toss the hot seared chicken chunks in 2 tbsp barbecue sauce off the heat so every piece gets a sticky, smoky glaze.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Sauce Base & Layer Cheese",
        instruction:
          "Spread the remaining barbecue sauce evenly across the pizza base (instead of tomato sauce) and cover with a generous layer of mozzarella-gouda cheese.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Top with BBQ Chicken & Red Onions",
        instruction:
          "Scatter glazed BBQ chicken pieces and thin red onion rings over the cheese, then bake for 10–12 minutes until crust edges blister and cheese melts golden.",
        duration: 660,
      },
      {
        stepNumber: 5,
        title: "Finish with Fresh Coriander & Serve",
        instruction:
          "Remove from oven, scatter fresh chopped coriander leaves and an optional drizzle of BBQ sauce on top, slice, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["pepperoni-pizza", "paneer-makhani-pizza", "margherita-pizza"],
  },
  {
    id: "pepperoni-pizza",
    title: "Classic Crispy-Cup Pepperoni Pizza",
    description:
      "New York style thin-crust pizza topped with rich garlic-oregano tomato sauce, stretchy low-moisture mozzarella, and savory crisp-edged pepperoni slices.",
    cuisine: "Italian-American / Non-Veg",
    category: "Pizza",
    isVeg: false,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/pepperoni-pizza.jpg",
    ingredients: [
      { name: "Stretched Pizza Dough or Thin Crust Base", amount: 1, unit: "pc", searchQuery: "Pizza Base" },
      { name: "Garlic-Oregano Marinara Sauce", amount: 0.5, unit: "cup", searchQuery: "Pizza Pasta Sauce" },
      { name: "Low-Moisture Shredded Mozzarella", amount: 1.5, unit: "cups", searchQuery: "Mozzarella Cheese" },
      { name: "Sliced Pepperoni", amount: 18, unit: "slices", searchQuery: "Pepperoni" },
      { name: "Crushed Red Chili Flakes & Oregano", amount: 1, unit: "tsp", searchQuery: "Oregano Seasoning" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Preheat Oven & Baking Sheet High",
        instruction:
          "Preheat the oven to 245°C (475°F) with a baking tray or pizza stone inside for 15 minutes so the crust bakes crisp and airy.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Spread Thin Garlic Marinara Layer",
        instruction:
          "Spoon garlic-oregano marinara sauce onto the pizza base and spread evenly in thin circles, leaving a narrow crust border.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Blanket with Low-Moisture Mozzarella",
        instruction:
          "Cover the marinara evenly with low-moisture shredded mozzarella cheese right up to the sauce line.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Arrange Pepperoni & Bake Until Crisp",
        instruction:
          "Arrange pepperoni slices slightly spaced apart across the cheese and bake on the hot tray for 10–12 minutes until pepperoni edges curl crispy and cheese bubbles golden.",
        duration: 660,
      },
      {
        stepNumber: 5,
        title: "Dust Oregano & Serve Piping Hot",
        instruction:
          "Sprinkle oregano and crushed red chili flakes over the hot pie, rest 1 minute, slice into wedges, and serve.",
        duration: 0,
      },
    ],
    variants: ["bbq-chicken-pizza", "margherita-pizza", "farmhouse-pizza"],
  },
  {
    id: "egg-fried-rice",
    title: "Street Style Smokey Wok Egg Fried Rice",
    description:
      "Fluffy day-old basmati rice tossed over blazing wok heat with golden scrambled eggs, garlic, crisp carrots, French beans, soy sauce, and spring onions.",
    cuisine: "Indo-Chinese / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "10 mins",
    prepMinutes: 10,
    cookMinutes: 10,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/egg-fried-rice.jpg",
    ingredients: [
      { name: "Cooked & Chilled Day-Old Basmati Rice", amount: 3, unit: "cups", searchQuery: "Basmati Rice" },
      { name: "Fresh Eggs (beaten with salt & pepper)", amount: 3, unit: "pcs", searchQuery: "Eggs" },
      { name: "Finely Diced Carrots, French Beans & Spring Onions", amount: 1.5, unit: "cups", searchQuery: "Spring Onion" },
      { name: "Minced Garlic & Green Chilies", amount: 1.5, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Light Soy Sauce, White Pepper & Vinegar", amount: 2, unit: "tbsp", searchQuery: "Soy Sauce" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Fluff & Separate Chilled Rice",
        instruction:
          "Break up any clumps in the chilled cooked basmati rice gently with your fingers so every grain fries separately in the wok without turning mushy.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Scramble Eggs on High Wok Heat",
        instruction:
          "Heat 1.5 tbsp oil in a smoking hot wok, pour in beaten eggs, scramble briskly for 60 seconds into fluffy pieces, and scoop onto a side plate.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Flash-Fry Garlic & Crisp Veggies",
        instruction:
          "Add 1 tbsp oil to the wok, sauté minced garlic and green chilies for 20 seconds, then stir-fry finely diced carrots, beans, and spring onion whites on high heat for 2 minutes.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Wok-Toss Rice, Egg & Seasonings",
        instruction:
          "Tip in the chilled rice, reserved scrambled eggs, soy sauce, vinegar, white pepper, and salt; toss continuously on high flame for 3 minutes until grains dance and turn smoky.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Garnish with Scallions & Serve",
        instruction:
          "Scatter chopped spring onion greens across the wok, give one final toss, and serve piping hot.",
        duration: 0,
      },
    ],
    variants: ["veg-hakka-noodles", "singapore-egg-noodles", "schezwan-chicken-noodles"],
  },
  {
    id: "chicken-shawarma",
    title: "Middle Eastern Garlic Chicken Shawarma Wrap",
    description:
      "Warm pita bread smeared with creamy roasted garlic toum, rolled with spiced yogurt-marinated charred chicken strips, pickled turnips, and crisp fries.",
    cuisine: "Middle Eastern / Street Food / Non-Veg",
    category: "Street Food",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "18 mins",
    prepMinutes: 20,
    cookMinutes: 18,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/chicken-shawarma-wiki.jpg",
    ingredients: [
      { name: "Boneless Chicken Thighs (thinly sliced)", amount: 450, unit: "g", searchQuery: "Boneless Chicken" },
      { name: "Thick Yogurt, Lemon & Shawarma Spice Mix", amount: 0.5, unit: "cup", searchQuery: "Fresh Curd Yogurt" },
      { name: "Soft Pita Breads", amount: 3, unit: "pcs", searchQuery: "Pita Bread" },
      { name: "Creamy Garlic Mayo / Toum Sauce", amount: 0.5, unit: "cup", searchQuery: "Garlic Mayonnaise" },
      { name: "Pickled Cucumbers, Lettuce & Onion Slices", amount: 1.5, unit: "cups", searchQuery: "Iceberg Lettuce" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Chicken in Shawarma Spices",
        instruction:
          "Whisk yogurt, lemon juice, minced garlic, cumin, coriander, paprika, cinnamon pinch, and olive oil; coat sliced chicken thighs thoroughly and marinate 15 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Sear Chicken on Smoking Grill Skillet",
        instruction:
          "Heat a heavy cast-iron skillet on high heat and sear marinated chicken strips in a single layer for 8–10 minutes until juices evaporate and edges char deeply.",
        duration: 540,
      },
      {
        stepNumber: 3,
        title: "Warm Pita Breads Over Skillet",
        instruction:
          "Warm soft pita breads on the hot skillet for 20 seconds per side until pliable and fragrant with pan drippings.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Layer Toum, Chicken & Crunchy Pickles",
        instruction:
          "Spread creamy garlic toum across each pita, pile on hot charred chicken strips, shredded lettuce, sliced onions, and tangy pickled cucumbers.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Roll Tightly & Serve",
        instruction:
          "Tuck in the bottom edge, roll tightly in foil or parchment, slice diagonally in half, and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["kolkata-chicken-kathi-roll", "crispy-veggie-burger", "bombay-masala-sandwich"],
  },
  {
    id: "crispy-veggie-burger",
    title: "Crispy Herb-Potato Veggie Cafe Burger",
    description:
      "Toasted brioche burger buns stacked with a crunchy golden vegetable-potato patty, melted cheddar slice, pickled jalapeños, crisp lettuce, and smoky chipotle mayo.",
    cuisine: "Cafe / Fast Food / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "15 mins",
    prepMinutes: 15,
    cookMinutes: 15,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/burger.jpg",
    ingredients: [
      { name: "Boiled Potatoes, Carrots & Green Peas", amount: 300, unit: "g", searchQuery: "Mixed Vegetables" },
      { name: "Panko Breadcrumbs & Cornflour", amount: 0.75, unit: "cup", searchQuery: "Breadcrumbs" },
      { name: "Soft Brioche Burger Buns", amount: 2, unit: "pcs", searchQuery: "Burger Buns" },
      { name: "Cheddar Cheese Slices, Lettuce & Tomato", amount: 2, unit: "pcs", searchQuery: "Cheese Slices" },
      { name: "Smoky Chipotle Mayo & Butter", amount: 3, unit: "tbsp", searchQuery: "Mayonnaise" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Mash & Season Veggie Patty Mix",
        instruction:
          "Mash boiled potatoes, steamed carrots, and peas with garlic powder, oregano, chili flakes, salt, and 2 tbsp breadcrumbs until firm and non-sticky; shape into 2 thick patties.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Slurry Dip & Panko Crumb Coat",
        instruction:
          "Dip each patty into a thin cornflour-water slurry and press firmly into crispy panko breadcrumbs so the crust seals completely.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Pan-Fry Patties & Melt Cheese",
        instruction:
          "Shallow-fry patties in medium-hot oil for 3–4 minutes per side until deep golden crunch; lay a cheddar cheese slice on top during the final 30 seconds to melt.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Butter-Toast Brioche Buns",
        instruction:
          "Spread butter on cut sides of burger buns and toast face-down on a warm tawa for 1 minute until golden brown so sauces don't soak the bread.",
        duration: 90,
      },
      {
        stepNumber: 5,
        title: "Stack & Serve Immediately",
        instruction:
          "Spread chipotle mayo on the toasted buns, layer crisp lettuce, tomato slices, and the cheese-topped crispy patty, cap with the top bun, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["bombay-masala-sandwich", "mumbai-vada-pav", "chicken-shawarma"],
  },
];
