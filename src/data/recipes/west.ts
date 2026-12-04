import type { Recipe } from "./types";

export const WEST_RECIPES: Recipe[] = [
  {
    id: "mumbai-pav-bhaji",
    title: "Authentic Mumbai Street-Style Pav Bhaji",
    englishName: "Spiced Buttered Vegetable Mash & Toasted Buns",
    searchAliases: ["pav bhaji", "pao bhaji", "mumbai street food", "bhaji", "snack"],
    description:
      "Rich, buttery, spicy mashed vegetable bhaji cooked on an iron tawa with Mumbai pav bhaji masala and served with butter-toasted ladi pav, chopped onions, and lemon.",
    cuisine: "Maharashtrian / Mumbai Street Food / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "25 mins",
    prepMinutes: 15,
    cookMinutes: 25,
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/pav-bhaji-ai.jpg",
    ingredients: [
      { name: "Boiled Potatoes, Cauliflower & Green Peas", amount: 500, unit: "g", searchQuery: "Mixed Vegetables" },
      { name: "Finely Chopped Tomatoes & Capsicum", amount: 2, unit: "cups", searchQuery: "Red Tomatoes" },
      { name: "Mumbai Pav Bhaji Masala & Kashmiri Chili", amount: 3, unit: "tbsp", searchQuery: "Pav Bhaji Masala" },
      { name: "Amul Butter", amount: 100, unit: "g", searchQuery: "Amul Butter" },
      { name: "Fresh Ladi Pav", amount: 8, unit: "pcs", searchQuery: "Ladi Pav" },
      { name: "Finely Chopped Red Onions & Lemon", amount: 1, unit: "cup", searchQuery: "Red Onion" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Boil & Mash Mixed Veggies",
        instruction:
          "Pressure cook diced potatoes, cauliflower florets, carrots, and green peas with turmeric and salt for 3 whistles until soft, then mash thoroughly with a potato masher.",
        duration: 480,
      },
      {
        stepNumber: 2,
        title: "Sauté Onions & Capsicum in Butter",
        instruction:
          "Melt 3 tbsp Amul butter in a wide tawa or kadai on medium heat, sauté half of the finely chopped onions and diced capsicum for 4 minutes until translucent, then stir in ginger-garlic paste.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Cook Tomatoes with Pav Bhaji Masala",
        instruction:
          "Add chopped tomatoes with salt, Kashmiri red chili powder, and Mumbai pav bhaji masala; cook on medium-high flame for 6 minutes, mashing until tomatoes break down and butter separates.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Simmer & Mash Bhaji Together",
        instruction:
          "Fold in the boiled mashed veggies and 1 cup hot water, mashing continuously on medium-low heat for 8 minutes until velvety smooth and glossy with butter floating on top.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Toast Buttered Ladi Pav",
        instruction:
          "Slit ladi pav horizontally without detaching, melt butter with a pinch of pav bhaji masala and coriander on a hot tawa, and press-toast both sides until crisp golden.",
        duration: 180,
      },
      {
        stepNumber: 6,
        title: "Serve with Butter, Onions & Lemon",
        instruction:
          "Ladle steaming bhaji into plates topped with an extra cube of Amul butter alongside toasted pav, remaining chopped raw onions, and fresh lemon wedges.",
        duration: 0,
      },
    ],
    variants: ["mumbai-vada-pav", "mumbai-pani-puri", "bombay-masala-sandwich"],
  },
  {
    id: "mumbai-vada-pav",
    title: "Iconic Mumbai Vada Pav (Batata Vada)",
    englishName: "Crispy Spiced Potato Fritter Burger",
    regionalTitles: {
      mumbai: "Mumbai Vada Pav with Lasun Thecha (Batata Vada Bun)",
      delhi: "Mumbai Aloo Bonda Bun (Vada Pav)",
      hyderabad: "Mumbai Aloo Bonda Burger (Vada Pav)",
      bengaluru: "Mumbai Batata Vada Bun (Vada Pav)",
      chennai: "Mumbai Aloo Bonda Bun (Vada Pav)",
      kolkata: "Mumbai Aloor Chop Burger (Vada Pav)",
    },
    searchAliases: ["vada pav", "wada pao", "batata vada", "potato burger", "street food"],
    description:
      "Mumbai's beloved street burger: spiced mustard-curry leaf mashed potato fritter dipped in airy gram flour batter, tucked into buttered ladi pav with fiery dry garlic thecha.",
    cuisine: "Maharashtrian / Mumbai Street Food / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "20 mins",
    prepMinutes: 15,
    cookMinutes: 20,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/mumbai-vada-pav-wiki.jpg",
    ingredients: [
      { name: "Boiled Potatoes (mashed)", amount: 4, unit: "pcs", searchQuery: "Potatoes" },
      { name: "Crushed Garlic, Ginger, Green Chilies & Curry Leaves", amount: 3, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Besan (Gram Flour) & Turmeric", amount: 1.5, unit: "cups", searchQuery: "Besan Gram Flour" },
      { name: "Fresh Bakery Ladi Pav & Fried Green Chilies", amount: 8, unit: "pcs", searchQuery: "Ladi Pav" },
      { name: "Dry Red Garlic Chutney (Lasun Thecha)", amount: 4, unit: "tbsp", searchQuery: "Garlic Chutney" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Temper Spiced Potato Filling",
        instruction:
          "Heat 1.5 tbsp oil in a pan on medium flame, splutter mustard seeds, asafoetida, and curry leaves, sauté crushed garlic-ginger-green chili paste for 1 minute, then fold in turmeric and mashed boiled potatoes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Cool & Shape Potato Patties",
        instruction:
          "Mix fresh chopped coriander and lemon juice into the spiced potato mixture, let cool slightly, and shape into 8 slightly flattened round balls.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Whisk Light Besan Batter",
        instruction:
          "Whisk besan with turmeric, salt, a pinch of baking soda, and water gradually to make a lump-free coating batter that drapes smoothly over a spoon.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Deep Fry Golden Batata Vadas",
        instruction:
          "Dip each potato patty in besan batter, slide gently into medium-hot oil, and deep fry for 3–4 minutes until crisp golden; flash-fry slit salted green chilies alongside.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Assemble Vada Pav with Lasun Thecha",
        instruction:
          "Slit ladi pav, smear generous dry red garlic thecha inside, tuck a hot batata vada in the center, and serve immediately with fried green chilies.",
        duration: 0,
      },
    ],
    variants: ["mumbai-pav-bhaji", "mumbai-pani-puri", "punjabi-samosa"],
  },
  {
    id: "maharashtrian-kanda-poha",
    title: "Authentic Maharashtrian Kanda Poha",
    englishName: "Savory Onion & Peanut Flattened Rice",
    regionalTitles: {
      mumbai: "Maharashtrian Kanda Poha (Onion Flattened Rice)",
      delhi: "Kanda Poha (Savory Onion & Peanut Flattened Rice)",
      hyderabad: "Atukula Upma / Kanda Poha (Onion Flattened Rice)",
      bengaluru: "Avalakki Bath / Kanda Poha (Onion Flattened Rice)",
      chennai: "Aval Upma / Kanda Poha (Onion Flattened Rice)",
      kolkata: "Chirer Polao / Kanda Poha (Onion Flattened Rice)",
    },
    searchAliases: ["poha", "kanda poha", "flattened rice", "atukulu", "avalakki", "aval", "chira", "breakfast"],
    description:
      "Light, fluffy flattened rice tempered with mustard seeds, crunchy roasted peanuts, sweet caramelized onions, green chilies, turmeric, fresh coconut, and nylon sev.",
    cuisine: "Maharashtrian / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "12 mins",
    prepMinutes: 10,
    cookMinutes: 12,
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/maharashtrian-kanda-poha-wiki.jpg",
    ingredients: [
      { name: "Thick Poha (Flattened Rice)", amount: 2.5, unit: "cups", searchQuery: "Thick Poha" },
      { name: "Finely Chopped Red Onions (Kanda)", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
      { name: "Raw Peanuts (Shengdana)", amount: 0.33, unit: "cup", searchQuery: "Raw Peanuts" },
      { name: "Mustard Seeds, Slit Green Chilies & Curry Leaves", amount: 2, unit: "tbsp", searchQuery: "Curry Leaves" },
      { name: "Crunchy Nylon Sev, Fresh Coconut & Lemon", amount: 0.5, unit: "cup", searchQuery: "Nylon Sev" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rinse & Soften Thick Poha",
        instruction:
          "Place thick poha in a colander, rinse under running water for 10 seconds, toss gently with turmeric, salt, and a pinch of sugar, and leave to soften for 8 minutes without clumping.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Crisp Peanuts & Temper Aromatics",
        instruction:
          "Heat 2 tbsp oil in a kadai on medium heat, fry raw peanuts until golden and crunchy, then add mustard seeds, cumin, curry leaves, and slit green chilies until crackling.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Sauté Onions Until Translucent",
        instruction:
          "Add finely chopped red onions with a pinch of salt and sauté on medium flame for 4 minutes until soft, glossy, and pale golden at the edges.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Fold Poha & Steam Covered",
        instruction:
          "Gently fluff the soaked poha into the kadai, toss evenly until bright yellow, sprinkle 1 tbsp water, cover with a tight lid, and steam on lowest flame for 2 minutes.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Finish with Lemon, Coconut & Sev",
        instruction:
          "Turn off heat, squeeze fresh lemon juice over the poha, top with grated fresh coconut, chopped coriander, and crunchy nylon sev, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["classic-rava-upma", "mumbai-vada-pav", "kadak-masala-chai"],
  },
  {
    id: "mumbai-pani-puri",
    title: "Mumbai Chowpatty Pani Puri (Golgappa)",
    englishName: "Crispy Hollow Puris with Spiced Mint Water",
    regionalTitles: {
      mumbai: "Mumbai Chowpatty Pani Puri (Crispy Mint-Tamarind Puris)",
      delhi: "Delhi Street-Style Golgappe / Pani Puri (Mint-Tamarind Water Puris)",
      kolkata: "Puchka Style Pani Puri (Spicy Mint-Tamarind Puris)",
      hyderabad: "Street-Style Pani Puri / Gup Chup (Mint Water Puris)",
      bengaluru: "Street-Style Pani Puri (Crispy Mint Water Puris)",
      chennai: "Street-Style Pani Puri (Crispy Mint Water Puris)",
    },
    searchAliases: ["pani puri", "golgappa", "golgappe", "puchka", "phuchka", "gup chup", "chaat"],
    description:
      "Crisp hollow puris stuffed with spiced potatoes, black chickpeas, and sweet tamarind-date chutney, dunked in icy chilled mint-coriander teekha pani.",
    cuisine: "Maharashtrian / Street Food / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "20 mins",
    cookTime: "10 mins",
    prepMinutes: 20,
    cookMinutes: 10,
    spiceLevel: "Spicy",
    servings: 4,
    heroImage: "/images/recipes/mumbai-pani-puri-wiki.jpg",
    ingredients: [
      { name: "Crispy Golgappa / Pani Puris", amount: 30, unit: "pcs", searchQuery: "Pani Puri Pack" },
      { name: "Fresh Mint, Coriander & Green Chilies", amount: 2, unit: "cups", searchQuery: "Fresh Mint Leaves" },
      { name: "Sweet Tamarind-Date Chutney & Boondi", amount: 0.75, unit: "cup", searchQuery: "Tamarind Chutney" },
      { name: "Boiled Potatoes, Black Chickpeas & Chaat Masala", amount: 2, unit: "cups", searchQuery: "Potatoes" },
      { name: "Black Salt, Roasted Cumin & Chilled Water", amount: 4, unit: "cups", searchQuery: "Black Salt" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grind Spicy Mint-Coriander Paste",
        instruction:
          "Blend fresh mint leaves, coriander, green chilies, and a small piece of ginger with 1/4 cup cold water into a smooth vibrant green chutney paste.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Season & Chill Teekha Pani",
        instruction:
          "Whisk the green paste into 4 cups chilled water with black salt, roasted cumin powder, chaat masala, and lemon juice; refrigerate for 15 minutes until icy cold.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Simmer Sweet Tamarind Chutney",
        instruction:
          "Warm tamarind-date pulp with jaggery, roasted cumin, and red chili powder for 5 minutes until glossy and tangy-sweet, then let cool.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Mix Spiced Potato-Chana Stuffing",
        instruction:
          "Coarsely mash boiled potatoes with boiled black chickpeas, chaat masala, roasted cumin, chopped onions, and fresh coriander leaves.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Crack, Stuff & Dunk in Icy Pani",
        instruction:
          "Tap open the center of each crisp puri, fill with potato-chana masala and sweet tamarind chutney, float salted boondi in the chilled mint pani, and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["mumbai-pav-bhaji", "mumbai-vada-pav", "punjabi-samosa"],
  },
  {
    id: "bombay-masala-sandwich",
    title: "Mumbai Street Style Toast Masala Sandwich",
    description:
      "Triple-layered grilled buttered sandwich loaded with spiced aloo masala, fresh coriander-mint green chutney, crunchy cucumber, tomato, beetroot, and melted cheese.",
    cuisine: "Maharashtrian / Mumbai Street Food / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "10 mins",
    prepMinutes: 15,
    cookMinutes: 10,
    spiceLevel: "Medium",
    servings: 2,
    heroImage: "/images/recipes/sandwich.jpg",
    ingredients: [
      { name: "Jumbo Sandwich Bread Slices", amount: 6, unit: "slices", searchQuery: "Bread" },
      { name: "Spiced Mashed Potato Aloo Filling", amount: 1, unit: "cup", searchQuery: "Potatoes" },
      { name: "Mumbai Mint-Coriander Green Chutney", amount: 4, unit: "tbsp", searchQuery: "Fresh Mint Leaves" },
      { name: "Sliced Cucumber, Tomato, Onion & Boiled Beetroot", amount: 1.5, unit: "cups", searchQuery: "Cucumber" },
      { name: "Amul Butter, Grated Cheese & Sandwich Masala", amount: 3, unit: "tbsp", searchQuery: "Amul Butter" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Temper Quick Aloo Masala",
        instruction:
          "Sauté mustard seeds, curry leaves, turmeric, and green chili in 1 tsp oil for 1 minute, fold in mashed potatoes and coriander, and let cool.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Butter & Chutney Bread Slices",
        instruction:
          "Butter all bread slices generously on the inner faces (to act as a moisture barrier) and spread vibrant mint-coriander green chutney evenly over them.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Layer Masala & Crisp Veggies",
        instruction:
          "Spread spiced aloo masala on the bottom slice, add the middle bread slice, then stack cucumber, tomato, onion, and beetroot rounds dusted with sandwich masala and grated cheese.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Grill Buttered Outside Until Crisp",
        instruction:
          "Brush Amul butter on the outer surfaces and grill in a preheated sandwich toaster or cast-iron press on medium heat for 4 minutes until deeply golden and crisp.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Slice & Serve with Green Chutney",
        instruction:
          "Cut diagonally into quarters, top with a light sprinkle of nylon sev or extra grated cheese if desired, and serve hot with green chutney and ketchup.",
        duration: 0,
      },
    ],
    variants: ["mumbai-pav-bhaji", "crispy-veggie-burger", "mumbai-vada-pav"],
  },
  {
    id: "gujarati-khaman-dhokla",
    title: "Soft Spongy Gujarati Khaman Dhokla",
    englishName: "Steamed Savory Chickpea-Flour Sponge Cake",
    regionalTitles: {
      gujarat: "Surti Nylon Khaman Dhokla (Steamed Besan Sponge)",
      mumbai: "Gujarati Khaman Dhokla with Mustard Tadka",
      delhi: "Spongy Besan Khaman Dhokla (Steamed Chickpea Snack)",
      hyderabad: "Gujarati Spongy Khaman Dhokla (Savory Steamed Cake)",
      bengaluru: "Gujarati Steamed Khaman Dhokla",
      kolkata: "Soft Spongy Besan Khaman Dhokla",
    },
    searchAliases: ["dhokla", "khaman", "khaman dhokla", "gujarati snack", "steamed besan", "breakfast"],
    description:
      "Pillow-soft, airy steamed chickpea-flour (besan) sponge soaked in sweet-tangy mustard, green chili, curry-leaf, and grated-coconut tempering.",
    cuisine: "West Indian / Gujarati / Vegetarian",
    category: "Breakfast",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 20,
    prepTime: "15 mins",
    cookTime: "20 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/gujarati-khaman-dhokla-wiki.jpg",
    ingredients: [
      { name: "Fine Chickpea Flour (Besan, Sifted)", amount: 1.5, unit: "cups", searchQuery: "Besan Chickpea Flour" },
      { name: "Ginger-Green Chili Paste & Lemon Juice", amount: 2, unit: "tbsp", searchQuery: "Lemon" },
      { name: "Eno Fruit Salt & Turmeric Pinch", amount: 1.5, unit: "tsp", searchQuery: "Eno Fruit Salt" },
      { name: "Mustard Seeds, Slit Green Chilies & Curry Leaves", amount: 2, unit: "tbsp", searchQuery: "Mustard Seeds" },
      { name: "Sugar, Fresh Coriander & Grated Fresh Coconut", amount: 3, unit: "tbsp", searchQuery: "Fresh Coconut" },
      { name: "Cooking Oil & Salt", amount: 2, unit: "tbsp", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Whisk Lump-Free Smooth Besan Batter",
        instruction:
          "Whisk sifted besan with water, lemon juice, ginger-green chili paste, 1 tbsp oil, turmeric pinch, 1 tsp sugar, and salt for 3 minutes until silky, then rest 10 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Fold Eno Fruit Salt Until Triple Frothy",
        instruction:
          "Grease a deep steamer thali and boil steamer water first, then briskly fold Eno fruit salt into the batter for 20 seconds until airy, pale, and tripled in volume.",
        duration: 60,
      },
      {
        stepNumber: 3,
        title: "Steam Covered on High Flame",
        instruction:
          "Pour aerated batter immediately into the greased tin and steam covered on brisk medium-high heat for 15 minutes until an inserted toothpick comes out clean.",
        duration: 900,
      },
      {
        stepNumber: 4,
        title: "Sizzle Sweet-Tangy Mustard Tadka Syrup",
        instruction:
          "Heat remaining oil, crackle mustard seeds, slit green chilies, and curry leaves, then pour in 1/2 cup water and remaining sugar and simmer 1 minute to dissolve.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Square-Cut, Soak & Garnish with Coconut",
        instruction:
          "Cool khaman slightly, cut into even squares, spoon warm tempering syrup evenly over every piece so it stays juicy, and garnish with coriander and fresh coconut.",
        duration: 120,
      },
    ],
    variants: ["gujarati-khandvi", "gujarati-fafda-jalebi", "maharashtrian-kanda-poha"],
  },
  {
    id: "gujarati-undhiyu",
    title: "Traditional Surti Undhiyu (Winter Vegetable Medley)",
    englishName: "Slow-Cooked Mixed Winter Vegetables & Methi Muthia Curry",
    regionalTitles: {
      gujarat: "Surti Lilva-Muthiya Undhiyu (Spiced Winter Veg Medley)",
      mumbai: "Surti Undhiyu with Methi Muthia (Winter Veg Stew)",
      delhi: "Gujarati Spiced Winter Mixed Vegetables & Muthia (Undhiyu)",
      hyderabad: "Gujarati Surti Undhiyu (Winter Vegetable Curry)",
      bengaluru: "Traditional Surti Undhiyu (Spiced Veg Medley)",
      kolkata: "Gujarati Undhiyu (Winter Vegetables & Dumplings)",
    },
    searchAliases: ["undhiyu", "surti undhiyu", "muthia", "winter curry", "gujarati", "mixed veg"],
    description:
      "Celebrated winter feast of purple yam, baby brinjals, surti papdi, green garlic, and crispy fenugreek muthia dumplings simmered in coconut-cilantro masala.",
    cuisine: "West Indian / Gujarati / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 35,
    cookMinutes: 35,
    prepTime: "35 mins",
    cookTime: "35 mins",
    spiceLevel: "Medium",
    servings: 5,
    heroImage: "/images/recipes/gujarati-undhiyu-wiki.jpg",
    ingredients: [
      { name: "Surti Papdi Beans, Baby Brinjals & Purple Yam (Ratalu)", amount: 500, unit: "g", searchQuery: "Baby Brinjal" },
      { name: "Baby Potatoes & Raw Banana Cubes", amount: 250, unit: "g", searchQuery: "Baby Potatoes" },
      { name: "Fresh Fenugreek Leaves (Methi) & Besan (For Muthia)", amount: 1.5, unit: "cups", searchQuery: "Fresh Methi" },
      { name: "Fresh Grated Coconut, Cilantro & Sesame Seeds", amount: 1, unit: "cup", searchQuery: "Fresh Coconut" },
      { name: "Green Garlic, Ginger-Chili & Ajwain (Carom Seeds)", amount: 3, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Cooking Oil, Coriander-Cumin Powder & Sugar", amount: 4, unit: "tbsp", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Shape & Fry Crisp Methi Muthias",
        instruction:
          "Knead chopped fresh methi, besan, wheat flour pinch, turmeric, sugar, and oil into ovals, then fry golden crisp on medium heat and drain.",
        duration: 420,
      },
      {
        stepNumber: 2,
        title: "Blend Green Coconut-Cilantro Stuffing Masala",
        instruction:
          "Pulse fresh grated coconut, chopped cilantro, green garlic, ginger-chili, sesame seeds, coriander-cumin powder, and sugar into a vibrant coarse stuffing.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Stuff Slit Brinjals, Potatoes & Yam",
        instruction:
          "Slit baby brinjals, baby potatoes, and raw banana in crosses and pack generously with the coconut-cilantro masala, reserving the remaining masala.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Layer & Slow-Steam Vegetables in Oil",
        instruction:
          "Heat oil with ajwain and baking-soda-tossed surti papdi beans at the bottom of a wide heavy pot, arrange yam and stuffed veggies over them, and cook covered on low heat for 18 minutes.",
        duration: 1080,
      },
      {
        stepNumber: 5,
        title: "Fold Fried Methi Muthias & Rest Covered",
        instruction:
          "Tuck crispy methi muthias gently on top with remaining masala, cover on lowest flame for 6 minutes until oil shines on top, and serve with warm puris.",
        duration: 360,
      },
    ],
    variants: ["gujarati-methi-thepla", "gutti-vankaya-kura", "gujarati-khaman-dhokla"],
  },
  {
    id: "gujarati-methi-thepla",
    title: "Methi Thepla with Sweet Mango Chundo",
    englishName: "Spiced Fenugreek Flatbreads with Sweet-Tangy Pickle",
    regionalTitles: {
      gujarat: "Kathiyawadi Methi Thepla & Gol-Keri Chundo",
      mumbai: "Gujarati Methi Thepla with Sweet Chundo",
      delhi: "Spiced Fenugreek Paratha (Gujarati Methi Thepla & Chundo)",
      hyderabad: "Gujarati Methi Thepla with Sweet Mango Pickle",
      bengaluru: "Gujarati Spiced Fenugreek Flatbread (Methi Thepla)",
      kolkata: "Gujarati Methi Thepla with Mango Chundo",
    },
    searchAliases: ["thepla", "methi thepla", "chundo", "gujarati bread", "flatbread", "travel food"],
    description:
      "Soft, aromatic travel-friendly whole-wheat flatbreads kneaded with fresh fenugreek leaves, yogurt, sesame seeds, and spices, served with sweet-tangy mango chundo.",
    cuisine: "West Indian / Gujarati / Vegetarian",
    category: "Breads",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/gujarati-methi-thepla-wiki.jpg",
    ingredients: [
      { name: "Whole-Wheat Flour (Atta) & Besan", amount: 2, unit: "cups", searchQuery: "Whole Wheat Atta" },
      { name: "Finely Chopped Fresh Fenugreek Leaves (Methi)", amount: 1.5, unit: "cups", searchQuery: "Fresh Methi" },
      { name: "Fresh Yogurt (Curd)", amount: 0.35, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "White Sesame Seeds, Ajwain & Turmeric-Chili Spices", amount: 2, unit: "tbsp", searchQuery: "Sesame Seeds" },
      { name: "Ginger-Green Chili Paste & Cooking Oil", amount: 3, unit: "tbsp", searchQuery: "Cooking Oil" },
      { name: "Sweet Gujarati Mango Chundo (For Serving)", amount: 0.5, unit: "cup", searchQuery: "Mango Chundo" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rub Flour with Spices, Methi & Oil",
        instruction:
          "Toss washed, finely chopped fresh methi leaves with whole-wheat flour, 2 tbsp besan, sesame seeds, ajwain, turmeric, red chili, ginger-chili paste, salt, and 2 tbsp oil.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Knead Soft Dough Using Fresh Curd",
        instruction:
          "Bind the spiced flour with fresh yogurt first, then splash minimal water to knead a smooth, pliable dough that stays soft for days; rest covered 10 minutes.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Roll Thin Even 7-Inch Discs",
        instruction:
          "Divide dough into equal lemon-sized balls, dust lightly with dry atta, and roll evenly into thin, flexible 7-inch circles.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Roast Quickly on Medium-High Tawa",
        instruction:
          "Place onto a hot tawa for 30 seconds until small bubbles appear, flip, smear lightly with oil, flip once more, and press gently until golden-brown spots appear.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Stack Warm & Serve with Mango Chundo",
        instruction:
          "Transfer cooked theplas into a lined casserole so steam keeps them soft and pliable, and serve folded alongside sweet-spicy mango chundo and masala chai.",
        duration: 60,
      },
    ],
    variants: ["gujarati-undhiyu", "dhaba-aloo-paratha", "gujarati-khandvi"],
  },
  {
    id: "gujarati-khandvi",
    title: "Silky Gujarati Khandvi (Spiced Gram-Flour Pinwheels)",
    englishName: "Velvety Tempered Chickpea-Flour Rolls",
    regionalTitles: {
      gujarat: "Authentic Patudi / Gujarati Khandvi (Gram-Flour Pinwheels)",
      mumbai: "Silky Gujarati Khandvi (Suralichi Vadi)",
      delhi: "Gujarati Tempered Gram-Flour Pinwheels (Khandvi)",
      hyderabad: "Silky Gujarati Khandvi Rolls",
      bengaluru: "Gujarati Gram-Flour Khandvi Pinwheels",
      kolkata: "Silky Gujarati Khandvi Rolls",
    },
    searchAliases: ["khandvi", "suralichi vadi", "patudi", "gujarati snack", "besan rolls"],
    description:
      "Melt-in-mouth thin ribbons of slow-cooked spiced besan and buttermilk rolled into delicate pinwheels and showered with mustard-sesame tadka, coconut, and cilantro.",
    cuisine: "West Indian / Gujarati / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 10,
    cookMinutes: 15,
    prepTime: "10 mins",
    cookTime: "15 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/gujarati-khandvi-wiki.jpg",
    ingredients: [
      { name: "Sifted Chickpea Flour (Besan)", amount: 1, unit: "cup", searchQuery: "Besan Chickpea Flour" },
      { name: "Sour Buttermilk (Chaas) or Curd + Water", amount: 2.5, unit: "cups", searchQuery: "Buttermilk" },
      { name: "Ginger-Green Chili Paste, Turmeric & Hing", amount: 1.5, unit: "tbsp", searchQuery: "Turmeric Powder" },
      { name: "Mustard Seeds, Sesame Seeds & Curry Leaves (For Tadka)", amount: 2, unit: "tbsp", searchQuery: "Sesame Seeds" },
      { name: "Freshly Grated Coconut, Cilantro & Cooking Oil", amount: 0.5, unit: "cup", searchQuery: "Fresh Coconut" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Whisk Completely Lump-Free Buttermilk Slurry",
        instruction:
          "Whisk sifted besan slowly with sour buttermilk, ginger-green chili paste, turmeric, hing, and salt until completely smooth with zero lumps, straining once for silkiness.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Slow-Cook Stirring Continuously Until Glossy Thick",
        instruction:
          "Cook slurry in a heavy non-stick pan on low flame while stirring non-stop for 8–10 minutes until glossy and thick enough to peel cleanly off an inverted steel plate once cooled 30 seconds.",
        duration: 540,
      },
      {
        stepNumber: 3,
        title: "Spread Paper-Thin Hot Layer Immediately",
        instruction:
          "While piping hot, spread the thickened batter paper-thin across inverted greased steel plates or clean countertop using a flat palette knife.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Cut 2-Inch Strips & Roll Tight Pinwheels",
        instruction:
          "Once warm-set (5 minutes), score into neat 2-inch-wide strips, sprinkle a pinch of coconut and cilantro inside, and roll each strip tightly into neat pinwheels.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Finish with Sesame-Mustard Tadka & Coconut",
        instruction:
          "Sizzle mustard seeds, sesame seeds, curry leaves, and slit chili in hot oil, spoon over lined khandvi pinwheels, and top with fresh coconut and cilantro.",
        duration: 90,
      },
    ],
    variants: ["gujarati-khaman-dhokla", "gujarati-methi-thepla", "gujarati-fafda-jalebi"],
  },
  {
    id: "gujarati-fafda-jalebi",
    title: "Crispy Gujarati Fafda & Hot Saffron Jalebi",
    englishName: "Savory Crisp Besan Strips with Syrupy Saffron Jalebi",
    regionalTitles: {
      gujarat: "Amdavadi Fafda & Kesari Jalebi with Papaya Sambharo",
      mumbai: "Gujarati Sunday Fafda & Crispy Jalebi",
      delhi: "Crispy Besan Fafda & Hot Saffron Jalebi",
      hyderabad: "Gujarati Crispy Fafda & Saffron Jalebi",
      bengaluru: "Gujarati Fafda & Hot Kesari Jalebi",
      kolkata: "Gujarati Fafda & Crispy Jalebi",
    },
    searchAliases: ["fafda", "jalebi", "fafda jalebi", "sambharo", "gujarati breakfast", "dussehra snack"],
    description:
      "Iconic Sunday Ahmedabad breakfast pairing crunchy pepper-ajwain besan strips and raw papaya sambharo with hot saffron-cardamom syrup-soaked jalebis.",
    cuisine: "West Indian / Gujarati / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 25,
    cookMinutes: 25,
    prepTime: "25 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/gujarati-fafda-jalebi-wiki.jpg",
    ingredients: [
      { name: "Fine Besan (For Fafda) & All-Purpose Flour (For Jalebi)", amount: 2.5, unit: "cups", searchQuery: "Besan Chickpea Flour" },
      { name: "Ajwain (Carom Seeds), Crushed Pepper & Papad Khar", amount: 1.5, unit: "tbsp", searchQuery: "Ajwain Carom Seeds" },
      { name: "Sugar, Saffron Strands & Cardamom (For Jalebi Syrup)", amount: 1.5, unit: "cups", searchQuery: "Saffron" },
      { name: "Grated Raw Papaya, Mustard & Green Chili (For Sambharo)", amount: 1, unit: "cup", searchQuery: "Raw Papaya" },
      { name: "Cooking Oil & Ghee for Frying", amount: 500, unit: "ml", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare Warm Saffron Sugar Syrup & Sambharo",
        instruction:
          "Simmer sugar, water, saffron strands, and cardamom to a sticky one-string jalebi syrup; separately toss grated raw papaya briefly with mustard-oil chili tempering for sambharo.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Knead Smooth Elastic Fafda Besan Dough",
        instruction:
          "Mix besan, ajwain, crushed black pepper, papad khar dissolved in water, salt, and 2 tbsp oil into a smooth, elastic non-sticky dough and rest 15 minutes.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Stretch Paper-Thin Fafda Strips & Fry Crisp",
        instruction:
          "Press oiled besan logs forward along a wooden board with the heel of your palm into crisp thin ribbons, lift with a flat knife, and fry in medium-hot oil until pale golden crisp.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Pipe Spirals & Crisp Jalebis in Wide Pan",
        instruction:
          "Pipe aerated maida-curd jalebi batter into concentric spirals in hot ghee-oil in a flat kadhai, frying until crisp light gold on both sides.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Soak Hot Jalebis 30 Seconds & Plate Combo",
        instruction:
          "Dunk crisp jalebis straight into warm saffron syrup for 30 seconds until glossy juicy, and plate hot beside crunchy fafda, fried green chilies, and papaya sambharo.",
        duration: 90,
      },
    ],
    variants: ["gujarati-khaman-dhokla", "indori-poha-jalebi", "gujarati-khandvi"],
  },
  {
    id: "rajasthani-dal-baati-churma",
    title: "Royal Rajasthani Dal Baati Churma",
    englishName: "Baked Wheat Dumplings, Five-Lentil Dal & Sweet Crumb Churma",
    regionalTitles: {
      rajasthan: "Marwari Panchmel Dal, Ghee Baati & Besan-Wheat Churma",
      delhi: "Rajasthani Panchmel Dal, Baked Baati & Sweet Churma",
      mumbai: "Rajasthani Dal Baati Churma (Ghee-Dipped Wheat Rolls & Dal)",
      gujarat: "Rajasthani Panchmel Dal Baati & Churma",
      hyderabad: "Rajasthani Dal Baati Churma Thali",
      kolkata: "Rajasthani Panchmel Dal Baati Churma",
    },
    searchAliases: ["dal baati", "churma", "dal baati churma", "rajasthani", "panchmel dal", "baati"],
    description:
      "Quintessential Rajasthani royal meal uniting flaky ghee-soaked baked whole-wheat baatis, smoky five-lentil panchmel dal, garlic-chili chutney, and cardamom-nut sweet churma.",
    cuisine: "West Indian / Rajasthani / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 30,
    cookMinutes: 45,
    prepTime: "30 mins",
    cookTime: "45 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/rajasthani-dal-baati-churma-wiki.jpg",
    ingredients: [
      { name: "Coarse Whole-Wheat Flour & Sooji (For Baati & Churma)", amount: 3, unit: "cups", searchQuery: "Coarse Wheat Flour" },
      { name: "Panchmel Mix Dal (Toor, Chana, Moong, Urad, Masoor)", amount: 1, unit: "cup", searchQuery: "Mix Dal" },
      { name: "Pure Desi Ghee (For Moyan, Dipping & Tadka)", amount: 0.75, unit: "cup", searchQuery: "Desi Ghee" },
      { name: "Ajwain, Cumin, Hing & Kashmiri Red Chili", amount: 2, unit: "tbsp", searchQuery: "Ajwain Carom Seeds" },
      { name: "Chopped Tomatoes, Ginger & Garlic Cloves", amount: 1, unit: "cup", searchQuery: "Tomatoes" },
      { name: "Jaggery/Powdered Sugar, Cardamom & Almonds (For Churma)", amount: 0.5, unit: "cup", searchQuery: "Jaggery" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Stiff Coarse Baati Dough & Bake Golden",
        instruction:
          "Rub coarse wheat flour and sooji with ajwain, salt, and 4 tbsp melted ghee, bind into stiff dough, shape cracked roundels, and bake at 190°C (or bati cooker) for 28 minutes until golden cracked.",
        duration: 1680,
      },
      {
        stepNumber: 2,
        title: "Pressure Cook Spiced Panchmel Dal",
        instruction:
          "Wash soaked five-lentil panchmel dal and pressure cook with turmeric, salt, and 3.5 cups water for 3–4 whistles until creamy yet lightly textured.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Temper Panchmel Dal with Ghee, Garlic & Hing",
        instruction:
          "Sizzle cumin, hing, minced garlic, ginger, Kashmiri red chili, and chopped tomatoes in hot desi ghee, pour into boiled dal, and simmer 4 minutes.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Crush Warm Baatis into Sweet Cardamom Churma",
        instruction:
          "Crush 2 hot baked baatis coarsely, pulse with jaggery or powdered sugar, warm desi ghee, green cardamom powder, and toasted chopped almonds to make fragrant sweet churma.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Dunk Cracked Baatis in Warm Ghee & Serve",
        instruction:
          "Crack the remaining hot baatis gently, dip generously in melted desi ghee, and serve in a thali beside panchmel dal, churma, and spicy red garlic chutney.",
        duration: 120,
      },
    ],
    variants: ["mp-dal-bafla", "rajasthani-gatte-ki-sabzi", "rajasthani-laal-maas"],
  },
  {
    id: "rajasthani-laal-maas",
    title: "Fiery Rajasthani Laal Maas (Mathania Chili Mutton)",
    englishName: "Smoky Mathania Red-Chili Slow-Braised Mutton Curry",
    regionalTitles: {
      rajasthan: "Jodhpuri Mathania Mirch Laal Maas (Smoky Red Mutton Curry)",
      delhi: "Fiery Rajasthani Red-Chili Mutton Curry (Laal Maas)",
      mumbai: "Rajasthani Smoky Red Mutton Curry (Laal Maas)",
      hyderabad: "Rajasthani Fiery Red-Chili Mutton (Laal Maas)",
      bengaluru: "Rajasthani Mathania Chili Mutton (Laal Maas)",
      kolkata: "Fiery Rajasthani Laal Maas (Red Mutton Curry)",
    },
    searchAliases: ["laal maas", "lal maas", "mutton curry", "rajasthani mutton", "spicy mutton", "mathania"],
    description:
      "Bold royal Mewari mutton curry glowing vibrant crimson from soaked sweet-fiery Mathania red chilies, slow-braised in mustard oil/ghee with yogurt, garlic, and live charcoal dhungar smoke.",
    cuisine: "West Indian / Rajasthani / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Hard",
    prepMinutes: 25,
    cookMinutes: 50,
    prepTime: "25 mins",
    cookTime: "50 mins",
    spiceLevel: "Fiery",
    servings: 4,
    heroImage: "/images/recipes/rajasthani-laal-maas-wiki.jpg",
    ingredients: [
      { name: "Bone-In Goat Mutton (Nalli & Chaap)", amount: 700, unit: "g", searchQuery: "Goat Mutton" },
      { name: "Whole Dried Mathania or Kashmiri Red Chilies", amount: 14, unit: "pcs", searchQuery: "Kashmiri Red Chilies" },
      { name: "Whisked Sour Curd (Yogurt)", amount: 0.75, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "Sliced Onions & Crushed Garlic Cloves", amount: 2, unit: "cups", searchQuery: "Garlic" },
      { name: "Pure Desi Ghee, Mustard Oil & Whole Garam Masala", amount: 5, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Coriander Powder, Kachri/Lemon & Live Charcoal (Dhungar)", amount: 2, unit: "tbsp", searchQuery: "Coriander Powder" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Soak & Grind Crimson Mathania Chili Paste",
        instruction:
          "Soak dried Mathania or Kashmiri red chilies in warm water for 20 minutes, then grind with crushed garlic cloves into a smooth, intensely vibrant crimson paste.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Sear Mutton High with Whole Spices & Onions",
        instruction:
          "Heat desi ghee and mustard oil in a heavy handi, bloom black cardamom, cloves, and bay leaf, brown sliced onions, and sear mutton on high heat for 8 minutes.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Bhuno Red Chili-Garlic Paste & Curd",
        instruction:
          "Stir in coriander powder and the ground chili-garlic paste for 5 minutes until fragrant, then reduce flame and whisk in curd gradually, stirring continuously until oil floats bright red.",
        duration: 420,
      },
      {
        stepNumber: 4,
        title: "Slow-Braise Covered Until Fall-Off-Bone",
        instruction:
          "Pour in 1.5 cups warm water, salt, and kachri pinch, cover tightly with a heavy lid, and slow-braise on low flame for 35 minutes until mutton turns tender and gravy thickens.",
        duration: 2100,
      },
      {
        stepNumber: 5,
        title: "Infuse Clove-Ghee Dhungar Smoke & Serve",
        instruction:
          "Place a glowing charcoal piece in a katori atop the hot curry, drizzle with ghee and cloves, seal for 3 minutes for signature smoky aroma, and serve with bajra roti.",
        duration: 180,
      },
    ],
    variants: ["kashmiri-rogan-josh", "gongura-mamsam-mutton", "rajasthani-dal-baati-churma"],
  },
  {
    id: "rajasthani-gatte-ki-sabzi",
    title: "Rajasthani Besan Gatte Ki Sabzi",
    englishName: "Poached Spiced Chickpea-Flour Dumplings in Tangy Yogurt Gravy",
    regionalTitles: {
      rajasthan: "Marwari Jodhpuri Gatte Ki Sabzi (Besan Dumplings in Dahi Gravy)",
      delhi: "Rajasthani Besan Gatte Ki Sabzi (Chickpea Dumpling Curry)",
      mumbai: "Rajasthani Besan Gatte Curry (Spiced Yogurt Gravy)",
      gujarat: "Rajasthani Gatte Ki Sabzi",
      hyderabad: "Rajasthani Besan Gatte Curry (Yogurt Gravy)",
      kolkata: "Rajasthani Besan Gatte Ki Sabzi",
    },
    searchAliases: ["gatte ki sabzi", "besan gatta", "rajasthani curry", "yogurt curry", "vegetarian"],
    description:
      "Desert-born Rajasthani pantry classic featuring tender fennel-spiced chickpea flour medallions poached and simmered in velvety spiced curd gravy.",
    cuisine: "West Indian / Rajasthani / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/rajasthani-gatte-ki-sabzi-wiki.jpg",
    ingredients: [
      { name: "Chickpea Flour (Besan)", amount: 1.5, unit: "cups", searchQuery: "Besan Chickpea Flour" },
      { name: "Whisked Fresh Curd (Yogurt)", amount: 1, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "Crushed Fennel, Coriander Seeds & Ajwain", amount: 2, unit: "tbsp", searchQuery: "Fennel Seeds" },
      { name: "Finely Chopped Onion & Ginger-Green Chili", amount: 0.75, unit: "cup", searchQuery: "Red Onion" },
      { name: "Kashmiri Chili, Turmeric, Kasuri Methi & Hing", amount: 2, unit: "tbsp", searchQuery: "Kasuri Methi" },
      { name: "Mustard Oil & Desi Ghee", amount: 3, unit: "tbsp", searchQuery: "Mustard Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Fennel-Spiced Besan Gatta Dough",
        instruction:
          "Mix besan with crushed fennel, ajwain, chili, turmeric, 2 tbsp curd, 2 tbsp oil, and salt, adding minimal water to knead a firm smooth dough and roll into thin cylinders.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Boil Gatta Cylinders Until Blistered & Floating",
        instruction:
          "Drop cylinders into briskly boiling water and cook for 10 minutes until tiny surface blisters appear and gatte float lightly, then drain, slice into coins, and reserve the poaching water.",
        duration: 600,
      },
      {
        stepNumber: 3,
        title: "Temper Hing, Cumin & Onion Masala",
        instruction:
          "Heat desi ghee and mustard oil in a kadhai, sizzle cumin, hing, chopped onions, and ginger-chili until golden, and add crisp sliced gattas to toast lightly for 2 minutes.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Stir Spiced Whisked Curd Continuously",
        instruction:
          "Whisk remaining curd with Kashmiri chili, coriander, and turmeric, reduce flame to lowest setting, pour into the pan, and stir non-stop for 3 minutes so curd never splits.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Simmer with Reserved Poaching Stock & Kasuri Methi",
        instruction:
          "Pour in 1 cup reserved gatta poaching water, cover, and simmer on low flame for 7 minutes until gatte turn pillow-soft; finish with crushed kasuri methi and coriander.",
        duration: 420,
      },
    ],
    variants: ["rajasthani-dal-baati-churma", "rajasthani-pyaz-kachori", "paneer-butter-masala"],
  },
  {
    id: "rajasthani-pyaz-kachori",
    title: "Jodhpuri Crispy Pyaz Kachori",
    englishName: "Flaky Deep-Fried Spiced Onion Pastry",
    regionalTitles: {
      rajasthan: "Jodhpuri Khasta Pyaz Ki Kachori (Flaky Spiced Onion Pastry)",
      delhi: "Jodhpuri Khasta Pyaz Kachori with Tamarind Chutney",
      mumbai: "Rajasthani Crispy Pyaz Kachori (Spiced Onion Puff)",
      gujarat: "Jodhpuri Spiced Onion Kachori (Pyaz Kachori)",
      hyderabad: "Jodhpuri Crispy Onion Kachori (Pyaz Kachori)",
      kolkata: "Rajasthani Khasta Pyaz Kachori",
    },
    searchAliases: ["kachori", "pyaz kachori", "onion kachori", "jodhpuri", "street food", "chaat"],
    description:
      "Shatteringly flaky, balloon-puffed golden maida pastry shells stuffed with caramelized fennel-asafoetida spiced onion and potato masala—Jodhpur's iconic morning snack.",
    cuisine: "West Indian / Rajasthani / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 25,
    cookMinutes: 25,
    prepTime: "25 mins",
    cookTime: "25 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/rajasthani-pyaz-kachori-wiki.jpg",
    ingredients: [
      { name: "All-Purpose Flour (Maida)", amount: 2, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Finely Chopped Onions", amount: 3, unit: "large", searchQuery: "Red Onion" },
      { name: "Boiled Mashed Potato & Besan (For Binding)", amount: 1, unit: "cup", searchQuery: "Potatoes" },
      { name: "Coarse Fennel, Coriander Seeds, Hing & Amchur", amount: 3, unit: "tbsp", searchQuery: "Fennel Seeds" },
      { name: "Warm Desi Ghee (For Dough Moyan)", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Cooking Oil for Slow Deep Frying", amount: 500, unit: "ml", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rub Ghee Moyan & Knead Soft Kachori Dough",
        instruction:
          "Rub warm desi ghee and salt into maida until it holds shape cleanly when pressed in your palm, knead into a soft smooth dough with water, and rest covered 20 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Roast Spiced Onion, Fennel & Besan Filling",
        instruction:
          "Sizzle coarse fennel, coriander seeds, and hing in oil, sauté chopped onions until golden translucent, roast 2 tbsp besan until nutty, and fold in mashed potato, chili, amchur, and sugar pinch.",
        duration: 420,
      },
      {
        stepNumber: 3,
        title: "Enclose Onion Masala & Flatten Gently",
        instruction:
          "Cool onion filling completely, divide into tight balls, seal cleanly inside flattened dough cups pinching off excess top dough, and press with your palm into thick discs thinner at the center.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Poach in Barely Warm Oil Until Floating",
        instruction:
          "Slide kachoris into barely warm oil on lowest flame for 6 minutes without touching until they rise gently to the surface and begin to puff evenly.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Fry Slow Until Flaky Deep Gold",
        instruction:
          "Raise heat slightly to low-medium and fry for another 7 minutes, turning carefully until blister-free, crisp flaky golden brown; serve hot with sweet tamarind and mint chutneys.",
        duration: 420,
      },
    ],
    variants: ["punjabi-samosa", "rajasthani-gatte-ki-sabzi", "delhi-chole-bhature"],
  },
  {
    id: "maharashtrian-misal-pav",
    title: "Kolhapuri & Puneri Misal Pav",
    englishName: "Spicy Sprouted Moth-Bean Curry with Crispy Farsan & Pav",
    regionalTitles: {
      mumbai: "Authentic Kolhapuri Misal Pav (Usal, Rassa & Crunchy Farsan)",
      delhi: "Maharashtra Spicy Sprouts Curry & Buttered Buns (Misal Pav)",
      gujarat: "Kolhapuri Spicy Misal Pav with Farsan",
      hyderabad: "Maharashtrian Spicy Misal Pav (Sprouts Curry & Buns)",
      bengaluru: "Maharashtrian Kolhapuri Misal Pav",
      kolkata: "Maharashtrian Misal Pav (Spicy Sprouts Rassa & Pav)",
    },
    searchAliases: ["misal pav", "usal", "kolhapuri misal", "puneri misal", "farsan", "mumbai breakfast"],
    description:
      "Fiery crimson Maharashtrian street breakfast layering tender sprouted matki (moth beans) usal, aromatic coconut-goda masala rassa (tarri), crunchy farsan, raw onions, and warm pav.",
    cuisine: "West Indian / Maharashtrian / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Fiery",
    servings: 3,
    heroImage: "/images/recipes/maharashtrian-misal-pav-wiki.jpg",
    ingredients: [
      { name: "Sprouted Moth Beans (Matki)", amount: 2, unit: "cups", searchQuery: "Matki Moth Beans" },
      { name: "Dry Grated Coconut, Sliced Onion & Garlic (For Rassa)", amount: 1, unit: "cup", searchQuery: "Dry Coconut" },
      { name: "Kolhapuri Kanda Lasun Masala & Goda Masala", amount: 2.5, unit: "tbsp", searchQuery: "Kanda Lasun Masala" },
      { name: "Crunchy Mixture Farsan & Chopped Red Onions", amount: 1.5, unit: "cups", searchQuery: "Farsan Mixture" },
      { name: "Soft Ladi Pav Buns, Butter & Lemon Wedges", amount: 6, unit: "pcs", searchQuery: "Ladi Pav" },
      { name: "Cooking Oil, Mustard Seeds & Curry Leaves", amount: 3, unit: "tbsp", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Turmeric-Spiced Matki Usal",
        instruction:
          "Cook sprouted matki gently in simmering water with turmeric and salt for 8 minutes until tender yet firm, reserving the flavorful cooking broth.",
        duration: 480,
      },
      {
        stepNumber: 2,
        title: "Roast & Grind Coconut-Onion Vatan Paste",
        instruction:
          "Dark-roast sliced onions, dry grated coconut, ginger, and garlic cloves in a drop of oil until deeply browned, then blend into a smooth rich vatan paste.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Bhuno Red Kat / Tarri Gravy Until Oil Floats",
        instruction:
          "Heat generous oil with mustard seeds and curry leaves, sauté the roasted vatan, Kanda Lasun masala, and Goda masala for 4 minutes until deep fiery red oil floats on top.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Simmer Spicy Misal Rassa Broth",
        instruction:
          "Pour boiled matki sprouts and 2.5 cups warm water/broth into the crimson masala and simmer gently for 7 minutes so flavors marry while keeping a vibrant floating kat.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Layer Farsan, Onions & Serve with Ladi Pav",
        instruction:
          "Ladle steaming matki and crimson rassa into bowls, crown high with crunchy farsan, chopped onions, cilantro, and lemon squeeze, and serve alongside buttered ladi pav.",
        duration: 60,
      },
    ],
    variants: ["mumbai-pav-bhaji", "mumbai-vada-pav", "maharashtrian-kanda-poha"],
  },
  {
    id: "goan-fish-curry",
    title: "Authentic Goan Fish Curry (Xitti Kodi)",
    englishName: "Tangy Coconut, Tamarind & Kashmiri Chili Fish Curry",
    regionalTitles: {
      goa: "Goan Hooman / Xitti Kodi (Coconut & Kokum Fish Curry)",
      mumbai: "Goan Coastal Coconut Fish Curry (Xitti Kodi)",
      delhi: "Goan Tangy Coconut & Tamarind Fish Curry",
      hyderabad: "Goan Coastal Fish Curry (Xitti Kodi)",
      chennai: "Goan Coconut Fish Curry (Xitti Kodi)",
      kolkata: "Goan Coconut & Tamarind Fish Curry",
    },
    searchAliases: ["goan fish curry", "xitti kodi", "fish curry", "kingfish", "kokum fish", "hooman"],
    description:
      "Vibrant sunset-orange Goan everyday fish curry crafted with freshly ground coconut, Kashmiri chilies, whole coriander, tangy tamarind, green chili, and tirphal/kokum.",
    cuisine: "West Indian / Goan / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Easy",
    prepMinutes: 20,
    cookMinutes: 15,
    prepTime: "20 mins",
    cookTime: "15 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/goan-fish-curry-wiki.jpg",
    ingredients: [
      { name: "Kingfish (Surmai) or Pomfret Steaks", amount: 500, unit: "g", searchQuery: "Surmai Fish Steaks" },
      { name: "Freshly Grated Coconut", amount: 1.25, unit: "cups", searchQuery: "Fresh Coconut" },
      { name: "Soaked Kashmiri Red Chilies, Coriander & Turmeric", amount: 7, unit: "pcs", searchQuery: "Kashmiri Red Chilies" },
      { name: "Tamarind Pulp & Dried Kokum Petals", amount: 2, unit: "tbsp", searchQuery: "Kokum" },
      { name: "Slit Green Chilies, Garlic & Finely Chopped Onion", amount: 0.5, unit: "cup", searchQuery: "Red Onion" },
      { name: "Coconut Oil, Ginger & Salt", amount: 2, unit: "tbsp", searchQuery: "Coconut Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Fish Steaks with Turmeric & Salt",
        instruction:
          "Pat kingfish or pomfret steaks dry, rub with turmeric powder, lime squeeze, and salt, and set aside for 15 minutes.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Blend Silky Orange Coconut-Chili Curry Paste",
        instruction:
          "Grind fresh grated coconut, soaked Kashmiri chilies, whole coriander seeds, garlic cloves, ginger, turmeric, and tamarind with warm water until velvety smooth.",
        duration: 210,
      },
      {
        stepNumber: 3,
        title: "Sauté Onions Soft in Coconut Oil",
        instruction:
          "Warm coconut oil in an earthen clay pot on medium flame and sauté finely chopped onions until soft translucent without browning.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Simmer Coconut Gravy Gently Until Fragrant",
        instruction:
          "Pour in the smooth orange coconut paste and 1.25 cups water, bring gently to a bubbling simmer on medium-low flame for 5 minutes without scorching.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Poach Fish Steaks with Kokum & Green Chilies",
        instruction:
          "Slide marinated fish steaks, slit green chilies, and kokum petals gently into the gravy, swirl the clay pot without stirring, and poach 5 minutes before serving with steamed rice.",
        duration: 300,
      },
    ],
    variants: ["goan-prawn-balchao", "nellore-chepala-pulusu", "kerala-karimeen-pollichathu"],
  },
  {
    id: "goan-prawn-balchao",
    title: "Fiery Goan Prawn Balchao",
    englishName: "Spicy Vinegar-Pickled Tangy Prawns Roast",
    regionalTitles: {
      goa: "Authentic Goan Sungtachem Balchao (Pickled Spiced Prawns)",
      mumbai: "Goan Tangy Spicy Prawn Balchao",
      delhi: "Goan Spicy Vinegar-Masala Prawns (Prawn Balchao)",
      hyderabad: "Goan Tangy Prawns Masala Roast (Prawn Balchao)",
      bengaluru: "Goan Spicy Prawn Balchao",
      kolkata: "Goan Tangy Prawn Balchao",
    },
    searchAliases: ["prawn balchao", "balchao", "goan prawns", "shrimp", "prawns", "spicy shrimp"],
    description:
      "Intensely flavorful Indo-Portuguese Goan delicacy where plump crispy prawns are simmered in a tangy, fiery Kashmiri chili, toddu vinegar, caramelized onion, and warm-spice pickle masala.",
    cuisine: "West Indian / Goan / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Fiery",
    servings: 3,
    heroImage: "/images/recipes/goan-prawn-balchao-wiki.jpg",
    ingredients: [
      { name: "Cleaned & Deveined Medium Prawns", amount: 450, unit: "g", searchQuery: "Fresh Prawns" },
      { name: "Kashmiri Red Chilies & Toddy/Cider Vinegar", amount: 12, unit: "pcs", searchQuery: "Apple Cider Vinegar" },
      { name: "Finely Chopped Onions & Tomatoes", amount: 2, unit: "cups", searchQuery: "Red Onion" },
      { name: "Ginger, Garlic, Cloves, Cinnamon & Cumin", amount: 2.5, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Sugar Pinch, Curry Leaves & Cooking Oil", amount: 4, unit: "tbsp", searchQuery: "Cooking Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grind Vinegar-Based Crimson Balchao Paste",
        instruction:
          "Soak Kashmiri chilies, ginger, garlic, cumin seeds, cloves, and cinnamon stick in toddy or cider vinegar for 15 minutes, then grind smooth using only vinegar—no water.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Flash-Crisp Marinated Prawns",
        instruction:
          "Toss prawns with turmeric and salt, sear quickly in hot oil for 2 minutes until lightly curled and pink, and set aside so prawns never turn rubbery.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Caramelize Onions & Cook Tomatoes Jammy",
        instruction:
          "In remaining oil, sauté finely chopped onions and curry leaves slowly for 8 minutes until golden brown, then cook chopped tomatoes until dry and jammy.",
        duration: 480,
      },
      {
        stepNumber: 4,
        title: "Bhuno Vinegar Masala Until Dark & Glossy",
        instruction:
          "Stir in the ground vinegar-chili masala and sugar pinch on medium-low flame for 6 minutes until dark red oil separates cleanly at the pan edges.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Fold Prawns & Glaze 3 Minutes",
        instruction:
          "Return seared prawns with juices, toss gently over low heat for 3 minutes until tightly coated in pickle-rich masala, and serve hot with poi bread or steamed rice.",
        duration: 180,
      },
    ],
    variants: ["goan-fish-curry", "andhra-royyala-iguru", "goan-sol-kadhi"],
  },
];
