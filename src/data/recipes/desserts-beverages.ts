import type { Recipe } from "./types";

export const DESSERTS_BEVERAGES_RECIPES: Recipe[] = [
  {
    id: "south-indian-filter-coffee",
    title: "Authentic South Indian Degree Filter Coffee",
    englishName: "Frothy Chicory-Blended Milk Coffee",
    regionalTitles: {
      chennai: "Madras Degree Filter Coffee (Brass Dabara Frothy Coffee)",
      bengaluru: "Bangalore Darshini Filter Kaapi (Frothy Chicory Coffee)",
      hyderabad: "South Indian Filter Coffee (Frothy Chicory Milk Coffee)",
      delhi: "South Indian Filter Coffee (Traditional Frothy Coffee)",
      mumbai: "South Indian Filter Coffee (Traditional Frothy Coffee)",
      kolkata: "South Indian Filter Coffee (Traditional Frothy Coffee)",
    },
    searchAliases: ["coffee", "filter coffee", "kaapi", "beverage", "drink"],
    description:
      "Strong freshly brewed 80:20 chicory-coffee decoction frothed with boiling full-cream milk, served in the traditional brass dabara and tumbler.",
    cuisine: "South Indian / Beverage",
    category: "Beverages",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "10 mins",
    prepMinutes: 5,
    cookMinutes: 10,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/filter-coffee.jpg",
    ingredients: [
      { name: "Fresh Ground Filter Coffee Powder (80:20 Blend)", amount: 3, unit: "tbsp", searchQuery: "Filter Coffee Powder" },
      { name: "Boiling Hot Full-Cream Milk", amount: 1.5, unit: "cups", searchQuery: "Full Cream Milk" },
      { name: "Sugar", amount: 2, unit: "tsp", searchQuery: "Sugar" },
      { name: "Hot Water (for Decoction)", amount: 0.75, unit: "cup", searchQuery: "Water" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Load & Lightly Tamp Coffee Filter",
        instruction:
          "Add 3 tbsp 80:20 filter coffee powder into the upper perforated chamber of a stainless steel or brass drip filter. Gently tap the sides to level and place the pressing disc lightly on top without packing too tightly.",
        duration: 60,
      },
      {
        stepNumber: 2,
        title: "Brew Thick First-Press Decoction",
        instruction:
          "Pour 3/4 cup freshly boiled hot water slowly over the pressing disc, cover with the lid, and let the decoction drip undisturbed into the lower chamber for 8 minutes until dark and syrupy.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Scald & Froth Full-Cream Milk",
        instruction:
          "Bring 1.5 cups full-cream milk to a rolling boil on medium heat in a thick saucepan, stirring once so the cream integrates smoothly without scorching.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Pour Back & Forth in Brass Dabara",
        instruction:
          "Add 2 tsp sugar and 3–4 tbsp thick coffee decoction into a warm tumbler, pour boiling milk from a height, and pull back and forth between tumbler and dabara 4–5 times to build a thick microfoam.",
        duration: 90,
      },
      {
        stepNumber: 5,
        title: "Serve Steaming Hot",
        instruction:
          "Pour the frothy degree coffee back into the brass tumbler seated inside the dabara and serve immediately alongside morning tiffins.",
        duration: 0,
      },
    ],
    variants: ["kadak-masala-chai", "bangalore-rava-idli", "mysore-masala-dosa"],
  },
  {
    id: "kadak-masala-chai",
    title: "Dhaba Style Kadak Masala Chai",
    englishName: "Strong Spiced Ginger & Cardamom Milk Tea",
    searchAliases: ["chai", "tea", "masala chai", "ginger tea", "adrak chai", "beverage"],
    description:
      "Aromatic spiced Indian milk tea simmered with freshly crushed ginger, green cardamom, cloves, and Assam CTC tea leaves.",
    cuisine: "Indian / Beverage",
    category: "Beverages",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "8 mins",
    prepMinutes: 5,
    cookMinutes: 8,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/kadak-masala-chai-wiki.jpg",
    ingredients: [
      { name: "Assam / CTC Tea Leaves", amount: 2.5, unit: "tsp", searchQuery: "Assam Tea Powder" },
      { name: "Fresh Crushed Ginger & Green Cardamom", amount: 1, unit: "tbsp", searchQuery: "Fresh Ginger" },
      { name: "Whole Full-Cream Milk", amount: 1, unit: "cup", searchQuery: "Full Cream Milk" },
      { name: "Water", amount: 1, unit: "cup", searchQuery: "Water" },
      { name: "Sugar", amount: 2, unit: "tsp", searchQuery: "Sugar" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Crush Fresh Ginger & Cardamom",
        instruction:
          "Coarsely pound fresh peeled ginger and 2 green cardamom pods in a mortar and pestle so the essential oils and spicy juice release cleanly.",
        duration: 60,
      },
      {
        stepNumber: 2,
        title: "Infuse Spices in Boiling Water",
        instruction:
          "Bring 1 cup water to a brisk boil in a saucepan on medium-high flame, add the crushed ginger and cardamom, and simmer for 2 minutes until fragrant.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Steep Strong Assam Tea Leaves",
        instruction:
          "Add 2.5 tsp Assam CTC tea leaves and 2 tsp sugar; simmer on medium heat for 2 minutes until the liquor turns deep reddish-amber.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Simmer with Whole Milk Until Velvety",
        instruction:
          "Pour in 1 cup whole milk, raise flame to medium-high until the chai froths up to the rim, then lower heat and simmer 2 minutes, letting it rise twice more.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Strain into Kulhads & Serve",
        instruction:
          "Strain the steaming spiced masala chai through a fine mesh tea strainer into warm clay kulhads or mugs and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["south-indian-filter-coffee", "mango-lassi", "punjabi-samosa"],
  },
  {
    id: "mango-lassi",
    title: "Punjabi Creamy Alphonso Mango Lassi",
    description:
      "Chilled velvety yogurt smoothie blended with sweet ripe Alphonso mango pulp, green cardamom, and topped with crushed pistachios.",
    cuisine: "North Indian / Punjabi / Beverage",
    category: "Beverages",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "5 mins",
    cookTime: "0 mins",
    prepMinutes: 5,
    cookMinutes: 0,
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/mango-lassi-wiki.jpg",
    ingredients: [
      { name: "Ripe Sweet Alphonso Mango Pulp", amount: 1.5, unit: "cups", searchQuery: "Alphonso Mango" },
      { name: "Chilled Thick Curd / Yogurt", amount: 1.5, unit: "cups", searchQuery: "Fresh Curd Yogurt" },
      { name: "Sugar or Honey & Cardamom Pinch", amount: 2, unit: "tbsp", searchQuery: "Green Cardamom" },
      { name: "Crushed Ice Cubes", amount: 0.5, unit: "cup", searchQuery: "Ice Cubes" },
      { name: "Crushed Pistachios for Garnish", amount: 1, unit: "tbsp", searchQuery: "Pistachios" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Chill Glasses & Prep Mango Pulp",
        instruction:
          "Place two tall serving glasses in the freezer for 5 minutes and scoop out smooth, fiber-free ripe Alphonso mango pulp into a blender jar.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Whisk Curd, Sugar & Cardamom",
        instruction:
          "Add chilled thick curd, sugar or honey, and a pinch of freshly ground green cardamom powder into the blender over the mango pulp.",
        duration: 60,
      },
      {
        stepNumber: 3,
        title: "Blend with Ice Until Frothy",
        instruction:
          "Add half a cup of crushed ice cubes and blend on high speed for 30–45 seconds until the lassi turns completely smooth, thick, and frothy.",
        duration: 60,
      },
      {
        stepNumber: 4,
        title: "Pour & Garnish with Pistachios",
        instruction:
          "Pour the chilled mango lassi into the frosted glasses, top with crushed pistachios and a pinch of cardamom, and serve immediately.",
        duration: 0,
      },
    ],
    variants: ["kadak-masala-chai", "south-indian-filter-coffee", "delhi-chole-bhature"],
  },
  {
    id: "delhi-gajar-halwa",
    title: "Rich Desi Ghee Gajar Ka Halwa",
    englishName: "Slow-Cooked Ghee & Milk Carrot Pudding",
    regionalTitles: {
      delhi: "Delhi Winter Special Gajar Ka Halwa (Slow-Cooked Carrot Pudding)",
      mumbai: "Gajar Ka Halwa (Rich Ghee & Khoya Carrot Pudding)",
      hyderabad: "Gajar Ka Halwa (Slow-Cooked Carrot & Nut Dessert)",
      bengaluru: "Carrot Halwa / Gajar Halwa (Ghee & Milk Dessert)",
      chennai: "Carrot Halwa / Gajar Halwa (Slow-Cooked Ghee Dessert)",
      kolkata: "Gajorer Halwa (Gajar Ka Halwa Carrot Pudding)",
    },
    searchAliases: ["gajar halwa", "carrot halwa", "halwa", "dessert", "sweet", "mithai"],
    description:
      "Iconic North Indian winter dessert made by slow-braising tender red carrots in full-cream milk, enriched with khoya, cardamom, and ghee-roasted nuts.",
    cuisine: "North Indian / Dessert / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "40 mins",
    prepMinutes: 15,
    cookMinutes: 40,
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/gajar-halwa.jpg",
    ingredients: [
      { name: "Grated Red Carrots (Gajar)", amount: 600, unit: "g", searchQuery: "Red Carrots" },
      { name: "Full Cream Milk", amount: 750, unit: "ml", searchQuery: "Full Cream Milk" },
      { name: "Pure Desi Ghee", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Khoya / Mawa & Sugar", amount: 1, unit: "cup", searchQuery: "Khoya Mawa" },
      { name: "Cardamom Powder, Cashews & Almonds", amount: 3, unit: "tbsp", searchQuery: "Almonds" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Sauté Grated Carrots in Desi Ghee",
        instruction:
          "Heat 2 tbsp desi ghee in a wide heavy kadai on medium heat, add grated red carrots, and sauté for 5 minutes until their raw aroma fades and color deepens.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Slow-Simmer in Full-Cream Milk",
        instruction:
          "Pour in 750 ml full-cream milk, bring to a gentle boil, and simmer on medium flame for 20 minutes, stirring occasionally until 90% of the milk reduces.",
        duration: 1200,
      },
      {
        stepNumber: 3,
        title: "Melt Sugar & Cook Off Moisture",
        instruction:
          "Add sugar and cook on medium heat for 8 minutes, stirring regularly as the syrup releases moisture and then thickens back into a glossy jam-like texture.",
        duration: 480,
      },
      {
        stepNumber: 4,
        title: "Fold in Khoya & Remaining Ghee",
        instruction:
          "Lower flame to medium-low, crumble in khoya along with the remaining 2 tbsp desi ghee, and bhuno for 5 minutes until rich ghee glistens along the pan edges.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Toast Nuts & Infuse Cardamom",
        instruction:
          "Roast cashews and almond slivers in a small spoon of ghee until golden, fold them into the halwa with freshly ground cardamom powder, and serve warm.",
        duration: 120,
      },
    ],
    variants: ["royal-rasmalai", "gulab-jamun", "kesar-kheer"],
  },
  {
    id: "royal-rasmalai",
    title: "Royal Saffron Rasmalai",
    englishName: "Cottage Cheese Dumplings in Chilled Saffron Milk",
    searchAliases: ["rasmalai", "ras malai", "mithai", "sweet", "dessert", "bengali sweet"],
    description:
      "Pillowy soft spongy cottage cheese discs soaked in rich, thickened saffron-cardamom rabdi and garnished with slivered pistachios and almonds.",
    cuisine: "Bengali / Dessert / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "35 mins",
    prepMinutes: 20,
    cookMinutes: 35,
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/royal-rasmalai-wiki.jpg",
    ingredients: [
      { name: "Fresh Chenna / Paneer Discs", amount: 8, unit: "pcs", searchQuery: "Fresh Paneer" },
      { name: "Full Cream Milk (for Rabdi)", amount: 750, unit: "ml", searchQuery: "Full Cream Milk" },
      { name: "Saffron Strands & Cardamom Powder", amount: 1, unit: "tsp", searchQuery: "Saffron" },
      { name: "Sugar & Water (for Syrup & Rabdi)", amount: 1, unit: "cup", searchQuery: "Sugar" },
      { name: "Slivered Pistachios & Almonds", amount: 3, unit: "tbsp", searchQuery: "Pistachios" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Reduce Milk into Saffron Rabdi",
        instruction:
          "Simmer 750 ml full-cream milk in a wide heavy pan on medium-low flame for 18 minutes, scraping malai from the sides until reduced by half.",
        duration: 1080,
      },
      {
        stepNumber: 2,
        title: "Sweeten & Flavor Chilled Rabdi",
        instruction:
          "Stir 1/4 cup sugar, soaked saffron strands, and cardamom powder into the thickened milk, simmer 2 minutes, then transfer to a bowl to chill completely.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Boil Light Sugar Syrup",
        instruction:
          "In a wide pot, bring 3/4 cup sugar and 3.5 cups water to a vigorous rolling boil on high heat until the sugar dissolves completely.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Poach Chenna Discs Covered",
        instruction:
          "Gently drop the flattened chenna discs into the bubbling syrup, cover tightly, and boil on medium-high flame for 10 minutes until they double in size and turn spongy.",
        duration: 600,
      },
      {
        stepNumber: 5,
        title: "Squeeze & Soak in Chilled Rabdi",
        instruction:
          "Let discs cool slightly, gently press excess syrup between your palms without breaking them, and submerge into the chilled saffron rabdi for at least 2 hours.",
        duration: 120,
      },
      {
        stepNumber: 6,
        title: "Garnish with Pistachios & Serve",
        instruction:
          "Plate the soaked rasmalai discs topped generously with saffron rabdi, slivered pistachios, and almonds, and serve chilled.",
        duration: 0,
      },
    ],
    variants: ["delhi-gajar-halwa", "gulab-jamun", "kesar-kheer"],
  },
  {
    id: "gulab-jamun",
    title: "Melt-in-Mouth Khoya Gulab Jamun",
    englishName: "Warm Cardamom-Rose Syrup Milk Dumplings",
    searchAliases: ["gulab jamun", "jamun", "mithai", "sweet", "dessert", "diwali"],
    description:
      "Golden-brown fried milk-solid dumplings soaked in warm cardamom, saffron, and rosewater-scented sugar syrup.",
    cuisine: "North Indian / Dessert / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "25 mins",
    prepMinutes: 15,
    cookMinutes: 25,
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/gulab-jamun.jpg",
    ingredients: [
      { name: "Fresh Khoya (Mawa) & Paneer", amount: 250, unit: "g", searchQuery: "Khoya Mawa" },
      { name: "Maida & Cardamom Powder", amount: 3, unit: "tbsp", searchQuery: "Maida Flour" },
      { name: "Sugar, Rose Water & Saffron", amount: 1.5, unit: "cups", searchQuery: "Sugar" },
      { name: "Desi Ghee for Frying", amount: 1.5, unit: "cups", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Sticky Cardamom-Rose Syrup",
        instruction:
          "Boil 1.5 cups sugar with 1.5 cups water, crushed cardamom pods, and saffron on medium flame for 8 minutes until slightly sticky between fingers; stir in rose water and keep warm.",
        duration: 480,
      },
      {
        stepNumber: 2,
        title: "Knead Smooth Khoya-Paneer Dough",
        instruction:
          "Rub khoya and paneer with the heel of your palm until grainy lumps disappear, then fold in maida and cardamom powder into a soft, non-sticky dough.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Roll Crack-Free Jamun Balls",
        instruction:
          "Divide the dough into 14 equal portions and roll gently between greased palms into completely smooth balls with zero cracks so they don't split during frying.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Slow Fry in Low-Heat Desi Ghee",
        instruction:
          "Heat desi ghee on low flame until barely warm (not smoking), slide balls in, and gently swirl the ghee with a slotted spoon for 8–10 minutes until evenly deep golden brown.",
        duration: 540,
      },
      {
        stepNumber: 5,
        title: "Soak in Warm Syrup & Serve",
        instruction:
          "Drain the hot jamuns for 30 seconds and submerge directly into warm (not boiling) syrup; rest 1 hour until plump and juicy before serving.",
        duration: 180,
      },
    ],
    variants: ["delhi-gajar-halwa", "royal-rasmalai", "kesar-kheer"],
  },
  {
    id: "kesar-kheer",
    title: "Creamy Saffron Rice Kheer",
    englishName: "Slow-Simmered Saffron & Nut Rice Pudding",
    regionalTitles: {
      hyderabad: "Kesar Kheer / Payasam (Saffron Rice Pudding)",
      chennai: "Saffron Arisi Payasam (Kesar Rice Kheer)",
      bengaluru: "Saffron Akki Payasa (Kesar Rice Kheer)",
      kolkata: "Kesar Payesh / Rice Kheer (Saffron Milk Pudding)",
      delhi: "Shahi Kesar Rice Kheer (Saffron Milk Pudding)",
      mumbai: "Kesar Rice Kheer (Saffron Milk Pudding)",
    },
    searchAliases: ["kheer", "payasam", "payesh", "rice pudding", "dessert", "sweet"],
    description:
      "Slow-simmered basmati rice pudding cooked in rich full-cream milk with aromatic saffron, green cardamom, and ghee-toasted cashews and raisins.",
    cuisine: "Indian / Dessert / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Easy",
    prepTime: "10 mins",
    cookTime: "35 mins",
    prepMinutes: 10,
    cookMinutes: 35,
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/kesar-kheer-wiki.jpg",
    ingredients: [
      { name: "Basmati Rice (soaked & coarsely crushed)", amount: 0.33, unit: "cup", searchQuery: "Basmati Rice" },
      { name: "Full Cream Milk", amount: 1, unit: "litre", searchQuery: "Full Cream Milk" },
      { name: "Sugar, Saffron & Green Cardamom", amount: 0.5, unit: "cup", searchQuery: "Saffron" },
      { name: "Ghee-Roasted Cashews, Almonds & Raisins", amount: 3, unit: "tbsp", searchQuery: "Cashew Nuts" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Rinse & Crush Soaked Basmati Rice",
        instruction:
          "Drain 1/3 cup basmati rice soaked for 20 minutes and lightly crush the grains between your fingers to release starch faster while simmering.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Bring Full-Cream Milk to a Boil",
        instruction:
          "Pour 1 litre full-cream milk into a heavy-bottomed pot rinsed with water (to prevent sticking) and bring to a boil over medium flame.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Slow-Simmer Rice Until Creamy",
        instruction:
          "Add crushed rice to the milk, lower flame to medium-low, and simmer for 22 minutes stirring every few minutes and scraping milk solids back in until rice grains turn mushy and milk thickens.",
        duration: 1320,
      },
      {
        stepNumber: 4,
        title: "Sweeten & Infuse Saffron-Cardamom",
        instruction:
          "Stir in sugar, warm milk-soaked saffron strands, and crushed green cardamom; simmer 5 more minutes until glossy and pale gold.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Top with Ghee-Toasted Nuts & Serve",
        instruction:
          "Fold in ghee-roasted cashews, almonds, and plump raisins, and serve warm or chilled in earthen bowls.",
        duration: 0,
      },
    ],
    variants: ["royal-rasmalai", "delhi-gajar-halwa", "gulab-jamun"],
  },
  {
    id: "fudge-chocolate-brownie",
    title: "Crackly-Top Dark Chocolate Fudge Brownie",
    description:
      "Bakery-style dense, fudgy dark chocolate brownies with a glossy crackled meringue crust, melted butter, and toasted walnut chunks.",
    cuisine: "Continental / Bakery / Dessert",
    category: "Desserts",
    isVeg: false,
    difficulty: "Easy",
    prepTime: "15 mins",
    cookTime: "28 mins",
    prepMinutes: 15,
    cookMinutes: 28,
    spiceLevel: "Mild",
    servings: 6,
    heroImage: "/images/recipes/brownie.jpg",
    ingredients: [
      { name: "Dark Couverture Chocolate (70% chopped)", amount: 180, unit: "g", searchQuery: "Dark Chocolate" },
      { name: "Unsalted Butter", amount: 115, unit: "g", searchQuery: "Unsalted Butter" },
      { name: "Caster Sugar & Eggs", amount: 1, unit: "cup", searchQuery: "Eggs" },
      { name: "Maida (All Purpose Flour) & Cocoa Powder", amount: 0.75, unit: "cup", searchQuery: "Cocoa Powder" },
      { name: "Chopped Toasted Walnuts & Vanilla Extract", amount: 0.5, unit: "cup", searchQuery: "Walnuts" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Preheat Oven & Line Baking Pan",
        instruction:
          "Preheat the oven to 175°C (350°F) and line an 8-inch square baking tin with overhanging parchment paper for easy lifting.",
        duration: 180,
      },
      {
        stepNumber: 2,
        title: "Melt Dark Chocolate & Butter",
        instruction:
          "Melt chopped dark chocolate and unsalted butter together over a gentle double boiler, stirring until silky smooth, then let cool slightly.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Whisk Eggs & Sugar to Ribbon Stage",
        instruction:
          "Beat eggs, caster sugar, and vanilla extract vigorously for 3 minutes until pale, thick, and glossy so the brownies bake with a crackly top.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Fold Chocolate, Flour & Walnuts",
        instruction:
          "Whisk melted chocolate into the egg foam, then gently fold in sifted maida, cocoa powder, a pinch of salt, and toasted walnuts without overmixing.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Bake & Cool Before Slicing",
        instruction:
          "Pour batter into the lined tin and bake for 25–28 minutes until a toothpick emerges with moist fudgy crumbs (not wet batter); cool completely before cutting into squares.",
        duration: 1560,
      },
    ],
    variants: ["delhi-gajar-halwa", "gulab-jamun", "south-indian-filter-coffee"],
  },
  {
    id: "kerala-palada-payasam",
    title: "Kerala Traditional Pink Palada Payasam",
    englishName: "Slow-Caramelized Milk & Rice-Flake Festive Pudding",
    regionalTitles: {
      kerala: "Onam Sadhya Palada Pradhaman (Caramelized Rice-Flake Payasam)",
      delhi: "Kerala Slow-Simmered Milk & Rice-Flake Kheer (Palada Payasam)",
      mumbai: "Kerala Sadhya Pink Milk Payasam (Palada Payasam)",
      hyderabad: "Kerala Palada Payasam (Caramelized Milk Pudding)",
      chennai: "Kerala Palada Payasam",
      bengaluru: "Kerala Sadhya Palada Payasam",
    },
    searchAliases: ["palada payasam", "payasam", "kerala kheer", "onam sweet", "milk pudding"],
    description:
      "Iconic Onam Sadhya dessert where delicate dried rice ada flakes are slow-simmered for an hour in full-cream milk and sugar until naturally blushing pale pink and caramel-rich.",
    cuisine: "South Indian / Kerala / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 15,
    cookMinutes: 50,
    prepTime: "15 mins",
    cookTime: "50 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/kerala-palada-payasam-wiki.jpg",
    ingredients: [
      { name: "Dried Rice Ada Flakes (Palada)", amount: 0.75, unit: "cup", searchQuery: "Rice Ada Flakes" },
      { name: "Full-Cream Whole Milk", amount: 1.5, unit: "liters", searchQuery: "Full Cream Milk" },
      { name: "Sugar (For Caramel & Sweetening)", amount: 0.75, unit: "cup", searchQuery: "Sugar" },
      { name: "Pure Desi Ghee", amount: 1.5, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Green Cardamom Powder & Cashew-Raisin Garnish", amount: 1, unit: "tsp", searchQuery: "Green Cardamom" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Blanch & Rinse Soft Rice Ada Flakes",
        instruction:
          "Boil rice ada flakes in plenty of water for 8 minutes until translucent and tender, drain immediately, and rinse in cold water so flakes stay delicate and non-mushy.",
        duration: 480,
      },
      {
        stepNumber: 2,
        title: "Sauté Ada Flakes Lightly in Desi Ghee",
        instruction:
          "Warm desi ghee in a wide heavy uruli on low heat and toss drained rice ada gently for 2 minutes until lightly coated and fragrant.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Simmer Milk & Ada Slow Until Pink",
        instruction:
          "Pour in full-cream milk, bring to a gentle boil, and slow-simmer uncovered on low heat for 35 minutes stirring frequently until milk reduces by a third and turns pale rosy pink.",
        duration: 2100,
      },
      {
        stepNumber: 4,
        title: "Caramelize Sugar & Fold Gently",
        instruction:
          "Dissolve sugar with cardamom powder into the reduced pink milk (optionally caramelizing 2 tbsp sugar amber first for deeper blush color) and simmer 8 minutes more.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Garnish with Ghee-Toasted Nuts & Serve",
        instruction:
          "Scatter optionally toasted cashews and raisins, rest 10 minutes as payasam thickens silky, and serve warm or chilled.",
        duration: 120,
      },
    ],
    variants: ["kesar-kheer", "mysore-pak", "royal-rasmalai"],
  },
  {
    id: "mysore-pak",
    title: "Melt-in-Mouth Sri Krishna Ghee Mysore Pak",
    englishName: "Rich Roasted Besan, Sugar Syrup & Desi Ghee Fudge",
    regionalTitles: {
      bengaluru: "Mysuru Royal Ghee Mysore Pak (Soft Melt-in-Mouth Besan Fudge)",
      chennai: "Madras Sri Krishna Ghee Mysore Pak",
      hyderabad: "Mysore Ghee Mysore Pak (Besan Fudge)",
      delhi: "Karnataka Rich Ghee & Besan Fudge (Mysore Pak)",
      mumbai: "Ghee-Rich Soft Mysore Pak",
      kolkata: "Royal Ghee Mysore Pak",
    },
    searchAliases: ["mysore pak", "mysorepa", "besan fudge", "karnataka sweet", "diwali mithai"],
    description:
      "Palace-born Mysuru sweet crafted from freshly sifted gram flour (besan) cooked into one-string sugar syrup and flooded generously with hot bubbling desi ghee until melt-in-mouth silky.",
    cuisine: "South Indian / Karnataka / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 10,
    cookMinutes: 25,
    prepTime: "10 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 6,
    heroImage: "/images/recipes/mysore-pak-wiki.jpg",
    ingredients: [
      { name: "Fine Chickpea Flour (Besan, Freshly Sifted)", amount: 1, unit: "cup", searchQuery: "Besan Chickpea Flour" },
      { name: "Pure Melted Desi Ghee", amount: 1.5, unit: "cups", searchQuery: "Desi Ghee" },
      { name: "Granulated Sugar", amount: 1.5, unit: "cups", searchQuery: "Sugar" },
      { name: "Water (For Sugar Syrup)", amount: 0.5, unit: "cup", searchQuery: "Water" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Sift & Lightly Toast Besan in Warm Ghee",
        instruction:
          "Dry-toast sifted besan on lowest flame for 4 minutes without browning until fragrant, cool slightly, and whisk with 1/2 cup warm melted desi ghee into a smooth lump-free paste.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Boil One-String Sugar Syrup",
        instruction:
          "Boil sugar and water in a heavy kadhai for 6 minutes until syrup forms a clean, sticky single-thread string between thumb and forefinger.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Whisk Besan Paste Into Bubbling Syrup",
        instruction:
          "Lower flame and stream the smooth besan-ghee paste slowly into the syrup while stirring continuously to keep everything glossy and lump-free.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Pour Hot Desi Ghee Ladle by Ladle",
        instruction:
          "Keep remaining 1 cup desi ghee hot in another pan and pour 2 tbsp at a time into the bubbling fudge over 7 minutes until mixture foams porous and releases excess ghee at the edges.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Pour Into Greased Tray & Score Warm Squares",
        instruction:
          "Transfer immediately into a ghee-greased tray without pressing down, let cool 12 minutes, slice into clean golden blocks, and cool completely before unmolding.",
        duration: 720,
      },
    ],
    variants: ["gulab-jamun", "andhra-bobbatlu", "kerala-palada-payasam"],
  },
  {
    id: "andhra-bobbatlu",
    title: "Andhra Ghee Bobbatlu (Sweet Lentil Flatbread)",
    englishName: "Cardamom Chana Dal & Jaggery Stuffed Ghee Sweet Roti",
    regionalTitles: {
      hyderabad: "Andhra Ugadi Bobbatlu / Bakshalu (Sweet Jaggery Flatbread)",
      mumbai: "Maharashtrian-Andhra Bobbatlu / Puran Poli",
      bengaluru: "Karnataka Obbattu / Bobbatlu (Sweet Chana Dal Roti)",
      chennai: "Poli / Andhra Bobbatlu (Sweet Lentil Flatbread)",
      delhi: "South Indian Sweet Dal-Jaggery Stuffed Roti (Bobbatlu)",
      kolkata: "Andhra Sweet Lentil Stuffed Roti (Bobbatlu)",
    },
    searchAliases: ["bobbatlu", "bakshalu", "obbattu", "ugadi sweet", "sweet roti", "jaggery flatbread"],
    description:
      "Festive Telugu Ugadi treasure featuring tissue-thin golden flatbreads generously stuffed with creamy cardamom-nutmeg chana dal and organic jaggery poornam, roasted crisp in pure desi ghee.",
    cuisine: "South Indian / Andhra / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 30,
    cookMinutes: 25,
    prepTime: "30 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 6,
    heroImage: "/images/recipes/andhra-bobbatlu-wiki.jpg",
    ingredients: [
      { name: "Chana Dal (Split Bengal Gram, Soaked 1 Hr)", amount: 1, unit: "cup", searchQuery: "Chana Dal" },
      { name: "Grated Organic Jaggery", amount: 1, unit: "cup", searchQuery: "Organic Jaggery" },
      { name: "Fine Chiroti Rava / Maida (For Stretchy Dough)", amount: 1.5, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Pure Desi Ghee (For Roasting) & Cooking Oil (For Resting)", amount: 0.5, unit: "cup", searchQuery: "Desi Ghee" },
      { name: "Green Cardamom, Nutmeg Pinch & Turmeric", amount: 1, unit: "tsp", searchQuery: "Green Cardamom" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Stretchy Turmeric-Oil Dough & Rest",
        instruction:
          "Knead maida (or chiroti rava mix), turmeric pinch, salt pinch, and water into a very soft stretchy dough, submerge lightly in 3 tbsp oil, and rest 25 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Boil Chana Dal Soft & Simmer with Jaggery",
        instruction:
          "Pressure cook chana dal soft without excess water, drain well, and simmer with grated jaggery, cardamom, and nutmeg pinch for 8 minutes until thick and non-sticky.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Grind Smooth Non-Sticky Poornam Balls",
        instruction:
          "Pulse the warm jaggery-dal mixture once cool until silky smooth and roll into golf-ball-sized poornam spheres.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Stuff Dough & Pat Thin on Greased Sheet",
        instruction:
          "Stretch an oiled dough ball into a thin disc, enclose a poornam ball sealing cleanly, and gently pat/roll over greased banana leaf into a paper-thin 7-inch disc.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Roast on Medium-Hot Tawa with Pure Desi Ghee",
        instruction:
          "Flip onto a medium-hot tawa, peel off sheet gently, and roast with generous desi ghee for 90 seconds per side until golden blistered; serve warm with extra ghee.",
        duration: 180,
      },
    ],
    variants: ["maharashtrian-puran-poli", "mysore-pak", "kerala-palada-payasam"],
  },
  {
    id: "maharashtrian-puran-poli",
    title: "Maharashtrian Festive Ghee Puran Poli",
    englishName: "Saffron-Fennel Sweet Jaggery Lentil Stuffed Flatbread",
    regionalTitles: {
      mumbai: "Authentic Maharashtrian Gulachi Puran Poli with Katachi Amti",
      gujarat: "Traditional Puran Poli (Vedmi) with Desi Ghee",
      delhi: "Maharashtrian Sweet Jaggery-Dal Stuffed Paratha (Puran Poli)",
      hyderabad: "Maharashtrian Puran Poli (Sweet Lentil Flatbread)",
      bengaluru: "Maharashtrian Puran Poli / Holige",
      kolkata: "Maharashtrian Sweet Stuffed Puran Poli",
    },
    searchAliases: ["puran poli", "vedmi", "holige", "sweet paratha", "maharashtrian sweet", "gudi padwa"],
    description:
      "Celebrate Holi & Gudi Padwa with ultra-soft wheat-flour puran polis filled with creamy fennel-nutmeg-saffron jaggery chana dal puran, brushed with pure desi ghee and served with warm milk.",
    cuisine: "West Indian / Maharashtrian / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 30,
    cookMinutes: 30,
    prepTime: "30 mins",
    cookTime: "30 mins",
    spiceLevel: "Mild",
    servings: 6,
    heroImage: "/images/recipes/maharashtrian-puran-poli-wiki.jpg",
    ingredients: [
      { name: "Chana Dal (Cooked & Pureed)", amount: 1, unit: "cup", searchQuery: "Chana Dal" },
      { name: "Grated Kolhapuri Jaggery", amount: 1, unit: "cup", searchQuery: "Organic Jaggery" },
      { name: "Whole-Wheat Flour & Maida Mix", amount: 1.75, unit: "cups", searchQuery: "Whole Wheat Atta" },
      { name: "Roasted Fennel Powder, Nutmeg, Cardamom & Saffron", amount: 1.5, unit: "tsp", searchQuery: "Saffron" },
      { name: "Pure Desi Ghee & Warm Milk (For Serving)", amount: 0.35, unit: "cup", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Chana Dal & Kolhapuri Jaggery Puran",
        instruction:
          "Boil soaked chana dal completely soft, drain excess kat broth cleanly, and slow-cook mashed dal with Kolhapuri jaggery, saffron, nutmeg, roasted fennel, and cardamom until spoon stands upright.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Pass Warm Puran Through Fine Mesh Sieve",
        instruction:
          "Grind or pass warm puran through a puran-yantra sieve until feather-light and completely free of granules, then cool into firm puran balls.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Knead Silky Soft Wheat-Turmeric Kanik Dough",
        instruction:
          "Knead whole-wheat atta and maida mix with turmeric, salt pinch, and water until loose and stretchy, rub in 2 tbsp oil, and rest 25 minutes.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Stuff Puran Generously & Roll Evenly",
        instruction:
          "Enclose equal-sized puran balls inside flattened dough cups, pinch off excess top dough, dust lightly in rice flour, and roll thinly so puran spreads edge to edge.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Puff on Hot Tawa & Drench in Desi Ghee",
        instruction:
          "Roast delicately on a hot tawa for 90 seconds per side until speckled brown and lightly puffed, coat generously with desi ghee, and serve warm with milk or katachi amti.",
        duration: 180,
      },
    ],
    variants: ["andhra-bobbatlu", "maharashtrian-misal-pav", "delhi-gajar-halwa"],
  },
  {
    id: "rajasthani-ghewar",
    title: "Jaipuri Honeycomb Malai Ghewar",
    englishName: "Crisp Fried Honeycomb Pastry Soaked in Saffron Syrup & Rabdi",
    regionalTitles: {
      rajasthan: "Jaipuri Shahi Kesar Malai Ghewar (Teej Special Honeycomb Sweet)",
      delhi: "Old Delhi & Jaipur Malai Rabdi Ghewar (Honeycomb Dessert)",
      mumbai: "Rajasthani Crispy Malai Rabdi Ghewar",
      gujarat: "Rajasthani Kesar Malai Ghewar",
      hyderabad: "Jaipuri Malai Ghewar (Crispy Honeycomb Dessert)",
      kolkata: "Rajasthani Malai Ghewar",
    },
    searchAliases: ["ghewar", "ghevar", "malai ghewar", "teej sweet", "rajasthani dessert", "rabdi"],
    description:
      "Intricate lacy golden-crisp Rajasthani honeycomb disc formed by pouring icy batter into bubbling desi ghee, kissed with saffron sugar syrup and crowned with thick rabdi and pistachios.",
    cuisine: "West Indian / Rajasthani / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 25,
    cookMinutes: 35,
    prepTime: "25 mins",
    cookTime: "35 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/rajasthani-ghewar-wiki.jpg",
    ingredients: [
      { name: "All-Purpose Flour (Maida), Cold Milk & Ice-Cold Water", amount: 1.5, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Pure Desi Ghee (For Batter Emulsion & Deep Frying)", amount: 400, unit: "g", searchQuery: "Desi Ghee" },
      { name: "Granulated Sugar, Saffron Strands & Lemon Juice", amount: 1.25, unit: "cups", searchQuery: "Saffron" },
      { name: "Thickened Saffron-Cardamom Rabdi (Malai)", amount: 1, unit: "cup", searchQuery: "Rabdi" },
      { name: "Slivered Pistachios, Almonds & Dried Rose Petals", amount: 3, unit: "tbsp", searchQuery: "Pistachios" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer One-String Saffron Syrup & Thicken Rabdi",
        instruction:
          "Boil sugar, water, saffron, and cardamom for 5 minutes to a sticky one-string syrup; separately ensure chilled cardamom rabdi is thick and spreadable.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Whip Ghee with Ice Cubes & Thin Chilled Batter",
        instruction:
          "Beat 3 tbsp melted desi ghee with ice cubes until pale fluffy butter forms, then gradually whisk in sifted maida, cold milk, ice water, and lemon juice into a thin watery chilled batter.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Pour Thin Batter Drops Into Smoking Desi Ghee",
        instruction:
          "Heat desi ghee halfway up a narrow cylindrical pan with a round steel ring mold; pour thin ladlefuls from 10 inches high into the center every 20 seconds as froth subsides to weave crisp honeycomb.",
        duration: 720,
      },
      {
        stepNumber: 4,
        title: "Fry Crisp Golden & Drain Excess Ghee",
        instruction:
          "Carefully loosen the golden lacy disc with a skewer, press gently down to crisp the top briefly, lift out onto a wire rack over a bowl, and drain 10 minutes.",
        duration: 420,
      },
      {
        stepNumber: 5,
        title: "Drizzle Warm Syrup, Crown with Rabdi & Nuts",
        instruction:
          "Spoon warm saffron syrup evenly over the honeycomb ghewar so it stays crunchy, spread chilled malai rabdi thickly on top, and garnish with pistachios, almonds, and rose petals.",
        duration: 120,
      },
    ],
    variants: ["royal-rasmalai", "rajasthani-dal-baati-churma", "shahi-tukda"],
  },
  {
    id: "goan-sol-kadhi",
    title: "Cooling Konkani & Goan Sol Kadhi",
    englishName: "Chilled Pink Kokum & Spiced Coconut Milk Digestive Drink",
    regionalTitles: {
      goa: "Goan Chilled Kokum & Coconut Milk Sol Kadhi",
      mumbai: "Malvani-Konkani Pink Sol Kadhi (Kokum Coconut Cooler)",
      delhi: "Goan Cooling Coconut & Kokum Spiced Drink (Sol Kadhi)",
      hyderabad: "Goan & Konkani Pink Sol Kadhi (Kokum Coconut Cooler)",
      bengaluru: "Goan Konkani Chilled Sol Kadhi",
      kolkata: "Goan Kokum Coconut Sol Kadhi",
    },
    searchAliases: ["sol kadhi", "solkadhi", "kokum drink", "goan drink", "digestive", "coconut cooler"],
    description:
      "Velvety rose-pink coastal digestive drink blending tangy crimson kokum infusion with fresh first-press coconut milk, crushed garlic, green chili, roasted cumin, and chopped coriander.",
    cuisine: "West Indian / Goan / Vegetarian",
    category: "Beverages",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 20,
    cookMinutes: 0,
    prepTime: "20 mins",
    cookTime: "0 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/goan-sol-kadhi-wiki.jpg",
    ingredients: [
      { name: "Dried Crimson Kokum Petals (Aamsul)", amount: 12, unit: "pcs", searchQuery: "Kokum" },
      { name: "Freshly Grated Coconut (For Thick Coconut Milk)", amount: 2, unit: "cups", searchQuery: "Fresh Coconut" },
      { name: "Crushed Garlic Cloves & Green Chili", amount: 3, unit: "pcs", searchQuery: "Garlic" },
      { name: "Roasted Cumin Powder & Black Salt (Kala Namak)", amount: 1, unit: "tsp", searchQuery: "Cumin Seeds" },
      { name: "Finely Chopped Fresh Coriander & Chilled Water", amount: 2, unit: "cups", searchQuery: "Fresh Coriander" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Steep Dried Kokum Petals in Warm Water",
        instruction:
          "Rinse dried kokum petals gently and soak in 1 cup warm water for 20 minutes, pressing with fingers until deep ruby-crimson tart extract releases, then strain cleanly.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Blend & Press Fresh Coconut Milk with Aromatics",
        instruction:
          "Blend fresh grated coconut with garlic cloves, slit green chili, and 1.5 cups lukewarm water, then squeeze through muslin cloth to extract rich silky coconut milk.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Swirl Crimson Kokum Into Silky Coconut Milk",
        instruction:
          "Pour strained ruby kokum extract slowly into the chilled coconut milk while whisking gently until Sol Kadhi turns an inviting pastel rose-pink.",
        duration: 60,
      },
      {
        stepNumber: 4,
        title: "Season, Chill & Garnish with Fresh Coriander",
        instruction:
          "Stir in roasted cumin powder, black salt, and regular salt, chill thoroughly for 20 minutes, scatter finely chopped fresh coriander, and serve icy cool alongside Goan Fish Curry.",
        duration: 180,
      },
    ],
    variants: ["goan-fish-curry", "goan-prawn-balchao", "punjabi-sweet-lassi"],
  },
  {
    id: "punjabi-sweet-lassi",
    title: "Amritsari Creamy Sweet Punjabi Lassi",
    englishName: "Churned Thick Yogurt Drink Topped with Malai & Pistachios",
    regionalTitles: {
      punjab: "Amritsari Kulhad Peda-Malai Sweet Lassi",
      delhi: "Old Delhi Thick Creamy Sweet Yogurt Lassi",
      mumbai: "Punjabi Kulhad Malai Sweet Lassi",
      hyderabad: "Amritsari Creamy Sweet Yogurt Lassi",
      bengaluru: "Punjabi Sweet Malai Lassi",
      kolkata: "Amritsari Thick Sweet Lassi",
    },
    searchAliases: ["lassi", "sweet lassi", "punjabi lassi", "amritsari lassi", "yogurt drink", "malai lassi"],
    description:
      "Rich, frothy Amritsari kulhad lassi hand-churned from thick chilled dahi, sugar, cardamom, and rose water—crowned generously with fresh clotted malai cream and crushed pistachios.",
    cuisine: "North Indian / Punjabi / Vegetarian",
    category: "Beverages",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 10,
    cookMinutes: 0,
    prepTime: "10 mins",
    cookTime: "0 mins",
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/punjabi-sweet-lassi-wiki.jpg",
    ingredients: [
      { name: "Thick Chilled Full-Cream Curd (Dahi)", amount: 2, unit: "cups", searchQuery: "Fresh Curd" },
      { name: "Powdered Sugar & Cardamom Pinch", amount: 4, unit: "tbsp", searchQuery: "Sugar" },
      { name: "Chilled Milk / Ice Cubes & Rose Water Drops", amount: 0.5, unit: "cup", searchQuery: "Rose Water" },
      { name: "Fresh Clotted Milk Cream (Malai) & Pistachios", amount: 3, unit: "tbsp", searchQuery: "Pistachios" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Churn Thick Chilled Curd with Wooden Madhani",
        instruction:
          "Place chilled full-cream curd in a tall steel vessel and churn briskly with a wooden madhani (or pulse lightly) until ultra-creamy without over-thinning.",
        duration: 120,
      },
      {
        stepNumber: 2,
        title: "Fold Sugar, Cardamom & Rose Water",
        instruction:
          "Add powdered sugar, green cardamom powder, and a few drops of aromatic rose water, whisking briskly until sugar dissolves and thick froth builds on top.",
        duration: 90,
      },
      {
        stepNumber: 3,
        title: "Swirl Cold Milk & Crushed Ice",
        instruction:
          "Pour in chilled milk (or crushed ice) sparingly to keep lassi lush and spoonable, churning 30 seconds more for velvety airy foam.",
        duration: 60,
      },
      {
        stepNumber: 4,
        title: "Pour Into Kulhads & Crown with Malai Cream",
        instruction:
          "Pour frothy lassi into chilled clay kulhads or tall glasses, float a generous spoonful of fresh malai on top, and garnish with slivered pistachios and saffron.",
        duration: 60,
      },
    ],
    variants: ["mango-lassi", "delhi-chole-bhature", "amritsari-kulcha"],
  },
  {
    id: "kashmiri-kahwa",
    title: "Royal Kashmiri Saffron & Almond Kahwa",
    englishName: "Spiced Green Tea Infused with Saffron, Cardamom & Almonds",
    regionalTitles: {
      delhi: "Kashmiri Shahi Kesar & Badam Kahwa (Saffron Spice Tea)",
      punjab: "Royal Kashmiri Saffron & Almond Kahwa Tea",
      mumbai: "Kashmiri Spiced Saffron Almond Kahwa",
      hyderabad: "Royal Kashmiri Saffron & Almond Kahwa",
      bengaluru: "Kashmiri Saffron Almond Green Tea (Kahwa)",
      kolkata: "Kashmiri Shahi Saffron Kahwa",
    },
    searchAliases: ["kahwa", "kashmiri kahwa", "kashmiri tea", "saffron tea", "green tea", "winter drink"],
    description:
      "Golden shimmering Kashmiri celebratory green tea brewed in a samovar with whole cinnamon, bruised cardamom, cloves, rose petals, precious Pampore saffron strands, and slivered almonds.",
    cuisine: "North Indian / Kashmiri / Vegetarian",
    category: "Beverages",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 5,
    cookMinutes: 10,
    prepTime: "5 mins",
    cookTime: "10 mins",
    spiceLevel: "Mild",
    servings: 2,
    heroImage: "/images/recipes/kashmiri-kahwa-wiki.jpg",
    ingredients: [
      { name: "Kashmiri Green Tea Leaves", amount: 1.5, unit: "tsp", searchQuery: "Kashmiri Kahwa Tea" },
      { name: "Bruised Green Cardamom, Cinnamon Stick & Cloves", amount: 4, unit: "pcs", searchQuery: "Green Cardamom" },
      { name: "Pampore Saffron Strands & Dried Rose Petals", amount: 1, unit: "pinch", searchQuery: "Saffron" },
      { name: "Slivered Blanched Almonds & Honey or Sugar", amount: 2, unit: "tbsp", searchQuery: "Almonds" },
      { name: "Filtered Water", amount: 2.5, unit: "cups", searchQuery: "Water" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Whole Spices & Rose Petals in Water",
        instruction:
          "Boil filtered water in a saucepan with bruised green cardamom pods, cinnamon stick, cloves, dried rose petals, and sugar/honey for 5 minutes until deeply aromatic.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Steep Kashmiri Green Tea Off Boil",
        instruction:
          "Remove kettle from heat, stir in Kashmiri green tea leaves, cover tightly, and steep for 2.5 minutes only so tea never turns bitter.",
        duration: 150,
      },
      {
        stepNumber: 3,
        title: "Infuse Warm Pampore Saffron Threads",
        instruction:
          "Crush a pinch of saffron threads with 1 tbsp warm spiced tea liquor in your cup so bright golden-amber color blooms cleanly.",
        duration: 60,
      },
      {
        stepNumber: 4,
        title: "Strain Golden Kahwa Over Slivered Almonds",
        instruction:
          "Place slivered blanched almonds into warmed cups, strain the steaming golden kahwa over them, and serve immediately.",
        duration: 60,
      },
    ],
    variants: ["kadak-masala-chai", "kashmiri-dum-aloo", "himachali-siddu"],
  },
  {
    id: "shahi-tukda",
    title: "Awadhi Royal Shahi Tukda (Rabdi Bread Pudding)",
    englishName: "Ghee-Crisp Saffron Bread Soaked in Thick Cardamom Rabdi",
    regionalTitles: {
      "up-bihar": "Lucknowi Nawab Style Shahi Tukda with Thick Rabdi",
      delhi: "Old Delhi Jama Masjid Shahi Tukda (Fried Bread & Rabdi)",
      hyderabad: "Hyderabadi Double Ka Meetha / Shahi Tukda",
      mumbai: "Mughlai Shahi Tukda with Kesar Rabdi & Nuts",
      kolkata: "Awadhi Royal Shahi Tukda",
      bengaluru: "Royal Shahi Tukda (Saffron Rabdi Dessert)",
    },
    searchAliases: ["shahi tukda", "double ka meetha", "bread pudding", "rabdi dessert", "eid sweet", "lucknowi dessert"],
    description:
      "Sumptuous Mughlai-Awadhi dessert of thick golden ghee-fried bread triangles dunked briefly in saffron-rose sugar syrup, blanketed in velvety malai rabdi, and crowned with toasted nuts.",
    cuisine: "North Indian / Uttar Pradesh / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 15,
    cookMinutes: 30,
    prepTime: "15 mins",
    cookTime: "30 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/shahi-tukda-wiki.jpg",
    ingredients: [
      { name: "Thick White Bread Slices (Crusts Trimmed, Triangles)", amount: 6, unit: "slices", searchQuery: "White Bread" },
      { name: "Full-Cream Whole Milk (For Creamy Rabdi)", amount: 750, unit: "ml", searchQuery: "Full Cream Milk" },
      { name: "Pure Desi Ghee (For Shallow Frying Bread)", amount: 4, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Sugar, Saffron Strands, Cardamom & Rose Water", amount: 0.75, unit: "cup", searchQuery: "Saffron" },
      { name: "Slivered Pistachios, Almonds & Dried Rose Petals", amount: 3, unit: "tbsp", searchQuery: "Pistachios" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Reduce Whole Milk Into Thick Saffron Rabdi",
        instruction:
          "Simmer full-cream milk in a wide heavy kadhai for 20 minutes scraping cream layers down the sides until thickened to half volume, then sweeten with 2 tbsp sugar, saffron, and cardamom.",
        duration: 1200,
      },
      {
        stepNumber: 2,
        title: "Boil Fragrant Rose-Saffron Sugar Syrup",
        instruction:
          "Simmer remaining sugar and 1/2 cup water with saffron and rose water for 5 minutes into a warm sticky glaze without reaching hard candy stage.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Toast Bread Triangles Golden Crisp in Desi Ghee",
        instruction:
          "Shallow-fry trimmed bread triangles in hot desi ghee on medium heat for 2 minutes per side until uniformly deep golden brown and shatteringly crisp.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Dunk Crisp Bread Briefly in Warm Syrup",
        instruction:
          "Dip each crisp fried triangle into warm rose-saffron syrup for 10 seconds per side so edges stay pleasantly crunchy while centers turn juicy.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Blanket with Silky Rabdi & Pistachios",
        instruction:
          "Arrange syrup-glazed triangles on a platter, spoon warm or chilled saffron rabdi generously over them, scatter pistachios, almonds, and rose petals, and serve.",
        duration: 60,
      },
    ],
    variants: ["royal-rasmalai", "awadhi-mutton-biryani", "gulab-jamun"],
  },
  {
    id: "odisha-chhena-poda",
    title: "Authentic Odisha Caramelized Chhena Poda",
    englishName: "Baked Caramelized Cottage Cheese Cheesecake",
    regionalTitles: {
      odisha: "Nayagarh Authentic Baked Chhena Poda (Caramel Cottage Cheesecake)",
      kolkata: "Odisha Baked Burnt Cottage Cheese Cake (Chhena Poda)",
      delhi: "Odisha Baked Caramelized Paneer Cheesecake (Chhena Poda)",
      mumbai: "Odisha Traditional Baked Chhena Poda (Indian Cheesecake)",
      hyderabad: "Odisha Baked Caramelized Chhena Poda",
      bengaluru: "Odisha Baked Chhena Poda Cheesecake",
    },
    searchAliases: ["chhena poda", "chena poda", "odisha sweet", "indian cheesecake", "baked paneer sweet"],
    description:
      "Odisha's signature caramelized baked cottage cheese dessert—freshly curdled warm chhena kneaded with sooji, cardamom, ghee-roasted cashews, and caramelized sugar baked golden-crusty inside banana/sal leaves.",
    cuisine: "East Indian / Odisha / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 40,
    prepTime: "25 mins",
    cookTime: "40 mins",
    spiceLevel: "Mild",
    servings: 6,
    heroImage: "/images/recipes/odisha-chhena-poda-wiki.jpg",
    ingredients: [
      { name: "Freshly Curdled Soft Moist Chhena (Paneer Crumbles)", amount: 400, unit: "g", searchQuery: "Fresh Paneer Chhena" },
      { name: "Fine Semolina (Sooji) & Sugar (For Batter & Caramel)", amount: 1, unit: "cup", searchQuery: "Sugar" },
      { name: "Pure Desi Ghee, Cashews & Golden Raisins", amount: 3, unit: "tbsp", searchQuery: "Desi Ghee" },
      { name: "Green Cardamom Powder & Reserved Whey Water", amount: 0.25, unit: "cup", searchQuery: "Green Cardamom" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Soft Moist Chhena Completely Smooth",
        instruction:
          "Knead fresh drained warm chhena with the heel of your palm for 5 minutes until creamy smooth, then blend in 2 tbsp fine sooji, sugar, cardamom powder, and reserved whey until cake-batter smooth.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Caramelize Tin Base & Fold Roasted Nuts",
        instruction:
          "Melt 2 tbsp sugar gently in a heavy baking pan until deep amber caramel coats the bottom; toast cashews and raisins in desi ghee and fold into the smooth chhena batter.",
        duration: 240,
      },
      {
        stepNumber: 3,
        title: "Transfer Batter Into Caramel-Lined Pan",
        instruction:
          "Brush tin sides with desi ghee (or line with banana leaf), pour the creamy chhena batter evenly over the set caramel, and tap gently to level.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Bake Slow Until Deep Crust & Moist Center",
        instruction:
          "Bake at 180°C for 35–40 minutes until the top turns deeply caramelized golden brown and a skewer emerges cleanly from the spongy moist center.",
        duration: 2100,
      },
      {
        stepNumber: 5,
        title: "Cool Completely, Invert & Slice Wedges",
        instruction:
          "Cool chhena poda completely in the pan so caramel glaze firms, invert onto a serving plate, slice into rich rustic wedges, and serve.",
        duration: 300,
      },
    ],
    variants: ["bengali-rasgulla", "odisha-dalma", "royal-rasmalai"],
  },
  {
    id: "bengali-rasgulla",
    title: "Spongy Bengali White Rasgulla",
    englishName: "Syrup-Soaked Feather-Light Chhena Cheese Dumplings",
    regionalTitles: {
      kolkata: "Kolkata Spongy Nolen / White Roshogolla",
      odisha: "Odisha Pahala Soft Golden-White Rasagola",
      delhi: "Bengali Soft Spongy White Rasgulla",
      mumbai: "Bengali Spongy Chhena Rasgulla",
      hyderabad: "Bengali Spongy White Rasgulla",
      bengaluru: "Bengali Soft Spongy Rasgulla",
    },
    searchAliases: ["rasgulla", "roshogolla", "rasagola", "bengali sweet", "mithai", "chhena"],
    description:
      "Cloud-soft, juicy snow-white chhena spheres kneaded silky smooth and poached bubbling in light cardamom sugar syrup until doubled in size and wonderfully spongy.",
    cuisine: "East Indian / Bengali / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Hard",
    prepMinutes: 25,
    cookMinutes: 20,
    prepTime: "25 mins",
    cookTime: "20 mins",
    spiceLevel: "Mild",
    servings: 6,
    heroImage: "/images/recipes/bengali-rasgulla-wiki.jpg",
    ingredients: [
      { name: "Cow Milk Fresh Chhena (Lightly Pressed 30 Mins)", amount: 300, unit: "g", searchQuery: "Cow Milk" },
      { name: "Granulated Sugar", amount: 1.5, unit: "cups", searchQuery: "Sugar" },
      { name: "Drinking Water (For Light Boiling Syrup)", amount: 5, unit: "cups", searchQuery: "Water" },
      { name: "Fine Cornflour / Maida Pinch & Cardamom Pods", amount: 1, unit: "tsp", searchQuery: "Green Cardamom" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Chhena with Heel of Palm Until Silky",
        instruction:
          "Knead drained moist cow-milk chhena on a flat plate with the heel of your palm for 8 minutes until completely smooth, non-grainy, and butter-soft, kneading in 1 tsp cornflour pinch at the end.",
        duration: 480,
      },
      {
        stepNumber: 2,
        title: "Roll Crack-Free Smooth Chhena Spheres",
        instruction:
          "Divide smooth chhena into 14 equal marble portions and roll gently between palms into perfectly glossy, crack-free balls.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Bring Thin Cardamom Sugar Syrup to Rolling Boil",
        instruction:
          "Boil sugar, 5 cups water, and crushed cardamom pods in a wide tall pot over high flame until frothy rolling bubbles form.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Poach Covered on High Flame Until Doubled",
        instruction:
          "Drop chhena balls one by one into the rolling boil, cover immediately, and boil briskly on high flame for 12 minutes without opening lid for the first 8 minutes until balls double in size.",
        duration: 720,
      },
      {
        stepNumber: 5,
        title: "Chill & Rest Submerged Until Juicy Spongy",
        instruction:
          "Uncover and simmer gently 4 minutes more so rasgullas sink halfway cleanly, rest in syrup for 2 hours to drink in sweetness, and serve chilled or warm.",
        duration: 240,
      },
    ],
    variants: ["royal-rasmalai", "odisha-chhena-poda", "gulab-jamun"],
  },
  {
    id: "mp-malpua",
    title: "Crispy Rajasthani-MP Rabdi Malpua",
    englishName: "Syrup-Soaked Crispy-Edged Fennel Pancakes with Rabdi",
    regionalTitles: {
      mp: "Malwa-Ujjain Festive Desi Ghee Rabdi Malpua",
      rajasthan: "Pushkar Crispy Desi Ghee Malpua with Thick Rabdi",
      delhi: "Old Delhi Crisp Ghee Rabdi Malpua",
      mumbai: "Malpua with Saffron-Pistachio Rabdi",
      hyderabad: "Crispy Saffron Sugar-Syrup Malpua with Rabdi",
      kolkata: "Festive Fennel-Cardamom Malpua with Rabdi",
    },
    searchAliases: ["malpua", "rabdi malpua", "indian pancake", "pushkar sweet", "holi sweet", "diwali dessert"],
    description:
      "Lacy, crisp-edged golden pancakes crafted from milk-reduced maida, khoya, and fennel seeds fried in shallow desi ghee, drenched in saffron-cardamom syrup and topped with thick rabdi.",
    cuisine: "Central Indian / Madhya Pradesh / Vegetarian",
    category: "Desserts",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/mp-malpua-wiki.jpg",
    ingredients: [
      { name: "All-Purpose Flour (Maida) & Fine Sooji", amount: 1.25, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Thin Pouring Rabdi / Reduced Milk & Crumbled Khoya", amount: 1.25, unit: "cups", searchQuery: "Khoya Mawa" },
      { name: "Sugar, Saffron Strands & Cardamom (For Syrup)", amount: 1, unit: "cup", searchQuery: "Saffron" },
      { name: "Crushed Fennel Seeds (Saunf) & Black Peppercorn Pinch", amount: 1, unit: "tsp", searchQuery: "Fennel Seeds" },
      { name: "Pure Desi Ghee (For Shallow Frying) & Pistachios", amount: 0.75, unit: "cup", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Prepare Warm Sticky Saffron-Cardamom Syrup",
        instruction:
          "Boil sugar, 3/4 cup water, crushed cardamom, and saffron strands for 5 minutes until sticky and glossy without turning thick, keeping warm off heat.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Whisk Smooth Khoya-Rabdi Pancake Batter",
        instruction:
          "Whisk crumbled khoya/thin rabdi with maida, 2 tbsp fine sooji, crushed fennel seeds, pepper pinch, and warm milk into a silky pouring batter and rest 15 minutes.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Pour & Fry Lace-Edged Malpuas in Shallow Ghee",
        instruction:
          "Heat desi ghee 1/2-inch deep in a wide flat jalebi-tawa on medium-low flame, pour small ladlefuls gently so batter spreads into lacy rounds, and fry 2 minutes per side until crisp golden edges form.",
        duration: 480,
      },
      {
        stepNumber: 4,
        title: "Soak Hot Malpuas in Saffron Syrup",
        instruction:
          "Drain excess ghee cleanly and submerge hot crisp malpuas in warm saffron syrup for 2 minutes until glistening juicy while retaining crisp caramelized lace.",
        duration: 120,
      },
      {
        stepNumber: 5,
        title: "Top with Thick Rabdi & Slivered Pistachios",
        instruction:
          "Plate warm syrupy malpuas overlapping slightly, spoon thick chilled rabdi over top, and finish with slivered pistachios and rose petals.",
        duration: 60,
      },
    ],
    variants: ["gulab-jamun", "shahi-tukda", "mp-dal-bafla"],
  },
];
