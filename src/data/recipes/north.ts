import type { Recipe } from "./types";

export const NORTH_RECIPES: Recipe[] = [
  {
    id: "butter-chicken",
    title: "Classic Murgh Makhani (Butter Chicken)",
    englishName: "Creamy Tomato Butter Chicken",
    regionalTitles: {
      delhi: "Old Delhi Murgh Makhani (Classic Butter Chicken)",
      mumbai: "Classic Butter Chicken (Murgh Makhani)",
      hyderabad: "Creamy Butter Chicken (Murgh Makhani)",
      bengaluru: "Creamy Butter Chicken (Murgh Makhani)",
      chennai: "Creamy Butter Chicken (Murgh Makhani)",
      kolkata: "Creamy Butter Chicken (Murgh Makhani)",
    },
    searchAliases: ["chicken", "butter chicken", "murgh makhani", "chicken curry", "makhani"],
    description:
      "Delhi's iconic restaurant-style Murgh Makhani: tandoori-charred spiced chicken simmered in a velvety tomato-cashew-butter gravy finished with heavy cream and kasuri methi.",
    cuisine: "North Indian / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "30 mins",
    prepMinutes: 20,
    cookMinutes: 30,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/butter-chicken.jpg",
    ingredients: [
      { name: "Chicken Breast or Thigh Cubes (boneless)", amount: 500, unit: "g", searchQuery: "Boneless Chicken Breast" },
      { name: "Hung Curd, Ginger-Garlic & Kashmiri Chili", amount: 0.5, unit: "cup", searchQuery: "Hung Curd" },
      { name: "Ripe Red Tomatoes & Whole Cashews (for Makhani Puree)", amount: 500, unit: "g", searchQuery: "Red Tomatoes" },
      { name: "Amul Butter (Makhan) & Heavy Cream", amount: 5, unit: "tbsp", searchQuery: "Fresh Cream" },
      { name: "Crushed Roasted Kasuri Methi, Honey & Garam Masala", amount: 2, unit: "tbsp", searchQuery: "Kasuri Methi" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Chicken in Yogurt & Spices",
        instruction:
          "Coat boneless chicken cubes with hung curd, ginger-garlic paste, Kashmiri red chili powder, lemon juice, garam masala, and salt; marinate at least 20 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Pan-Sear Chicken Until Smoky Charred",
        instruction:
          "Heat 1.5 tbsp butter and oil in a heavy skillet on medium-high flame and sear marinated chicken pieces for 6–7 minutes until lightly charred and 90% cooked.",
        duration: 420,
      },
      {
        stepNumber: 3,
        title: "Simmer & Blend Tomato-Cashew Makhani Base",
        instruction:
          "Simmer chopped tomatoes, soaked cashews, ginger, garlic, and Kashmiri chili with 1/2 cup water for 10 minutes until pulpy, then blend smooth and strain through a sieve.",
        duration: 600,
      },
      {
        stepNumber: 4,
        title: "Slow-Cook Strained Gravy in Butter",
        instruction:
          "Melt 2 tbsp butter in a kadai on medium-low heat, pour in the strained makhani puree, and simmer 8 minutes stirring occasionally until rich and glossy.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Fold Charred Chicken, Cream & Kasuri Methi",
        instruction:
          "Add seared chicken pieces with pan juices, heavy cream, a teaspoon of honey, garam masala, and roasted crushed kasuri methi; simmer gently for 4 minutes.",
        duration: 240,
      },
      {
        stepNumber: 6,
        title: "Swirl Extra Butter & Serve with Naan",
        instruction:
          "Top with a final swirl of cream and a pat of melting butter, and serve steaming hot with garlic naan or jeera rice.",
        duration: 0,
      },
    ],
    variants: ["chicken-tikka-masala", "paneer-butter-masala", "dal-makhani"],
  },
  {
    id: "paneer-butter-masala",
    title: "Restaurant Style Paneer Butter Masala",
    englishName: "Creamy Tomato Cottage Cheese Curry",
    searchAliases: ["paneer", "cottage cheese", "paneer curry", "paneer makhani", "veg curry"],
    description:
      "Rich, creamy cottage cheese curry with soft malai paneer cubes simmered in a silky spiced tomato-cashew butter gravy scented with kasuri methi.",
    cuisine: "North Indian / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "22 mins",
    prepMinutes: 15,
    cookMinutes: 22,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/paneer-butter-masala.jpg",
    ingredients: [
      { name: "Fresh Malai Paneer Cubes", amount: 250, unit: "g", searchQuery: "Malai Paneer" },
      { name: "Ripe Tomatoes & Soaked Cashews (for Puree)", amount: 400, unit: "g", searchQuery: "Red Tomatoes" },
      { name: "Amul Butter & Fresh Cream", amount: 4, unit: "tbsp", searchQuery: "Fresh Cream" },
      { name: "Ginger-Garlic Paste & Kashmiri Chili", amount: 1.5, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
      { name: "Kasuri Methi & Garam Masala", amount: 1, unit: "tbsp", searchQuery: "Kasuri Methi" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Soak Paneer Cubes in Warm Water",
        instruction:
          "Cut fresh paneer into 1-inch cubes and soak in a bowl of warm salted water for 10 minutes so the paneer stays pillowy soft in the gravy.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Cook & Puree Tomato-Cashew Base",
        instruction:
          "Simmer chopped tomatoes, soaked cashews, and a cardamom pod with 1/2 cup water for 7 minutes until soft, then blend into an ultra-smooth velvet puree.",
        duration: 420,
      },
      {
        stepNumber: 3,
        title: "Sauté Ginger-Garlic & Kashmiri Chili in Butter",
        instruction:
          "Melt 2.5 tbsp butter in a kadai on medium-low flame, sauté ginger-garlic paste for 60 seconds, then bloom Kashmiri chili powder for 15 seconds for vibrant red color.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Simmer Tomato-Cashew Gravy Until Glossy",
        instruction:
          "Pour in the smooth tomato-cashew puree and simmer covered on medium-low flame for 8 minutes, stirring often until butter glistens on the edges.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Fold Paneer, Cream & Kasuri Methi",
        instruction:
          "Stir in drained paneer cubes, fresh cream, garam masala, a pinch of sugar, and crushed roasted kasuri methi; simmer gently for 3 minutes and serve hot with butter naan.",
        duration: 180,
      },
    ],
    variants: ["kadai-paneer", "palak-paneer", "dal-makhani"],
  },
  {
    id: "dal-makhani",
    title: "Dhaba Style Slow-Cooked Dal Makhani",
    englishName: "Creamy Black Lentil & Kidney Bean Curry",
    searchAliases: ["dal", "daal", "dal makhani", "black dal", "urad dal", "lentils"],
    description:
      "Whole black urad lentils and red kidney beans slow-simmered until creamy with ripe tomato puree, ginger-garlic, white makhan, fresh cream, and smoky kasuri methi.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "45 mins",
    prepMinutes: 15,
    cookMinutes: 45,
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/dal-makhani.jpg",
    ingredients: [
      { name: "Whole Black Urad Dal & Rajma (soaked overnight)", amount: 1.5, unit: "cups", searchQuery: "Whole Black Urad Dal" },
      { name: "Fresh Tomato Puree & Ginger-Garlic Paste", amount: 1.5, unit: "cups", searchQuery: "Tomato Puree" },
      { name: "White Butter & Heavy Cream", amount: 5, unit: "tbsp", searchQuery: "Fresh Cream" },
      { name: "Kashmiri Chili, Garam Masala & Kasuri Methi", amount: 1.5, unit: "tbsp", searchQuery: "Kashmiri Red Chilli Powder" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pressure Cook Black Urad Dal & Rajma",
        instruction:
          "Rinse soaked whole black urad dal and rajma thoroughly to remove dark grit, then pressure cook with 4.5 cups water and salt for 6–7 whistles until completely mushy when pressed.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Sauté Tomato-Ginger Base in Butter",
        instruction:
          "Melt 3 tbsp butter in a heavy handi on medium flame, sauté ginger-garlic paste for 2 minutes, then add Kashmiri red chili powder and fresh tomato puree; cook 8 minutes until butter separates.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Slow-Simmer & Lightly Mash Dal",
        instruction:
          "Pour cooked black dal and its starchy broth into the handi, add 1 cup hot water, and slow-simmer on lowest flame for 20 minutes, gently mashing 20% of the lentils against the side with a ladle.",
        duration: 1200,
      },
      {
        stepNumber: 4,
        title: "Enrich with Butter, Cream & Kasuri Methi",
        instruction:
          "Stir in remaining white butter, heavy cream, garam masala, and crushed roasted kasuri methi; simmer 5 more minutes until luxuriously thick and velvety.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Swirl Cream, Ginger Juliennes & Serve",
        instruction:
          "Ladle into a serving bowl, top with a swirl of cream and crisp ginger juliennes, and serve hot with tandoori roti or lachha paratha.",
        duration: 0,
      },
    ],
    variants: ["paneer-butter-masala", "palak-paneer", "butter-chicken"],
  },
  {
    id: "palak-paneer",
    title: "Velvety Dhaba Style Palak Paneer",
    englishName: "Spinach & Cottage Cheese Curry",
    searchAliases: ["palak", "spinach", "paneer", "cottage cheese", "saag paneer"],
    description:
      "Vibrant emerald spinach puree tempered with golden roasted garlic, cumin, green chilies, and soft malai paneer cubes finished with fresh cream.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "20 mins",
    prepMinutes: 15,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/palak-paneer.jpg",
    ingredients: [
      { name: "Fresh Baby Spinach (Palak)", amount: 400, unit: "g", searchQuery: "Fresh Spinach Palak" },
      { name: "Fresh Malai Paneer Cubes", amount: 250, unit: "g", searchQuery: "Malai Paneer" },
      { name: "Garlic Cloves, Ginger & Green Chilies", amount: 2, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Finely Chopped Onion & Tomato", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Desi Ghee, Cumin & Fresh Cream", amount: 3, unit: "tbsp", searchQuery: "Fresh Cream" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Blanch Spinach & Shock in Ice Water",
        instruction:
          "Blanch washed spinach leaves in boiling water for 2 minutes until wilted, then immediately plunge into ice-cold water to preserve bright emerald green color.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Blend Silky Green Spinach Puree",
        instruction:
          "Drain blanched spinach and blend with 2 green chilies and minimal water into a smooth, vibrant puree without overheating the blender.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Sauté Cumin, Garlic & Onion-Tomato Masala",
        instruction:
          "Heat 2 tbsp desi ghee on medium heat, splutter cumin seeds and chopped garlic until pale gold, then sauté chopped onions, ginger, and tomato for 6 minutes until soft.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Simmer Palak Puree Gently",
        instruction:
          "Pour the emerald spinach puree into the masala with turmeric, garam masala, and salt; simmer gently on low flame for 5 minutes (avoid hard boiling to keep color bright).",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Fold Malai Paneer & Garlic-Ghee Finish",
        instruction:
          "Gently fold in paneer cubes and fresh cream, simmer 2 minutes, and finish with a hot ghee-garlic tadka before serving with phulka rotis.",
        duration: 120,
      },
    ],
    variants: ["paneer-butter-masala", "kadai-paneer", "dal-makhani"],
  },
  {
    id: "kadai-paneer",
    title: "Smoky Dhaba Style Kadai Paneer",
    englishName: "Wok-Tossed Spiced Paneer & Bell Pepper Curry",
    searchAliases: ["paneer", "kadai paneer", "karahi paneer", "capsicum paneer", "cottage cheese"],
    description:
      "Chunks of fresh paneer, crunchy bell peppers, and onion petals tossed in a bold tomato-ginger gravy flavored with freshly pounded coriander-red chili kadai masala.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "22 mins",
    prepMinutes: 15,
    cookMinutes: 22,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/kadai-paneer.jpg",
    ingredients: [
      { name: "Fresh Paneer Cubes", amount: 250, unit: "g", searchQuery: "Malai Paneer" },
      { name: "Cubed Bell Peppers & Onion Petals", amount: 1.5, unit: "cups", searchQuery: "Capsicum" },
      { name: "Coriander Seeds, Dry Red Chilies & Cumin (Kadai Masala)", amount: 2, unit: "tbsp", searchQuery: "Coriander Seeds" },
      { name: "Ripe Chopped Tomatoes & Ginger-Garlic Paste", amount: 2, unit: "cups", searchQuery: "Red Tomatoes" },
      { name: "Kasuri Methi, Fresh Cream & Butter", amount: 2, unit: "tbsp", searchQuery: "Kasuri Methi" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry Roast & Pound Fresh Kadai Masala",
        instruction:
          "Dry roast whole coriander seeds, cumin, peppercorns, and 3 dry red chilies on low heat for 2 minutes until fragrant, cool, and coarsely crush in a mortar and pestle.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Blister Bell Peppers, Onions & Paneer",
        instruction:
          "Heat 1 tbsp oil and butter in a heavy kadai on high heat and flash-sear cubed bell peppers, onion petals, and paneer cubes for 2–3 minutes until lightly charred; set aside.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Cook Thick Tomato-Ginger Gravy",
        instruction:
          "In the same kadai, sauté finely chopped onions, ginger-garlic paste, and chopped tomatoes with Kashmiri chili and salt on medium flame for 8 minutes until oil separates.",
        duration: 480,
      },
      {
        stepNumber: 4,
        title: "Stir in Coarse Kadai Masala",
        instruction:
          "Sprinkle 2 tbsp of the freshly pounded kadai masala and 1/3 cup warm water into the tomato base, simmering 3 minutes to release bold roasted spice oils.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Toss Paneer & Peppers with Kasuri Methi",
        instruction:
          "Fold in the blistered paneer, crunchy peppers, onion petals, ginger juliennes, crushed kasuri methi, and a splash of cream; toss 2 minutes and serve hot with tandoori naan.",
        duration: 120,
      },
    ],
    variants: ["paneer-butter-masala", "palak-paneer", "chicken-tikka-masala"],
  },
  {
    id: "chicken-tikka-masala",
    title: "Smoky Grilled Chicken Tikka Masala",
    englishName: "Char-Grilled Chicken in Spiced Tomato Gravy",
    searchAliases: ["chicken", "chicken tikka", "chicken curry", "tikka masala"],
    description:
      "Char-grilled yogurt-marinated chicken tikka simmered in a rich, smoky spiced onion-tomato-kasuri methi masala finished with fresh cream.",
    cuisine: "North Indian / Mughlai / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "25 mins",
    cookTime: "30 mins",
    prepMinutes: 25,
    cookMinutes: 30,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/chicken-tikka-masala.jpg",
    ingredients: [
      { name: "Boneless Chicken Thighs (cubed)", amount: 600, unit: "g", searchQuery: "Boneless Chicken" },
      { name: "Thick Hung Curd & Tandoori Tikka Spices", amount: 0.75, unit: "cup", searchQuery: "Hung Curd" },
      { name: "Finely Chopped Onions & Ripe Tomato Puree", amount: 2.5, unit: "cups", searchQuery: "Tomato Puree" },
      { name: "Ginger-Garlic Paste, Kashmiri Chili & Coriander Powder", amount: 3, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
      { name: "Heavy Cream, Butter & Kasuri Methi", amount: 4, unit: "tbsp", searchQuery: "Fresh Cream" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Chicken in Spiced Hung Curd",
        instruction:
          "Coat chicken cubes in hung curd, ginger-garlic paste, Kashmiri chili, turmeric, cumin, garam masala, and mustard oil; marinate for at least 25 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Char-Grill Chicken Tikka Pieces",
        instruction:
          "Grill or pan-sear marinated chicken on a smoking hot cast-iron skillet brushed with butter for 7–8 minutes until blackened char spots appear around the edges.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Caramelize Onions & Bloom Masala",
        instruction:
          "In a wide kadai, sauté finely chopped onions in oil and butter on medium heat for 6 minutes until golden brown, then cook ginger-garlic paste for 1 minute.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Simmer Spiced Tomato Masala Base",
        instruction:
          "Pour in fresh tomato puree, Kashmiri chili, coriander powder, and cumin; cook on medium-low flame for 10 minutes until thick and glistening with oil.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Fold Charred Tikka & Cream to Finish",
        instruction:
          "Add charred chicken tikka, 1/2 cup warm water, heavy cream, garam masala, and crushed kasuri methi; simmer 5 minutes and serve hot with garlic naan.",
        duration: 300,
      },
    ],
    variants: ["butter-chicken", "kadai-paneer", "kashmiri-rogan-josh"],
  },
  {
    id: "kashmiri-rogan-josh",
    title: "Authentic Kashmiri Mutton Rogan Josh",
    englishName: "Aromatic Slow-Braised Kashmiri Lamb Curry",
    searchAliases: ["mutton", "lamb", "goat", "mutton curry", "rogan josh", "kashmiri", "gosht"],
    description:
      "Royal slow-braised Kashmiri lamb curry colored crimson with Kashmiri red chilies and ratan jot, fragranced with fennel powder, dry ginger, black cardamom, and saffron.",
    cuisine: "Kashmiri / North Indian / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Hard",
    prepTime: "20 mins",
    cookTime: "50 mins",
    prepMinutes: 20,
    cookMinutes: 50,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/kashmiri-rogan-josh-wiki.jpg",
    ingredients: [
      { name: "Bone-in Goat/Lamb Shoulder Cuts", amount: 750, unit: "g", searchQuery: "Mutton Curry Cut" },
      { name: "Kachi Ghani Mustard Oil & Desi Ghee", amount: 4, unit: "tbsp", searchQuery: "Mustard Oil" },
      { name: "Whisked Curd / Yogurt", amount: 0.75, unit: "cup", searchQuery: "Fresh Curd Yogurt" },
      { name: "Kashmiri Red Chili, Fennel (Saunf) & Dry Ginger Powder", amount: 3, unit: "tbsp", searchQuery: "Kashmiri Red Chilli Powder" },
      { name: "Black Cardamom, Cloves, Hing & Saffron Milk", amount: 1.5, unit: "tbsp", searchQuery: "Black Cardamom" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Smoke Mustard Oil & Bloom Whole Spices",
        instruction:
          "Heat mustard oil in a heavy pot until smoking, cool slightly, add a pinch of hing, black cardamom, cinnamon, cloves, and bay leaves until aromatic.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Sear Mutton Pieces Until Browned",
        instruction:
          "Add bone-in mutton cuts and sear on medium-high flame for 8 minutes, turning often until moisture dries and meat browns richly on all sides.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Stir in Kashmiri Chili & Whisked Curd",
        instruction:
          "Lower heat to low, mix Kashmiri red chili dissolved in 3 tbsp warm water for crimson color, then whisk in beaten curd gradually, stirring continuously so it never splits.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Add Fennel, Dry Ginger & Slow-Braise",
        instruction:
          "Stir in ground fennel (saunf), dry ginger (sonth), and 2 cups hot water; cover tightly and slow-braise on low flame (or pressure cook 4 whistles) for 30 minutes until mutton falls off the bone.",
        duration: 1800,
      },
      {
        stepNumber: 5,
        title: "Finish with Saffron & Serve",
        instruction:
          "Stir in warm saffron milk and a spoonful of desi ghee, simmer uncovered 3 minutes until rich red rogan oil floats on top, and serve hot with steamed basmati rice.",
        duration: 180,
      },
    ],
    variants: ["telangana-mutton-curry", "gongura-mamsam-mutton", "mutton-biryani"],
  },
  {
    id: "delhi-chole-bhature",
    title: "Delhi Special Amritsari Chole Bhature",
    englishName: "Spiced Dark Chickpea Curry & Fluffy Fried Bread",
    regionalTitles: {
      delhi: "Delhi Special Amritsari Chole Bhature (Spiced Chickpeas & Fried Bread)",
      kolkata: "Amritsari Chana Masala & Bhatura (Chole Bhature)",
      hyderabad: "Delhi Chole Bhature (Spiced Chickpea Curry & Puffed Bread)",
      mumbai: "Delhi Chole Bhature (Spiced Chickpeas & Fluffy Bread)",
      bengaluru: "Delhi Chole Bhature (Spiced Chickpea Curry & Bhatura)",
      chennai: "Delhi Channa Bhatura (Spiced Chickpeas & Fluffy Bread)",
    },
    searchAliases: ["chole", "chole bhature", "chana masala", "chickpeas", "bhature", "punjabi"],
    description:
      "Rich dark slow-simmered chickpeas infused with black tea, roasted spices, and anardana, paired with crispy balloon-puffed bhature and sizzling ginger-ghee tadka.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "25 mins",
    cookTime: "35 mins",
    prepMinutes: 25,
    cookMinutes: 35,
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/delhi-chole-bhature-wiki.jpg",
    ingredients: [
      { name: "Kabuli Chana (Chickpeas soaked overnight)", amount: 1.5, unit: "cups", searchQuery: "Kabuli Chana" },
      { name: "Black Tea Bag & Whole Spices", amount: 1, unit: "pc", searchQuery: "Whole Spices" },
      { name: "Amritsari Chole Masala, Onion & Tomato Puree", amount: 1.5, unit: "cups", searchQuery: "Chole Masala" },
      { name: "Maida & Curd Bhatura Dough", amount: 3, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Pure Desi Ghee & Ginger Juliennes", amount: 3, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pressure Cook Chickpeas with Tea Bag",
        instruction:
          "Pressure cook soaked chickpeas with salt, a black tea bag, bay leaf, and black cardamom for 5–6 whistles until tender and rich dark brown; discard the tea bag.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Sauté Dark Onion-Tomato Masala",
        instruction:
          "Heat oil in a heavy kadai, caramelize onions until deep golden brown, then cook ginger-garlic paste, tomato puree, and Amritsari chole masala until oil separates.",
        duration: 420,
      },
      {
        stepNumber: 3,
        title: "Simmer Chole to Creamy Gravy",
        instruction:
          "Add boiled chickpeas along with their dark cooking liquid, lightly mash a quarter of the chickpeas to thicken the gravy, and simmer on low flame for 12 minutes.",
        duration: 720,
      },
      {
        stepNumber: 4,
        title: "Roll & Deep Fry Puffed Bhature",
        instruction:
          "Roll rested maida-curd dough balls into oval discs and slide into smoking hot oil, pressing gently with a slotted spoon until each bhatura puffs like a balloon and turns golden.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Finish with Ginger-Ghee Tadka",
        instruction:
          "Heat 2 tbsp desi ghee until sizzling, flash-fry ginger juliennes and slit green chilies for 20 seconds, pour over the hot chole, and serve immediately with puffed bhature.",
        duration: 60,
      },
    ],
    variants: ["butter-chicken", "punjabi-samosa", "dhaba-aloo-paratha"],
  },
  {
    id: "punjabi-samosa",
    title: "Crispy Halwai Style Punjabi Aloo Samosa",
    englishName: "Crispy Spiced Potato & Pea Pastry",
    searchAliases: ["samosa", "aloo samosa", "singara", "snack", "tea time", "chaat"],
    description:
      "Flaky ajwain-scented pastry triangles stuffed with spiced mashed potatoes, green peas, roasted coriander seeds, and amchur, fried slow until blister-free crisp.",
    cuisine: "North Indian / Street Food / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "25 mins",
    cookTime: "25 mins",
    prepMinutes: 25,
    cookMinutes: 25,
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/samosa.jpg",
    ingredients: [
      { name: "Maida (All Purpose Flour) & Ajwain", amount: 2, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Desi Ghee (for Moyan) & Cooking Oil", amount: 0.25, unit: "cup", searchQuery: "Desi Ghee" },
      { name: "Boiled Potatoes & Green Peas", amount: 400, unit: "g", searchQuery: "Potatoes" },
      { name: "Crushed Coriander Seeds, Cumin & Amchur", amount: 2, unit: "tbsp", searchQuery: "Coriander Seeds" },
      { name: "Mint & Tamarind Chutneys for Serving", amount: 0.5, unit: "cup", searchQuery: "Tamarind Chutney" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rub Ghee Moyan & Knead Stiff Dough",
        instruction:
          "Rub 4 tbsp melted desi ghee into maida, salt, and ajwain until crumbly like wet sand, then knead with minimal cold water into a firm, tight dough; rest 20 minutes.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Sauté Spiced Potato-Peas Filling",
        instruction:
          "Heat 1.5 tbsp oil on medium heat, splutter cumin and crushed coriander seeds, sauté green peas for 2 minutes, then toss in chunky boiled potatoes, amchur, chili powder, and garam masala; cool completely.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Roll Oval Sheets & Shape Cones",
        instruction:
          "Roll dough balls into thin ovals, slice each in half, brush water along the straight edge, and fold into neat sealed cones.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Stuff & Seal Triangular Edges",
        instruction:
          "Fill each cone three-quarters full with cooled potato-peas masala, moisten the top rim, pleat the back slightly, and pinch tightly to seal.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Slow Fry on Low Flame Until Crisp",
        instruction:
          "Slide samosas into barely warm oil on low heat and fry patiently for 12–15 minutes, raising flame to medium at the end until evenly golden and blister-free flaky.",
        duration: 780,
      },
      {
        stepNumber: 6,
        title: "Serve Hot with Dual Chutneys",
        instruction:
          "Drain excess oil on a wire rack for 2 minutes and serve piping hot alongside tangy tamarind chutney and fresh mint chutney.",
        duration: 0,
      },
    ],
    variants: ["mumbai-vada-pav", "mumbai-pani-puri", "delhi-chole-bhature"],
  },
  {
    id: "dhaba-aloo-paratha",
    title: "Punjabi Dhaba Style Stuffed Aloo Paratha",
    englishName: "Spiced Mashed Potato Stuffed Flatbread",
    searchAliases: ["paratha", "aloo paratha", "potato flatbread", "breakfast", "punjabi"],
    description:
      "Crisp golden whole-wheat flatbreads generously stuffed with tangy cumin-chili mashed potatoes, roasted in desi ghee, and topped with white butter.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "20 mins",
    cookTime: "15 mins",
    prepMinutes: 20,
    cookMinutes: 15,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/dhaba-aloo-paratha-wiki.jpg",
    ingredients: [
      { name: "Whole Wheat Flour (Atta)", amount: 2, unit: "cups", searchQuery: "Whole Wheat Atta" },
      { name: "Boiled Potatoes (grated dry)", amount: 4, unit: "pcs", searchQuery: "Potatoes" },
      { name: "Finely Chopped Green Chilies, Ginger & Coriander", amount: 3, unit: "tbsp", searchQuery: "Fresh Coriander" },
      { name: "Roasted Cumin, Amchur & Ajwain", amount: 1.5, unit: "tbsp", searchQuery: "Cumin Powder" },
      { name: "Desi Ghee & Fresh Curd for Serving", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Soft Whole-Wheat Dough",
        instruction:
          "Knead whole wheat atta with a pinch of salt and water into a soft, pliable dough matching the softness of the potato filling; rest covered for 15 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Season Grated Potato Stuffing",
        instruction:
          "Grate completely cooled boiled potatoes (to avoid lumps) and mix with finely chopped green chilies, ginger, coriander, roasted cumin, ajwain, amchur, and salt.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Stuff Dough Cups & Roll Evenly",
        instruction:
          "Flatten an atta ball into a cup, pack a generous ball of potato stuffing inside, pinch pleats shut, dust with dry flour, and roll gently from center outward into a 7-inch disc.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Roast on Hot Tawa with Desi Ghee",
        instruction:
          "Place paratha onto a hot tawa on medium-high flame; once tiny bubbles appear, flip, smear desi ghee on both sides, and press edges with a spatula until golden crisp spots form.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Serve with Butter & Chilled Curd",
        instruction:
          "Stack hot aloo parathas topped with a melting pat of butter and serve alongside chilled curd and mango pickle.",
        duration: 0,
      },
    ],
    variants: ["delhi-chole-bhature", "punjabi-samosa", "dal-makhani"],
  },
  {
    id: "punjabi-sarson-ka-saag",
    title: "Punjabi Sarson Ka Saag & Makki Ki Roti",
    englishName: "Slow-Simmered Mustard Greens with Cornmeal Flatbread",
    regionalTitles: {
      punjab: "Desi Ghee Sarson Da Saag & Makki Di Roti (White Butter)",
      delhi: "Winter Special Sarson Ka Saag & Makki Ki Roti",
      mumbai: "Punjabi Mustard Greens & Cornmeal Roti (Sarson Ka Saag)",
      hyderabad: "Punjabi Mustard Greens Curry & Corn Roti (Sarson Ka Saag)",
      kolkata: "Punjabi Shorshe Shaak & Makki Roti (Sarson Ka Saag)",
      bengaluru: "Punjabi Sarson Ka Saag & Makki Ki Roti",
    },
    searchAliases: ["sarson ka saag", "makki ki roti", "mustard greens", "winter punjabi", "saag"],
    description:
      "Rustic winter comfort dish combining slow-mashed mustard greens, spinach, and bathua tempered with browned garlic and white makhan, served alongside golden makki rotis.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 45,
    prepTime: "25 mins",
    cookTime: "45 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/punjabi-sarson-ka-saag-wiki.jpg",
    ingredients: [
      { name: "Fresh Mustard Greens (Sarson), Palak & Bathua Leaves", amount: 750, unit: "g", searchQuery: "Mustard Greens" },
      { name: "Yellow Cornmeal Flour (Makki Ka Atta)", amount: 2, unit: "cups", searchQuery: "Makki Atta Cornmeal" },
      { name: "Chopped Ginger, Garlic Cloves & Green Chilies", amount: 0.75, unit: "cup", searchQuery: "Garlic" },
      { name: "Finely Chopped Onion & Tomatoes", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Pure Desi Ghee & White Makhan (Butter)", amount: 5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Mustard Greens, Palak & Aromatics Soft",
        instruction:
          "Wash and finely chop mustard greens, palak, and bathua; pressure cook with ginger, half the garlic, green chilies, salt, and 1 cup water for 15 minutes until tender.",
        duration: 900,
      },
      {
        stepNumber: 2,
        title: "Whisk in Makki Atta & Slow-Ghot Saag",
        instruction:
          "Coarsely mash the greens with a wooden madhani, sprinkle 2 tbsp yellow cornmeal (makki atta) while simmering on low flame for 10 minutes until velvety and bound.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Pour Sizzling Garlic-Onion Desi Ghee Tadka",
        instruction:
          "Heat desi ghee in a pan, sauté remaining garlic, chopped onions, and tomatoes with red chili pinch until browned, and fold into the bubbling saag.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Knead Warm-Water Makki Ki Roti Dough",
        instruction:
          "Combine remaining yellow cornmeal flour with salt and very warm water, kneading firmly for 4 minutes until smooth and cohesive, then pat gently into 6-inch discs on greased parchment.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Roast Makki Rotis Crisp & Top Saag with Makhan",
        instruction:
          "Cook makki rotis on a hot tawa brushed with ghee for 2 minutes per side until golden browned, and serve hot topped with white makhan beside saag and jaggery.",
        duration: 300,
      },
    ],
    variants: ["palak-paneer", "dal-makhani", "amritsari-kulcha"],
  },
  {
    id: "amritsari-kulcha",
    title: "Crispy Stuffed Amritsari Aloo-Paneer Kulcha",
    englishName: "Flaky Baked Stuffed Tandoori Flatbread with Chole",
    regionalTitles: {
      punjab: "Amritsari Choor-Choor Aloo Kulcha with Pindi Chole",
      delhi: "Crispy Stuffed Amritsari Aloo Kulcha with Chole",
      mumbai: "Amritsari Stuffed Aloo-Paneer Kulcha",
      hyderabad: "Amritsari Crispy Stuffed Kulcha (Baked Flatbread)",
      bengaluru: "Amritsari Stuffed Aloo Kulcha",
      kolkata: "Crispy Amritsari Stuffed Kulcha",
    },
    searchAliases: ["kulcha", "amritsari kulcha", "chur chur naan", "stuffed bread", "punjabi bread"],
    description:
      "Multi-layered flaky Punjabi kulchas stuffed with spiced mashed potatoes, paneer, roasted anardana, and coriander, blistered crisp and drenched in melted butter.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Breads",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 30,
    cookMinutes: 20,
    prepTime: "30 mins",
    cookTime: "20 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/amritsari-kulcha-wiki.jpg",
    ingredients: [
      { name: "All-Purpose Flour (Maida), Curd & Baking Powder Pinch", amount: 2.5, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Boiled Grated Potatoes & Crumbled Paneer", amount: 2, unit: "cups", searchQuery: "Potatoes" },
      { name: "Crushed Anardana, Coriander Seeds & Amchur", amount: 2, unit: "tbsp", searchQuery: "Amchur Powder" },
      { name: "Chopped Onion, Green Chilies & Fresh Coriander", amount: 0.75, unit: "cup", searchQuery: "Fresh Coriander" },
      { name: "Soft Butter & Desi Ghee (For Layering & Brushing)", amount: 5, unit: "tbsp", searchQuery: "Salted Butter" },
      { name: "Black Sesame / Kalonji Seeds & Salt", amount: 1, unit: "tbsp", searchQuery: "Kalonji Seeds" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Soft Curd-Enriched Kulcha Dough",
        instruction:
          "Knead maida, curd, baking powder pinch, sugar pinch, salt, and 2 tbsp ghee into a stretchy soft dough, coat with oil, and rest covered 25 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Layer Buttered Laminated Dough Roll",
        instruction:
          "Roll dough large, brush generously with soft butter and dry flour dust, roll tight into a Swiss log, and slice into thick pinwheel dough portions.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Mix Anardana Potato-Paneer Stuffing",
        instruction:
          "Toss grated boiled potatoes, crumbled paneer, finely chopped onions, green chilies, coriander, crushed coriander seeds, anardana, amchur, and chili powder lightly.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Stuff, Press & Scatter Kalonji Seeds",
        instruction:
          "Cup each laminated dough disc around stuffing, seal tight, press with wet fingers into oval flatbreads, and dot the top with kalonji seeds and coriander.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Blister Inverted Over Flame or Bake Crisp",
        instruction:
          "Stick wet underside onto a smoking hot iron tawa for 90 seconds, invert tawa over open flame until blistered golden crisp (or bake at 240°C), crush lightly, and drench in butter.",
        duration: 240,
      },
    ],
    variants: ["delhi-chole-bhature", "dhaba-aloo-paratha", "dal-makhani"],
  },
  {
    id: "punjabi-tandoori-chicken",
    title: "Smoky Old Delhi Tandoori Chicken",
    englishName: "Yogurt-Spiced Char-Grilled Bone-In Chicken",
    regionalTitles: {
      delhi: "Purani Dilli Charcoal Tandoori Chicken with Mint Chutney",
      punjab: "Amritsari Char-Grilled Tandoori Chicken",
      mumbai: "Smoky Tandoori Chicken with Chaat Masala & Mint Chutney",
      hyderabad: "Smoky Char-Grilled Tandoori Chicken",
      bengaluru: "Classic Tandoori Chicken with Green Chutney",
      kolkata: "Smoky Old Delhi Tandoori Chicken",
    },
    searchAliases: ["tandoori chicken", "grilled chicken", "chicken starter", "kebabs", "tikka"],
    description:
      "Iconic double-marinated bone-in chicken scored deep and marinated in mustard oil, hung curd, Kashmiri chili, and roasted kasuri methi, then blister-charred and basted in butter.",
    cuisine: "North Indian / Punjabi / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepMinutes: 35,
    cookMinutes: 25,
    prepTime: "35 mins",
    cookTime: "25 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/punjabi-tandoori-chicken-wiki.jpg",
    ingredients: [
      { name: "Bone-In Chicken Leg Quarters (Deeply Scored)", amount: 750, unit: "g", searchQuery: "Chicken Drumsticks" },
      { name: "Thick Hung Curd (Strained Yogurt)", amount: 0.75, unit: "cup", searchQuery: "Hung Curd" },
      { name: "Kashmiri Red Chili, Ginger-Garlic Paste & Lemon Juice", amount: 4, unit: "tbsp", searchQuery: "Kashmiri Chili Powder" },
      { name: "Mustard Oil, Garam Masala & Crushed Kasuri Methi", amount: 3, unit: "tbsp", searchQuery: "Mustard Oil" },
      { name: "Melted Butter, Chaat Masala & Onion Rings (For Serving)", amount: 3, unit: "tbsp", searchQuery: "Salted Butter" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "First Marinade with Lemon, Ginger-Garlic & Salt",
        instruction:
          "Make deep slashes across chicken drumsticks and thighs, rub thoroughly with lemon juice, 1 tbsp Kashmiri chili, ginger-garlic paste, and salt, and rest 15 minutes.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Whisk Crimson Hung-Curd Mustard Marinade",
        instruction:
          "Combine hung curd, remaining Kashmiri chili, garam masala, roasted cumin, crushed kasuri methi, and mustard oil until silky crimson, coat chicken thoroughly, and rest 20 minutes.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Roast High in Oven or Skillet Until Juicy",
        instruction:
          "Bake on a wire rack at 230°C (or sear on a heavy cast-iron grill pan) for 18 minutes, flipping halfway until juices run clear and edges darken.",
        duration: 1080,
      },
      {
        stepNumber: 4,
        title: "Baste Butter & Char Over Direct Flame",
        instruction:
          "Brush melted butter generously over chicken and kiss briefly over direct grill or gas flame for 90 seconds per side for signature smoky blistered tandoor spots.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Dust Chaat Masala & Serve with Mint Chutney",
        instruction:
          "Transfer sizzling onto a platter, sprinkle chaat masala and lemon juice, and serve hot with crisp lachha onion rings and mint-coriander chutney.",
        duration: 60,
      },
    ],
    variants: ["butter-chicken", "chicken-tikka-masala", "lucknowi-galouti-kebab"],
  },
  {
    id: "punjabi-rajma-chawal",
    title: "Comforting Punjabi Rajma Chawal",
    englishName: "Creamy Spiced Red Kidney Bean Curry with Steamed Rice",
    regionalTitles: {
      punjab: "Jammu-Punjabi Desi Ghee Rajma Masala & Jeera Chawal",
      delhi: "Delhi Homestyle Rajma Chawal (Kidney Bean Curry & Rice)",
      mumbai: "Punjabi Rajma Masala with Steamed Basmati Rice",
      hyderabad: "Punjabi Red Kidney Bean Curry & Rice (Rajma Chawal)",
      bengaluru: "Punjabi Rajma Masala & Basmati Rice (Rajma Chawal)",
      kolkata: "Punjabi Rajma Chawal (Red Kidney Bean Curry & Rice)",
    },
    searchAliases: ["rajma", "rajma chawal", "kidney beans", "chawal", "punjabi lunch", "comfort food"],
    description:
      "Nostalgic Sunday North Indian favorite of butter-soft Kashmiri red kidney beans simmered slow in roasted onion-tomato-ginger gravy over fluffy basmati rice.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 20,
    cookMinutes: 35,
    prepTime: "20 mins",
    cookTime: "35 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/punjabi-rajma-chawal-wiki.jpg",
    ingredients: [
      { name: "Overnight-Soaked Red Rajma (Kashmiri Kidney Beans)", amount: 1.5, unit: "cups", searchQuery: "Red Rajma" },
      { name: "Aged Basmati Rice (For Steamed Chawal)", amount: 1.5, unit: "cups", searchQuery: "Basmati Rice" },
      { name: "Pureed Ripe Tomatoes & Finely Chopped Onions", amount: 2.5, unit: "cups", searchQuery: "Tomatoes" },
      { name: "Ginger-Garlic Paste, Black Cardamom & Cumin", amount: 2.5, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
      { name: "Kashmiri Chili, Coriander, Garam Masala & Desi Ghee", amount: 3, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pressure Cook Soaked Rajma Until Creamy Soft",
        instruction:
          "Boil soaked rajma with black cardamom, bay leaf, salt, and 4 cups fresh water in a pressure cooker for 5–6 whistles until beans squish effortlessly between fingers.",
        duration: 900,
      },
      {
        stepNumber: 2,
        title: "Caramelize Onions & Bhuno Tomato-Spice Masala",
        instruction:
          "Heat desi ghee in a kadhai, crackle cumin, brown finely chopped onions deeply, cook ginger-garlic paste, then bhuno tomato puree with Kashmiri chili and coriander powder until oil separates.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Slow-Simmer & Lightly Mash Beans for Body",
        instruction:
          "Pour boiled rajma with cooking stock into the masala, mash a spoonful of beans against the pot wall for natural creaminess, and simmer covered on low heat for 12 minutes.",
        duration: 720,
      },
      {
        stepNumber: 4,
        title: "Steam Fluffy Cumin Basmati Rice",
        instruction:
          "Rinse and soak basmati rice 20 minutes, then simmer covered with water, ghee drop, and cumin pinch for 10 minutes until long fluffy grains separate cleanly.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Finish with Garam Masala, Butter & Onion Salad",
        instruction:
          "Stir garam masala, chopped coriander, and a knob of butter into hot rajma, and ladle generously over steaming basmati chawal with pickled onions.",
        duration: 60,
      },
    ],
    variants: ["dal-makhani", "delhi-chole-bhature", "kashmiri-dum-aloo"],
  },
  {
    id: "kashmiri-dum-aloo",
    title: "Authentic Kashmiri Dum Aloo",
    englishName: "Crisp Baby Potatoes Simmered in Fennel-Yogurt Gravy",
    regionalTitles: {
      delhi: "Authentic Kashmiri Saunf-Dahi Dum Aloo (Baby Potato Curry)",
      punjab: "Kashmiri Red Yogurt Dum Aloo (No Onion Garlic)",
      mumbai: "Kashmiri Spiced Baby Potato Curry (Dum Aloo)",
      hyderabad: "Authentic Kashmiri Dum Aloo (Yogurt-Fennel Potato Curry)",
      bengaluru: "Kashmiri Dum Aloo (Baby Potatoes in Yogurt Gravy)",
      kolkata: "Kashmiri Dum Aloo (No-Onion Spiced Potato Curry)",
    },
    searchAliases: ["dum aloo", "kashmiri dum aloo", "potato curry", "aloo", "no onion garlic", "satvik"],
    description:
      "Golden fried pricked baby potatoes slow-dum cooked in vibrant crimson Kashmiri chili, fennel powder (saunf), dry ginger, and whisked yogurt gravy without onion or garlic.",
    cuisine: "North Indian / Kashmiri / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 30,
    prepTime: "20 mins",
    cookTime: "30 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/kashmiri-dum-aloo-wiki.jpg",
    ingredients: [
      { name: "Parboiled Peeled Baby Potatoes (Pricked All Over)", amount: 500, unit: "g", searchQuery: "Baby Potatoes" },
      { name: "Whisked Fresh Curd (Yogurt)", amount: 1, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "Kashmiri Red Chili Powder & Fennel Powder (Saunf)", amount: 3, unit: "tbsp", searchQuery: "Kashmiri Chili Powder" },
      { name: "Dry Ginger Powder (Sonth), Black Cardamom & Cloves", amount: 1.5, unit: "tbsp", searchQuery: "Dry Ginger Powder" },
      { name: "Mustard Oil & Hing Pinch", amount: 4, unit: "tbsp", searchQuery: "Mustard Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Deep Fry Pricked Baby Potatoes Golden Crisp",
        instruction:
          "Prick parboiled baby potatoes deeply with a fork so gravy seeps inside, then fry in hot mustard oil until crisp golden brown all around and drain.",
        duration: 420,
      },
      {
        stepNumber: 2,
        title: "Whisk Crimson Kashmiri Spice-Yogurt Paste",
        instruction:
          "Whisk Kashmiri red chili powder dissolved in warm water into fresh yogurt along with fennel powder, dry ginger powder, and salt until silky smooth.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Bloom Whole Spices & Hing in Mustard Oil",
        instruction:
          "Warm 2 tbsp smoked mustard oil on low flame, bloom hing pinch, black cardamom, cloves, and cinnamon gently without burning.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Simmer Yogurt Gravy Stirring Continuously",
        instruction:
          "Pour spiced yogurt mixture into the warm pan on lowest flame while stirring steadily for 4 minutes until bubbling and bright crimson oil surfaces.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Slow-Dum Potatoes Covered Until Infused",
        instruction:
          "Add crispy baby potatoes and 1/2 cup warm water, seal pot with a heavy lid, and slow-dum for 12 minutes until potatoes drink up the aromatic gravy; serve hot with naan or pulao.",
        duration: 720,
      },
    ],
    variants: ["kashmiri-rogan-josh", "kashmiri-yakhni-pulao", "bengali-luchi-aloor-dum"],
  },
  {
    id: "kashmiri-yakhni-pulao",
    title: "Kashmiri Mutton Yakhni Pulao",
    englishName: "Delicate Fennel-Yogurt Broth Fragrant Mutton Rice",
    regionalTitles: {
      delhi: "Kashmiri Mutton Yakhni Pulao (Fennel & Saffron Broth Rice)",
      punjab: "Kashmiri Aromatic Mutton Yakhni Pulao",
      mumbai: "Kashmiri Yogurt-Broth Mutton Pulao (Yakhni Pulao)",
      hyderabad: "Kashmiri Mutton Yakhni Pulao (Mild Aromatic Rice)",
      bengaluru: "Kashmiri Mutton Yakhni Pulao",
      kolkata: "Kashmiri Fragrant Mutton Yakhni Pulao",
    },
    searchAliases: ["yakhni pulao", "yakhni", "mutton pulao", "kashmiri pulao", "biryani"],
    description:
      "Subtle, intensely fragrant royal Kashmiri rice dish where tender goat mutton is simmered in a fennel-coriander-cardamom stock and cooked into basmati rice with caramelized onions and saffron.",
    cuisine: "North Indian / Kashmiri / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 40,
    prepTime: "25 mins",
    cookTime: "40 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/kashmiri-yakhni-pulao-wiki.jpg",
    ingredients: [
      { name: "Bone-In Goat Mutton Pieces", amount: 550, unit: "g", searchQuery: "Goat Mutton" },
      { name: "Aged Basmati Rice (Soaked 30 Mins)", amount: 400, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Whole Fennel, Coriander Seeds, Cardamom & Bay Leaf (Potli)", amount: 3, unit: "tbsp", searchQuery: "Fennel Seeds" },
      { name: "Whisked Curd, Ginger & Garlic", amount: 0.75, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "Crisp Fried Onions (Birista), Saffron Milk & Desi Ghee", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Brew Spiced Yakhni Mutton Broth with Potli",
        instruction:
          "Simmer mutton pieces in 4 cups water with ginger, garlic, salt, and a muslin potli of fennel seeds, coriander seeds, black cardamom, cloves, and bay leaf for 25 minutes until tender; strain and reserve broth.",
        duration: 1500,
      },
      {
        stepNumber: 2,
        title: "Sear Boiled Mutton in Desi Ghee & Curd",
        instruction:
          "Warm desi ghee in a heavy handi, add tender mutton pieces, lightly fold in whisked curd and fennel-ginger pinch, and roast gently for 5 minutes until coated and glossy.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Toast Soaked Basmati Rice Briefly",
        instruction:
          "Fold drained soaked basmati rice into the mutton handi carefully for 2 minutes so grains glisten with aromatic ghee without breaking.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Simmer Rice Directly in Hot Yakhni Stock",
        instruction:
          "Pour in 3 cups hot reserved mutton yakhni broth, bring to a brisk boil on medium heat, then lower flame, cover tightly, and simmer 10 minutes until liquid absorbs.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Drizzle Saffron Milk, Birista & Rest",
        instruction:
          "Dot saffron milk and crisp fried onions on top, rest covered off heat for 8 minutes, fluff softly, and serve with walnut chutney or mint raita.",
        duration: 480,
      },
    ],
    variants: ["kashmiri-rogan-josh", "awadhi-mutton-biryani", "kashmiri-dum-aloo"],
  },
  {
    id: "himachali-siddu",
    title: "Himachali Steamed Stuffed Siddu",
    englishName: "Pillowy Walnut & Spiced Lentil Stuffed Mountain Bread",
    regionalTitles: {
      delhi: "Himachali Steamed Walnut-Stuffed Bread with Desi Ghee (Siddu)",
      punjab: "Himachali Stuffed Steamed Wheat Bun (Kullu Siddu)",
      mumbai: "Himachali Steamed Walnut-Stuffed Siddu with Ghee",
      hyderabad: "Himachali Steamed Stuffed Wheat Bread (Siddu)",
      bengaluru: "Himachali Steamed Walnut Siddu",
      kolkata: "Himachali Steamed Stuffed Siddu",
    },
    searchAliases: ["siddu", "himachali siddu", "kullu food", "manali food", "steamed bread", "walnut bread"],
    description:
      "Beloved Kullu-Manali mountain delicacy: yeast-fermented whole-wheat dough parcels stuffed with crushed walnuts, poppy seeds, roasted green chilies, and coriander, steamed fluffy and drenched in hot desi ghee.",
    cuisine: "North Indian / Himachali / Vegetarian",
    category: "Breads",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 30,
    cookMinutes: 25,
    prepTime: "30 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/himachali-siddu-wiki.jpg",
    ingredients: [
      { name: "Whole-Wheat Flour (Atta) & Instant Yeast", amount: 2.5, unit: "cups", searchQuery: "Whole Wheat Atta" },
      { name: "Walnut Kernels & Soaked Poppy Seeds (Khas-Khas)", amount: 0.75, unit: "cup", searchQuery: "Walnuts" },
      { name: "Fresh Coriander, Mint, Green Chilies & Garlic", amount: 0.75, unit: "cup", searchQuery: "Fresh Coriander" },
      { name: "Cumin, Garam Masala & Salt", amount: 1.5, unit: "tsp", searchQuery: "Cumin Seeds" },
      { name: "Pure Melted Desi Ghee (For Serving & Brushing)", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead & Rise Fermented Wheat Siddu Dough",
        instruction:
          "Dissolve instant yeast with a sugar pinch in warm water, knead into whole-wheat atta with salt until smooth, and let rise covered in a warm spot until puffy doubled.",
        duration: 900,
      },
      {
        stepNumber: 2,
        title: "Grind Coarse Walnut-Herb Filling",
        instruction:
          "Pulse toasted walnut kernels, soaked poppy seeds, fresh coriander, mint, green chilies, garlic, cumin, and salt into a chunky aromatic green-nut stuffing.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Fill & Crimp Crescent Siddu Parcels",
        instruction:
          "Roll risen dough balls into thick 5-inch discs, spoon generous walnut-herb filling down the center, fold into half-moon crescents, and crimp edges securely.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Rest & Steam Covered Over Boiling Water",
        instruction:
          "Arrange crimped siddus onto an oiled steamer rack, rest 10 minutes to puff lightly, and steam covered over briskly boiling water for 18 minutes until pillow-light.",
        duration: 1080,
      },
      {
        stepNumber: 5,
        title: "Split Warm & Pour Hot Desi Ghee",
        instruction:
          "Serve steamed siddus immediately split slightly open with abundant melted desi ghee, green coriander-walnut chutney, and dal.",
        duration: 60,
      },
    ],
    variants: ["steamed-dimsum-momos", "kashmiri-kahwa", "amritsari-kulcha"],
  },
  {
    id: "lucknowi-galouti-kebab",
    title: "Lucknowi Tunday Galouti Kebab",
    englishName: "Melt-in-Mouth Spiced Minced Mutton Patties",
    regionalTitles: {
      "up-bihar": "Lucknowi Royal Tunday Galouti Kebab with Ulte Tawe Ka Paratha",
      delhi: "Awadhi Melt-in-Mouth Mutton Galouti Kebab",
      mumbai: "Lucknowi Spiced Minced Mutton Galouti Kebab",
      hyderabad: "Lucknowi Galouti Kebab (Melt-in-Mouth Mutton Patties)",
      kolkata: "Awadhi Lucknowi Galouti Kebab",
      bengaluru: "Lucknowi Spiced Galouti Kebab",
    },
    searchAliases: ["galouti kebab", "tunday kabab", "lucknowi kebab", "mutton kebab", "awadhi", "starter"],
    description:
      "Legendary Nawab-era minced mutton kebabs tenderized with raw papaya, rose water, saffron, and roasted chana-potli spices, smoked with charcoal and pan-seared in ghee.",
    cuisine: "North Indian / Uttar Pradesh / Non-Veg",
    category: "Street Food",
    isVeg: false,
    difficulty: "Hard",
    prepMinutes: 35,
    cookMinutes: 20,
    prepTime: "35 mins",
    cookTime: "20 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/lucknowi-galouti-kebab-wiki.jpg",
    ingredients: [
      { name: "Double-Ground Finely Minced Goat Mutton (Keema)", amount: 500, unit: "g", searchQuery: "Mutton Keema" },
      { name: "Raw Papaya Paste (Natural Tenderizer)", amount: 2, unit: "tbsp", searchQuery: "Raw Papaya" },
      { name: "Crisp Fried Onions (Birista), Roasted Besan & Ginger-Garlic", amount: 1, unit: "cup", searchQuery: "Besan Chickpea Flour" },
      { name: "Lucknowi Kebab Masala (Nutmeg, Mace, Cardamom, Rose Petal)", amount: 1.5, unit: "tbsp", searchQuery: "Garam Masala" },
      { name: "Pure Desi Ghee, Rose/Kewra Water & Live Charcoal", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Tenderize Double-Minced Keema with Raw Papaya",
        instruction:
          "Knead finely ground mutton keema with raw papaya paste, ginger-garlic paste, Kashmiri chili, and salt, and chill 30 minutes until ultra-tender and silky.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Blend Aromatic Birista, Spices & Roasted Besan",
        instruction:
          "Grind crisp fried onions with roasted besan, nutmeg-mace Lucknowi masala, saffron, kewra water, and 1 tbsp ghee into a fragrant paste, then knead smoothly into keema.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Infuse Live Charcoal Dhungar Smoke",
        instruction:
          "Place a glowing charcoal piece in a foil cup inside the keema bowl, drizzle desi ghee and cloves, cover tightly for 4 minutes to lock in unmistakable tandoor smoke.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Shape Delicate Round Kebab Patties",
        instruction:
          "Wet palms lightly with rose water and flatten tender keema softly into fragile 3-inch medallions so they hold while searing.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Shallow-Fry in Ghee on Flat Tawa",
        instruction:
          "Heat desi ghee on a heavy flat tawa on medium-low heat and pan-sear patties delicately for 3 minutes per side until dark golden crusted outside and melt-in-mouth inside; serve with mint chutney and roomali paratha.",
        duration: 360,
      },
    ],
    variants: ["awadhi-mutton-biryani", "punjabi-tandoori-chicken", "kolkata-chicken-kathi-roll"],
  },
  {
    id: "awadhi-mutton-biryani",
    title: "Royal Awadhi Lucknowi Mutton Dum Biryani",
    englishName: "Saffron & Kewra Perfumed Gentle Pakki Mutton Biryani",
    regionalTitles: {
      "up-bihar": "Lucknowi Nawab Style Pakki Mutton Dum Biryani",
      delhi: "Awadhi Lucknowi Saffron Mutton Dum Biryani",
      mumbai: "Awadhi Delicate Saffron Mutton Biryani",
      hyderabad: "Lucknowi Style Awadhi Mutton Biryani (Pakki Yakhni)",
      kolkata: "Awadhi Royal Mutton Dum Biryani",
      bengaluru: "Lucknowi Awadhi Mutton Biryani",
    },
    searchAliases: ["awadhi biryani", "lucknowi biryani", "mutton biryani", "pakki biryani", "dum biryani"],
    description:
      "Fragrant, refined Lucknowi pakki biryani where bone-in goat mutton is slow-braised in aromatic yakhni gravy strained silky over saffron-kewra parboiled basmati rice and dum-steamed.",
    cuisine: "North Indian / Uttar Pradesh / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Hard",
    prepMinutes: 30,
    cookMinutes: 50,
    prepTime: "30 mins",
    cookTime: "50 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/awadhi-mutton-biryani-wiki.jpg",
    ingredients: [
      { name: "Bone-In Goat Mutton (Shoulder & Nalli)", amount: 650, unit: "g", searchQuery: "Goat Mutton" },
      { name: "Extra-Long Aged Basmati Rice", amount: 450, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Whisked Curd, Ginger-Garlic & Fried Onions", amount: 1.5, unit: "cups", searchQuery: "Fresh Curd" },
      { name: "Yellow Chili, Mace, Nutmeg, Cardamom & Cloves", amount: 2, unit: "tbsp", searchQuery: "Green Cardamom" },
      { name: "Warm Saffron Milk, Kewra Water & Pure Desi Ghee", amount: 5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Slow-Braise Tender Pakki Mutton Yakhni",
        instruction:
          "Brown onions in desi ghee, sear mutton with ginger-garlic, yellow chili, and whole spices, fold in curd, and braise covered on low flame for 30 minutes until tender.",
        duration: 1800,
      },
      {
        stepNumber: 2,
        title: "Strain Velvety Rogan-Topped Yakhni Gravy",
        instruction:
          "Lift tender mutton pieces into a heavy handi, strain the spiced bone broth through a fine sieve to remove coarse spices, and pour silky gravy back over the meat with saffron milk.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Parboil Whole-Spiced Basmati Rice to 80%",
        instruction:
          "Boil soaked basmati rice with cardamom, bay leaf, shahi jeera, and salt until 80% done, draining cleanly so every grain stays long and unbroken.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Layer Rice, Kewra Water & Ghee-Rogan",
        instruction:
          "Spread rice evenly over the strained mutton yakhni, drizzle warm saffron milk, kewra water drops, and skimmed ghee rogan on top.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Seal Handi & Gentle Dum Over Tawa",
        instruction:
          "Cover with foil and heavy lid, dum steam over a low-heat tawa for 18 minutes, rest 10 minutes unopened, and fluff delicately to display gold-and-ivory rice.",
        duration: 1080,
      },
    ],
    variants: ["lucknowi-galouti-kebab", "hyderabadi-dum-biryani", "kolkata-chicken-biryani"],
  },
  {
    id: "banarasi-tamatar-chaat",
    title: "Authentic Banarasi Tamatar Chaat",
    englishName: "Spiced Tangy Mashed Tomato & Potato Street Chaat",
    regionalTitles: {
      "up-bihar": "Varanasi Banarasi Kulhad Tamatar Chaat (Spiced Tomato Chaat)",
      delhi: "Varanasi Street Style Spiced Tomato Chaat (Banarasi Tamatar Chaat)",
      mumbai: "Banarasi Tangy Tomato Potato Chaat with Namakpara",
      hyderabad: "Banarasi Spiced Tomato Chaat (Tamatar Chaat)",
      kolkata: "Varanasi Style Banarasi Tamatar Chaat",
      bengaluru: "Banarasi Tangy Tamatar Chaat",
    },
    searchAliases: ["tamatar chaat", "banarasi chaat", "tomato chaat", "varanasi", "street food", "chaat"],
    description:
      "Warm, sizzling Varanasi street icon served in earthen kulhads—ripe tomatoes slow-mashed with spiced boiled potatoes, roasted cumin, ginger, sweet syrup, desi ghee, and crisp namakpara.",
    cuisine: "North Indian / Uttar Pradesh / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/banarasi-tamatar-chaat-wiki.jpg",
    ingredients: [
      { name: "Ripe Red Deshi Tomatoes (Finely Chopped)", amount: 500, unit: "g", searchQuery: "Tomatoes" },
      { name: "Boiled Mashed Potatoes", amount: 2, unit: "medium", searchQuery: "Potatoes" },
      { name: "Crushed Ginger, Green Chilies & Roasted Cumin", amount: 2, unit: "tbsp", searchQuery: "Cumin Seeds" },
      { name: "Kala Namak, Chaat Masala, Red Chili & Cashews", amount: 2, unit: "tbsp", searchQuery: "Chaat Masala" },
      { name: "Desi Ghee, Sugar-Tamarind Syrup & Crispy Namakpara/Sev", amount: 1, unit: "cup", searchQuery: "Namakpara" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Sweet-Spiced Cumin Chashni",
        instruction:
          "Boil 1/2 cup water with 3 tbsp sugar, roasted cumin powder, black salt, and tamarind pinch for 4 minutes into the signature Banarasi tangy-sweet syrup.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Sauté Ginger, Chilies & Crush Tomatoes in Ghee",
        instruction:
          "Heat desi ghee in a wide iron tawa, toast cashews golden, sauté ginger and green chilies, then add chopped ripe tomatoes with salt and mash until pulpy and juicy.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Fold Boiled Potatoes & Chaat Spices",
        instruction:
          "Mash boiled potatoes directly into the bubbling tomatoes with red chili, garam masala, chaat masala, and kala namak, simmering 4 minutes until velvety rich.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Drizzle Sweet Syrup & Warm Desi Ghee",
        instruction:
          "Ladle piping hot tamatar-aloo mash into clay kulhads or bowls and drizzle 2 tbsp warm cumin chashni syrup and hot desi ghee on top.",
        duration: 60,
      },
      {
        stepNumber: 5,
        title: "Crown with Crisp Namakpara & Cilantro",
        instruction:
          "Top generously with crushed crispy namakpara, fine sev, raw onions, and fresh coriander leaves, and serve steaming hot immediately.",
        duration: 60,
      },
    ],
    variants: ["mumbai-pani-puri", "delhi-chole-bhature", "indori-poha-jalebi"],
  },
];
