import type { Recipe } from "./types";

export const CENTRAL_RECIPES: Recipe[] = [
  {
    id: "indori-poha-jalebi",
    title: "Indori Poha with Jeeravan Masala & Jalebi",
    englishName: "Steamed Spiced Flattened Rice with Sev & Hot Jalebi",
    regionalTitles: {
      mp: "Sarafa & Chhappan Style Indori Poha with Jeeravan, Sev & Jalebi",
      delhi: "Indori Sweet-Tangy Steamed Poha & Jalebi (Jeeravan Poha)",
      mumbai: "Indori Spiced Fennel Poha with Ratlami Sev & Jalebi",
      hyderabad: "Indori Jeeravan Poha with Crisp Sev & Jalebi",
      gujarat: "Indori Steamed Fennel Poha & Jalebi",
      kolkata: "Indori Poha with Jeeravan & Jalebi",
    },
    searchAliases: ["indori poha", "poha jalebi", "jeeravan", "indore breakfast", "flattened rice", "ratlami sev"],
    description:
      "Steam-fluffed Malwa flattened rice infused with fennel seeds, turmeric, and a hint of sugar, crowned with spicy Indori Jeeravan masala, Ratlami sev, pomegranate, and hot jalebi.",
    cuisine: "Central Indian / Madhya Pradesh / Vegetarian",
    category: "Breakfast",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/indori-poha-jalebi-wiki.jpg",
    ingredients: [
      { name: "Thick Flattened Rice (Poha)", amount: 2, unit: "cups", searchQuery: "Thick Poha" },
      { name: "Fennel Seeds (Saunf), Mustard Seeds & Curry Leaves", amount: 2, unit: "tbsp", searchQuery: "Fennel Seeds" },
      { name: "Indori Jeeravan Masala, Turmeric & Sugar", amount: 2, unit: "tbsp", searchQuery: "Jeeravan Masala" },
      { name: "Crispy Ratlami Sev, Chopped Onion & Pomegranate Seeds", amount: 1.5, unit: "cups", searchQuery: "Ratlami Sev" },
      { name: "Warm Saffron Jalebis, Green Chilies, Peanuts & Oil", amount: 4, unit: "pcs", searchQuery: "Jalebi" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rinse Thick Poha & Toss with Turmeric-Sugar",
        instruction:
          "Rinse thick poha cleanly under cold water for 20 seconds, drain 5 minutes until plump and separate, then toss gently with turmeric powder, 1 tsp sugar, and salt.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Temper Mustard, Fennel & Crisp Peanuts",
        instruction:
          "Heat oil in a kadhai, fry peanuts crunchy first, then crackle mustard seeds, generous fennel seeds (saunf), chopped green chilies, and curry leaves.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Steam Poha Soft Over Boiling Water",
        instruction:
          "Fold coated poha gently into the fennel tempering and place the pan over a pot of simmering water covered for 4 minutes—Indori steam technique keeps every flake pillow-soft.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Dust Indori Jeeravan & Fresh Lemon Squeeze",
        instruction:
          "Fluff steamed poha lightly with a fork, dust with tangy spiced Indori Jeeravan masala, and squeeze fresh lemon juice all over.",
        duration: 60,
      },
      {
        stepNumber: 5,
        title: "Crown with Ratlami Sev, Onions & Serve with Jalebi",
        instruction:
          "Plate warm poha topped high with crunchy Ratlami sev, raw diced onions, ruby pomegranate seeds, and fresh coriander alongside warm crisp jalebis.",
        duration: 60,
      },
    ],
    variants: ["maharashtrian-kanda-poha", "mp-bhutte-ka-kees", "gujarati-fafda-jalebi"],
  },
  {
    id: "mp-bhutte-ka-kees",
    title: "Indori Spiced Corn Bhutte Ka Kees",
    englishName: "Creamy Roasted Grated Sweet-Corn Street Snack",
    regionalTitles: {
      mp: "Indore Sarafa Market Special Bhutte Ka Kees (Milk-Cooked Spiced Corn)",
      delhi: "Indori Spiced Grated Corn Snack (Bhutte Ka Kees)",
      mumbai: "Indore Famous Spiced Milk-Simmered Grated Corn (Bhutte Ka Kees)",
      hyderabad: "Indori Spiced Grated Sweet Corn Snack (Bhutte Ka Kees)",
      gujarat: "Indori Bhutte Ka Kees (Spiced Grated Corn)",
      kolkata: "Indori Spiced Grated Corn (Bhutte Ka Kees)",
    },
    searchAliases: ["bhutte ka kees", "corn kees", "indore street food", "grated corn", "sweet corn", "monsoon snack"],
    description:
      "Unforgettable Indore street-food specialty of freshly grated tender corn slow-roasted in desi ghee, steamed creamy in milk with fennel, mustard, and Jeeravan masala, topped with coconut and sev.",
    cuisine: "Central Indian / Madhya Pradesh / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 20,
    prepTime: "15 mins",
    cookTime: "20 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/mp-bhutte-ka-kees-wiki.png",
    ingredients: [
      { name: "Fresh Tender Sweet Corn Cobs (Coarsely Grated)", amount: 3, unit: "cups", searchQuery: "Sweet Corn" },
      { name: "Whole Milk", amount: 0.75, unit: "cup", searchQuery: "Full Cream Milk" },
      { name: "Pure Desi Ghee", amount: 2.5, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Mustard Seeds, Fennel Seeds, Hing & Grated Ginger", amount: 1.5, unit: "tbsp", searchQuery: "Fennel Seeds" },
      { name: "Green Chilies, Lemon Juice, Grated Coconut & Indori Sev", amount: 0.75, unit: "cup", searchQuery: "Fresh Coconut" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Grate Fresh Corn Cobs Coarse-Creamy",
        instruction:
          "Grate tender fresh corn cobs cleanly into a milky coarse pulp (or pulse kernels briefly without water) so natural corn starch thickens the dish smoothly.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Temper Mustard, Fennel, Hing & Ginger in Ghee",
        instruction:
          "Heat pure desi ghee in a wide heavy kadhai on medium flame and crackle mustard seeds, crushed fennel seeds, hing pinch, grated ginger, and chopped green chilies.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Slow-Roast Grated Corn Until Nutty & Golden",
        instruction:
          "Pour grated corn into the ghee tempering with turmeric and salt, stirring steadily on medium-low flame for 6 minutes until raw corn smell turns sweetly roasted.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Steam Covered with Whole Milk Until Fluffy",
        instruction:
          "Pour in whole milk, stir smoothly, cover with a lid, and simmer gently for 6 minutes until milk absorbs and corn turns velvety, fluffy, and non-sticky.",
        duration: 360,
      },
      {
        stepNumber: 5,
        title: "Top with Lemon, Coconut, Jeeravan & Sev",
        instruction:
          "Squeeze bright lemon juice off-heat, fluff into bowls, and crown generously with fresh grated coconut, chopped coriander, Jeeravan masala, and crisp sev.",
        duration: 60,
      },
    ],
    variants: ["indori-poha-jalebi", "mp-dal-bafla", "maharashtrian-kanda-poha"],
  },
  {
    id: "mp-dal-bafla",
    title: "Traditional Malwa Dal Bafla with Ladoo",
    englishName: "Boiled & Baked Ghee-Soaked Wheat Rolls with Toor Dal",
    regionalTitles: {
      mp: "Ujjain-Indore Malwa Dal Bafla & Churma Ladoo",
      delhi: "Malwa Boiled-Then-Baked Ghee Wheat Bafla & Tadka Dal",
      mumbai: "Madhya Pradesh Malwa Dal Bafla (Boiled & Baked Baati)",
      rajasthan: "Malwa Dal Bafla (Soft Boiled-Baked Baati & Toor Dal)",
      hyderabad: "Malwa Dal Bafla (Ghee Wheat Dumplings & Spiced Dal)",
      kolkata: "Malwa Dal Bafla Thali",
    },
    searchAliases: ["dal bafla", "bafla", "malwa", "indore thali", "bhopal", "wheat dumplings"],
    description:
      "Plush Malwa cousin of Dal Baati: turmeric-ajwain whole-wheat baflas boiled soft in water first, then baked crisp golden, drenched in pure ghee, and served with tangy toor dal and mint chutney.",
    cuisine: "Central Indian / Madhya Pradesh / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 40,
    prepTime: "25 mins",
    cookTime: "40 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/mp-dal-bafla-wiki.jpg",
    ingredients: [
      { name: "Whole-Wheat Flour (Atta) & Coarse Sooji", amount: 3, unit: "cups", searchQuery: "Whole Wheat Atta" },
      { name: "Toor Dal (Split Pigeon Peas)", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Pure Desi Ghee (For Moyan, Tadka & Bathing Bafla)", amount: 0.75, unit: "cup", searchQuery: "Desi Ghee" },
      { name: "Turmeric, Ajwain, Cumin, Hing & Red Chili", amount: 2, unit: "tbsp", searchQuery: "Ajwain Carom Seeds" },
      { name: "Chopped Onion, Tomato, Garlic & Lemon", amount: 1.5, unit: "cups", searchQuery: "Tomatoes" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Turmeric-Ajwain Whole-Wheat Bafla Dough",
        instruction:
          "Rub atta, sooji, turmeric, ajwain, salt, baking soda pinch, and 3 tbsp melted ghee together, knead into a semi-firm smooth dough, and shape flat round bafla discs.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Boil Baflas Soft in Simmering Water",
        instruction:
          "Drop bafla discs into a wide pot of briskly boiling turmeric-salted water for 12 minutes until they bob up plump and glossy, then lift onto a rack to steam-dry 5 minutes.",
        duration: 720,
      },
      {
        stepNumber: 3,
        title: "Bake or Air-Roast Golden Crisp & Drench in Ghee",
        instruction:
          "Bake boiled baflas at 200°C for 18 minutes (flipping once) until crisp golden with pillow-soft centers, crush slightly, and dunk generously into melted desi ghee.",
        duration: 1080,
      },
      {
        stepNumber: 4,
        title: "Pressure Cook & Temper Tangy Malwa Toor Dal",
        instruction:
          "Pressure cook toor dal soft, then pour a sizzling desi ghee tempering of cumin, hing, minced garlic, chopped onions, tomatoes, red chili, and lemon juice into simmering dal.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Plate Ghee-Soaked Bafla Thali",
        instruction:
          "Arrange hot ghee-soaked baflas beside bowls of aromatic tadka dal, spicy coriander-mint chutney, raw sliced onions, and sweet churma ladoo.",
        duration: 60,
      },
    ],
    variants: ["rajasthani-dal-baati-churma", "indori-poha-jalebi", "mp-bhutte-ka-kees"],
  },
];
