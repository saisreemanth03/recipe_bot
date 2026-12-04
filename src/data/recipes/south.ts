import type { Recipe } from "./types";

export const SOUTH_RECIPES: Recipe[] = [
  {
    id: "bangalore-rava-idli",
    title: "Bangalore Style Rava Idli with Vegetable Sagu",
    englishName: "Steamed Semolina Cake with Mixed Veg Curry",
    regionalTitles: {
      bengaluru: "Bangalore Style Rava Idli with Vegetable Sagu",
      hyderabad: "Bangalore Rava Idli & Veg Kurma (Semolina Idli)",
      delhi: "Suji / Rava Idli with Veg Korma (Bangalore Style)",
      mumbai: "Rava Idli with Vegetable Sagu (Steamed Semolina Idli)",
      chennai: "Bangalore Rava Idli with Veg Sagu",
      kolkata: "Suji / Rava Idli with Vegetable Sagu",
    },
    searchAliases: ["idli", "rava idli", "suji idli", "semolina", "breakfast", "sagu", "tiffin"],
    description:
      "Famous Karnataka Darshini-style steamed semolina cakes tempered with ghee, mustard seeds, ginger, curry leaves, and cashews, served with mixed vegetable Sagu and coconut chutney.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Idli",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "20 mins",
    prepMinutes: 15,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/rava-idli.jpg",
    ingredients: [
      { name: "Bombay Rava / Sooji (Semolina)", amount: 1.5, unit: "cups", searchQuery: "Bombay Rava Sooji" },
      { name: "Sour Curd / Yogurt (whisked with 1/2 cup water)", amount: 1.5, unit: "cups", searchQuery: "Fresh Curd Yogurt" },
      { name: "Eno Fruit Salt (regular unflavored)", amount: 1, unit: "tsp", searchQuery: "Eno Fruit Salt" },
      { name: "Pure Desi Ghee", amount: 2, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Split Cashew Nuts & Grated Carrot", amount: 3, unit: "tbsp", searchQuery: "Cashew Nuts" },
      { name: "Mustard Seeds, Cumin & Fresh Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Mustard Seeds" },
      { name: "Finely Minced Ginger & Green Chilies", amount: 1.5, unit: "tbsp", searchQuery: "Fresh Ginger" },
      { name: "Mixed Veggies for Sagu (Potato, Carrot, Beans, Peas)", amount: 2, unit: "cups", searchQuery: "Mixed Vegetables" },
      { name: "Sagu Masala Paste (Coconut, Roasted Gram, Cinnamon, Cloves, Coriander)", amount: 3, unit: "tbsp", searchQuery: "Fresh Coconut" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Roast Rava with Ghee & Tempering",
        instruction:
          "Heat 1.5 tbsp desi ghee in a heavy pan on medium-low flame. Splutter mustard seeds, cumin, cashews, minced ginger, green chilies, and curry leaves until golden, then roast 1.5 cups Bombay rava for 4–5 minutes until sandy and fragrant without browning.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Simmer Vegetable Sagu Gravy",
        instruction:
          "Boil diced potatoes, carrots, beans, and peas until tender. Splutter mustard and curry leaves in 1 tbsp oil, add boiled veggies with water, turmeric, salt, and 3 tbsp freshly ground coconut-chana dal Sagu paste; simmer 6–8 minutes until thick.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Mix Rava Idli Batter & Rest",
        instruction:
          "Whisk cooled roasted rava with 1.5 cups sour curd, 1/2 cup water, grated carrot, chopped coriander, and salt into a medium-thick idli batter; cover and rest 15 minutes so semolina swells.",
        duration: 900,
      },
      {
        stepNumber: 4,
        title: "Activate Batter with Eno Fruit Salt",
        instruction:
          "Grease idli moulds with remaining desi ghee and place a roasted cashew half in each well. Fold 1 tsp Eno fruit salt with 1 tsp water gently in one direction until the batter turns airy and frothy.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Steam Rava Idlis Over Boiling Water",
        instruction:
          "Spoon frothy batter immediately into greased idli plates, place inside a preheated steamer with briskly boiling water, cover tightly, and steam on high heat for 10–12 minutes until a toothpick emerges clean.",
        duration: 720,
      },
      {
        stepNumber: 6,
        title: "Demould & Serve with Sagu & Chutney",
        instruction:
          "Let stand 2 minutes off heat, scoop out fluffy rava idlis with a wet spoon, dot with melted ghee, and serve hot alongside vegetable Sagu.",
        duration: 0,
      },
    ],
    variants: ["idli-sambar-delight", "crispy-ghee-podi-idli", "mysore-masala-dosa"],
  },
  {
    id: "idli-sambar-delight",
    title: "Traditional Steamed Mallige Idli with Hotel Sambar",
    englishName: "Soft Steamed Rice Idli & Lentil Sambar",
    regionalTitles: {
      chennai: "Soft Mallige Idli with Hotel Sambar (Steamed Rice Cakes)",
      bengaluru: "Mallige Idli with Hotel Sambar (Soft Rice Idli)",
      hyderabad: "Soft Steamed Idli & Hotel Sambar (Rice Cakes & Lentil Stew)",
      delhi: "South Indian Steamed Idli & Sambar (Soft Rice Cakes)",
      mumbai: "Classic Steamed Idli & Hotel Sambar (Rice Cakes)",
      kolkata: "South Indian Idli & Lentil Sambar (Steamed Rice Cakes)",
    },
    searchAliases: ["idli", "idli sambar", "mallige idli", "sambar", "breakfast", "south indian"],
    description:
      "Cloud-like, ultra-soft fermented rice-urad dal steamed idlis served with tangy, aromatic lentil-drumstick hotel sambar tempered with hing and curry leaves.",
    cuisine: "South Indian / Tamil Nadu / Vegetarian",
    category: "Idli",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    prepMinutes: 10,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/idli-sambar-ai.jpg",
    ingredients: [
      { name: "Naturally Fermented Idli Batter (Idli Rice & Whole Urad Dal 4:1)", amount: 500, unit: "ml", searchQuery: "Idli Batter" },
      { name: "Toor Dal (Pressure cooked & mashed)", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Shallots (Sambar Onions), Drumstick & Tomato", amount: 1.5, unit: "cups", searchQuery: "Sambar Onions" },
      { name: "Tamarind Extract & Jaggery", amount: 2, unit: "tbsp", searchQuery: "Tamarind Paste" },
      { name: "Authentic Sambar Podi & Turmeric", amount: 2, unit: "tbsp", searchQuery: "Sambar Powder" },
      { name: "Sesame Oil or Ghee for greasing plates", amount: 1, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Shallots & Drumsticks in Tamarind",
        instruction:
          "Sauté shallots, drumstick pieces, and chopped tomato in 1 tsp oil for 3 minutes, pour in tamarind extract, turmeric, and salt, and boil 6 minutes until drumsticks turn tender.",
        duration: 420,
      },
      {
        stepNumber: 2,
        title: "Finish Hotel-Style Sambar with Toor Dal",
        instruction:
          "Stir in mashed toor dal, sambar podi, and a pinch of jaggery; simmer 5 minutes on low heat and finish with a hot mustard, hing, dry red chili, and curry leaf tadka.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Grease Idli Moulds & Ladle Aerated Batter",
        instruction:
          "Brush idli plates lightly with sesame oil or ghee, gently scoop fermented idli batter without deflating its air pockets, and fill each mould three-quarters full.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Steam to Cloud-Like Mallige Softness",
        instruction:
          "Place the stand in a preheated steamer with briskly boiling water, cover with a tight dome lid, and steam on high flame for 10–11 minutes until springy to the touch.",
        duration: 660,
      },
      {
        stepNumber: 5,
        title: "Rest & Demould with Wet Spoon",
        instruction:
          "Rest 2 minutes, dip a flat metal spoon in cold water to scoop out clean pillowy idlis, and serve piping hot bathed in hotel sambar.",
        duration: 0,
      },
    ],
    variants: ["bangalore-rava-idli", "crispy-ghee-podi-idli", "medu-vada-sambar"],
  },
  {
    id: "crispy-ghee-podi-idli",
    title: "Tawa Ghee Podi Idli (Gunpowder Tossed)",
    englishName: "Crispy Ghee & Spiced Lentil Powder Idli",
    regionalTitles: {
      chennai: "Tawa Ghee Podi Idli (Milagai Podi Tossed)",
      hyderabad: "Tawa Ghee Karam Podi Idli (Spiced Lentil Powder Idli)",
      delhi: "Crispy Ghee Masala Podi Idli (Spiced Rice Cakes)",
      mumbai: "Tawa Ghee Podi Idli (Spiced Gunpowder Idli)",
      bengaluru: "Tawa Ghee Pudi Idli (Spiced Lentil Powder Idli)",
      kolkata: "Ghee Podi Tossed Idli (Spiced Lentil Powder Idli)",
    },
    searchAliases: ["idli", "podi idli", "gunpowder", "ghee idli", "karam podi", "milagai podi"],
    description:
      "Bite-sized steamed idlis pan-toasted in sizzling pure desi ghee with mustard seeds and curry leaves, then generously encrusted in spicy roasted lentil gunpowder podi.",
    cuisine: "South Indian / Vegetarian",
    category: "Idli",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "10 mins",
    prepMinutes: 5,
    cookMinutes: 10,
    spiceLevel: "Spicy",
    servings: 2,
    heroImage: "/images/recipes/crispy-ghee-podi-idli-wiki.jpg",
    ingredients: [
      { name: "Mini Steamed Rice Idlis (or cubed idlis)", amount: 12, unit: "pcs", searchQuery: "Idli Batter" },
      { name: "Authentic Spicy Idli Podi (Gunpowder)", amount: 3, unit: "tbsp", searchQuery: "Idli Podi" },
      { name: "Pure Desi Ghee", amount: 3, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Mustard Seeds, Slit Green Chilies & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Curry Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prep Chilled Mini or Cubed Idlis",
        instruction:
          "Keep mini idlis whole or slice regular steamed idlis into neat 1-inch cubes; cooled idlis crisp evenly on the tawa without crumbling.",
        duration: 90,
      },
      {
        stepNumber: 2,
        title: "Temper Mustard & Curry Leaves in Desi Ghee",
        instruction:
          "Melt 2 tbsp pure desi ghee in a wide cast-iron skillet over medium-low heat and splutter mustard seeds, slit green chilies, and fresh curry leaves until crisp.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Toast Idli Cubes Until Golden Crusted",
        instruction:
          "Arrange idli pieces in a single layer and pan-roast on medium flame for 4–5 minutes, flipping gently until crisp pale-gold crusts form on the edges.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Coat with Spicy Idli Gunpowder & Remaining Ghee",
        instruction:
          "Lower flame to minimum, drizzle the remaining 1 tbsp melted desi ghee, sprinkle 3 tbsp spicy idli podi evenly, and toss gently for 1 minute so podi clings without scorching.",
        duration: 90,
      },
      {
        stepNumber: 5,
        title: "Garnish & Serve Sizzling Hot",
        instruction:
          "Plate immediately garnished with extra crisp curry leaves and serve alongside cool coconut chutney.",
        duration: 0,
      },
    ],
    variants: ["bangalore-rava-idli", "idli-sambar-delight", "chilli-idli-fry"],
  },
  {
    id: "chilli-idli-fry",
    title: "Crispy Indo-Chinese Chilli Idli",
    englishName: "Crispy Stir-Fried Chilli Garlic Idli",
    searchAliases: ["idli", "chilli idli", "fried idli", "indo chinese", "snack"],
    description:
      "Crispy shallow-fried idli cubes tossed in a sizzling wok with garlic, spring onions, crunchy bell peppers, and spicy dark soy chili sauce.",
    cuisine: "Indo-Chinese / Vegetarian",
    category: "Idli",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Spicy",
    servings: 2,
    heroImage: "/images/recipes/chilli-idli-ai.jpg",
    ingredients: [
      { name: "Steamed Idlis (cut into cubes)", amount: 6, unit: "pcs", searchQuery: "Idli Batter" },
      { name: "Diced Bell Peppers & Red Onions", amount: 1, unit: "cup", searchQuery: "Capsicum" },
      { name: "Minced Garlic, Ginger & Green Chilies", amount: 2, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Soy Sauce, Red Chili Sauce & Vinegar", amount: 2, unit: "tbsp", searchQuery: "Soy Sauce" },
      { name: "Cornstarch & Spring Onion Greens", amount: 2, unit: "tbsp", searchQuery: "Spring Onion" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Cube, Dust & Pan-Crisp Idlis",
        instruction:
          "Cut cooled idlis into 1-inch cubes, toss lightly with 1 tbsp cornstarch and a pinch of salt, and shallow-fry in hot oil on medium flame for 5–6 minutes until crisp golden on all sides.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Flash-Sauté Garlic & Ginger in Wok",
        instruction:
          "Heat 1.5 tbsp oil in a wok on smoking high heat and flash-fry minced garlic, ginger, and slit green chilies for 45 seconds until aromatic.",
        duration: 60,
      },
      {
        stepNumber: 3,
        title: "Stir-Fry Crunchy Peppers & Onions",
        instruction:
          "Add diced onions and bell peppers and stir-fry vigorously on high heat for 2 minutes so the edges sear while the veggies remain crunchy.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Glaze in Spicy Soy-Chili Sauce",
        instruction:
          "Pour in dark soy sauce, red chili sauce, vinegar, and 2 tbsp water; simmer 1 minute until glossy, then toss in the crispy fried idli cubes until thoroughly coated.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Garnish with Spring Onions & Serve",
        instruction:
          "Transfer immediately to a platter, scatter chopped spring onion greens on top, and serve piping hot as a crispy appetizer.",
        duration: 0,
      },
    ],
    variants: ["crispy-ghee-podi-idli", "veg-hakka-noodles", "steamed-dimsum-momos"],
  },
  {
    id: "mysore-masala-dosa",
    title: "Famous Mysore Masala Dosa",
    englishName: "Crispy Red-Chutney Spiced Potato Crepe",
    regionalTitles: {
      bengaluru: "Mysore Masala Dosa (Red Garlic Chutney & Potato Crepe)",
      delhi: "Mysore Masala Dosa (Spicy Red Chutney Potato Crepe)",
      mumbai: "Mysore Masala Dosa (Red Chutney & Aloo Masala Crepe)",
      hyderabad: "Mysore Masala Dosa (Red Karam Chutney & Potato Crepe)",
      chennai: "Mysore Masala Dosa (Red Chutney & Potato Crepe)",
      kolkata: "Mysore Masala Dosa (Spicy Red Chutney Potato Crepe)",
    },
    searchAliases: ["dosa", "mysore dosa", "masala dosa", "crepe", "potato dosa", "breakfast"],
    description:
      "Crispy golden fermented rice-lentil crepe smeared generously with fiery red garlic-chana dal kempu chutney, stuffed with spiced potato palya, and roasted in white butter.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Dosa",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "15 mins",
    prepMinutes: 15,
    cookMinutes: 15,
    spiceLevel: "Spicy",
    servings: 2,
    heroImage: "/images/recipes/mysore-masala-dosa.jpg",
    ingredients: [
      { name: "Fermented Dosa Batter (with poha for crispness)", amount: 500, unit: "ml", searchQuery: "Dosa Batter" },
      { name: "Spicy Red Garlic-Chana Dal Chutney (Kempu Chutney)", amount: 3, unit: "tbsp", searchQuery: "Roasted Chana Dal" },
      { name: "Yellow Potato Palya (Spiced Potato Mash)", amount: 1.5, unit: "cups", searchQuery: "Potatoes" },
      { name: "Fresh White Butter (Benne) or Desi Ghee", amount: 3, unit: "tbsp", searchQuery: "White Butter" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare Fiery Red Kempu Chutney",
        instruction:
          "Blend soaked Byadgi red chilies, roasted chana dal, fresh garlic cloves, tamarind, and salt with minimal water into a thick, vibrant red spreadable chutney.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Make Yellow Potato Palya Filling",
        instruction:
          "Splutter mustard seeds, chana dal, urad dal, curry leaves, and green chilies in 1 tbsp oil, sauté sliced onions until soft, and fold in turmeric and boiled mashed potatoes.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Season Cast-Iron Tawa & Spread Batter",
        instruction:
          "Heat a heavy cast-iron tawa on medium-high flame, sprinkle water and wipe clean, then pour a ladle of batter and spiral outward into a crisp-edged medium-thin round.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Dot Butter & Smear Red Kempu Chutney",
        instruction:
          "Dot white butter across the surface as steam holes appear, then smear 1.5 tbsp fiery red kempu chutney evenly across the crisp inside of the dosa.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Add Potato Palya, Fold & Serve Hot",
        instruction:
          "Place a warm scoop of yellow potato palya in the center, roast 1 minute until bottom turns deep golden crunchy, fold neatly, and serve immediately with coconut chutney and sambar.",
        duration: 90,
      },
    ],
    variants: ["classic-masala-dosa", "crispy-rava-dosa", "cheese-burst-dosa"],
  },
  {
    id: "classic-masala-dosa",
    title: "Classic Karnataka Masala Dosa",
    englishName: "Golden Crispy Crepe with Spiced Potato Filling",
    searchAliases: ["dosa", "masala dosa", "plain dosa", "aloo dosa", "breakfast", "south indian"],
    description:
      "Crispy, golden rice-lentil crepes brushed lightly with spicy red garlic chutney and stuffed with seasoned yellow potato palya, served with coconut chutney and piping hot sambar.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Dosa",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "10 mins",
    cookTime: "15 mins",
    prepMinutes: 10,
    cookMinutes: 15,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/masala-dosa.jpg",
    ingredients: [
      { name: "Fermented Dosa Batter", amount: 500, unit: "ml", searchQuery: "Dosa Batter" },
      { name: "Yellow Potato Palya Filling", amount: 1.5, unit: "cups", searchQuery: "Potatoes" },
      { name: "Spicy Red Garlic Chutney", amount: 3, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Butter or Desi Ghee", amount: 3, unit: "tbsp", searchQuery: "Amul Butter" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Season & Temper Cast-Iron Tawa",
        instruction:
          "Heat a heavy cast-iron tawa on medium-high flame until hot, sprinkle a few drops of water so they sizzle and dance, and wipe clean with a lightly oiled cloth.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Spread Thin Golden Crepe",
        instruction:
          "Lower heat to medium, pour a full ladle of batter into the center, and spiral smoothly outward with the flat base of the ladle into a paper-thin 10-inch crepe.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Drizzle Desi Ghee & Butter",
        instruction:
          "Once the top dries matte, drizzle melted desi ghee and dot butter around the edges and center so the underside turns crisp golden brown.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Smear Chutney & Place Potato Palya",
        instruction:
          "Spread a thin swipe of red garlic chutney across the center, spoon warm potato palya down the middle, and let crisp for 60 seconds more.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Fold & Serve with Chutney and Sambar",
        instruction:
          "Fold the crisp dosa into a neat triangle or roll and serve piping hot immediately with fresh coconut chutney and hotel sambar.",
        duration: 0,
      },
    ],
    variants: ["mysore-masala-dosa", "crispy-rava-dosa", "idli-sambar-delight"],
  },
  {
    id: "crispy-rava-dosa",
    title: "Instant Crispy Onion Rava Dosa",
    englishName: "Crispy Semolina & Onion Lacy Crepe",
    regionalTitles: {
      delhi: "Instant Onion Suji / Rava Dosa (Crispy Semolina Crepe)",
      kolkata: "Instant Onion Suji / Rava Dosa (Crispy Semolina Crepe)",
    },
    searchAliases: ["dosa", "rava dosa", "suji dosa", "onion dosa", "semolina crepe"],
    description:
      "Ultra-crispy, lacy restaurant-style semolina crepe studded with crushed black pepper, cumin seeds, ginger, curry leaves, and finely diced red onions.",
    cuisine: "South Indian / Vegetarian",
    category: "Dosa",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    prepMinutes: 10,
    cookMinutes: 15,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/rava-dosa.jpg",
    ingredients: [
      { name: "Fine Rava (Sooji), Rice Flour & Maida", amount: 1.5, unit: "cups", searchQuery: "Rice Flour" },
      { name: "Finely Diced Onions & Slit Green Chilies", amount: 1, unit: "cup", searchQuery: "Red Onion" },
      { name: "Crushed Black Pepper, Cumin Seeds & Ginger", amount: 1.5, unit: "tbsp", searchQuery: "Black Pepper" },
      { name: "Water (for Thin Buttermilk-Like Batter)", amount: 3, unit: "cups", searchQuery: "Water" },
      { name: "Oil or Ghee for roasting", amount: 3, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Whisk Watery Thin Rava Batter",
        instruction:
          "Whisk fine rava, rice flour, maida, crushed black pepper, cumin, minced ginger, green chilies, salt, and 3 cups water into a very thin buttermilk-like batter; rest 10 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Scatter Onions on Smoking Hot Tawa",
        instruction:
          "Heat a cast-iron tawa on high flame until smoking, wipe lightly with oil, and scatter a handful of finely diced red onions directly across the hot surface.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Pour Batter from Height in Lacy Web",
        instruction:
          "Stir the settled batter thoroughly from the bottom and pour ladlefuls from 4 inches height starting from the outer rim inward to create a lacy netted crepe.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Roast Slow on Medium Heat Without Flipping",
        instruction:
          "Drizzle oil or ghee into the lacy holes and around the rim, reduce heat to medium, and roast patiently for 4–5 minutes until deeply golden brown and edges lift.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Fold & Serve Crispy Hot",
        instruction:
          "Fold the ultra-crispy lacy onion rava dosa gently in half and serve immediately with spicy ginger chutney and coconut chutney.",
        duration: 0,
      },
    ],
    variants: ["classic-masala-dosa", "mysore-masala-dosa", "cheese-burst-dosa"],
  },
  {
    id: "cheese-burst-dosa",
    title: "Mumbai Street Style Cheese Burst Dosa",
    description:
      "Crispy golden dosa loaded with molten mozzarella and processed cheese, crunchy capsicum, sweet corn, Amul butter, and spicy schezwan pav-bhaji masala.",
    cuisine: "Fusion Street Food / Vegetarian",
    category: "Dosa",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/cheese-dosa.jpg",
    ingredients: [
      { name: "Fermented Dosa Batter", amount: 400, unit: "ml", searchQuery: "Dosa Batter" },
      { name: "Grated Mozzarella & Processed Cheese", amount: 1.5, unit: "cups", searchQuery: "Mozzarella Cheese" },
      { name: "Finely Chopped Capsicum, Onion & Sweet Corn", amount: 1, unit: "cup", searchQuery: "Sweet Corn" },
      { name: "Schezwan Sauce, Pav Bhaji Masala & Butter", amount: 2, unit: "tbsp", searchQuery: "Amul Butter" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Spread Thin Dosa on Medium-Hot Tawa",
        instruction:
          "Pour a ladle of fermented batter onto a seasoned hot tawa, spiral into a thin round crepe, and dot the edges with butter as it sets.",
        duration: 90,
      },
      {
        stepNumber: 2,
        title: "Sauté Schezwan Veggie Mix on Dosa",
        instruction:
          "Drop 1 tbsp butter, schezwan sauce, pav bhaji masala, diced onions, capsicum, and sweet corn directly into the center and toss lightly on the tawa for 90 seconds.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Spread Masala & Shower with Cheese",
        instruction:
          "Smear the warm spiced vegetable mixture across the entire dosa and pile on a generous blanket of grated mozzarella and processed cheese.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Cover & Melt Cheese Into Gooey Blanket",
        instruction:
          "Lower flame to medium-low, cover with a dome lid for 90 seconds until cheese melts bubbling hot while the dosa base turns crisp golden.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Roll, Slice & Serve Sizzling",
        instruction:
          "Roll or fold the cheese-burst dosa cleanly, slice into 4 street-style roll pieces, garnish with extra grated cheese, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["classic-masala-dosa", "crispy-rava-dosa", "margherita-pizza"],
  },
  {
    id: "classic-rava-upma",
    title: "Traditional South Indian Rava Upma",
    englishName: "Savory Roasted Semolina Breakfast Porridge",
    regionalTitles: {
      delhi: "South Indian Suji Halwa-Style Savory Upma (Rava Upma)",
      mumbai: "Sanja / Rava Upma (Savory Semolina Breakfast)",
      kolkata: "Jhal Suji / Rava Upma (Savory Semolina Breakfast)",
      bengaluru: "Khara Bath / Rava Upma (Savory Semolina Breakfast)",
      hyderabad: "Ghee Cashew Rava Upma (Savory Semolina Breakfast)",
      chennai: "Traditional Rava Upma (Savory Semolina Breakfast)",
    },
    searchAliases: ["upma", "rava upma", "suji", "semolina", "khara bath", "jhal suji", "sanja", "breakfast"],
    description:
      "Fluffy, non-sticky roasted semolina cooked with mustard seeds, chana-urad dals, ginger, green chilies, crunchy cashews, and finished with pure desi ghee and lemon.",
    cuisine: "South Indian / Vegetarian",
    category: "Upma",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "15 mins",
    prepMinutes: 5,
    cookMinutes: 15,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/upma.jpg",
    ingredients: [
      { name: "Roasted Bombay Rava / Sooji (Semolina)", amount: 1, unit: "cup", searchQuery: "Bombay Rava Sooji" },
      { name: "Mustard Seeds, Chana Dal, Urad Dal & Cashews", amount: 2, unit: "tbsp", searchQuery: "Urad Dal" },
      { name: "Minced Ginger, Slit Green Chilies & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Green Chillies" },
      { name: "Boiling Water", amount: 2.5, unit: "cups", searchQuery: "Water" },
      { name: "Desi Ghee & Fresh Lemon Juice", amount: 2, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry Roast Rava Until Aromatic",
        instruction:
          "Dry roast Bombay rava in a heavy pan on medium-low flame for 4 minutes, stirring continuously until sandy and fragrant without browning; transfer to a plate.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Temper Dals, Cashews & Aromatics",
        instruction:
          "Heat 1.5 tbsp desi ghee in the same pan, splutter mustard seeds, chana dal, urad dal, and cashews until golden, then sauté ginger, slit green chilies, and curry leaves.",
        duration: 150,
      },
      {
        stepNumber: 3,
        title: "Boil Seasoned Water",
        instruction:
          "Pour 2.5 cups water into the tempering with salt to taste and bring to a brisk rolling boil on medium-high flame.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Stream Rava Slowly & Stir Lump-Free",
        instruction:
          "Reduce heat to low and stream roasted rava slowly with one hand while stirring continuously with the other so no dry lumps form.",
        duration: 90,
      },
      {
        stepNumber: 5,
        title: "Steam Covered & Finish with Ghee & Lemon",
        instruction:
          "Cover tightly and cook on lowest heat for 3 minutes until water absorbs cleanly, fluff with a fork, drizzle remaining ghee and lemon juice, and serve hot.",
        duration: 180,
      },
    ],
    variants: ["semiya-upma", "bread-upma", "masala-oats-upma"],
  },
  {
    id: "semiya-upma",
    title: "Vegetable Semiya Upma (Vermicelli)",
    englishName: "Spiced Roasted Vermicelli & Vegetable Upma",
    regionalTitles: {
      delhi: "Namkeen Seviyan / Vegetable Vermicelli Upma (Semiya Upma)",
      mumbai: "Vegetable Shevai / Vermicelli Upma (Semiya Upma)",
      kolkata: "Vegetable Simui / Vermicelli Upma (Semiya Upma)",
    },
    searchAliases: ["upma", "semiya", "vermicelli", "seviyan", "shevai", "noodles"],
    description:
      "Delicate roasted vermicelli cooked with colorful diced carrots, French beans, green peas, mustard seeds, ginger, and crunchy fried peanuts.",
    cuisine: "South Indian / Vegetarian",
    category: "Upma",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "15 mins",
    prepMinutes: 10,
    cookMinutes: 15,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/semiya-upma-ai.jpg",
    ingredients: [
      { name: "Roasted Vermicelli / Semiya", amount: 1.5, unit: "cups", searchQuery: "Vermicelli Semiya" },
      { name: "Diced Mixed Veggies (Carrots, Beans, Peas)", amount: 1, unit: "cup", searchQuery: "Mixed Vegetables" },
      { name: "Peanuts, Mustard Seeds & Green Chilies", amount: 2, unit: "tbsp", searchQuery: "Raw Peanuts" },
      { name: "Water", amount: 2.25, unit: "cups", searchQuery: "Water" },
      { name: "Desi Ghee / Oil & Lemon Juice", amount: 1.5, unit: "tbsp", searchQuery: "Lemon" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Lightly Toast Vermicelli & Set Aside",
        instruction:
          "Roast semiya in 1 tsp oil or ghee on low flame for 2–3 minutes until crisp and pale gold so strands stay separate and non-sticky.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Crisp Peanuts & Temper Mustard Seeds",
        instruction:
          "Heat remaining oil in the pan on medium heat, fry raw peanuts until crunchy, then splutter mustard seeds, curry leaves, minced ginger, and slit green chilies.",
        duration: 150,
      },
      {
        stepNumber: 3,
        title: "Sauté Colorful Diced Vegetables",
        instruction:
          "Toss diced carrots, French beans, and green peas with turmeric and salt for 3 minutes until bright and crisp-tender.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Boil Water & Simmer Semiya Covered",
        instruction:
          "Pour 2.25 cups water and bring to a rolling boil; stir in roasted semiya, cover tightly, and simmer on low flame for 5–6 minutes until water absorbs cleanly.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Rest, Fluff & Finish with Lemon",
        instruction:
          "Turn off heat, let rest covered 2 minutes, fluff gently with a fork, garnish with chopped coriander and a squeeze of lemon juice, and serve warm.",
        duration: 0,
      },
    ],
    variants: ["classic-rava-upma", "bread-upma", "masala-oats-upma"],
  },
  {
    id: "bread-upma",
    title: "Spicy Masala Bread Upma",
    description:
      "Quick comfort meal made with crisp ghee-toasted bread cubes tossed in a tangy spiced onion-tomato masala tempered with mustard, peanuts, and curry leaves.",
    cuisine: "Indian Fusion / Vegetarian",
    category: "Upma",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "10 mins",
    prepMinutes: 5,
    cookMinutes: 10,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/bread-upma-ai.jpg",
    ingredients: [
      { name: "Sandwich Bread (cut into 1-inch cubes)", amount: 6, unit: "slices", searchQuery: "Bread" },
      { name: "Finely Chopped Onions & Tomatoes", amount: 1.5, unit: "cups", searchQuery: "Red Tomatoes" },
      { name: "Mustard Seeds, Curry Leaves & Peanuts", amount: 1.5, unit: "tbsp", searchQuery: "Mustard Seeds" },
      { name: "Turmeric, Red Chili Powder & Pav Bhaji Masala", amount: 1, unit: "tbsp", searchQuery: "Pav Bhaji Masala" },
      { name: "Coriander Leaves & Lemon Juice", amount: 2, unit: "tbsp", searchQuery: "Fresh Coriander" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Toast Bread Slices Crisp & Cube",
        instruction:
          "Dry-toast bread slices on a tawa or in a toaster for 3 minutes until crisp on the outside, then cut into neat 1-inch cubes.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Temper Mustard, Peanuts & Curry Leaves",
        instruction:
          "Heat 2 tbsp oil in a wide pan on medium heat, fry peanuts until crunchy, and splutter mustard seeds and fresh curry leaves.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Sauté Onions Until Soft & Golden",
        instruction:
          "Add finely chopped onions with salt and sauté on medium heat for 3 minutes until translucent and lightly golden.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Cook Pulpy Spiced Tomato Masala",
        instruction:
          "Stir in chopped tomatoes, turmeric, red chili powder, and pav bhaji masala; cook 3 minutes mashing tomatoes into a moist, glossy masala base.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Toss Bread Cubes & Garnish Hot",
        instruction:
          "Sprinkle 2 tbsp water if the masala is dry, add toasted bread cubes, toss gently for 90 seconds so edges stay crisp, and serve topped with coriander and lemon juice.",
        duration: 90,
      },
    ],
    variants: ["classic-rava-upma", "semiya-upma", "maharashtrian-kanda-poha"],
  },
  {
    id: "masala-oats-upma",
    title: "Wholesome Veggie Masala Oats Upma",
    description:
      "Light, fiber-rich breakfast bowl of dry-roasted rolled oats cooked with mustard tempering, crunchy carrots, beans, peas, ginger, and fresh coriander.",
    cuisine: "South Indian / Healthy / Vegetarian",
    category: "Upma",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "8 mins",
    cookTime: "12 mins",
    prepMinutes: 8,
    cookMinutes: 12,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/oats-upma-ai.jpg",
    ingredients: [
      { name: "Rolled Oats (dry roasted)", amount: 1.5, unit: "cups", searchQuery: "Rolled Oats" },
      { name: "Finely Diced Carrot, Beans, Peas & Onion", amount: 1.5, unit: "cups", searchQuery: "Mixed Vegetables" },
      { name: "Mustard Seeds, Urad Dal & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Mustard Seeds" },
      { name: "Minced Ginger, Green Chilies & Turmeric", amount: 1, unit: "tbsp", searchQuery: "Fresh Ginger" },
      { name: "Warm Water & Lemon Juice", amount: 2, unit: "cups", searchQuery: "Lemon" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry Roast Rolled Oats Crisp",
        instruction:
          "Dry roast rolled oats in a wide pan on low flame for 3–4 minutes until crisp and nutty, which prevents the upma from turning gummy; set aside.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Temper Mustard, Urad Dal & Aromatics",
        instruction:
          "Heat 1 tbsp oil in the pan on medium heat and splutter mustard seeds, urad dal, curry leaves, minced ginger, and chopped green chilies.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Sauté Chopped Onions & Mixed Veggies",
        instruction:
          "Add chopped onions and diced carrots, beans, and peas with turmeric and salt; sauté for 4 minutes until vegetables turn crisp-tender.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Fold Oats & Sprinkle Water Gradually",
        instruction:
          "Add roasted oats and pour 1.75–2 cups hot water gradually while stirring gently; cover and cook on low heat for 3 minutes until oats are fluffy and separate.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Finish with Lemon & Coriander",
        instruction:
          "Fluff with a fork, squeeze fresh lemon juice, garnish with chopped coriander leaves, and serve warm.",
        duration: 0,
      },
    ],
    variants: ["classic-rava-upma", "semiya-upma", "maharashtrian-kanda-poha"],
  },
  {
    id: "karnataka-bisi-bele-bath",
    title: "Authentic Karnataka Bisi Bele Bath",
    englishName: "Hot Spiced Lentil, Rice & Vegetable Stew",
    regionalTitles: {
      bengaluru: "Karnataka Bisi Bele Bath (Hot Spiced Lentil Rice)",
      hyderabad: "Sambar Rice / Karnataka Bisi Bele Bath (Spiced Lentil Rice)",
      chennai: "Karnataka Bisi Bele Bath (Hot Lentil Sambar Rice)",
      delhi: "Karnataka Masala Dal Khichdi (Bisi Bele Bath)",
      mumbai: "Karnataka Spiced Dal Rice Stew (Bisi Bele Bath)",
      kolkata: "Karnataka Masala Dal Khichuri (Bisi Bele Bath)",
    },
    searchAliases: ["bisi bele bath", "sambar rice", "khichdi", "dal rice", "rice", "lentils"],
    description:
      "Traditional piping-hot lentil and rice dish cooked with mixed vegetables, tamarind, jaggery, and aromatic Bisi Bele Bath spice powder, finished with desi ghee cashews and boondi.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "25 mins",
    prepMinutes: 15,
    cookMinutes: 25,
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/bisibelebath-ai.jpg",
    ingredients: [
      { name: "Sona Masoori Rice & Toor Dal", amount: 1.5, unit: "cups", searchQuery: "Sona Masoori Rice" },
      { name: "Diced Mixed Veggies (Carrot, Beans, Peas)", amount: 2, unit: "cups", searchQuery: "Mixed Vegetables" },
      { name: "Bisi Bele Bath Powder & Tamarind", amount: 3, unit: "tbsp", searchQuery: "Bisi Bele Bath Powder" },
      { name: "Organic Jaggery & Salt", amount: 1.5, unit: "tbsp", searchQuery: "Jaggery Powder" },
      { name: "Desi Ghee, Fried Cashews & Boondi", amount: 4, unit: "tbsp", searchQuery: "Kara Boondi" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pressure Cook Rice, Dal & Vegetables Soft",
        instruction:
          "Pressure cook washed Sona Masoori rice, toor dal, and diced carrots, beans, and peas with 4.5 cups water and turmeric for 4 whistles until soft and mushy.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Simmer Tamarind-Jaggery Spice Broth",
        instruction:
          "In a large pot, boil tamarind extract, jaggery, salt, and Bisi Bele Bath powder dissolved in 1/2 cup water for 5 minutes until raw tamarind aroma disappears.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Combine & Simmer to Porridge Consistency",
        instruction:
          "Fold cooked rice-dal-veggies into the bubbling spice broth, adjusting with 1 cup hot water, and simmer on low flame for 6–8 minutes stirring from the bottom.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Prepare Sizzling Ghee Cashew Popu",
        instruction:
          "Heat 3 tbsp desi ghee in a tadka pan, fry cashews golden, splutter mustard seeds, hing, dry red chilies, and curry leaves, and pour sizzling over the bath.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Top with Crispy Kara Boondi & Serve",
        instruction:
          "Ladle piping hot Bisi Bele Bath into bowls, scatter crunchy kara boondi and fresh coriander on top, and serve immediately with potato chips or raita.",
        duration: 0,
      },
    ],
    variants: ["mysore-masala-dosa", "bangalore-rava-idli", "south-indian-curd-rice"],
  },
  {
    id: "chettinad-chicken-curry",
    title: "Karaikudi Chicken Chettinad Curry",
    englishName: "Roasted Peppercorn & Coconut Spicy Chicken Curry",
    searchAliases: ["chicken", "chicken curry", "chettinad", "pepper chicken", "tamil curry"],
    description:
      "Fiery, aromatic Tamil Nadu classic built on freshly stone-roasted fennel, kalpasi (stone flower), star anise, black pepper, shallots, and coconut.",
    cuisine: "South Indian / Tamil Nadu / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "35 mins",
    prepMinutes: 20,
    cookMinutes: 35,
    spiceLevel: "Fiery",
    servings: 4,
    heroImage: "/images/recipes/chicken-chettinad-ai.jpg",
    ingredients: [
      { name: "Chicken (Curry cut with bone)", amount: 750, unit: "g", searchQuery: "Chicken Curry Cut" },
      { name: "Sambar Shallots & Ripe Tomatoes", amount: 1.5, unit: "cups", searchQuery: "Sambar Onions" },
      { name: "Fresh Coconut, Fennel, Peppercorns & Kalpasi", amount: 0.75, unit: "cup", searchQuery: "Fresh Coconut" },
      { name: "Ginger-Garlic Paste, Curry Leaves & Gingelly Oil", amount: 3, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry Roast Whole Chettinad Spices & Coconut",
        instruction:
          "Dry roast coriander seeds, cumin, fennel, peppercorns, dry red chilies, cinnamon, cloves, star anise, and kalpasi on low flame for 3 minutes, then lightly toast fresh coconut and grind into a smooth paste.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Sauté Shallots & Curry Leaves in Gingelly Oil",
        instruction:
          "Heat 3 tbsp gingelly (sesame) oil in a heavy kadai, splutter fennel and curry leaves, sauté halved shallots for 5 minutes until golden, then cook ginger-garlic paste for 1 minute.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Cook Tomatoes & Sear Chicken Pieces",
        instruction:
          "Add chopped tomatoes with turmeric and salt until mushy, then sear bone-in chicken pieces on medium-high flame for 6 minutes until juices seal in.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Stir in Ground Chettinad Paste & Water",
        instruction:
          "Fold in the freshly ground coconut-spice masala, coat chicken thoroughly for 2 minutes, and pour 1 cup warm water.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Simmer Covered Until Rich & Aromatic",
        instruction:
          "Cover and simmer on medium-low heat for 18 minutes until chicken is tender and dark spiced oil floats on top; garnish with fresh coriander and serve with parotta or steamed rice.",
        duration: 1080,
      },
    ],
    variants: ["andhra-natu-kodi-pulusu", "butter-chicken", "chicken-tikka-masala"],
  },
  {
    id: "medu-vada-sambar",
    title: "Crispy Urad Dal Medu Vada & Sambar",
    englishName: "Crispy Savory Lentil Donuts with Sambar",
    regionalTitles: {
      hyderabad: "Crispy Minapa Garelu / Medu Vada & Sambar (Lentil Donuts)",
      chennai: "Ulundu Medu Vada & Sambar (Crispy Lentil Donuts)",
      bengaluru: "Uddina Medu Vada & Sambar (Crispy Lentil Donuts)",
      delhi: "South Indian Medu Vada & Sambar (Crispy Lentil Donuts)",
      mumbai: "Crispy Medu Vada & Sambar (Savory Lentil Donuts)",
      kolkata: "Crispy Medu Vada & Sambar (Savory Lentil Donuts)",
    },
    searchAliases: ["vada", "medu vada", "garelu", "wada", "lentil donut", "sambar", "breakfast"],
    description:
      "Golden, crunchy-outside and pillowy-soft inside urad dal lentil donuts dotted with cracked peppercorns, ginger, and curry leaves, served with hot sambar.",
    cuisine: "South Indian / Tamil Nadu / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "20 mins",
    prepMinutes: 20,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/medu-vada-ai.jpg",
    ingredients: [
      { name: "Whole Urad Dal (soaked 3 hours)", amount: 1.5, unit: "cups", searchQuery: "Urad Dal" },
      { name: "Cracked Black Pepper, Ginger & Curry Leaves", amount: 2, unit: "tbsp", searchQuery: "Black Pepper" },
      { name: "Rice Flour (for extra crispness)", amount: 2, unit: "tbsp", searchQuery: "Rice Flour" },
      { name: "Cooking Oil for Deep Frying", amount: 2, unit: "cups", searchQuery: "Sunflower Oil" },
      { name: "Hotel Style Toor Dal Sambar & Coconut Chutney", amount: 2, unit: "cups", searchQuery: "Toor Dal" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grind Fluffy Aerated Urad Dal Batter",
        instruction:
          "Drain soaked urad dal completely and grind with ice-cold water added 1 tbsp at a time for 6–8 minutes until thick, bright white, and light enough for a drop to float in water.",
        duration: 480,
      },
      {
        stepNumber: 2,
        title: "Fold Spices & Rice Flour Gently",
        instruction:
          "Fold in finely chopped onions, ginger, green chilies, cracked black peppercorns, torn curry leaves, rice flour, and salt gently without beating out the trapped air.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Shape Donuts on Wet Palms",
        instruction:
          "Wet your palms with cold water, place a lemon-sized ball of batter on your fingers, poke a neat hole in the center with a wet thumb, and prepare to slide into oil.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Deep Fry Golden Crisp on Medium Heat",
        instruction:
          "Slide shaped vadas carefully into medium-hot oil and fry in batches for 5–6 minutes, turning once until evenly golden brown and crisp on the outside.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Drain & Serve with Hot Sambar & Chutney",
        instruction:
          "Drain on absorbent paper for 1 minute and serve piping hot with fresh coconut chutney and steaming hotel sambar.",
        duration: 0,
      },
    ],
    variants: ["idli-sambar-delight", "bangalore-rava-idli", "classic-masala-dosa"],
  },
  {
    id: "south-indian-curd-rice",
    title: "Creamy Temple Style Curd Rice (Thayir Sadam)",
    englishName: "Tempered Creamy Yogurt Rice",
    regionalTitles: {
      chennai: "Temple Thayir Sadam (Tempered Creamy Curd Rice)",
      hyderabad: "Daddojanam / Curd Rice (Tempered Yogurt Rice)",
      bengaluru: "Mosaru Anna / Curd Rice (Tempered Yogurt Rice)",
      delhi: "South Indian Tadka Dahi Chawal (Tempered Curd Rice)",
      mumbai: "Tadka Dahi Bhat / Curd Rice (Tempered Yogurt Rice)",
      kolkata: "Tadka Doi Bhaat / Curd Rice (Tempered Yogurt Rice)",
    },
    searchAliases: ["curd rice", "dahi chawal", "daddojanam", "thayir sadam", "yogurt rice", "mosaru anna"],
    description:
      "Soothing mashed Sona Masoori rice folded with cool whisked yogurt, milk, grated cucumber, and finished with a fragrant mustard, ginger, curry leaf, and pomegranate tadka.",
    cuisine: "South Indian / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/curd-rice-ai.jpg",
    ingredients: [
      { name: "Cooked Soft Sona Masoori Rice", amount: 2.5, unit: "cups", searchQuery: "Sona Masoori Rice" },
      { name: "Fresh Smooth Curd & Chilled Milk", amount: 1.5, unit: "cups", searchQuery: "Fresh Curd Yogurt" },
      { name: "Mustard Seeds, Urad Dal, Hing & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Mustard Seeds" },
      { name: "Minced Ginger, Green Chili & Pomegranate Arils", amount: 0.33, unit: "cup", searchQuery: "Pomegranate" },
      { name: "Desi Ghee or Sesame Oil", amount: 1.5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Mash Warm Rice with Milk",
        instruction:
          "Mash freshly cooked warm Sona Masoori rice gently with a potato masher and 1/2 cup milk while still warm so it turns creamy and never hardens when chilled.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Cool & Fold Smooth Fresh Curd",
        instruction:
          "Let the rice-milk mash cool to room temperature, then fold in 1 cup smooth whisked curd and salt until velvety and pourable.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Prepare Fragrant South Indian Popu",
        instruction:
          "Heat 1.5 tbsp ghee or sesame oil in a small tadka pan on medium heat and splutter mustard seeds, urad dal, chana dal, hing, minced ginger, chopped green chili, and curry leaves.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Pour Sizzling Tempering Over Curd Rice",
        instruction:
          "Pour the aromatic sizzling popu directly over the creamy curd rice and fold evenly so every spoonful carries toasted dal crunch and ginger warmth.",
        duration: 60,
      },
      {
        stepNumber: 5,
        title: "Top with Pomegranate & Serve Chilled",
        instruction:
          "Garnish with ruby pomegranate arils and chopped coriander leaves, and serve cool alongside mango pickle or crispy appalam.",
        duration: 0,
      },
    ],
    variants: ["karnataka-bisi-bele-bath", "andhra-tomato-pappu", "idli-sambar-delight"],
  },
  {
    id: "hyderabadi-dum-biryani",
    title: "Hyderabadi Chicken Dum Biryani",
    englishName: "Slow-Cooked Spiced Chicken & Basmati Biryani",
    searchAliases: ["biryani", "chicken biryani", "dum biryani", "hyderabadi biryani", "murgh biryani"],
    description:
      "The crown jewel of Hyderabadi cuisine. Fragrant aged basmati rice layered with spiced yogurt-marinated chicken, crispy birista onions, fresh mint, saffron milk, and desi ghee, slow-cooked under dum steam.",
    cuisine: "South Indian / Hyderabadi / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Hard",
    prepTime: "30 mins",
    cookTime: "50 mins",
    prepMinutes: 30,
    cookMinutes: 50,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/hyderabadi-biryani.jpg",
    ingredients: [
      { name: "Long-Grain Aged Basmati Rice", amount: 500, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Chicken (Biryani cut with bone)", amount: 750, unit: "g", searchQuery: "Chicken Curry Cut" },
      { name: "Golden Crispy Fried Onions (Birista)", amount: 1.5, unit: "cups", searchQuery: "Fried Onions" },
      { name: "Thick Yogurt, Ginger-Garlic & Shahi Biryani Masala", amount: 1, unit: "cup", searchQuery: "Biryani Masala" },
      { name: "Warm Saffron Milk & Desi Ghee", amount: 0.5, unit: "cup", searchQuery: "Saffron" },
      { name: "Fresh Mint Leaves (Pudina) & Coriander", amount: 1, unit: "cup", searchQuery: "Fresh Mint Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Chicken with Birista & Spices",
        instruction:
          "In a heavy-bottomed handi, marinate chicken pieces with thick curd, ginger-garlic paste, half of the golden fried birista, shahi biryani masala, slit green chilies, chopped mint, coriander, lemon juice, and 2 tbsp oil; rest 30 minutes.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Parboil Basmati Rice to 70% Doneness",
        instruction:
          "Boil 2 litres salted water with whole spices (shahi jeera, green cardamom, cloves, star anise); add soaked basmati rice and boil on high flame for 5–6 minutes until grains elongate and break into 3 pieces when pressed.",
        duration: 420,
      },
      {
        stepNumber: 3,
        title: "Layer Rice Over Marinated Chicken",
        instruction:
          "Drain parboiled rice immediately and spread evenly over the raw marinated chicken base in the handi. Scatter remaining crispy birista, chopped mint, coriander, warm saffron milk, and melted desi ghee on top.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Seal Handi & Build Steam on High Flame",
        instruction:
          "Seal the rim of the handi with wheat flour dough or double foil and press a heavy lid tightly so no steam escapes; cook on high flame for 5 minutes until pot is piping hot.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Slow Dum Cook Over Heavy Tawa",
        instruction:
          "Slide a heavy iron tawa beneath the handi, reduce flame to lowest, and slow-dum cook for 28–30 minutes so chicken cooks tenderly in its own spiced steam.",
        duration: 1800,
      },
      {
        stepNumber: 6,
        title: "Rest, Fluff from Edge & Serve",
        instruction:
          "Turn off heat and rest unopened for 10 minutes, then break the seal, fluff rice gently from one side to preserve dual-colored grains, and serve with Mirchi Ka Salan and onion raita.",
        duration: 0,
      },
    ],
    variants: ["andhra-fry-piece-biryani", "mutton-biryani", "kolkata-chicken-biryani", "veg-dum-biryani"],
  },
  {
    id: "andhra-fry-piece-biryani",
    title: "Andhra Chicken Fry Piece Biryani",
    englishName: "Crispy Fried Chicken Biryani",
    regionalTitles: {
      hyderabad: "Andhra Chicken Fry Piece Biryani (Crispy Fried Chicken Biryani)",
      delhi: "Crispy Fried Chicken Biryani (Andhra Fry Piece Biryani)",
      mumbai: "Crispy Fried Chicken Biryani (Andhra Fry Piece Biryani)",
      bengaluru: "Andhra Fry Piece Chicken Biryani (Crispy Chicken Biryani)",
      chennai: "Crispy Fried Chicken Biryani (Andhra Fry Piece Biryani)",
      kolkata: "Spicy Fried Chicken Biryani (Andhra Fry Piece Biryani)",
    },
    searchAliases: ["biryani", "chicken biryani", "fry piece biryani", "fried chicken rice", "kodi biryani"],
    description:
      "Fiery Andhra specialty pairing crispy spiced boneless fried chicken cubes tossed in curry-leaf garlic tadka atop fragrant ghee-cooked biryani rice.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "40 mins",
    prepMinutes: 20,
    cookMinutes: 40,
    spiceLevel: "Fiery",
    servings: 4,
    heroImage: "/images/recipes/andhra-fry-biryani.jpg",
    ingredients: [
      { name: "Chicken Breast/Thigh Cubes (boneless)", amount: 500, unit: "g", searchQuery: "Boneless Chicken" },
      { name: "Long-Grain Basmati Rice", amount: 2.5, unit: "cups", searchQuery: "Basmati Rice" },
      { name: "Guntur Red Chili Powder & Ginger Garlic Paste", amount: 3, unit: "tbsp", searchQuery: "Red Chilli Powder" },
      { name: "Pure Desi Ghee & Whole Spices", amount: 3, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Cashews & Fresh Curry Leaves for Tadka", amount: 3, unit: "tbsp", searchQuery: "Cashew Nuts" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Boneless Chicken Cubes",
        instruction:
          "Marinate chicken cubes with ginger-garlic paste, Guntur red chili powder, turmeric, coriander powder, lemon juice, and 2 tbsp cornstarch for 15 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Cook Aromatic Ghee Biryani Rice",
        instruction:
          "Heat desi ghee in a wide pot, splutter whole spices, sauté sliced onions and mint, add soaked basmati rice and 4 cups hot water, and cook covered on low flame for 14 minutes until fluffy.",
        duration: 840,
      },
      {
        stepNumber: 3,
        title: "Fry Chicken Cubes Until Crisp Golden",
        instruction:
          "Heat cooking oil in a kadai on medium-high flame and fry marinated chicken cubes in batches for 6 minutes until crisp outside and juicy inside.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Toss Fry Pieces in Fiery Curry-Leaf Tadka",
        instruction:
          "In a wide pan, heat 1 tbsp ghee, fry cashews, curry leaves, slit green chilies, and a pinch of Guntur chili and garam masala; toss the fried chicken cubes on high heat for 2 minutes.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Top Ghee Biryani Rice & Serve Hot",
        instruction:
          "Mound steaming ghee biryani rice onto platters, crown generously with the fiery Andhra fry chicken pieces and cashews, and serve with onion raita and sherva.",
        duration: 0,
      },
    ],
    variants: ["hyderabadi-dum-biryani", "andhra-natu-kodi-pulusu", "mutton-biryani"],
  },
  {
    id: "andhra-natu-kodi-pulusu",
    title: "Andhra Natu Kodi Pulusu (Country Chicken Curry)",
    englishName: "Spicy Country Chicken Curry",
    regionalTitles: {
      hyderabad: "Andhra Natu Kodi Pulusu (Country Chicken Curry)",
      delhi: "Desi Country Chicken Curry (Andhra Natu Kodi Pulusu)",
      mumbai: "Gavran Country Chicken Curry (Andhra Natu Kodi Pulusu)",
      bengaluru: "Nati Koli Chicken Curry (Andhra Natu Kodi Pulusu)",
      chennai: "Naatu Kozhi Country Chicken Curry (Andhra Natu Kodi Pulusu)",
      kolkata: "Desi Murgi Chicken Curry (Andhra Natu Kodi Pulusu)",
    },
    searchAliases: ["chicken curry", "country chicken", "natu kodi", "desi murgi", "naatu kozhi", "pulusu", "chicken"],
    description:
      "Fiery, robust Andhra country chicken curry slow-cooked with roasted coriander-poppy seed masala, shallots, garlic, and finished with a crackling ghee popu, served with Ragi Sankati or rice.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Andhra & Telangana",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "40 mins",
    prepMinutes: 20,
    cookMinutes: 40,
    spiceLevel: "Fiery",
    servings: 4,
    heroImage: "/images/recipes/natu-kodi-pulusu.jpg",
    ingredients: [
      { name: "Natu Kodi (Country Chicken with bone)", amount: 750, unit: "g", searchQuery: "Country Chicken" },
      { name: "Shallots & Whole Spices", amount: 1.5, unit: "cups", searchQuery: "Shallots" },
      { name: "Coriander Seeds, Poppy Seeds & Cumin (dry roasted)", amount: 2.5, unit: "tbsp", searchQuery: "Coriander Seeds" },
      { name: "Turmeric, Guntur Red Chili Powder & Ginger-Garlic Paste", amount: 3, unit: "tbsp", searchQuery: "Guntur Chilli Powder" },
      { name: "Curry Leaves & Cold-Pressed Sesame Oil", amount: 4, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Country Chicken Thoroughly",
        instruction:
          "Coat bone-in country chicken cuts with turmeric, Guntur red chili powder, ginger-garlic paste, salt, and 1 tbsp sesame oil; rest 20 minutes to tenderize.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Roast & Grind Fresh Andhra Masala Paste",
        instruction:
          "Dry roast coriander seeds, cumin, poppy seeds, cloves, cinnamon, and cardamom on low flame until aromatic, then grind with shallots and garlic into a thick paste.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Sauté Shallots & Sear Country Chicken",
        instruction:
          "Heat sesame oil in a heavy pressure cooker or pot on medium-high flame, sauté sliced shallots and curry leaves until golden brown, then sear marinated chicken for 6 minutes until juices seal.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Bhuno Ground Paste & Pressure Cook Tender",
        instruction:
          "Stir in the ground masala paste and fry 4 minutes until oil glistens, pour 2 cups hot water, and pressure cook 4–5 whistles until tough country chicken turns succulent.",
        duration: 900,
      },
      {
        stepNumber: 5,
        title: "Simmer Open Gravy & Finish with Coriander",
        instruction:
          "Release pressure, simmer uncovered on medium flame for 6 minutes until the pulusu thickens into a fiery red gravy with oil floating on top, scatter coriander, and serve with Ragi Sankati.",
        duration: 360,
      },
    ],
    variants: ["gongura-mamsam-mutton", "andhra-fry-piece-biryani", "telangana-mutton-curry"],
  },
  {
    id: "gongura-mamsam-mutton",
    title: "Andhra Gongura Mamsam (Sorrel Leaf Mutton)",
    englishName: "Tangy Sorrel Leaf Mutton Curry",
    regionalTitles: {
      hyderabad: "Andhra Gongura Mamsam (Sorrel Leaf Mutton Curry)",
      delhi: "Tangy Khatta Saag Mutton Curry (Andhra Gongura Mamsam)",
      mumbai: "Ambadi Sorrel Mutton Curry (Andhra Gongura Mamsam)",
      bengaluru: "Pundi Soppu / Sorrel Mutton Curry (Andhra Gongura Mamsam)",
      chennai: "Pulicha Keerai / Sorrel Mutton Curry (Andhra Gongura Mamsam)",
      kolkata: "Tangy Sorrel Leaf Mutton Curry (Andhra Gongura Mamsam)",
    },
    searchAliases: ["mutton", "mutton curry", "lamb", "goat", "gongura", "sorrel", "mamsam", "gosht"],
    description:
      "A bold Telugu non-veg delicacy combining tender slow-cooked goat mutton with tangy, earthy red-stem Gongura (sorrel) leaves, Guntur chilies, and sizzling garlic tadka.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Andhra & Telangana",
    isVeg: false,
    difficulty: "Hard",
    prepTime: "25 mins",
    cookTime: "45 mins",
    prepMinutes: 25,
    cookMinutes: 45,
    spiceLevel: "Fiery",
    servings: 4,
    heroImage: "/images/recipes/gongura-mutton.jpg",
    ingredients: [
      { name: "Tender Goat Mutton (Curry cut)", amount: 750, unit: "g", searchQuery: "Goat Mutton" },
      { name: "Fresh Red Stem Gongura Leaves (cleaned)", amount: 3, unit: "cups", searchQuery: "Gongura Leaves" },
      { name: "Finely Chopped Onions & Green Chilies", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Garlic Cloves, Ginger Paste & Dry Guntur Red Chilies", amount: 12, unit: "pcs", searchQuery: "Dry Red Chillies" },
      { name: "Desi Ghee & Sesame Oil for Popu", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pressure Cook Marinated Goat Mutton",
        instruction:
          "Marinate mutton with turmeric, ginger-garlic paste, Guntur red chili powder, coriander powder, and salt; pressure cook with 1 cup water for 4 whistles until 85% tender.",
        duration: 900,
      },
      {
        stepNumber: 2,
        title: "Wilt & Coarsely Mash Gongura Leaves",
        instruction:
          "Heat 1 tbsp oil in a separate pan on medium heat, sauté green chilies and cleaned Gongura leaves for 5 minutes until completely wilted and dark, then mash coarsely into a tart paste.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Caramelize Spiced Onion Masala Base",
        instruction:
          "Heat 2 tbsp oil in a wide kadai, sauté finely chopped onions with salt until deep golden brown, then transfer cooked mutton and its stock into the onion masala.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Simmer Mutton with Tangy Gongura Paste",
        instruction:
          "Fold the mashed Gongura paste into the simmering mutton curry and cook on medium-low flame for 12 minutes so the sour sorrel leaves coat every bone-in piece.",
        duration: 720,
      },
      {
        stepNumber: 5,
        title: "Pour Sizzling Garlic-Ghee Popu & Serve",
        instruction:
          "Heat 2 tbsp desi ghee in a tadka pan, fry crushed garlic cloves, cumin, dry Guntur chilies, and curry leaves until crisp gold, pour over the curry, and serve hot with steamed rice.",
        duration: 120,
      },
    ],
    variants: ["telangana-mutton-curry", "andhra-gongura-pappu", "andhra-gongura-pachadi"],
  },
  {
    id: "telangana-mutton-curry",
    title: "Telangana Mutton Curry (Mamsam Kura)",
    englishName: "Spicy Goat Mutton Curry",
    regionalTitles: {
      hyderabad: "Telangana Mamsam Kura (Spicy Goat Mutton Curry)",
      delhi: "Spicy Telangana Mutton Curry (Mamsam Kura)",
      mumbai: "Spicy Telangana Mutton Curry (Mamsam Kura)",
      bengaluru: "Spicy Telangana Mutton Curry (Mamsam Kura)",
      chennai: "Spicy Telangana Mutton Curry (Mamsam Kura)",
      kolkata: "Spicy Telangana Mutton Curry (Mamsam Kura)",
    },
    searchAliases: ["mutton", "mutton curry", "goat curry", "mamsam", "lamb curry", "meat"],
    description:
      "Spicy Telangana specialty featuring tender goat mutton simmered in toasted dry coconut, poppy seed, and homemade garam masala gravy, traditionally served with Bagara Rice.",
    cuisine: "South Indian / Telangana / Non-Veg",
    category: "Andhra & Telangana",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "40 mins",
    prepMinutes: 20,
    cookMinutes: 40,
    spiceLevel: "Fiery",
    servings: 4,
    heroImage: "/images/recipes/telangana-mutton.jpg",
    ingredients: [
      { name: "Tender Mutton (Curry cut with bone)", amount: 750, unit: "g", searchQuery: "Mutton Curry Cut" },
      { name: "Roasted Dry Coconut & Poppy Seed Paste", amount: 0.5, unit: "cup", searchQuery: "Poppy Seeds" },
      { name: "Finely Sliced Onions & Curry Leaves", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Telangana Special Garam Masala", amount: 2, unit: "tbsp", searchQuery: "Garam Masala" },
      { name: "Ginger-Garlic Paste & Guntur Red Chili Powder", amount: 3, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Mutton in Bold Telangana Spices",
        instruction:
          "Coat bone-in mutton pieces with turmeric, Guntur chili powder, coriander powder, ginger-garlic paste, curd, and salt; let rest 20 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Sauté Onions & Sear Mutton High",
        instruction:
          "Heat 3 tbsp oil in a pressure cooker on medium-high flame, fry bay leaf, curry leaves, and sliced onions until deep brown, then sear marinated mutton for 6 minutes until oil releases.",
        duration: 420,
      },
      {
        stepNumber: 3,
        title: "Add Coconut-Poppy Seed Paste & Bhuno",
        instruction:
          "Stir in roasted dry coconut and poppy seed paste and cook on medium flame for 4 minutes stirring often so the nutty gravy thickens and coats the meat.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Pressure Cook Mutton Tender",
        instruction:
          "Pour 1.5 cups hot water, close the lid, and pressure cook for 5 whistles until mutton softens cleanly while staying juicy on the bone.",
        duration: 900,
      },
      {
        stepNumber: 5,
        title: "Simmer Open with Telangana Garam Masala",
        instruction:
          "Uncover and simmer 6 minutes with freshly ground Telangana garam masala and chopped coriander until spicy oil surfaces; serve hot with Bagara Annam.",
        duration: 360,
      },
    ],
    variants: ["gongura-mamsam-mutton", "andhra-natu-kodi-pulusu", "kashmiri-rogan-josh"],
  },
  {
    id: "nellore-chepala-pulusu",
    title: "Nellore Chepala Pulusu (Fish Curry)",
    englishName: "Tangy Tamarind Fish Curry",
    regionalTitles: {
      hyderabad: "Nellore Chepala Pulusu (Tangy Tamarind Fish Curry)",
      delhi: "Tangy Tamarind Fish Curry (Nellore Chepala Pulusu)",
      mumbai: "Tangy Tamarind Fish Curry (Nellore Chepala Pulusu)",
      bengaluru: "Meen / Tamarind Fish Curry (Nellore Chepala Pulusu)",
      chennai: "Meen Kuzhambu / Fish Curry (Nellore Chepala Pulusu)",
      kolkata: "Tangy Tamarind Fish Curry (Nellore Chepala Pulusu)",
    },
    searchAliases: ["fish", "fish curry", "chepala", "meen", "machli", "maach", "seafood", "pulusu"],
    description:
      "World-famous tangy, spicy Andhra fish curry simmered in aged dark tamarind extract, raw green mango slices, and aromatic roasted fenugreek-mustard powder in an earthen pot.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Andhra & Telangana",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "30 mins",
    prepMinutes: 20,
    cookMinutes: 30,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/nellore-fish-curry.jpg",
    ingredients: [
      { name: "Fresh River/Sea Fish Steaks (Murrel / Korameenu or Rohu)", amount: 750, unit: "g", searchQuery: "Rohu Fish Steaks" },
      { name: "Thick Tamarind Extract (Chintapandu)", amount: 1, unit: "cup", searchQuery: "Tamarind" },
      { name: "Raw Mango Slices (Mamidikaya mukkalu)", amount: 1, unit: "cup", searchQuery: "Raw Mango" },
      { name: "Roasted Fenugreek & Mustard Seed Powder (Menthi Podi)", amount: 1.5, unit: "tbsp", searchQuery: "Fenugreek Seeds" },
      { name: "Shallots, Green Chilies, Garlic & Sesame Oil", amount: 4, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Fish Steaks & Grind Spice Base",
        instruction:
          "Rub fish steaks gently with turmeric, salt, and red chili powder; set aside 15 minutes while dry-roasting and grinding fenugreek and mustard seeds into fine Menthi Podi.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Temper Sesame Oil in Wide Earthen Pot",
        instruction:
          "Heat 4 tbsp sesame oil in a wide clay pot or shallow pan on medium flame; splutter mustard seeds, fenugreek seeds, crushed garlic cloves, curry leaves, shallots, and slit green chilies until fragrant.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Simmer Tamarind & Raw Mango Broth",
        instruction:
          "Pour in thick tamarind extract, 1.5 cups water, turmeric, chili powder, salt, and raw mango slices; boil briskly on medium heat for 10 minutes until broth thickens and raw tartness mellows.",
        duration: 600,
      },
      {
        stepNumber: 4,
        title: "Arrange Fish Steaks Without Stirring",
        instruction:
          "Reduce heat to medium-low and slide marinated fish steaks in a single layer into the bubbling gravy; gently swirl the pot by its handles (never stir with a spoon so fish stays intact) for 10 minutes.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Finish with Menthi Podi & Rest Before Serving",
        instruction:
          "Dust freshly ground Menthi Podi and fresh coriander leaves across the top, turn off heat, and let the clay pot rest 30 minutes for peak flavor before serving with steamed rice.",
        duration: 0,
      },
    ],
    variants: ["bengali-macher-jhol", "andhra-royyala-iguru", "andhra-natu-kodi-pulusu"],
  },
  {
    id: "andhra-royyala-iguru",
    title: "Andhra Royyala Iguru (Spicy Prawns Roast)",
    englishName: "Spicy Caramelized Onion Prawns Roast",
    regionalTitles: {
      hyderabad: "Andhra Royyala Iguru (Spicy Prawns Roast)",
      delhi: "Spicy Jhinga / Prawns Masala Roast (Andhra Royyala Iguru)",
      mumbai: "Spicy Kolambi / Prawns Roast (Andhra Royyala Iguru)",
      bengaluru: "Spicy Sigadi / Prawns Roast (Andhra Royyala Iguru)",
      chennai: "Spicy Eral / Prawns Roast (Andhra Royyala Iguru)",
      kolkata: "Spicy Chingri / Prawns Roast (Andhra Royyala Iguru)",
    },
    searchAliases: ["prawns", "shrimp", "royyala", "jhinga", "kolambi", "chingri", "eral", "seafood"],
    description:
      "Juicy tiger prawns pan-roasted in a semi-dry caramelized onion-tomato masala spiked with freshly pounded coriander seeds, ginger-garlic, green chilies, and crisp curry leaves.",
    cuisine: "South Indian / Andhra / Seafood",
    category: "Andhra & Telangana",
    isVeg: false,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "20 mins",
    prepMinutes: 15,
    cookMinutes: 20,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/royyala-iguru.jpg",
    ingredients: [
      { name: "Cleaned & Deveined Tiger Prawns", amount: 450, unit: "g", searchQuery: "Tiger Prawns" },
      { name: "Finely Chopped Onions & Slit Green Chilies", amount: 2, unit: "cups", searchQuery: "Red Onion" },
      { name: "Ginger-Garlic Paste & Guntur Red Chili Powder", amount: 2.5, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
      { name: "Freshly Ground Coriander-Cumin-Garam Masala", amount: 1.5, unit: "tbsp", searchQuery: "Coriander Seeds" },
      { name: "Curry Leaves, Lemon Juice & Cooking Oil", amount: 3, unit: "tbsp", searchQuery: "Curry Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Prawns with Turmeric & Lemon",
        instruction:
          "Wash deveined prawns thoroughly and toss with turmeric, 1 tsp chili powder, salt, and a squeeze of lemon juice; rest 10 minutes.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Caramelize Onions Slow in Oil",
        instruction:
          "Heat 3 tbsp oil in a wide pan on medium flame and sauté finely chopped onions with salt and slit green chilies for 8 minutes until deep golden brown and sweet.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Cook Ginger-Garlic & Spices",
        instruction:
          "Add ginger-garlic paste and sauté 2 minutes until raw smell disappears, then stir in Guntur chili powder and freshly ground coriander-cumin masala for 30 seconds.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Roast Prawns Until Plump & Masala Clings",
        instruction:
          "Toss marinated prawns into the caramelized onion masala on medium-high flame and cook 6–7 minutes (avoid overcooking so prawns stay tender and juicy) until natural prawn moisture reduces into a thick iguru.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Finish with Curry Leaves & Coriander",
        instruction:
          "Toss in fresh curry leaves, garam masala, and chopped coriander leaves for 30 seconds, and serve sizzling hot alongside steamed rice and Andhra Tomato Pappu.",
        duration: 0,
      },
    ],
    variants: ["nellore-chepala-pulusu", "andhra-fry-piece-biryani", "andhra-tomato-pappu"],
  },
  {
    id: "gutti-vankaya-kura",
    title: "Andhra Gutti Vankaya Kura (Stuffed Brinjal Curry)",
    englishName: "Stuffed Baby Brinjal / Eggplant Curry",
    regionalTitles: {
      hyderabad: "Andhra Gutti Vankaya Kura (Stuffed Brinjal Curry)",
      delhi: "Stuffed Baingan / Brinjal Curry (Andhra Gutti Vankaya)",
      mumbai: "Stuffed Vangi / Brinjal Curry (Andhra Gutti Vankaya)",
      bengaluru: "Stuffed Badanekayi / Brinjal Curry (Andhra Gutti Vankaya)",
      chennai: "Stuffed Kathirikai / Brinjal Curry (Andhra Gutti Vankaya)",
      kolkata: "Stuffed Begun / Brinjal Curry (Andhra Gutti Vankaya)",
    },
    searchAliases: ["baingan", "brinjal", "eggplant", "vankaya", "vangi", "kathirikai", "begun", "badanekayi", "aubergine"],
    description:
      "Iconic Andhra royal delicacy of whole baby purple brinjals stuffed with a nutty, fragrant roasted peanut, sesame, coconut, and tamarind spice paste.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "25 mins",
    prepMinutes: 20,
    cookMinutes: 25,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/gutti-vankaya.jpg",
    ingredients: [
      { name: "Small Tender Purple Brinjals (Vankayalu)", amount: 10, unit: "pcs", searchQuery: "Small Brinjal" },
      { name: "Roasted Peanuts (Pallilu)", amount: 0.5, unit: "cup", searchQuery: "Raw Peanuts" },
      { name: "White Sesame Seeds & Dry Coconut", amount: 0.33, unit: "cup", searchQuery: "White Sesame Seeds" },
      { name: "Tamarind Pulp, Coriander Seeds & Guntur Chili", amount: 3, unit: "tbsp", searchQuery: "Tamarind" },
      { name: "Mustard Seeds, Curry Leaves & Groundnut Oil", amount: 4, unit: "tbsp", searchQuery: "Curry Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Cross-Slit Baby Brinjals in Salt Water",
        instruction:
          "Keep stems trimmed neatly, make four deep cross-slits from the base leaving the crown intact, and soak brinjals in salted water for 10 minutes to prevent browning.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Roast & Grind Nutty Stuffed Masala Paste",
        instruction:
          "Dry roast peanuts, white sesame seeds, dry coconut, coriander seeds, cumin, and dry red chilies on low flame until aromatic, then grind with tamarind, onion, garlic, and salt into a thick coarse paste.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Stuff Brinjals Generously",
        instruction:
          "Pat the slit brinjals dry and pack each cavity generously with the nutty peanut-sesame masala, reserving 3 tbsp leftover paste for the gravy.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Pan-Roast Stuffed Brinjals in Oil",
        instruction:
          "Heat 4 tbsp groundnut oil in a wide heavy pan on medium-low flame, splutter mustard seeds and curry leaves, arrange stuffed brinjals in a single layer, and cook covered 10 minutes turning gently.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Simmer Remaining Masala Gravy Until Tender",
        instruction:
          "Mix reserved spice paste with 3/4 cup warm water, pour around the brinjals, cover, and simmer on low flame for 10 minutes until brinjals turn butter-soft and oil floats.",
        duration: 600,
      },
    ],
    variants: ["vankaya-vepudu-fry", "bendakaya-pulusu-okra", "andhra-tomato-pappu"],
  },
  {
    id: "vankaya-vepudu-fry",
    title: "Andhra Vankaya Vepudu (Crispy Garlic Brinjal Fry)",
    englishName: "Crispy Garlic Brinjal / Eggplant Fry",
    regionalTitles: {
      hyderabad: "Andhra Vankaya Vepudu (Crispy Garlic Brinjal Fry)",
      delhi: "Crispy Garlic Baingan / Brinjal Fry (Andhra Vankaya Vepudu)",
      mumbai: "Crispy Garlic Vangi / Brinjal Fry (Andhra Vankaya Vepudu)",
      bengaluru: "Crispy Garlic Badanekayi / Brinjal Fry (Andhra Vankaya Vepudu)",
      chennai: "Crispy Garlic Kathirikai / Brinjal Fry (Andhra Vankaya Vepudu)",
      kolkata: "Crispy Garlic Begun / Brinjal Fry (Andhra Vankaya Vepudu)",
    },
    searchAliases: ["baingan", "brinjal", "eggplant", "vankaya", "vepudu", "fry", "begun", "vangi", "kathirikai"],
    description:
      "Wedges of tender purple brinjal slow-roasted in groundnut oil until caramelized outside and silky inside, tossed with crushed garlic, roasted peanut podi, and curry leaves.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "18 mins",
    prepMinutes: 10,
    cookMinutes: 18,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/vankaya-vepudu-ai.jpg",
    ingredients: [
      { name: "Tender Purple Brinjals (cut into wedges)", amount: 400, unit: "g", searchQuery: "Brinjal" },
      { name: "Roasted Peanut & Garlic Chili Podi", amount: 3, unit: "tbsp", searchQuery: "Raw Peanuts" },
      { name: "Crushed Garlic Cloves (skin on)", amount: 6, unit: "pcs", searchQuery: "Garlic" },
      { name: "Mustard Seeds, Chana Dal & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Curry Leaves" },
      { name: "Turmeric & Groundnut Oil", amount: 3, unit: "tbsp", searchQuery: "Groundnut Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Cut & Drain Brinjal Wedges",
        instruction:
          "Slice purple brinjals into uniform thin wedges, soak 5 minutes in salted water, and pat completely dry on a towel so they roast instead of steaming.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Temper Chana Dal, Mustard & Crushed Garlic",
        instruction:
          "Heat 3 tbsp groundnut oil in a wide skillet on medium flame and splutter mustard seeds, chana dal, crushed skin-on garlic cloves, and crisp curry leaves.",
        duration: 150,
      },
      {
        stepNumber: 3,
        title: "Roast Brinjal Wedges Covered Briefly",
        instruction:
          "Add brinjal wedges with turmeric and salt, toss gently to coat in garlic oil, cover 4 minutes on medium-low flame to soften the core.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Uncover & Crisp Until Caramelized",
        instruction:
          "Remove lid, spread brinjals in a single layer on medium heat, and sauté gently for 7 minutes flipping occasionally until edges turn deep caramelized golden brown.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Toss with Peanut-Garlic Podi & Serve",
        instruction:
          "Sprinkle roasted peanut-garlic red chili podi evenly over the crisp brinjals, toss gently for 1 minute on low flame, and serve hot with pappu and steamed rice.",
        duration: 60,
      },
    ],
    variants: ["gutti-vankaya-kura", "bendakaya-vepudu-fry", "andhra-tomato-pappu"],
  },
  {
    id: "bendakaya-pulusu-okra",
    title: "Andhra Bendakaya Pulusu (Okra Tamarind Stew)",
    englishName: "Tangy Okra / Ladyfinger Tamarind Stew",
    regionalTitles: {
      hyderabad: "Andhra Bendakaya Pulusu (Okra Tamarind Stew)",
      delhi: "Tangy Bhindi / Okra Tamarind Gravy (Andhra Bendakaya Pulusu)",
      mumbai: "Tangy Bhendi / Okra Tamarind Stew (Andhra Bendakaya Pulusu)",
      bengaluru: "Tangy Bendekayi / Okra Tamarind Stew (Andhra Bendakaya Pulusu)",
      chennai: "Tangy Vendakkai / Okra Tamarind Kuzhambu (Andhra Bendakaya Pulusu)",
      kolkata: "Tangy Dherosh / Okra Tamarind Stew (Andhra Bendakaya Pulusu)",
    },
    searchAliases: ["bhindi", "okra", "ladyfinger", "bendakaya", "bhendi", "vendakkai", "dherosh", "pulusu"],
    description:
      "Tender okra pieces slow-simmered in a balanced sweet, tangy, and spicy tamarind broth with organic jaggery, shallots, fenugreek seeds, and green chilies.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    prepMinutes: 10,
    cookMinutes: 20,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/bendakaya-pulusu.jpg",
    ingredients: [
      { name: "Fresh Okra / Bendakaya (2-inch pieces)", amount: 300, unit: "g", searchQuery: "Bhindi Okra" },
      { name: "Thick Tamarind Extract", amount: 0.75, unit: "cup", searchQuery: "Tamarind" },
      { name: "Shallots (Sambar Onions) & Slit Green Chilies", amount: 1, unit: "cup", searchQuery: "Sambar Onions" },
      { name: "Organic Jaggery Powder (Bellam)", amount: 1.5, unit: "tbsp", searchQuery: "Jaggery Powder" },
      { name: "Mustard, Fenugreek Seeds (Methi) & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Mustard Seeds" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Wash, Wipe Bone-Dry & Cut Okra",
        instruction:
          "Wash fresh okra pods, wipe every pod completely dry with a clean kitchen towel so sliminess stays minimal, and cut into 2-inch batons.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Sauté Okra Until Slime-Free & Bright",
        instruction:
          "Heat 1 tbsp oil in a wide pan on medium flame and sauté okra pieces for 5 minutes until bright green and dry with zero sticky threads; transfer to a plate.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Temper Methi, Mustard & Shallots",
        instruction:
          "Heat 1.5 tbsp oil in the same pan, splutter mustard seeds, fenugreek seeds, curry leaves, and slit green chilies, then sauté shallots for 3 minutes until soft.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Simmer Tamarind-Jaggery Stew with Okra",
        instruction:
          "Pour in tamarind extract, 1 cup water, turmeric, red chili powder, jaggery, and salt; add sautéed okra and simmer covered on medium-low heat for 10 minutes.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Thicken & Serve with Steamed Rice",
        instruction:
          "Simmer uncovered 2 minutes until slightly thickened (optionally swirl 1 tsp rice flour slurry), garnish with fresh coriander, and serve hot with steamed rice and ghee.",
        duration: 0,
      },
    ],
    variants: ["bendakaya-vepudu-fry", "gutti-vankaya-kura", "andhra-tomato-pappu"],
  },
  {
    id: "bendakaya-vepudu-fry",
    title: "Andhra Bendakaya Vepudu (Crispy Okra Fry)",
    englishName: "Crispy Spiced Okra / Ladyfinger Fry",
    regionalTitles: {
      hyderabad: "Andhra Bendakaya Vepudu (Crispy Okra Fry)",
      delhi: "Crispy Peanut Bhindi / Okra Fry (Andhra Bendakaya Vepudu)",
      mumbai: "Crispy Peanut Bhendi / Okra Fry (Andhra Bendakaya Vepudu)",
      bengaluru: "Crispy Bendekayi / Okra Fry (Andhra Bendakaya Vepudu)",
      chennai: "Crispy Vendakkai / Okra Poriyal (Andhra Bendakaya Vepudu)",
      kolkata: "Crispy Dherosh / Okra Fry (Andhra Bendakaya Vepudu)",
    },
    searchAliases: ["bhindi", "okra", "ladyfinger", "bendakaya", "vepudu", "bhendi", "vendakkai", "dherosh"],
    description:
      "Crunchy, non-sticky pan-roasted okra roundels tossed with crispy fried peanuts, curry leaves, and spicy garlic-red chili podi.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "18 mins",
    prepMinutes: 10,
    cookMinutes: 18,
    spiceLevel: "Spicy",
    servings: 3,
    heroImage: "/images/recipes/bendakaya-fry.jpg",
    ingredients: [
      { name: "Fresh Tender Okra (sliced into thin roundels)", amount: 350, unit: "g", searchQuery: "Bhindi Okra" },
      { name: "Raw Peanuts (Pallilu)", amount: 0.33, unit: "cup", searchQuery: "Raw Peanuts" },
      { name: "Spicy Garlic-Red Chili Podi & Roasted Cumin", amount: 2, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Mustard Seeds, Urad Dal & Curry Leaves", amount: 1.5, unit: "tbsp", searchQuery: "Curry Leaves" },
      { name: "Turmeric & Groundnut Oil", amount: 3, unit: "tbsp", searchQuery: "Groundnut Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry & Slice Okra into Thin Roundels",
        instruction:
          "Pat washed okra completely bone-dry and slice into uniform thin quarter-inch roundels; air-dry on a plate for 10 minutes if possible for crisp frying.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Fry Peanuts Crunchy & Temper Aromatics",
        instruction:
          "Heat 3 tbsp groundnut oil in a wide skillet on medium flame, fry raw peanuts until golden crunchy and scoop out, then splutter mustard seeds, urad dal, and curry leaves.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Roast Okra Uncovered on Medium Heat",
        instruction:
          "Spread sliced okra across the pan without covering with a lid and roast on medium flame for 8 minutes, stirring gently only every 2 minutes until sticky moisture evaporates.",
        duration: 480,
      },
      {
        stepNumber: 4,
        title: "Crisp Edges with Turmeric & Salt",
        instruction:
          "Once okra is dry and shrinking crisp, add turmeric and salt (salting late keeps okra crunchy) and roast 3 more minutes until deeply browned at edges.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Toss with Garlic Podi & Fried Peanuts",
        instruction:
          "Lower flame to minimum, sprinkle spicy garlic-red chili podi, roasted cumin, and the crunchy fried peanuts; toss 1 minute and serve hot alongside Tomato Pappu.",
        duration: 60,
      },
    ],
    variants: ["bendakaya-pulusu-okra", "vankaya-vepudu-fry", "andhra-tomato-pappu"],
  },
  {
    id: "andhra-tomato-pappu",
    title: "Andhra Tomato Pappu (Tomato Dal)",
    englishName: "Comforting Tomato Toor Dal",
    regionalTitles: {
      hyderabad: "Andhra Tomato Pappu (Tomato Toor Dal)",
      delhi: "Andhra Tomato Tadka Dal (Tomato Pappu)",
      mumbai: "Andhra Tomato Varan / Dal (Tomato Pappu)",
      bengaluru: "Andhra Tomato Bele / Dal (Tomato Pappu)",
      chennai: "Andhra Thakkali Paruppu / Tomato Dal (Tomato Pappu)",
      kolkata: "Andhra Tomato Dal (Tomato Pappu)",
    },
    searchAliases: ["dal", "daal", "pappu", "toor dal", "tomato dal", "paruppu", "varan", "lentils"],
    description:
      "Comforting Telugu staple of creamy mashed toor dal slow-simmered with ripe red tomatoes, green chilies, tamarind, and finished with sizzling desi ghee garlic popu.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    prepMinutes: 10,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/andhra-tomato-pappu.jpg",
    ingredients: [
      { name: "Toor Dal (Kandi Pappu)", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Ripe Red Tomatoes (chopped)", amount: 3, unit: "medium", searchQuery: "Red Tomatoes" },
      { name: "Slit Green Chilies, Garlic Cloves & Turmeric", amount: 4, unit: "pcs", searchQuery: "Green Chillies" },
      { name: "Small Tamarind Piece & Red Chili Powder", amount: 1, unit: "tbsp", searchQuery: "Tamarind" },
      { name: "Desi Ghee Popu (Mustard, Cumin, Hing, Dry Chilies, Curry Leaves)", amount: 2.5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rinse & Soak Toor Dal Briefly",
        instruction:
          "Wash 1 cup toor dal 2–3 times until water runs clear and soak for 15 minutes so it cooks uniformly soft and velvety.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Pressure Cook Dal with Tomatoes & Chilies",
        instruction:
          "Add soaked toor dal, chopped tomatoes, slit green chilies, turmeric, red chili powder, small tamarind piece, and 2.5 cups water to a pressure cooker; cook 4 whistles.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Mash Smooth with Salt Using Pappu Gutta",
        instruction:
          "Once pressure releases, add salt and mash the dal and tomatoes together into a creamy, rustic consistency; adjust with 1/4 cup hot water and simmer 2 minutes.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Sizzle Fragrant Desi Ghee Popu",
        instruction:
          "Heat 2.5 tbsp desi ghee in a tadka pan on medium-low heat and fry crushed garlic cloves golden, then splutter mustard seeds, cumin, hing, broken dry red chilies, and curry leaves.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Pour Popu Over Pappu & Serve Hot",
        instruction:
          "Pour the sizzling aromatic ghee popu over the hot dal, cover immediately for 1 minute to trap the aroma, and serve with steaming rice and avakaya pickle.",
        duration: 0,
      },
    ],
    variants: ["andhra-gongura-pappu", "mamidikaya-pappu-mango", "dosakaya-pappu-dal"],
  },
  {
    id: "andhra-gongura-pappu",
    title: "Andhra Gongura Pappu (Sorrel Leaf Dal)",
    englishName: "Tangy Sorrel Leaf Toor Dal",
    regionalTitles: {
      hyderabad: "Andhra Gongura Pappu (Sorrel Leaf Dal)",
      delhi: "Tangy Sorrel Saag Dal (Andhra Gongura Pappu)",
      mumbai: "Tangy Ambadi Sorrel Dal (Andhra Gongura Pappu)",
      bengaluru: "Tangy Pundi Soppu / Sorrel Dal (Andhra Gongura Pappu)",
      chennai: "Tangy Pulicha Keerai / Sorrel Dal (Andhra Gongura Pappu)",
      kolkata: "Tangy Sorrel Leaf Dal (Andhra Gongura Pappu)",
    },
    searchAliases: ["dal", "daal", "pappu", "gongura", "sorrel", "saag dal", "lentils"],
    description:
      "Tangy, creamy Andhra toor dal simmered with red-stem Gongura leaves, green chilies, and finished with a sizzling desi ghee garlic tempering.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    prepMinutes: 10,
    cookMinutes: 20,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/gongura-pappu.jpg",
    ingredients: [
      { name: "Toor Dal (Yellow Pigeon Peas)", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Fresh Red Stem Sorrel Leaves (Gongura)", amount: 2, unit: "cups", searchQuery: "Gongura Leaves" },
      { name: "Green Chilies, Onion & Turmeric", amount: 4, unit: "pcs", searchQuery: "Garlic" },
      { name: "Desi Ghee Popu (Mustard, Cumin, Hing, Garlic, Dry Chilies, Curry Leaves)", amount: 2.5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Pick & Clean Tender Gongura Leaves",
        instruction:
          "Pluck fresh Gongura leaves from tough stems, wash twice in plenty of water to remove sand, and drain completely.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Pressure Cook Dal & Gongura Together",
        instruction:
          "Add washed toor dal, cleaned Gongura leaves, sliced onion, slit green chilies, turmeric, and 2.5 cups water (no extra tamarind needed) to a pressure cooker; cook 4 whistles.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Mash Smooth with Pappu Gutta",
        instruction:
          "Add salt once pressure drops and mash dal and softened Gongura leaves vigorously with a wooden pappu gutta until creamy and uniformly tangy.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Prepare Sizzling Garlic-Ghee Tadka",
        instruction:
          "Heat 2.5 tbsp desi ghee in a tadka pan, toast crushed garlic cloves until golden crisp, then splutter mustard seeds, cumin, hing, dry red chilies, and fresh curry leaves.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Infuse Covered & Serve with Ghee Rice",
        instruction:
          "Pour the crackling popu directly into the hot Gongura pappu, cover 1 minute to infuse the aroma, and serve over hot steamed rice with extra desi ghee.",
        duration: 0,
      },
    ],
    variants: ["andhra-tomato-pappu", "andhra-gongura-pachadi", "gongura-mamsam-mutton"],
  },
  {
    id: "mamidikaya-pappu-mango",
    title: "Andhra Mamidikaya Pappu (Raw Mango Dal)",
    englishName: "Tangy Raw Mango Toor Dal",
    regionalTitles: {
      hyderabad: "Andhra Mamidikaya Pappu (Raw Mango Dal)",
      delhi: "Tangy Kairi / Raw Mango Dal (Andhra Mamidikaya Pappu)",
      mumbai: "Tangy Kairi / Raw Mango Dal (Andhra Mamidikaya Pappu)",
      bengaluru: "Tangy Mavinakayi / Raw Mango Dal (Andhra Mamidikaya Pappu)",
      chennai: "Tangy Mangai Paruppu / Raw Mango Dal (Andhra Mamidikaya Pappu)",
      kolkata: "Tangy Aam Dal / Raw Mango Dal (Andhra Mamidikaya Pappu)",
    },
    searchAliases: ["dal", "daal", "pappu", "mango", "raw mango", "mamidikaya", "kairi", "aam dal", "lentils"],
    description:
      "Classic Andhra summer comfort dal made by simmering creamy toor dal with tart green raw mango cubes, green chilies, turmeric, and a sizzling ghee-hing popu.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    prepMinutes: 10,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/mamidikaya-pappu.jpg",
    ingredients: [
      { name: "Toor Dal (Kandi Pappu)", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Tart Green Raw Mango (peeled & diced)", amount: 1, unit: "medium", searchQuery: "Raw Mango" },
      { name: "Slit Green Chilies, Sliced Onion & Turmeric", amount: 4, unit: "pcs", searchQuery: "Green Chillies" },
      { name: "Desi Ghee Popu (Mustard, Cumin, Garlic, Hing, Dry Chilies, Curry Leaves)", amount: 2.5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dice Tart Green Raw Mango",
        instruction:
          "Peel the firm raw green mango (reserve the seed pit for extra tang if desired) and cut the flesh into half-inch cubes.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Pressure Cook Dal, Mango & Chilies",
        instruction:
          "Add washed toor dal, diced raw mango, sliced onion, slit green chilies, turmeric, and 2.5 cups water into a pressure cooker and cook for 4 whistles until tender.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Mash Lightly Leaving Mango Tang Intact",
        instruction:
          "Once pressure settles, add salt and mash the dal and soft mango pieces gently so creamy dal absorbs the bright citrusy mango tartness.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Sizzle Aromatic Desi Ghee & Garlic Popu",
        instruction:
          "Heat 2.5 tbsp desi ghee in a tadka pan, fry crushed garlic cloves until golden brown, and splutter mustard seeds, cumin, hing, dry red chilies, and curry leaves.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Fold Tempering & Serve with Fryums",
        instruction:
          "Pour sizzling popu into the mamidikaya pappu, stir gently, and serve hot with steamed rice, extra ghee, and crispy vadiyalu.",
        duration: 0,
      },
    ],
    variants: ["andhra-tomato-pappu", "andhra-gongura-pappu", "dosakaya-pappu-dal"],
  },
  {
    id: "dosakaya-pappu-dal",
    title: "Andhra Dosakaya Pappu (Yellow Cucumber Dal)",
    englishName: "Yellow Madras Cucumber Dal",
    regionalTitles: {
      hyderabad: "Andhra Dosakaya Pappu (Yellow Cucumber Dal)",
      delhi: "Yellow Kakdi / Cucumber Dal (Andhra Dosakaya Pappu)",
      mumbai: "Yellow Kakdi / Cucumber Dal (Andhra Dosakaya Pappu)",
      bengaluru: "Southekayi / Yellow Cucumber Dal (Andhra Dosakaya Pappu)",
      chennai: "Vellarikkai / Yellow Cucumber Dal (Andhra Dosakaya Pappu)",
      kolkata: "Yellow Shosha / Cucumber Dal (Andhra Dosakaya Pappu)",
    },
    searchAliases: ["dal", "daal", "pappu", "cucumber", "dosakaya", "kakdi", "lentils"],
    description:
      "Velvety Andhra toor dal cooked with tender, mildly tart yellow Madras cucumber (Dosakaya) cubes, tomatoes, green chilies, and finished with sizzling ghee garlic popu.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "20 mins",
    prepMinutes: 10,
    cookMinutes: 20,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/dosakaya-pappu-ai.jpg",
    ingredients: [
      { name: "Toor Dal (Kandi Pappu)", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Yellow Cucumber / Dosakaya (peeled & diced)", amount: 1.5, unit: "cups", searchQuery: "Yellow Cucumber Dosakaya" },
      { name: "Ripe Tomato, Green Chilies & Turmeric", amount: 1, unit: "medium", searchQuery: "Red Tomatoes" },
      { name: "Tamarind Pinch & Red Chili Powder", amount: 1, unit: "tsp", searchQuery: "Tamarind" },
      { name: "Desi Ghee Popu (Mustard, Cumin, Garlic, Dry Chilies, Curry Leaves)", amount: 2.5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Taste-Check & Dice Yellow Dosakaya",
        instruction:
          "Peel the yellow dosakaya, taste a tiny piece of seed and flesh to ensure it isn't bitter, remove pith if needed, and dice into neat 1/2-inch cubes.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Pressure Cook Toor Dal with Dosakaya",
        instruction:
          "Cook washed toor dal, diced dosakaya, chopped tomato, slit green chilies, turmeric, red chili powder, and small tamarind pinch in 2.5 cups water for 4 whistles.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Mash Dal Gently Preserving Cucumber Cubes",
        instruction:
          "Add salt and mash lightly with a ladle so the dal turns creamy while tender dosakaya cubes remain pleasantly intact for bite.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Prepare Sizzling Ghee Garlic Popu",
        instruction:
          "Heat 2.5 tbsp desi ghee in a small pan, crisp crushed garlic cloves golden, and splutter mustard seeds, cumin, hing, dry red chilies, and fresh curry leaves.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Pour Popu & Serve Steaming Hot",
        instruction:
          "Pour the crackling popu over the dosakaya pappu, garnish with fresh coriander, and serve hot with steamed rice and bendakaya fry.",
        duration: 0,
      },
    ],
    variants: ["andhra-tomato-pappu", "mamidikaya-pappu-mango", "bendakaya-vepudu-fry"],
  },
  {
    id: "andhra-gongura-pachadi",
    title: "World Famous Andhra Gongura Pachadi (Sorrel Chutney)",
    englishName: "Tangy & Fiery Sorrel Leaf Chutney",
    regionalTitles: {
      hyderabad: "Andhra Gongura Pachadi (Sorrel Leaf Chutney)",
      delhi: "Tangy Sorrel Leaf Chutney (Andhra Gongura Pachadi)",
      mumbai: "Tangy Ambadi Sorrel Chutney (Andhra Gongura Pachadi)",
      bengaluru: "Tangy Sorrel Leaf Chutney (Andhra Gongura Pachadi)",
      chennai: "Tangy Pulicha Keerai Thuvaiyal (Andhra Gongura Pachadi)",
      kolkata: "Tangy Sorrel Leaf Chutney (Andhra Gongura Pachadi)",
    },
    searchAliases: ["chutney", "pachadi", "gongura", "sorrel", "pickle", "thokku", "thuvaiyal"],
    description:
      "The pride of Telugu cuisine: deeply flavorful, spicy, and tangy chutney made with slow-roasted red-stem Gongura leaves, Guntur chilies, garlic, and roasted fenugreek-coriander spices.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Andhra & Telangana",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "15 mins",
    prepMinutes: 15,
    cookMinutes: 15,
    spiceLevel: "Fiery",
    servings: 6,
    heroImage: "/images/recipes/gongura-pachadi-ai.jpg",
    ingredients: [
      { name: "Red Stem Sorrel / Gongura Leaves (washed & dried)", amount: 4, unit: "bunches", searchQuery: "Gongura Leaves" },
      { name: "Dry Guntur Red Chilies & Peeled Garlic Cloves", amount: 12, unit: "pcs", searchQuery: "Dry Red Chillies" },
      { name: "Fenugreek Seeds, Coriander Seeds & Cumin", amount: 1.5, unit: "tbsp", searchQuery: "Fenugreek Seeds" },
      { name: "Groundnut or Sesame Oil for Roasting & Popu", amount: 4, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Air-Dry Washed Gongura Leaves Completely",
        instruction:
          "Pluck Gongura leaves, wash thoroughly, and spread on a dry cloth for 20 minutes until zero surface water remains so the pachadi stays shelf-stable and rich.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Roast Guntur Chilies & Grind Spice Powder",
        instruction:
          "Dry roast fenugreek seeds, coriander seeds, cumin, and dry Guntur red chilies in 1 tsp oil on low heat for 3 minutes until crisp, cool, and grind with half the garlic and salt into a coarse powder.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Slow-Roast Gongura Leaves Until Jammy",
        instruction:
          "Heat 2 tbsp sesame or groundnut oil in a kadai on medium-low flame and sauté dried Gongura leaves for 6–7 minutes stirring constantly until completely wilted into a thick dark paste.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Pulse Together Keeping Coarse Texture",
        instruction:
          "Cool roasted Gongura paste slightly and pulse briefly with the ground chili-spice powder (traditionally pounded in a mortar) so tangy leaf texture stays rustic.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Finish with Generous Hot Oil & Garlic Popu",
        instruction:
          "Heat remaining 2 tbsp oil, fry crushed garlic cloves, mustard seeds, chana dal, dry chilies, and curry leaves until crisp, and fold thoroughly into the pachadi; serve with hot rice and ghee.",
        duration: 120,
      },
    ],
    variants: ["andhra-gongura-pappu", "gongura-mamsam-mutton", "andhra-tomato-pappu"],
  },
  {
    id: "veg-dum-biryani",
    title: "Hyderabadi Veg Dum Biryani",
    englishName: "Layered Paneer & Vegetable Basmati Biryani",
    searchAliases: ["biryani", "veg biryani", "vegetable biryani", "paneer biryani", "pulao"],
    description:
      "Authentic vegetarian dum biryani layered with marinated paneer cubes, carrots, French beans, green peas, saffron milk, birista, and fresh mint.",
    cuisine: "Indian / Vegetarian",
    category: "Biryani",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "35 mins",
    prepMinutes: 20,
    cookMinutes: 35,
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/veg-dum-biryani.jpg",
    ingredients: [
      { name: "Aged Basmati Rice", amount: 400, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Fresh Malai Paneer Cubes & Mixed Veggies", amount: 450, unit: "g", searchQuery: "Malai Paneer" },
      { name: "Thick Curd, Biryani Spices & Saffron Milk", amount: 1, unit: "cup", searchQuery: "Biryani Masala" },
      { name: "Fried Onions (Birista), Mint & Desi Ghee", amount: 1.5, unit: "cups", searchQuery: "Fried Onions" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Paneer & Veggies in Spiced Curd",
        instruction:
          "Toss paneer cubes, diced carrots, French beans, and green peas with thick curd, ginger-garlic paste, shahi biryani masala, half the birista, chopped mint, and salt; rest 20 minutes.",
        duration: 420,
      },
      {
        stepNumber: 2,
        title: "Parboil Whole-Spiced Basmati Rice",
        instruction:
          "Boil salted water with shahi jeera, cardamom, cloves, and star anise; add soaked basmati rice and cook 5 minutes until 70% cooked, then drain.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Sauté Marinated Base Briefly in Handi",
        instruction:
          "Spread marinated veggies and paneer across a ghee-greased heavy handi and cook uncovered on medium heat for 4 minutes so spices awaken and bottom won't scorch.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Layer Rice, Birista & Saffron Milk",
        instruction:
          "Spread parboiled rice evenly over the vegetable layer, then scatter remaining crispy birista, mint leaves, warm saffron milk, and melted desi ghee on top.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Seal & Slow Dum Cook on Tawa",
        instruction:
          "Seal handi tightly with foil and lid, cook 4 minutes on high then 20 minutes on low heat over a tawa, rest 5 minutes, fluff gently, and serve with cucumber raita.",
        duration: 1440,
      },
    ],
    variants: ["hyderabadi-dum-biryani", "paneer-butter-masala", "kolkata-chicken-biryani"],
  },
  {
    id: "mutton-biryani",
    title: "Royal Hyderabadi Mutton Dum Biryani",
    englishName: "Slow-Cooked Goat Mutton & Saffron Basmati Biryani",
    searchAliases: ["biryani", "mutton", "mutton biryani", "lamb biryani", "goat biryani", "gosht"],
    description:
      "Slow-cooked tender goat mutton marinated with raw papaya, thick curd, fried onions, and saffron, layered beneath fragrant long-grain basmati rice.",
    cuisine: "South Indian / Hyderabadi / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Hard",
    prepTime: "35 mins",
    cookTime: "55 mins",
    prepMinutes: 35,
    cookMinutes: 55,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/mutton-biryani.jpg",
    ingredients: [
      { name: "Tender Goat Mutton (Biryani cut)", amount: 750, unit: "g", searchQuery: "Goat Mutton" },
      { name: "Long-Grain Aged Basmati Rice", amount: 500, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Thick Curd, Birista & Shahi Garam Masala", amount: 1.5, unit: "cups", searchQuery: "Fried Onions" },
      { name: "Raw Papaya Paste & Ginger-Garlic Paste", amount: 3, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
      { name: "Saffron Milk, Mint & Pure Desi Ghee", amount: 0.75, unit: "cup", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Tenderize & Marinate Goat Mutton",
        instruction:
          "Rub bone-in mutton cuts with raw papaya paste, ginger-garlic paste, thick curd, crushed birista, red chili, turmeric, shahi garam masala, lemon juice, and chopped mint; rest 1 hour.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Parboil Basmati Rice to 70% Doneness",
        instruction:
          "Boil soaked aged basmati rice in salted whole-spiced water for 5–6 minutes until grains elongate and break into three when pressed, then drain promptly.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Arrange Mutton & Rice Layers in Handi",
        instruction:
          "Spread the marinated mutton evenly across a heavy-bottomed handi, cover with hot parboiled rice, and drizzle saffron milk, desi ghee, mint, and remaining crispy birista.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Seal Handi & Sear High Before Dum",
        instruction:
          "Seal the pot rim with dough or double foil and tight lid; cook on high flame for 7 minutes until steam builds strongly inside the pot.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Slow Dum Over Tawa & Rest",
        instruction:
          "Slide a heavy tawa beneath the handi, reduce flame to lowest, and slow-dum cook for 35 minutes; rest 10 minutes off heat before breaking the seal and serving with mirchi ka salan.",
        duration: 2100,
      },
    ],
    variants: ["hyderabadi-dum-biryani", "andhra-fry-piece-biryani", "gongura-mamsam-mutton"],
  },
  {
    id: "kerala-malabar-parotta-egg-roast",
    title: "Kerala Malabar Parotta with Nadan Egg Roast",
    englishName: "Flaky Layered Flatbread with Spiced Masala Eggs",
    regionalTitles: {
      kerala: "Malabar Parotta & Nadan Mutta Roast (Layered Bread & Egg Curry)",
      hyderabad: "Kerala Malabar Parotta & Spiced Egg Roast",
      delhi: "Flaky Malabar Paratha with Spiced Egg Bhuna (Nadan Egg Roast)",
      mumbai: "Kerala Layered Parotta with Spiced Egg Roast",
      chennai: "Madurai/Malabar Parotta with Nadan Egg Roast",
      bengaluru: "Kerala Malabar Parotta with Spiced Egg Roast",
    },
    searchAliases: ["parotta", "malabar parotta", "egg roast", "mutta roast", "kerala paratha", "egg curry"],
    description:
      "Multi-layered crisp flaky Malabar parottas served hot with caramelized shallots, ginger-garlic, and coconut-oil Nadan egg roast.",
    cuisine: "South Indian / Kerala / Non-Veg",
    category: "Breads",
    isVeg: false,
    difficulty: "Medium",
    prepMinutes: 30,
    cookMinutes: 30,
    prepTime: "30 mins",
    cookTime: "30 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/kerala-malabar-parotta-egg-roast-wiki.jpg",
    ingredients: [
      { name: "All-Purpose Flour (Maida)", amount: 300, unit: "g", searchQuery: "Maida Flour" },
      { name: "Hard-Boiled Eggs", amount: 4, unit: "pcs", searchQuery: "Eggs" },
      { name: "Thinly Sliced Onions", amount: 3, unit: "medium", searchQuery: "Red Onion" },
      { name: "Ripe Tomatoes (Finely Chopped)", amount: 2, unit: "medium", searchQuery: "Tomatoes" },
      { name: "Cold-Pressed Coconut Oil", amount: 3, unit: "tbsp", searchQuery: "Coconut Oil" },
      { name: "Fresh Curry Leaves & Ginger-Garlic Paste", amount: 2, unit: "tbsp", searchQuery: "Ginger Garlic Paste" },
      { name: "Kashmiri Chili, Coriander & Garam Masala", amount: 2, unit: "tbsp", searchQuery: "Garam Masala" },
      { name: "Desi Ghee & Salt", amount: 2, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead & Rest Supple Parotta Dough",
        instruction:
          "Knead all-purpose flour (maida), salt, 1 tbsp ghee, and warm water into a glossy, ultra-soft dough, coat lightly in oil, and rest covered for 20 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Pleat Coiled Parotta Spirals",
        instruction:
          "Roll dough balls paper-thin with oil, brush lightly with ghee, pleat like a paper fan, coil into tight spirals, and flatten gently into thick discs.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Roast Flaky Parottas on Hot Tawa",
        instruction:
          "Roast each disc on a medium-hot cast-iron tawa with ghee for 2 minutes per side until blistered golden, then clap gently between palms to fluff the layers.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Caramelize Onions for Nadan Egg Roast",
        instruction:
          "Heat coconut oil in a kadhai on medium-low flame and sauté sliced onions with salt and fresh curry leaves for 10 minutes until deep golden brown.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Bhuno Tomatoes, Spices & Coat Boiled Eggs",
        instruction:
          "Cook ginger-garlic paste, chopped tomatoes, Kashmiri chili, coriander, and garam masala until oil separates, score the hard-boiled eggs, and simmer for 4 minutes before serving hot.",
        duration: 240,
      },
    ],
    variants: ["madurai-kothu-parotta", "kerala-appam-veg-stew", "chettinad-chicken-curry"],
  },
  {
    id: "kerala-appam-veg-stew",
    title: "Kerala Appam with Coconut Veg Stew",
    englishName: "Lacy Fermented Rice Hoppers with Creamy Coconut Vegetable Stew",
    regionalTitles: {
      kerala: "Palappam & Ishtu (Kerala Appam with Creamy Veg Stew)",
      delhi: "Kerala Rice Crepes & Mild Coconut Veg Stew (Appam Ishtu)",
      mumbai: "Kerala Lace Appam & Coconut Milk Veg Stew",
      hyderabad: "Kerala Appam with Creamy Coconut Veg Stew",
      chennai: "Kerala Appam with Coconut Paal Veg Stew",
      bengaluru: "Kerala Palappam with Coconut Veg Stew",
    },
    searchAliases: ["appam", "palappam", "veg stew", "ishtu", "kerala breakfast", "coconut stew", "hoppers"],
    description:
      "Delicate bowl-shaped fermented rice crepes with crisp lacy edges paired with aromatic whole-spiced coconut milk vegetable stew.",
    cuisine: "South Indian / Kerala / Vegetarian",
    category: "Breakfast",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/kerala-appam-veg-stew-wiki.jpg",
    ingredients: [
      { name: "Fermented Appam Batter", amount: 3, unit: "cups", searchQuery: "Appam Batter" },
      { name: "Diced Potatoes, Carrots & Green Peas", amount: 300, unit: "g", searchQuery: "Mixed Vegetables" },
      { name: "Thick First-Press Coconut Milk", amount: 150, unit: "ml", searchQuery: "Coconut Milk" },
      { name: "Thin Second-Press Coconut Milk", amount: 250, unit: "ml", searchQuery: "Coconut Milk" },
      { name: "Sliced Onions, Ginger Juliennes & Green Chilies", amount: 1, unit: "cup", searchQuery: "Ginger" },
      { name: "Whole Spices (Cardamom, Cloves, Cinnamon) & Curry Leaves", amount: 1, unit: "tbsp", searchQuery: "Whole Spices" },
      { name: "Coconut Oil & Crushed Black Pepper", amount: 2, unit: "tbsp", searchQuery: "Coconut Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Bloom Whole Spices & Aromatics Gently",
        instruction:
          "Warm coconut oil in a heavy pot on medium-low flame and bloom cardamom, cloves, cinnamon, curry leaves, ginger juliennes, slit green chilies, and sliced onions until soft without browning.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Simmer Vegetables in Thin Coconut Milk",
        instruction:
          "Add diced potatoes, carrots, green peas, and salt, pour in thin second-press coconut milk, cover, and simmer on gentle heat for 10 minutes until fork-tender.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Swirl Thick Coconut Milk & Black Pepper",
        instruction:
          "Reduce flame to lowest setting, stir in thick first-press coconut milk and freshly crushed black pepper, heat gently for 2 minutes without boiling, and turn off heat.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Swirl Batter in Hot Appachatti Pan",
        instruction:
          "Heat a curved appachatti pan on medium-high flame, ladle fermented appam batter into the center, and immediately swirl the pan in a full circle to form thin lacy sides.",
        duration: 60,
      },
      {
        stepNumber: 5,
        title: "Steam Covered Until Lacy & Fluffy",
        instruction:
          "Cover the appachatti with a lid for 90 seconds until the lacy rim turns crisp golden and the soft center cooks spongy white, then lift carefully and serve hot with stew.",
        duration: 90,
      },
    ],
    variants: ["kerala-avial", "karnataka-neer-dosa", "kerala-malabar-parotta-egg-roast"],
  },
  {
    id: "kerala-avial",
    title: "Traditional Kerala Avial (Mixed Veg Coconut Curry)",
    englishName: "Steamed Mixed Vegetables in Coconut-Yogurt Curry",
    regionalTitles: {
      kerala: "Sadhya Style Kerala Avial (Mixed Veg Coconut-Curd Curry)",
      delhi: "Kerala Mixed Veg Coconut & Curd Curry (Sadhya Avial)",
      mumbai: "Kerala Sadhya Avial (Mixed Vegetables in Coconut-Yogurt Gravy)",
      hyderabad: "Kerala Avial (Mixed Vegetable Coconut Curry)",
      chennai: "Traditional Avial (Mixed Veg Coconut-Curd Curry)",
      bengaluru: "Kerala Sadhya Avial (Mixed Veg Coconut Curry)",
    },
    searchAliases: ["avial", "aviyl", "kerala sadhya", "mixed veg curry", "coconut vegetable stew"],
    description:
      "Classic Onam Sadhya mixed vegetable medley of drumstick, yam, raw banana, and carrot folded into coarse coconut-cumin paste and raw coconut oil.",
    cuisine: "South Indian / Kerala / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 20,
    cookMinutes: 20,
    prepTime: "20 mins",
    cookTime: "20 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/kerala-avial-wiki.jpg",
    ingredients: [
      { name: "Baton-Cut Drumstick, Yam, Raw Banana & Carrot", amount: 500, unit: "g", searchQuery: "Drumstick" },
      { name: "Freshly Grated Coconut", amount: 1, unit: "cup", searchQuery: "Fresh Coconut" },
      { name: "Cumin Seeds & Green Chilies", amount: 1, unit: "tbsp", searchQuery: "Cumin Seeds" },
      { name: "Thick Whisked Sour Curd (Yogurt)", amount: 0.5, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "Turmeric Powder & Salt", amount: 0.5, unit: "tsp", searchQuery: "Turmeric Powder" },
      { name: "Raw Cold-Pressed Coconut Oil & Curry Leaves", amount: 2, unit: "tbsp", searchQuery: "Coconut Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Hardy Vegetables First",
        instruction:
          "Place firm drumstick, yam, and carrot batons in a wide clay uruli or pan with turmeric powder, salt, and 1/2 cup water, cover, and simmer on medium flame for 6 minutes.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Cook Tender Raw Banana Until Soft",
        instruction:
          "Add raw banana batons over the semi-cooked veggies, cover again, and steam gently for 5 minutes until every vegetable is tender yet retains clean baton edges.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Pulse Coarse Coconut-Cumin Paste",
        instruction:
          "Grind freshly grated coconut, cumin seeds, green chilies, and a few curry leaves with a splash of water into a coarse, textured paste rather than a smooth puree.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Fold Coconut Paste & Whisked Curd Gently",
        instruction:
          "Spread the coconut paste over hot veggies covered for 2 minutes, turn off the flame, fold in whisked sour curd carefully without breaking drumsticks, and let residual heat warm it.",
        duration: 150,
      },
      {
        stepNumber: 5,
        title: "Finish with Raw Coconut Oil & Curry Leaves",
        instruction:
          "Drizzle aromatic raw cold-pressed coconut oil and scatter torn fresh curry leaves on top, cover for 3 minutes before serving with red matta rice.",
        duration: 180,
      },
    ],
    variants: ["kerala-appam-veg-stew", "bendakaya-pulusu-okra", "karnataka-bisi-bele-bath"],
  },
  {
    id: "kerala-karimeen-pollichathu",
    title: "Kerala Karimeen Pollichathu (Banana-Leaf Fish)",
    englishName: "Spicy Masala-Seared Fish Baked in Banana Leaf",
    regionalTitles: {
      kerala: "Kuttanad Karimeen Pollichathu (Banana-Leaf Pearl Spot Fish)",
      delhi: "Kerala Banana-Leaf Spiced Roasted Fish (Karimeen Pollichathu)",
      mumbai: "Kerala Masala Fish Wrapped in Banana Leaf (Karimeen Pollichathu)",
      hyderabad: "Kerala Karimeen Pollichathu (Banana-Leaf Spiced Fish)",
      chennai: "Kerala Karimeen Pollichathu (Banana-Leaf Masala Fish)",
      bengaluru: "Kerala Karimeen Pollichathu (Banana-Leaf Fish Roast)",
    },
    searchAliases: ["karimeen", "fish", "pollichathu", "banana leaf fish", "kerala fish", "pearl spot"],
    description:
      "Whole pearl spot (or pomfret) marinated in chili-pepper masala, pan-seared, smothered in thick coconut-milk shallot gravy, and char-roasted inside banana leaves.",
    cuisine: "South Indian / Kerala / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Hard",
    prepMinutes: 25,
    cookMinutes: 25,
    prepTime: "25 mins",
    cookTime: "25 mins",
    spiceLevel: "Spicy",
    servings: 2,
    heroImage: "/images/recipes/kerala-karimeen-pollichathu-wiki.jpg",
    ingredients: [
      { name: "Whole Scored Pearl Spot Fish (Karimeen or Pomfret)", amount: 2, unit: "pcs", searchQuery: "Whole Pomfret Fish" },
      { name: "Sliced Shallots & Crushed Ginger-Garlic", amount: 1.5, unit: "cups", searchQuery: "Shallots" },
      { name: "Finely Chopped Tomatoes & Curry Leaves", amount: 2, unit: "medium", searchQuery: "Tomatoes" },
      { name: "Thick Coconut Milk", amount: 0.5, unit: "cup", searchQuery: "Coconut Milk" },
      { name: "Kashmiri Chili, Black Pepper, Turmeric & Lemon Juice", amount: 2.5, unit: "tbsp", searchQuery: "Kashmiri Chili Powder" },
      { name: "Coconut Oil & Wilted Banana Leaves", amount: 3, unit: "tbsp", searchQuery: "Coconut Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate & Shallow-Fry Scored Fish",
        instruction:
          "Rub scored fish with Kashmiri chili, turmeric, black pepper, lemon juice, and salt for 15 minutes, then shallow-fry in coconut oil for 3 minutes per side until half-cooked.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Caramelize Shallots & Masala Gravy Base",
        instruction:
          "In the same pan, sauté sliced shallots, ginger-garlic, and curry leaves until browned, then cook tomatoes and remaining chili-pepper spices until jammy.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Simmer Masala in Thick Coconut Milk",
        instruction:
          "Pour thick coconut milk into the shallot-tomato masala and simmer on low flame for 3 minutes until glossy and thick enough to cling heavily to the fish.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Wrap Fish & Masala in Wilted Banana Leaves",
        instruction:
          "Pass banana leaves briefly over flame until pliable, spread half the masala on a leaf, place fish on top, spoon remaining masala over it, and tie securely into parcels.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Roast Parcels on Covered Cast-Iron Tawa",
        instruction:
          "Drizzle coconut oil onto a hot tawa and sear the banana-leaf parcels covered on medium-low flame for 6 minutes per side until leaves char and smoky aroma fills the kitchen.",
        duration: 720,
      },
    ],
    variants: ["nellore-chepala-pulusu", "goan-fish-curry", "bengali-macher-jhol"],
  },
  {
    id: "madurai-kothu-parotta",
    title: "Madurai Street-Style Minced Kothu Parotta",
    englishName: "Tawa-Chopped Parotta Stir-Fried with Egg & Salna",
    regionalTitles: {
      chennai: "Madurai Egg & Chicken Salna Kothu Parotta",
      delhi: "Madurai Chopped Paratha Stir-Fry with Egg & Curry (Kothu Parotta)",
      mumbai: "Madurai Minced Parotta with Egg & Spiced Gravy (Kothu Parotta)",
      hyderabad: "Madurai Minced Kothu Parotta with Egg & Salna",
      bengaluru: "Madurai Style Minced Kothu Parotta",
      kerala: "Madurai Kothu Parotta with Nadan Salna",
    },
    searchAliases: ["kothu parotta", "kottu", "parotta", "madurai", "street food", "minced paratha"],
    description:
      "Signature Madurai late-night street sensation made by rhythmically chopping flaky parottas on an iron tawa with eggs, fiery salna curry, onions, and curry leaves.",
    cuisine: "South Indian / Tamil Nadu / Non-Veg",
    category: "Street Food",
    isVeg: false,
    difficulty: "Medium",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Spicy",
    servings: 2,
    heroImage: "/images/recipes/madurai-kothu-parotta-wiki.jpg",
    ingredients: [
      { name: "Cooked Flaky Malabar Parottas (Torn)", amount: 4, unit: "pcs", searchQuery: "Malabar Parotta" },
      { name: "Whisked Eggs", amount: 3, unit: "pcs", searchQuery: "Eggs" },
      { name: "Spiced Chicken or Veg Salna Gravy", amount: 0.75, unit: "cup", searchQuery: "Curry Masala" },
      { name: "Finely Chopped Onions & Tomatoes", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Green Chilies, Curry Leaves & Ginger-Garlic", amount: 2, unit: "tbsp", searchQuery: "Curry Leaves" },
      { name: "Black Pepper Powder, Fennel Powder & Cooking Oil", amount: 2.5, unit: "tbsp", searchQuery: "Black Pepper" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Sauté Onions, Curry Leaves & Tomatoes High",
        instruction:
          "Heat cooking oil on a large flat iron tawa on high flame and sear finely chopped onions, ginger-garlic, green chilies, and curry leaves until browned, then cook tomatoes mushy.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Scramble Eggs Directly Into Masala",
        instruction:
          "Push sautéed masala to one side, crack and scramble whisked eggs on the oiled tawa until moist curds form, then toss immediately into the onion-tomato base.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Fold Torn Parottas & Hot Salna Gravy",
        instruction:
          "Scatter shredded parotta pieces across the tawa, ladle hot spiced salna gravy, black pepper powder, and fennel powder over the top so bread absorbs moisture without getting soggy.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Rhythmic Twin-Spatula Kothu Chop",
        instruction:
          "Using two sturdy metal spatulas or tumblers, rhythmically mince and toss the parotta, egg, and masala together for 4 minutes until uniformly shredded and smoky.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Crisp Edges & Serve with Extra Salna",
        instruction:
          "Spread thin on the hot tawa for 60 seconds to toast the bottom edges, garnish with fresh coriander, and serve piping hot alongside warm salna and onion raita.",
        duration: 60,
      },
    ],
    variants: ["kerala-malabar-parotta-egg-roast", "chettinad-chicken-curry", "kolkata-chicken-kathi-roll"],
  },
  {
    id: "ven-pongal",
    title: "Temple-Style Ghee Ven Pongal",
    englishName: "Savory Ghee, Black Pepper & Cashew Rice-Lentil Porridge",
    regionalTitles: {
      chennai: "Temple Ghee Ven Pongal (Milagu Jeera Pongal)",
      hyderabad: "Ghee Katte Pongali / Ven Pongal (Savory Pepper Rice-Dal)",
      bengaluru: "Karnataka Khara Pongal / Ven Pongal (Ghee Pepper Pongal)",
      delhi: "South Indian Ghee Dal-Rice Khichdi (Ven Pongal)",
      mumbai: "Temple Ghee Ven Pongal (Black Pepper & Cashew Dal Khichdi)",
      kolkata: "South Indian Ghee Ven Pongal (Pepper & Cashew Khichdi)",
    },
    searchAliases: ["pongal", "ven pongal", "katte pongali", "khara pongal", "khichdi", "breakfast"],
    description:
      "Velvety South Indian temple breakfast of melt-in-mouth rice and yellow moong dal infused generously with desi ghee, toasted cashews, whole black peppercorns, cumin, and curry leaves.",
    cuisine: "South Indian / Tamil Nadu / Vegetarian",
    category: "Breakfast",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 10,
    cookMinutes: 20,
    prepTime: "10 mins",
    cookTime: "20 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/ven-pongal-wiki.jpg",
    ingredients: [
      { name: "Raw Sona Masoori Rice", amount: 0.75, unit: "cup", searchQuery: "Sona Masoori Rice" },
      { name: "Split Yellow Moong Dal", amount: 0.5, unit: "cup", searchQuery: "Yellow Moong Dal" },
      { name: "Pure Desi Ghee", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Whole Black Peppercorns & Cumin Seeds", amount: 2, unit: "tsp", searchQuery: "Black Peppercorns" },
      { name: "Split Cashews & Finely Grated Ginger", amount: 2, unit: "tbsp", searchQuery: "Cashews" },
      { name: "Fresh Curry Leaves, Hing & Salt", amount: 1, unit: "tbsp", searchQuery: "Curry Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry Roast Moong Dal Until Nutty",
        instruction:
          "Dry-roast yellow moong dal in a pressure cooker on medium-low heat for 3 minutes until fragrant and pale golden, then rinse thoroughly with raw Sona Masoori rice.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Pressure Cook Soft Porridge Base",
        instruction:
          "Add 4.5 cups hot water, 1 tbsp desi ghee, and salt to the rinsed rice and dal, then pressure cook for 4–5 whistles until ultra-creamy and soft.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Mash Gently to Velvety Texture",
        instruction:
          "Once pressure releases naturally, gently mash the hot rice and dal with a ladle, adding a splash of hot water if needed for a flowing, spoonable temple-style consistency.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Sizzle Ghee Cashew-Pepper-Cumin Tempering",
        instruction:
          "Heat remaining 3 tbsp desi ghee in a small tadka pan, toast split cashews golden, then crackle crushed black peppercorns, cumin seeds, grated ginger, hing, and curry leaves.",
        duration: 150,
      },
      {
        stepNumber: 5,
        title: "Fold Sizzling Tempering & Serve Hot",
        instruction:
          "Pour the aromatic ghee tempering directly over the mashed pongal, fold evenly until glossy, and serve steaming hot with Medu Vada and coconut chutney.",
        duration: 60,
      },
    ],
    variants: ["tamil-sambar-vadai", "karnataka-bisi-bele-bath", "south-indian-filter-coffee"],
  },
  {
    id: "tamil-sambar-vadai",
    title: "Crispy Ulundu Sambar Vadai (Soaked Lentil Donuts)",
    englishName: "Savory Lentil Donuts Soaked in Hot Drumstick Sambar",
    regionalTitles: {
      chennai: "Madras Hotel Sambar Vadai (Crispy Vadas Soaked in Sambar)",
      hyderabad: "Sambar Garelu / Sambar Vadai (Lentil Donuts in Hot Sambar)",
      bengaluru: "Hotel Style Sambar Vada (Crispy Lentil Donuts in Sambar)",
      delhi: "Hot Sambar Vada (Crispy Urad Dal Donuts in Lentil Stew)",
      mumbai: "South Indian Hotel Sambar Vada",
      kolkata: "Hot Sambar Vadai (Lentil Donuts in Tamarind Sambar)",
    },
    searchAliases: ["sambar vada", "sambar vadai", "medu vada", "sambar garelu", "hotel vada"],
    description:
      "Pillowy urad dal medu vadas plunged piping hot into fragrant tiffin sambar, topped with finely chopped raw onions, fresh coriander, and crispy boondi.",
    cuisine: "South Indian / Tamil Nadu / Vegetarian",
    category: "Breakfast",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 25,
    prepTime: "25 mins",
    cookTime: "25 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/tamil-sambar-vadai-wiki.jpg",
    ingredients: [
      { name: "Soaked Whole Urad Dal (Skinless)", amount: 1, unit: "cup", searchQuery: "Urad Dal" },
      { name: "Hot Tiffin Toor Dal & Tamarind Sambar", amount: 3, unit: "cups", searchQuery: "Toor Dal" },
      { name: "Chopped Onions, Ginger & Curry Leaves", amount: 0.75, unit: "cup", searchQuery: "Red Onion" },
      { name: "Crushed Black Peppercorns & Rice Flour", amount: 2, unit: "tbsp", searchQuery: "Black Peppercorns" },
      { name: "Fresh Coriander & Crispy Boondi (For Topping)", amount: 3, unit: "tbsp", searchQuery: "Fresh Coriander" },
      { name: "Refined Oil for Deep Frying & Salt", amount: 400, unit: "ml", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grind Ultra-Aerated Urad Dal Batter",
        instruction:
          "Drain soaked urad dal completely and grind with ice-cold water sprinkled tbsp by tbsp until thick, cloud-light, and fluffy so a drop floats immediately in water.",
        duration: 420,
      },
      {
        stepNumber: 2,
        title: "Fold Spices & Crisp-Enhancing Rice Flour",
        instruction:
          "Gently fold chopped onions, ginger, curry leaves, crushed black peppercorns, salt, and rice flour into the whipped batter without knocking out trapped air.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Shape & Deep Fry Golden Crisp Vadas",
        instruction:
          "Shape wet-palm donuts with a clean center hole and slide into medium-hot oil, frying steadily for 5 minutes while flipping until deep golden crisp.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Simmer Aromatic Tiffin Sambar Broth",
        instruction:
          "Bring prepared tiffin sambar of toor dal, shallots, and tamarind to a gentle simmer in a wide shallow pan so vadas soak evenly from all sides.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Soak Warm Vadas & Garnish with Boondi",
        instruction:
          "Rest warm crispy vadas submerged in hot sambar for 8 minutes until juicy inside, ladle into bowls, and scatter fresh chopped onions, coriander, and boondi.",
        duration: 480,
      },
    ],
    variants: ["medu-vada-sambar", "ven-pongal", "idli-sambar-delight"],
  },
  {
    id: "mangalorean-chicken-ghee-roast",
    title: "Kundapura Mangalorean Chicken Ghee Roast",
    englishName: "Tangy Roasted Red-Chili & Desi Ghee Chicken Fry",
    regionalTitles: {
      bengaluru: "Kundapura Chicken Ghee Roast (Byadagi Chili & Ghee Roast)",
      hyderabad: "Mangalorean Chicken Ghee Roast (Fiery Ghee Roast)",
      delhi: "Mangalorean Spicy Desi Ghee Chicken Roast",
      mumbai: "Mangalorean Chicken Ghee Roast with Neer Dosa",
      chennai: "Mangalorean Chicken Ghee Roast",
      kolkata: "Mangalorean Spicy Ghee Chicken Roast",
    },
    searchAliases: ["ghee roast", "chicken ghee roast", "kundapura", "mangalorean", "neer dosa chicken"],
    description:
      "Fiery crimson coastal Karnataka delicacy featuring tender chicken roasted slow in nutty pure desi ghee with stone-ground Byadagi chilies, tamarind, fenugreek, and jaggery.",
    cuisine: "South Indian / Karnataka / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 25,
    prepTime: "25 mins",
    cookTime: "25 mins",
    spiceLevel: "Fiery",
    servings: 3,
    heroImage: "/images/recipes/mangalorean-chicken-ghee-roast-wiki.jpg",
    ingredients: [
      { name: "Bone-In or Boneless Chicken Pieces", amount: 600, unit: "g", searchQuery: "Curry Cut Chicken" },
      { name: "Whole Dried Byadagi Red Chilies", amount: 10, unit: "pcs", searchQuery: "Byadagi Red Chilies" },
      { name: "Pure Desi Ghee", amount: 5, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Coriander, Cumin, Peppercorns & Fenugreek Seeds", amount: 3, unit: "tbsp", searchQuery: "Whole Spices" },
      { name: "Tamarind Pulp, Jaggery & Whisked Curd", amount: 3, unit: "tbsp", searchQuery: "Tamarind Paste" },
      { name: "Garlic Cloves & Fresh Curry Leaves", amount: 2, unit: "tbsp", searchQuery: "Curry Leaves" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Chicken in Curd & Lemon",
        instruction:
          "Coat chicken pieces with whisked curd, turmeric, lemon juice, and salt, and rest for 20 minutes while preparing the signature Kundapura spice paste.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Dry Roast Byadagi Chilies & Whole Spices",
        instruction:
          "Dry-roast dried Byadagi chilies, coriander, cumin, peppercorns, and a pinch of fenugreek seeds on low flame for 3 minutes until crisp and deeply fragrant.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Grind Silky Crimson Masala Paste",
        instruction:
          "Grind cooled roasted spices with garlic cloves, tamarind pulp, and minimal water into a thick, vibrant brick-red ghee roast masala paste.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Sear & Cook Chicken Tender in Ghee",
        instruction:
          "Heat 3 tbsp desi ghee in a wide heavy kadhai, add marinated chicken, and sear covered on medium heat for 10 minutes until tender and juices reduce.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Slow-Roast with Paste, Jaggery & Remaining Ghee",
        instruction:
          "Stir in ground crimson paste, remaining 2 tbsp ghee, jaggery, and crisp curry leaves, roasting open on medium-low heat for 7 minutes until masala glazes dark red.",
        duration: 420,
      },
    ],
    variants: ["karnataka-neer-dosa", "chettinad-chicken-curry", "andhra-fry-piece-biryani"],
  },
  {
    id: "karnataka-neer-dosa",
    title: "Mangalorean Lacy Neer Dosa with Coconut Chutney",
    englishName: "Thin Soft Water-Rice Crepes with Spiced Coconut Chutney",
    regionalTitles: {
      bengaluru: "Mangalorean Neer Dosa with Red Coconut Chutney",
      hyderabad: "Mangalorean Neer Dosa (Thin Soft Rice Crepes)",
      delhi: "Mangalorean Thin Rice Crepes with Coconut Chutney (Neer Dosa)",
      mumbai: "Coastal Neer Dosa (Ghavan) with Spiced Coconut Chutney",
      chennai: "Mangalorean Neer Dosa with Coconut Chutney",
      kolkata: "Mangalorean Thin Rice Crepes (Neer Dosa)",
    },
    searchAliases: ["neer dosa", "ghavan", "mangalorean dosa", "rice crepe", "gluten free dosa"],
    description:
      "Feather-light, zero-fermentation coastal Karnataka rice crepes splashed onto a cast-iron skillet and served folded with red coconut-tamarind chutney.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Dosa",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/karnataka-neer-dosa-wiki.jpg",
    ingredients: [
      { name: "Soaked Raw Sona Masoori Rice (4 Hours)", amount: 1.5, unit: "cups", searchQuery: "Sona Masoori Rice" },
      { name: "Freshly Grated Coconut", amount: 0.75, unit: "cup", searchQuery: "Fresh Coconut" },
      { name: "Roasted Red Chilies, Tamarind & Shallots (For Chutney)", amount: 3, unit: "tbsp", searchQuery: "Fresh Coconut" },
      { name: "Drinking Water (For Thin Buttermilk Batter)", amount: 3, unit: "cups", searchQuery: "Water" },
      { name: "Cooking Oil & Salt", amount: 2, unit: "tbsp", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grind Silky Smooth Rice-Coconut Batter",
        instruction:
          "Blend soaked raw rice and 1/4 cup grated coconut with minimal water until velvet-smooth with zero grit, then whisk in remaining drinking water and salt until watery thin.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Grind Spiced Mangalorean Red Chutney",
        instruction:
          "Blend remaining 1/2 cup fresh coconut with roasted red chilies, tamarind, shallots, and salt into a bright coral coastal chutney.",
        duration: 150,
      },
      {
        stepNumber: 3,
        title: "Grease Smoking Hot Cast-Iron Tawa",
        instruction:
          "Heat a well-seasoned cast-iron tawa on medium-high flame until hot and rub lightly with an oiled onion half so delicate crepes lift cleanly.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Splash Watery Batter in One Lacy Pass",
        instruction:
          "Stir settled rice batter well, pour from the outer edge inward in a circular motion to form a thin lacy web without spreading with a ladle.",
        duration: 30,
      },
      {
        stepNumber: 5,
        title: "Steam Covered 45 Seconds & Fold Soft",
        instruction:
          "Cover immediately for 45 seconds without flipping until edges lift cleanly and top is opaque soft white, fold into neat triangles, and serve with chutney or Ghee Roast.",
        duration: 45,
      },
    ],
    variants: ["mangalorean-chicken-ghee-roast", "kerala-appam-veg-stew", "crispy-rava-dosa"],
  },
  {
    id: "karnataka-maddur-vada",
    title: "Crispy Onion-Semolina Maddur Vada",
    englishName: "Crunchy Savory Onion, Rice Flour & Semolina Fritters",
    regionalTitles: {
      bengaluru: "Classic Maddur Vada (Crispy Onion & Suji Tea-Time Patties)",
      hyderabad: "Karnataka Maddur Vada (Crispy Onion Semolina Fritters)",
      delhi: "Crispy Onion-Suji Maddur Vada (Tea-Time Snack)",
      mumbai: "Karnataka Crispy Maddur Vada (Onion Semolina Patties)",
      chennai: "Maddur Vada (Crispy Onion Semolina Vadai)",
      kolkata: "Karnataka Maddur Vada (Crispy Onion-Suji Patties)",
    },
    searchAliases: ["maddur vada", "onion vada", "karnataka snack", "tea time snack", "crispy vada"],
    description:
      "Iconic Mandya train-journey snack made by binding sliced sweet onions, rice flour, chiroti rava, curry leaves, and hot oil into shatteringly crisp golden discs.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/karnataka-maddur-vada-wiki.jpg",
    ingredients: [
      { name: "Rice Flour & All-Purpose Flour (Maida)", amount: 1.25, unit: "cups", searchQuery: "Rice Flour" },
      { name: "Fine Chiroti Rava (Bombay Semolina)", amount: 0.5, unit: "cup", searchQuery: "Fine Rava" },
      { name: "Thinly Sliced Onions", amount: 2, unit: "medium", searchQuery: "Red Onion" },
      { name: "Chopped Curry Leaves, Coriander & Green Chilies", amount: 0.5, unit: "cup", searchQuery: "Curry Leaves" },
      { name: "Roasted Peanuts (Crushed) & Hing", amount: 3, unit: "tbsp", searchQuery: "Raw Peanuts" },
      { name: "Hot Oil for Dough Moyan & Deep Frying", amount: 400, unit: "ml", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Sweat Sliced Onions with Spices & Herbs",
        instruction:
          "Massage thinly sliced onions with salt, chopped green chilies, curry leaves, fresh coriander, crushed peanuts, and hing for 3 minutes until onions release natural moisture.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Sizzle Hot Oil Moyan Into Flours",
        instruction:
          "Mix rice flour, maida, and chiroti rava into the spiced onions, pour 2 tbsp smoking hot oil over the flours, and crumble carefully with a spoon before touching.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Bind Stiff Non-Sticky Dough",
        instruction:
          "Sprinkle water 1 tbsp at a time just until everything binds into a stiff, crack-free dough that holds shape without feeling wet or pasty.",
        duration: 150,
      },
      {
        stepNumber: 4,
        title: "Pat Thin Flat Discs on Greased Sheet",
        instruction:
          "Divide into lime-sized balls and pat evenly into thin 3-inch flat discs on greased parchment or banana leaf so centers fry through crisp.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Slow-Fry Until Deep Golden & Crunchy",
        instruction:
          "Fry patties in medium-hot oil in small batches for 5 minutes, turning occasionally until sizzling subsides and vadas turn deep golden crisp; serve with filter coffee.",
        duration: 300,
      },
    ],
    variants: ["medu-vada-sambar", "andhra-punugulu", "south-indian-filter-coffee"],
  },
  {
    id: "andhra-pesarattu-upma",
    title: "Andhra Pesarattu with Allam Ginger Chutney",
    englishName: "Crispy Green Moong Dal Crepe with Tangy Ginger Chutney",
    regionalTitles: {
      hyderabad: "Andhra MLA Pesarattu with Upma & Allam Chutney",
      delhi: "Crispy Green Moong Dal Dosa with Ginger Chutney (Pesarattu)",
      mumbai: "Andhra Green Moong Crepe (Pesarattu) & Ginger Chutney",
      bengaluru: "Andhra Pesarattu Dosa with Allam Ginger Chutney",
      chennai: "Andhra Pesarattu (Green Gram Dosa) with Ginger Chutney",
      kolkata: "Andhra Green Moong Dal Crepe (Pesarattu)",
    },
    searchAliases: ["pesarattu", "green moong dosa", "mla pesarattu", "ginger chutney", "andhra breakfast", "protein dosa"],
    description:
      "Protein-packed Andhra whole green moong dal crepe topped with onions, cumin, and green chilies, paired with sweet-spicy Allam ginger chutney.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Dosa",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/andhra-pesarattu-upma-wiki.jpg",
    ingredients: [
      { name: "Soaked Whole Green Moong Dal & Raw Rice", amount: 1.5, unit: "cups", searchQuery: "Whole Green Moong Dal" },
      { name: "Fresh Ginger (For Batter & Allam Chutney)", amount: 50, unit: "g", searchQuery: "Ginger" },
      { name: "Finely Chopped Onions, Green Chilies & Cumin Seeds", amount: 1, unit: "cup", searchQuery: "Red Onion" },
      { name: "Tamarind, Jaggery & Dried Red Chilies (For Chutney)", amount: 3, unit: "tbsp", searchQuery: "Jaggery" },
      { name: "Urad Dal, Chana Dal & Oil for Tempering & Roasting", amount: 3, unit: "tbsp", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare Tangy-Sweet Allam Ginger Chutney",
        instruction:
          "Sauté chopped fresh ginger, urad dal, chana dal, and dried red chilies in oil until golden, then grind smooth with soaked tamarind, jaggery, and salt.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Grind Coarse-Smooth Green Moong Batter",
        instruction:
          "Blend soaked whole green moong dal and 2 tbsp soaked raw rice with a piece of fresh ginger, green chilies, and salt into a smooth pouring batter—no fermentation needed.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Spread Thin Green Crepe on Hot Tawa",
        instruction:
          "Pour a ladle of green moong batter onto a hot seasoned tawa and swirl outward in spiral circles into a crisp medium-thin crepe.",
        duration: 60,
      },
      {
        stepNumber: 4,
        title: "Scatter Onions, Cumin & Drizzle Oil",
        instruction:
          "Sprinkle finely chopped onions, chopped green chilies, and whole cumin seeds over the top, press lightly with a spatula, and drizzle oil around the edges.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Roast Until Crisp & Fold Over Upma",
        instruction:
          "Cook on medium heat for 2 minutes until crisp golden brown underneath, fold neatly (optionally over warm rava upma for MLA style), and serve with Allam chutney.",
        duration: 120,
      },
    ],
    variants: ["classic-rava-upma", "classic-masala-dosa", "andhra-punugulu"],
  },
  {
    id: "andhra-punugulu",
    title: "Crispy Vijayawada Punugulu with Peanut Chutney",
    englishName: "Deep-Fried Spiced Rice-Lentil Fritter Puffs",
    regionalTitles: {
      hyderabad: "Vijayawada Street-Style Punugulu with Ginger-Peanut Chutney",
      delhi: "Andhra Crispy Dosa-Batter Fritters (Vijayawada Punugulu)",
      mumbai: "Andhra Crispy Rice-Lentil Puffs (Punugulu)",
      bengaluru: "Vijayawada Punugulu with Roasted Peanut Chutney",
      chennai: "Andhra Punugulu (Crispy Bonda Puffs)",
      kolkata: "Andhra Crispy Batter Fritters (Punugulu)",
    },
    searchAliases: ["punugulu", "punukulu", "bonda", "vijayawada street food", "evening snack", "peanut chutney"],
    description:
      "Bite-sized, shatteringly crisp golden puffs of fermented dosa/idli batter studded with cumin, chopped onions, and curry leaves—served with silky roasted peanut chutney.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 10,
    cookMinutes: 15,
    prepTime: "10 mins",
    cookTime: "15 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/andhra-punugulu-wiki.jpg",
    ingredients: [
      { name: "Thick Fermented Dosa/Idli Batter", amount: 2.5, unit: "cups", searchQuery: "Idli Dosa Batter" },
      { name: "Rice Flour (For Extra Crispness)", amount: 3, unit: "tbsp", searchQuery: "Rice Flour" },
      { name: "Finely Chopped Onions, Green Chilies & Cumin Seeds", amount: 0.75, unit: "cup", searchQuery: "Red Onion" },
      { name: "Roasted Peanuts, Garlic & Red Chilies (For Chutney)", amount: 0.75, unit: "cup", searchQuery: "Raw Peanuts" },
      { name: "Curry Leaves & Oil for Deep Frying", amount: 400, unit: "ml", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grind Silky Roasted Peanut Chutney",
        instruction:
          "Blend roasted peanuts with sautéed dried red chilies, garlic cloves, tamarind pinch, and salt into a creamy chutney, then temper with mustard seeds and curry leaves.",
        duration: 210,
      },
      {
        stepNumber: 2,
        title: "Whip Thick Crisp Punugulu Batter",
        instruction:
          "Mix thick fermented idli/dosa batter with rice flour, finely chopped onions, green chilies, cumin seeds, torn curry leaves, and salt so batter holds round shape off your fingers.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Drop Marble-Sized Portions in Hot Oil",
        instruction:
          "Heat frying oil to medium-hot and carefully pinch small marble-sized drops of batter around the pot without crowding.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Fry Rolling Gently Until Deep Golden",
        instruction:
          "Stir gently in circles on medium heat for 4–5 minutes so punugulu puff evenly and turn crisp golden brown all over while staying fluffy inside.",
        duration: 270,
      },
      {
        stepNumber: 5,
        title: "Drain & Serve Piping Hot",
        instruction:
          "Drain on paper towels, dust lightly with optional karam podi, and serve immediately with Vijayawada peanut chutney.",
        duration: 60,
      },
    ],
    variants: ["andhra-pesarattu-upma", "karnataka-maddur-vada", "mumbai-vada-pav"],
  },
  {
    id: "andhra-ulavacharu-biryani",
    title: "Guntur Ulavacharu Chicken Biryani",
    englishName: "Earthy Horse-Gram Broth Spiced Chicken Dum Biryani",
    regionalTitles: {
      hyderabad: "Guntur Ulavacharu Chicken Biryani (Horse-Gram Biryani)",
      delhi: "Andhra Horse-Gram Curry Spiced Chicken Biryani (Ulavacharu)",
      mumbai: "Andhra Ulavacharu Chicken Biryani (Earthy Horse-Gram Biryani)",
      bengaluru: "Andhra Horse-Gram Ulavacharu Chicken Biryani",
      chennai: "Guntur Ulavacharu Chicken Biryani (Horse-Gram Biryani)",
      kolkata: "Andhra Ulavacharu Chicken Biryani (Horse-Gram Biryani)",
    },
    searchAliases: ["ulavacharu", "ulava charu", "horse gram", "biryani", "andhra biryani", "chicken biryani"],
    description:
      "Rich Guntur specialty where slow-reduced velvety horse-gram broth (Ulavacharu) is folded into seared spiced chicken and layered with saffron basmati rice.",
    cuisine: "South Indian / Andhra / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Hard",
    prepMinutes: 30,
    cookMinutes: 45,
    prepTime: "30 mins",
    cookTime: "45 mins",
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/andhra-ulavacharu-biryani-wiki.jpg",
    ingredients: [
      { name: "Bone-In Chicken (Marinated)", amount: 600, unit: "g", searchQuery: "Curry Cut Chicken" },
      { name: "Aged Basmati Rice (Soaked 30 Mins)", amount: 450, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Reduced Horse-Gram Broth (Ulavacharu Concentrate)", amount: 0.75, unit: "cup", searchQuery: "Horse Gram Kollu" },
      { name: "Crisp Fried Onions (Birista) & Mint-Coriander", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Guntur Chili Powder, Garam Masala & Ginger-Garlic Paste", amount: 3, unit: "tbsp", searchQuery: "Guntur Chili Powder" },
      { name: "Desi Ghee, Fresh Cream & Whole Spices", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer & Concentrate Ulavacharu Broth",
        instruction:
          "Simmer prepared horse-gram ulavacharu broth with fresh cream and a pinch of Guntur chili powder for 5 minutes until velvety, dark mahogany, and glossy.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Sear Chicken in Ghee & Fold Ulavacharu",
        instruction:
          "Sauté marinated chicken with ginger-garlic paste and garam masala in desi ghee for 8 minutes, then fold in two-thirds of the reduced ulavacharu until richly coated.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Parboil Whole-Spiced Basmati Rice",
        instruction:
          "Boil soaked basmati rice with bay leaf, shahi jeera, cardamom, cloves, and salt for 5 minutes until 70% cooked with separate al-dente grains, then drain cleanly.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Layer Rice, Birista & Remaining Ulavacharu",
        instruction:
          "Spread the rich ulavacharu chicken at the bottom of a heavy handi, layer parboiled rice on top, and drizzle remaining ulavacharu, melted ghee, crisp birista, and mint-coriander.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Slow Dum Steam & Rest Before Fluffing",
        instruction:
          "Seal tightly with a lid, cook over a heavy tawa on low flame for 18 minutes, rest 10 minutes unopened, and fluff gently from the edge to serve with cooling raita.",
        duration: 1080,
      },
    ],
    variants: ["hyderabadi-dum-biryani", "andhra-fry-piece-biryani", "kolkata-chicken-biryani"],
  },
];
