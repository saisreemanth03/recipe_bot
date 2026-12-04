import type { Recipe } from "./types";

export const EAST_NORTHEAST_RECIPES: Recipe[] = [
  {
    id: "bengali-macher-jhol",
    title: "Traditional Bengali Macher Jhol (Fish Curry)",
    englishName: "Mustard-Oil Light Bengali Fish & Potato Curry",
    regionalTitles: {
      kolkata: "Authentic Bengali Macher Jhol (Fish & Potato Curry)",
      delhi: "Bengali Machli Curry (Macher Jhol Fish Stew)",
      mumbai: "Bengali Style Fish & Potato Curry (Macher Jhol)",
      hyderabad: "Bengali Chepala Curry / Fish Stew (Macher Jhol)",
      bengaluru: "Bengali Meen / Fish & Potato Curry (Macher Jhol)",
      chennai: "Bengali Meen Kuzhambu / Fish Curry (Macher Jhol)",
    },
    searchAliases: ["fish", "fish curry", "macher jhol", "maach", "machli", "bengali fish", "rohu"],
    description:
      "Light, soulful Bengali Rohu fish curry simmered in pungent mustard oil with kalonji, golden potato wedges, ripe tomatoes, turmeric, and slit green chilies.",
    cuisine: "Bengali / East Indian / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "15 mins",
    cookTime: "25 mins",
    prepMinutes: 15,
    cookMinutes: 25,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/bengali-macher-jhol-wiki.jpg",
    ingredients: [
      { name: "Fresh Rohu or Katla Fish Steaks", amount: 500, unit: "g", searchQuery: "Rohu Fish Steaks" },
      { name: "Kachi Ghani Mustard Oil", amount: 4, unit: "tbsp", searchQuery: "Mustard Oil" },
      { name: "Potato Wedges & Ripe Chopped Tomatoes", amount: 2, unit: "cups", searchQuery: "Potatoes" },
      { name: "Kalonji (Nigella Seeds), Bay Leaf & Green Chilies", amount: 1.5, unit: "tbsp", searchQuery: "Kalonji Seeds" },
      { name: "Cumin Powder, Ginger Paste & Turmeric", amount: 1.5, unit: "tbsp", searchQuery: "Cumin Powder" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate & Lightly Fry Fish in Mustard Oil",
        instruction:
          "Rub fish steaks with turmeric and salt for 10 minutes, then shallow-fry in smoking hot mustard oil on medium-high flame for 2 minutes per side until lightly golden; set aside.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Brown Potato Wedges & Temper Kalonji",
        instruction:
          "In the same mustard oil, fry potato wedges until pale gold and scoop out. Temper kalonji (nigella seeds), bay leaf, and slit green chilies until fragrant.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Cook Ginger-Cumin-Tomato Masala",
        instruction:
          "Stir in ginger paste, roasted cumin powder, turmeric, and chopped tomatoes with a splash of water; cook on medium heat for 5 minutes until tomatoes melt.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Simmer Potato Broth Until Tender",
        instruction:
          "Return fried potato wedges with 2 cups warm water and salt; cover and boil on medium flame for 8 minutes until potatoes are nearly fork-tender.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Gently Poach Fish & Finish with Coriander",
        instruction:
          "Slide fried fish steaks into the simmering jhol without stirring roughly, simmer 5 minutes so fish absorbs the light broth, garnish with fresh coriander, and serve with steamed rice.",
        duration: 300,
      },
    ],
    variants: ["nellore-chepala-pulusu", "kolkata-chicken-biryani", "andhra-royyala-iguru"],
  },
  {
    id: "kolkata-chicken-biryani",
    title: "Royal Kolkata Chicken Biryani",
    englishName: "Fragrant Rose-Water Chicken & Braised Potato Biryani",
    searchAliases: ["biryani", "chicken biryani", "kolkata biryani", "aloo biryani"],
    description:
      "Subtly spiced Awadhi-style aromatic basmati rice biryani layered with marinated chicken, melt-in-mouth braised potato halves, boiled eggs, kewra, and saffron.",
    cuisine: "Bengali / Mughlai / Non-Veg",
    category: "Biryani",
    isVeg: false,
    difficulty: "Hard",
    prepTime: "30 mins",
    cookTime: "50 mins",
    prepMinutes: 30,
    cookMinutes: 50,
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/kolkata-biryani.jpg",
    ingredients: [
      { name: "Long Grain Basmati Rice", amount: 500, unit: "g", searchQuery: "Basmati Rice" },
      { name: "Marinated Chicken (Curry cut)", amount: 650, unit: "g", searchQuery: "Chicken Curry Cut" },
      { name: "Large Boiled Potatoes (halved & fried golden)", amount: 4, unit: "pcs", searchQuery: "Potatoes" },
      { name: "Hard Boiled Eggs", amount: 4, unit: "pcs", searchQuery: "Eggs" },
      { name: "Kewra Water, Rose Water, Birista & Saffron Milk", amount: 0.5, unit: "cup", searchQuery: "Saffron" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Braise Spiced Golden Potatoes",
        instruction:
          "Parboil halved large potatoes in salted turmeric water for 6 minutes, drain, and shallow-fry in ghee until crisp golden outside while tender inside.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Marinate & Simmer Chicken Yakhni",
        instruction:
          "Marinate chicken with curd, ginger-garlic paste, fried onions (birista), white pepper, nutmeg-mace powder, and chili, then simmer covered on medium heat for 15 minutes until rich yakhni forms.",
        duration: 900,
      },
      {
        stepNumber: 3,
        title: "Parboil Basmati Rice to 70% Doneness",
        instruction:
          "Boil soaked basmati rice with bay leaf, cardamom, cloves, and salt for 5 minutes until 70% cooked with a firm bite, then drain completely.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Layer Chicken, Braised Aloo, Eggs & Rice",
        instruction:
          "Arrange chicken gravy, golden potato halves, and peeled boiled eggs at the bottom of a heavy handi, blanket with parboiled rice, and drizzle saffron milk, kewra water, rose water, and melted ghee.",
        duration: 240,
      },
      {
        stepNumber: 5,
        title: "Slow Dum Steam on Tawa & Rest",
        instruction:
          "Seal the handi lid tightly, place over a heavy tawa on lowest flame for 25 minutes, rest 10 minutes undisturbed, and serve each plate with chicken, egg, and golden potato.",
        duration: 1500,
      },
    ],
    variants: ["hyderabadi-dum-biryani", "bengali-macher-jhol", "kolkata-chicken-kathi-roll"],
  },
  {
    id: "kolkata-chicken-kathi-roll",
    title: "Park Street Kolkata Chicken Kathi Roll",
    englishName: "Egg-Lined Flaky Paratha Chicken Wrap",
    searchAliases: ["kathi roll", "kati roll", "chicken roll", "frankie", "wrap", "paratha roll"],
    description:
      "Flaky lachha paratha layered with a crisp fried egg, stuffed with smoky spiced chicken tikka, crunchy sliced onions, green chilies, and chaat masala.",
    cuisine: "Bengali / Kolkata Street Food / Non-Veg",
    category: "Street Food",
    isVeg: false,
    difficulty: "Medium",
    prepTime: "20 mins",
    cookTime: "20 mins",
    prepMinutes: 20,
    cookMinutes: 20,
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/kolkata-chicken-kathi-roll-wiki.jpg",
    ingredients: [
      { name: "Boneless Chicken Tikka Cubes", amount: 350, unit: "g", searchQuery: "Boneless Chicken" },
      { name: "Flaky Lachha Parathas", amount: 3, unit: "pcs", searchQuery: "Malabar Parotta" },
      { name: "Fresh Eggs", amount: 3, unit: "pcs", searchQuery: "Eggs" },
      { name: "Curd, Ginger-Garlic & Garam Masala", amount: 0.5, unit: "cup", searchQuery: "Fresh Curd Yogurt" },
      { name: "Sliced Red Onions, Chaat Masala & Green Chutney", amount: 1.5, unit: "cups", searchQuery: "Red Onion" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Chicken Tikka Cubes",
        instruction:
          "Toss boneless chicken cubes with thick curd, ginger-garlic paste, Kashmiri chili powder, garam masala, turmeric, and lemon juice; rest 15 minutes.",
        duration: 300,
      },
      {
        stepNumber: 2,
        title: "Char-Sear Chicken on High Heat",
        instruction:
          "Heat oil in a skillet on medium-high flame and sear marinated chicken for 7–8 minutes, turning occasionally until smoky charred edges appear and chicken is cooked through.",
        duration: 480,
      },
      {
        stepNumber: 3,
        title: "Crisp Lachha Paratha on Tawa",
        instruction:
          "Cook each lachha paratha on a hot tawa with ghee on both sides until flaky layers separate and turn golden crisp.",
        duration: 240,
      },
      {
        stepNumber: 4,
        title: "Set Beaten Egg onto Paratha",
        instruction:
          "Pour 1 beaten salted egg onto the tawa, immediately press the hot paratha on top, flip after 45 seconds, and cook briefly until the egg omelette bonds cleanly.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Stuff, Roll & Wrap Tightly",
        instruction:
          "Line smoky chicken tikka down the egg side, top with sliced red onions, green chutney, chaat masala, and lemon juice, roll tightly in parchment, and serve hot.",
        duration: 0,
      },
    ],
    variants: ["kolkata-chicken-biryani", "chicken-shawarma", "mumbai-vada-pav"],
  },
  {
    id: "bihari-litti-chokha",
    title: "Bihari Roasted Litti Chokha",
    englishName: "Ghee-Dipped Sattu Wheat Balls with Smoky Brinjal-Tomato Mash",
    regionalTitles: {
      "up-bihar": "Magadh Style Charcoal-Roasted Litti Chokha (Sattu & Baingan Mash)",
      delhi: "Bihari Sattu-Stuffed Roasted Dough Balls & Brinjal Mash (Litti Chokha)",
      mumbai: "Bihari Roasted Sattu Wheat Balls & Smoky Mash (Litti Chokha)",
      hyderabad: "Bihari Roasted Sattu Litti & Smoky Brinjal Chokha",
      kolkata: "Bihari Roasted Litti Chokha (Sattu Litti & Baingan Chokha)",
      bengaluru: "Bihari Roasted Litti Chokha",
    },
    searchAliases: ["litti chokha", "litti", "sattu", "bihari", "baingan chokha", "smoky brinjal"],
    description:
      "Smoky Bihari signature combining crisp charred whole-wheat dough balls stuffed with tangy pickled sattu (roasted gram flour), drenched in desi ghee alongside charred brinjal-tomato-potato chokha.",
    cuisine: "East Indian / Bihari / Vegetarian",
    category: "Breads",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 25,
    cookMinutes: 35,
    prepTime: "25 mins",
    cookTime: "35 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/bihari-litti-chokha-wiki.jpg",
    ingredients: [
      { name: "Whole-Wheat Flour (Atta) & Roasted Chickpea Flour (Sattu)", amount: 3, unit: "cups", searchQuery: "Sattu Flour" },
      { name: "Large Round Brinjal (Eggplant), Tomatoes & Boiled Potatoes", amount: 650, unit: "g", searchQuery: "Large Brinjal" },
      { name: "Mustard Oil, Mango Pickle Masala (Achar) & Lemon Juice", amount: 4, unit: "tbsp", searchQuery: "Mustard Oil" },
      { name: "Finely Chopped Garlic, Ginger, Green Chilies & Onions", amount: 1, unit: "cup", searchQuery: "Garlic" },
      { name: "Ajwain, Kalonji, Coriander & Pure Melted Desi Ghee", amount: 5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Fire-Roast Brinjal & Tomatoes for Smoky Chokha",
        instruction:
          "Rub large round brinjal (slit with garlic cloves tucked inside) and tomatoes with mustard oil, roast directly over open gas flame turning every 2 minutes until blistered black and collapsed soft.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Mash Charred Veggies with Raw Mustard Oil",
        instruction:
          "Peel charred skins cleanly, mash roasted brinjal and tomatoes with boiled potatoes, finely chopped onions, green chilies, garlic, fresh coriander, salt, and 2 tbsp pungent raw mustard oil.",
        duration: 180,
      },
      {
        stepNumber: 3,
        title: "Mix Tangy Pickled Sattu Stuffing",
        instruction:
          "Toss roasted sattu flour with ajwain, kalonji, mango pickle masala with oil, chopped ginger-garlic, green chili, coriander, lemon juice, mustard oil, and salt until crumbly moist.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Knead Stiff Wheat Dough & Enclose Sattu",
        instruction:
          "Knead whole-wheat atta with ajwain, 1 tbsp ghee, salt, and water into a firm dough; cup into bowls, stuff generously with sattu masala, and seal tightly into smooth round balls.",
        duration: 300,
      },
      {
        stepNumber: 5,
        title: "Roast Littis Until Cracked & Dunk in Desi Ghee",
        instruction:
          "Bake or pan-roast stuffed littis over medium-low heat (turning often in an appe pan, tawa, or 200°C oven) for 20 minutes until golden and naturally cracked; crack gently, dip in hot desi ghee, and serve beside smoky chokha.",
        duration: 1200,
      },
    ],
    variants: ["rajasthani-dal-baati-churma", "bengali-luchi-aloor-dum", "banarasi-tamatar-chaat"],
  },
  {
    id: "bengali-kosha-mangsho",
    title: "Bengali Sunday Kosha Mangsho (Slow-Braised Mutton)",
    englishName: "Dark Caramelized Bengali Spiced Goat Mutton Curry",
    regionalTitles: {
      kolkata: "Authentic Kolkata Golbari Style Kosha Mangsho",
      delhi: "Bengali Slow-Braised Dark Mutton Curry (Kosha Mangsho)",
      mumbai: "Bengali Dark Caramelized Mutton Curry (Kosha Mangsho)",
      hyderabad: "Bengali Slow-Roasted Mutton Curry (Kosha Mangsho)",
      bengaluru: "Bengali Slow-Braised Mutton (Kosha Mangsho)",
      odisha: "Bengali-Odia Slow-Braised Kosha Mangsho",
    },
    searchAliases: ["kosha mangsho", "mutton curry", "bengali mutton", "golbari", "luchi mangsho", "goat curry"],
    description:
      "Iconic Sunday Bengali feast dish where yogurt-mustard-marinated goat mutton is bhuno-braised low and slow with caramelized onions, whole spices, and zero extra water until mahogany-dark and velvety.",
    cuisine: "East Indian / Bengali / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Hard",
    prepMinutes: 35,
    cookMinutes: 55,
    prepTime: "35 mins",
    cookTime: "55 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/bengali-kosha-mangsho-wiki.jpg",
    ingredients: [
      { name: "Bone-In Goat Mutton (Curry Cut)", amount: 750, unit: "g", searchQuery: "Goat Mutton" },
      { name: "Kachi Ghani Mustard Oil", amount: 5, unit: "tbsp", searchQuery: "Mustard Oil" },
      { name: "Thinly Sliced Onions & Ginger-Garlic-Green Chili Paste", amount: 3, unit: "cups", searchQuery: "Red Onion" },
      { name: "Whisked Curd, Kashmiri Chili, Cumin & Coriander", amount: 0.75, unit: "cup", searchQuery: "Fresh Curd" },
      { name: "Tej Patta (Bay Leaf), Garam Masala, Sugar Pinch & Desi Ghee", amount: 2.5, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate Mutton in Curd, Mustard Oil & Aromatics",
        instruction:
          "Coat goat mutton thoroughly with whisked curd, ginger-garlic-green chili paste, turmeric, Kashmiri chili, cumin, coriander, and 2 tbsp raw mustard oil; rest 30 minutes.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Caramelize Onions Slow in Smoked Mustard Oil",
        instruction:
          "Heat remaining mustard oil until smoking, lower flame, bloom bay leaf, cardamom, cinnamon, and a sugar pinch, and fry sliced onions patiently for 12 minutes until deep golden brown.",
        duration: 720,
      },
      {
        stepNumber: 3,
        title: "High-Heat Koshano Sear with Marinated Mutton",
        instruction:
          "Add marinated mutton with every bit of marinade onto the browned onions and sear uncovered on medium-high flame for 12 minutes, scraping the pot bottom as moisture releases and evaporates.",
        duration: 720,
      },
      {
        stepNumber: 4,
        title: "Slow-Braise Covered in Meat's Own Juices",
        instruction:
          "Lower flame to minimum, cover with a heavy rimmed lid topped with hot water (or add just 1/2 cup warm water if dry), and braise for 30 minutes stirring every 8 minutes until dark mahogany and fork-tender.",
        duration: 1800,
      },
      {
        stepNumber: 5,
        title: "Finish with Bengali Garam Masala & Desi Ghee",
        instruction:
          "Stir in freshly ground Bengali shahi garam masala (cardamom-clove-cinnamon) and 1 tbsp desi ghee, rest 5 minutes covered, and serve with hot puffed Luchi or Basanti Pulao.",
        duration: 300,
      },
    ],
    variants: ["bengali-luchi-aloor-dum", "kolkata-chicken-biryani", "kashmiri-rogan-josh"],
  },
  {
    id: "bengali-luchi-aloor-dum",
    title: "Bengali Puffed Luchi & Spiced Aloor Dum",
    englishName: "Fluffy White Fried Puris with Hing-Fennel Baby Potato Curry",
    regionalTitles: {
      kolkata: "Phulko Luchi & Niramish Hing-er Aloor Dum",
      delhi: "Bengali White Puris & Kashmiri-Spiced Potato Curry (Luchi Aloor Dum)",
      mumbai: "Bengali Puffed Luchi with Hing-Spiced Baby Potato Curry",
      hyderabad: "Bengali Fluffy Luchi & Spiced Baby Potato Curry",
      bengaluru: "Bengali Luchi & Niramish Aloor Dum",
      odisha: "Bengali Luchi & Spiced Aloor Dum",
    },
    searchAliases: ["luchi", "aloor dum", "luchi aloor dum", "puri bhaji", "bengali breakfast", "potato curry"],
    description:
      "Beloved Sunday Bengali breakfast duo pairing snow-white balloon-puffed maida luchis with aromatic no-onion no-garlic roasted cumin, hing, ginger, and tomato baby potato curry.",
    cuisine: "East Indian / Bengali / Vegetarian",
    category: "Breakfast",
    isVeg: true,
    difficulty: "Medium",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Medium",
    servings: 4,
    heroImage: "/images/recipes/bengali-luchi-aloor-dum-wiki.jpg",
    ingredients: [
      { name: "All-Purpose Flour (Maida, For Luchi)", amount: 2.5, unit: "cups", searchQuery: "Maida Flour" },
      { name: "Parboiled Baby Potatoes (Pricked)", amount: 500, unit: "g", searchQuery: "Baby Potatoes" },
      { name: "Pureed Tomatoes, Ginger Paste & Green Chilies", amount: 1.5, unit: "cups", searchQuery: "Tomatoes" },
      { name: "Bengali Bhaja Masala (Roasted Cumin-Coriander), Kashmiri Chili & Hing", amount: 2.5, unit: "tbsp", searchQuery: "Cumin Seeds" },
      { name: "Mustard Oil, Sugar Pinch, Desi Ghee & Oil for Frying", amount: 400, unit: "ml", searchQuery: "Mustard Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Knead Smooth Ghee-Moyan Luchi Dough",
        instruction:
          "Rub 2 tbsp desi ghee, salt, and a pinch of sugar into maida, knead with warm water into a soft smooth dough, coat lightly in oil, and rest covered 20 minutes.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Pan-Roast Pricked Baby Potatoes Golden",
        instruction:
          "Heat mustard oil in a kadhai and roast boiled peeled baby potatoes with turmeric and salt for 6 minutes until lightly golden blistered outside, then transfer out.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Bhuno Hing, Ginger & Tomato-Bhaja Masala",
        instruction:
          "Temper bay leaf, whole cumin, and generous hing in remaining mustard oil, sauté ginger paste and tomato puree with Kashmiri chili, roasted cumin, and sugar pinch until oil glistens.",
        duration: 300,
      },
      {
        stepNumber: 4,
        title: "Simmer Aloor Dum Thick & Glossy",
        instruction:
          "Return golden baby potatoes with 1 cup hot water, cover, and simmer on medium-low heat for 8 minutes until gravy clings silky red; finish with desi ghee and Bengali garam masala.",
        duration: 480,
      },
      {
        stepNumber: 5,
        title: "Roll & Puff Snow-White Luchis in Hot Oil",
        instruction:
          "Roll rested dough balls evenly into thin 4.5-inch discs without dry flour, slide into hot oil pressing gently with a slotted spoon until each puffs into a snow-white balloon, and drain hot.",
        duration: 360,
      },
    ],
    variants: ["bengali-kosha-mangsho", "kashmiri-dum-aloo", "delhi-chole-bhature"],
  },
  {
    id: "odisha-dalma",
    title: "Odisha Temple-Style Panchforan Dalma",
    englishName: "Nutritious Roasted-Cumin Lentil & Mixed Vegetable Stew",
    regionalTitles: {
      odisha: "Authentic Odia Puri Temple Style Dalma (Dal & Root Vegetables)",
      kolkata: "Odisha Temple Style Mixed Veg Lentil Stew (Odia Dalma)",
      delhi: "Odisha Mixed Vegetable Toor Dal Stew (Panchforan Dalma)",
      mumbai: "Odisha Style Lentils & Vegetable Stew (Dalma)",
      hyderabad: "Odisha Mixed Vegetable Toor Dal Stew (Dalma)",
      bengaluru: "Odisha Temple Style Veg Toor Dal (Dalma)",
    },
    searchAliases: ["dalma", "odisha food", "odia dal", "jagannath", "no onion garlic dal", "healthy dal"],
    description:
      "Wholesome, fragrant Odia staple simmering split toor/chana dal with raw papaya, pumpkin, sweet potato, and brinjal—crowned with panchforan ghee tempering, grated coconut, and roasted jeera-chili powder.",
    cuisine: "East Indian / Odisha / Vegetarian",
    category: "Curries",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 20,
    cookMinutes: 25,
    prepTime: "20 mins",
    cookTime: "25 mins",
    spiceLevel: "Mild",
    servings: 4,
    heroImage: "/images/recipes/odisha-dalma-wiki.jpg",
    ingredients: [
      { name: "Toor Dal (Pigeon Peas) & Chana Dal Pinch", amount: 1, unit: "cup", searchQuery: "Toor Dal" },
      { name: "Cubed Pumpkin, Raw Papaya, Potato & Brinjal", amount: 450, unit: "g", searchQuery: "Pumpkin" },
      { name: "Freshly Grated Coconut & Crushed Ginger", amount: 0.5, unit: "cup", searchQuery: "Fresh Coconut" },
      { name: "Panchforan Five-Spice Blend & Dried Red Chilies", amount: 1.5, unit: "tbsp", searchQuery: "Panch Phoran" },
      { name: "Roasted Cumin-Red Chili Powder (Bhaja Jeera-Lanka Gunda)", amount: 1, unit: "tbsp", searchQuery: "Cumin Seeds" },
      { name: "Pure Desi Ghee, Hing, Bay Leaf & Turmeric", amount: 2, unit: "tbsp", searchQuery: "Desi Ghee" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Simmer Lentils & Chunky Vegetables Together",
        instruction:
          "Boil rinsed toor dal and chana dal with cubed pumpkin, raw papaya, sweet potato, brinjal, crushed ginger, turmeric, salt, and 3.5 cups water until dal splits soft yet chunky veggies remain intact.",
        duration: 720,
      },
      {
        stepNumber: 2,
        title: "Dry Roast & Crush Bhaja Jeera-Lanka Gunda",
        instruction:
          "Dry-roast whole cumin seeds and dried red chilies in a small pan until crackling smoky, cool 1 minute, and grind coarsely into the signature Odia aromatic spice finish.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Sizzle Panchforan & Hing Desi Ghee Tadka",
        instruction:
          "Heat desi ghee in a tadka pan and crackle panchforan spices (cumin, mustard, fenugreek, fennel, nigella), dried red chilies, bay leaf, and a pinch of hing.",
        duration: 90,
      },
      {
        stepNumber: 4,
        title: "Pour Tempering & Fold Fresh Grated Coconut",
        instruction:
          "Pour the fragrant ghee panchforan tempering directly into simmering dalma, fold in freshly grated coconut, and simmer gently for 3 minutes.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Dust Roasted Cumin-Chili Powder & Serve Hot",
        instruction:
          "Sprinkle freshly pounded bhaja jeera-lanka gunda and chopped coriander over steaming bowls and serve with rice or rotis.",
        duration: 60,
      },
    ],
    variants: ["andhra-tomato-pappu", "odisha-chhena-poda", "karnataka-bisi-bele-bath"],
  },
  {
    id: "assamese-masor-tenga",
    title: "Assamese Masor Tenga (Tangy Tomato Fish Curry)",
    englishName: "Light Refreshing Assamese Tangy Tomato & Lemon Fish Curry",
    regionalTitles: {
      northeast: "Axomiya Bilahi-Ou Tenga Masor Jhol (Assamese Tangy Fish Curry)",
      kolkata: "Assamese Tangy Tomato-Lemon Fish Curry (Masor Tenga)",
      delhi: "Assamese Light Tangy Fish Curry (Masor Tenga)",
      mumbai: "Assamese Tangy Tomato & Lemon Fish Curry (Masor Tenga)",
      hyderabad: "Assamese Tangy Tomato Fish Stew (Masor Tenga)",
      bengaluru: "Assamese Tangy Tomato Fish Curry (Masor Tenga)",
    },
    searchAliases: ["masor tenga", "assamese fish curry", "tangy fish", "tenga", "rohu fish", "assam"],
    description:
      "Signature soul-soothing Assamese summer curry: turmeric-seared rohu steaks poached in a light, punchy broth of ripe tomatoes, crushed garlic, fenugreek, and fragrant Kaji Nemu lime juice.",
    cuisine: "East & Northeast / Assamese / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 20,
    prepTime: "15 mins",
    cookTime: "20 mins",
    spiceLevel: "Mild",
    servings: 3,
    heroImage: "/images/recipes/assamese-masor-tenga-wiki.jpg",
    ingredients: [
      { name: "Rohu or Catla Freshwater Fish Steaks", amount: 500, unit: "g", searchQuery: "Rohu Fish Steaks" },
      { name: "Ripe Red Tomatoes (Chopped)", amount: 4, unit: "medium", searchQuery: "Tomatoes" },
      { name: "Kaji Nemu or Gondhoraj Lime Juice", amount: 2, unit: "tbsp", searchQuery: "Lemon" },
      { name: "Panchforan / Fenugreek Seeds & Slit Green Chilies", amount: 1.5, unit: "tsp", searchQuery: "Methi Fenugreek Seeds" },
      { name: "Mustard Oil, Turmeric & Fresh Coriander", amount: 3, unit: "tbsp", searchQuery: "Mustard Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Marinate & Crisp Rohu Steaks in Mustard Oil",
        instruction:
          "Rub rohu steaks with turmeric and salt for 10 minutes, then pan-fry gently in smoking hot mustard oil for 3 minutes per side until lightly golden and lift aside.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Bloom Fenugreek & Panchforan Aromatics",
        instruction:
          "Reduce heat under remaining mustard oil and crackle methi (fenugreek) seeds and panchforan with slit green chilies until fragrant without scorching.",
        duration: 60,
      },
      {
        stepNumber: 3,
        title: "Mash Tomatoes Soft with Turmeric & Salt",
        instruction:
          "Add chopped ripe tomatoes, turmeric pinch, and salt, cooking covered on medium heat for 6 minutes while mashing into a pulpy tangy crimson base.",
        duration: 360,
      },
      {
        stepNumber: 4,
        title: "Simmer Light Broth & Poach Fried Fish",
        instruction:
          "Pour in 2.5 cups warm water, boil briskly for 4 minutes into a clean thin broth, then lay golden fried fish steaks gently into the simmering tenga for 5 minutes.",
        duration: 540,
      },
      {
        stepNumber: 5,
        title: "Finish Off-Heat with Fragrant Lime & Coriander",
        instruction:
          "Turn off the flame, squeeze fragrant Gondhoraj/Kaji Nemu lime juice right before serving so citrus aroma stays vibrant, scatter fresh coriander, and serve with joha rice.",
        duration: 60,
      },
    ],
    variants: ["bengali-macher-jhol", "goan-fish-curry", "nagaland-bamboo-shoot-chicken"],
  },
  {
    id: "nagaland-bamboo-shoot-chicken",
    title: "Nagaland Smoked Chicken with Bamboo Shoot",
    englishName: "Fiery Naga Fermented Bamboo Shoot & Raja Mircha Chicken Curry",
    regionalTitles: {
      northeast: "Naga Axone & Khorisa (Bamboo Shoot) Spicy Chicken Curry",
      delhi: "Nagaland Fiery Bamboo Shoot & Ginger Chicken Curry",
      mumbai: "Naga Bamboo Shoot & Ghost-Chili Spiced Chicken Curry",
      hyderabad: "Nagaland Spicy Bamboo Shoot Chicken Curry",
      kolkata: "Naga Style Bamboo Shoot Chicken Curry",
      bengaluru: "Nagaland Fermented Bamboo Shoot Chicken Curry",
    },
    searchAliases: ["bamboo shoot", "naga chicken", "nagaland", "northeast curry", "raja mircha", "bhut jolokia"],
    description:
      "Oil-free rustic Nagaland kitchen classic simmering bone-in chicken slowly with pungent fermented bamboo shoots, crushed ginger, garlic, and smoky king chili until brothy and deeply savory.",
    cuisine: "East & Northeast / Nagaland / Non-Veg",
    category: "Curries",
    isVeg: false,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 30,
    prepTime: "15 mins",
    cookTime: "30 mins",
    spiceLevel: "Fiery",
    servings: 3,
    heroImage: "/images/recipes/nagaland-bamboo-shoot-chicken-wiki.jpg",
    ingredients: [
      { name: "Bone-In Curry-Cut Chicken", amount: 600, unit: "g", searchQuery: "Curry Cut Chicken" },
      { name: "Fermented or Sliced Bamboo Shoots (Khorisa)", amount: 0.75, unit: "cup", searchQuery: "Bamboo Shoots" },
      { name: "Crushed Garlic Cloves & Crushed Ginger", amount: 3, unit: "tbsp", searchQuery: "Garlic" },
      { name: "Smoked Raja Mircha / Bird's Eye Chili & Black Pepper", amount: 2, unit: "tsp", searchQuery: "Red Chilies" },
      { name: "Chopped Tomatoes, Spring Onions & Sawtooth Coriander (Cilantro)", amount: 1, unit: "cup", searchQuery: "Fresh Coriander" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Dry-Sear Chicken Until Natural Fat Renders",
        instruction:
          "Place bone-in chicken pieces with salt and turmeric in a heavy kadhai over medium-high heat with zero added oil, searing 6 minutes so natural juices and chicken fat render cleanly.",
        duration: 360,
      },
      {
        stepNumber: 2,
        title: "Toss in Bamboo Shoots & Tomatoes",
        instruction:
          "Fold sliced fermented bamboo shoots, chopped tomatoes, and half the crushed ginger and garlic into the pan and cook uncovered for 5 minutes as tomatoes break down.",
        duration: 300,
      },
      {
        stepNumber: 3,
        title: "Simmer Slow Until Bamboo Infuses Broth",
        instruction:
          "Pour in 1.5 cups hot water, cover, and simmer on medium-low flame for 15 minutes until chicken turns tender and absorbs the earthy, tangy bamboo-shoot essence.",
        duration: 900,
      },
      {
        stepNumber: 4,
        title: "Stir Crushed Chili Paste & Remaining Raw Garlic",
        instruction:
          "Pound smoky red chilies with remaining garlic, ginger, and black pepper in a mortar, stir into the bubbling stew, and simmer open for 3 minutes.",
        duration: 180,
      },
      {
        stepNumber: 5,
        title: "Finish with Fresh Coriander & Scallions",
        instruction:
          "Remove from heat, fold in torn sawtooth coriander (or fresh cilantro) and chopped spring onion greens, and serve steaming hot with sticky steamed rice.",
        duration: 60,
      },
    ],
    variants: ["assamese-masor-tenga", "northeast-thukpa", "manipuri-eromba"],
  },
  {
    id: "northeast-thukpa",
    title: "Himalayan Sikkim Style Veg & Egg Thukpa",
    englishName: "Hearty Spiced Himalayan Vegetable Noodle Soup",
    regionalTitles: {
      northeast: "Gangtok & Shillong Street Style Piping Hot Thukpa",
      delhi: "Himalayan Spiced Vegetable Noodle Soup (Sikkim Thukpa)",
      mumbai: "Himalayan Spicy Veg Noodle Soup (Thukpa)",
      hyderabad: "Himalayan Spiced Noodle Soup (Sikkim Thukpa)",
      kolkata: "Darjeeling & Sikkim Style Hot Thukpa Noodle Soup",
      bengaluru: "Himalayan Vegetable Thukpa Noodle Soup",
    },
    searchAliases: ["thukpa", "noodle soup", "sikkim", "darjeeling", "arunachal", "tibetan soup", "momos soup"],
    description:
      "Soul-warming Eastern Himalayan broth teeming with slurpy wheat noodles, crunchy cabbage, carrots, bok choy, ginger-garlic-cumin tomato stock, and fiery dalle red chili chutney.",
    cuisine: "East & Northeast / Sikkim / Vegetarian",
    category: "Noodles",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 20,
    prepTime: "15 mins",
    cookTime: "20 mins",
    spiceLevel: "Medium",
    servings: 3,
    heroImage: "/images/recipes/northeast-thukpa-wiki.jpg",
    ingredients: [
      { name: "Boiled Hakka or Flat Wheat Noodles", amount: 250, unit: "g", searchQuery: "Hakka Noodles" },
      { name: "Julienne Carrots, Cabbage, Bell Pepper & Spinach/Bok Choy", amount: 2.5, unit: "cups", searchQuery: "Carrots" },
      { name: "Finely Chopped Tomatoes, Ginger, Garlic & Spring Onions", amount: 1.5, unit: "cups", searchQuery: "Tomatoes" },
      { name: "Vegetable Broth, Soy Sauce & Roasted Sichuan/Timur Pepper", amount: 4, unit: "cups", searchQuery: "Soy Sauce" },
      { name: "Cumin, Turmeric Pinch, Chili Sauce & Sesame Oil", amount: 2, unit: "tbsp", searchQuery: "Sesame Oil" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Flash-Sauté Ginger, Garlic & Spiced Tomato Base",
        instruction:
          "Warm sesame oil in a deep soup pot, sauté spring onion whites, minced ginger, garlic, and cumin-turmeric pinch for 60 seconds, then cook chopped tomatoes soft and saucy.",
        duration: 240,
      },
      {
        stepNumber: 2,
        title: "Simmer Aromatic Vegetable Stock with Soy",
        instruction:
          "Pour in 4 cups vegetable stock, light soy sauce, crushed timur/black pepper, and salt, bringing to a rolling fragrant simmer for 6 minutes.",
        duration: 360,
      },
      {
        stepNumber: 3,
        title: "Blanch Crunchy Julienne Vegetables in Broth",
        instruction:
          "Toss in julienned carrots, shredded cabbage, and sliced bell peppers for 3 minutes until tender-crisp, then wilt fresh greens just before turning off heat.",
        duration: 180,
      },
      {
        stepNumber: 4,
        title: "Warm Boiled Noodles in Serving Bowls",
        instruction:
          "Divide drained, lightly oiled boiled noodles evenly into deep warm soup bowls so noodles stay springy without getting mushy.",
        duration: 60,
      },
      {
        stepNumber: 5,
        title: "Ladle Steaming Broth & Swirl Fiery Chili Dip",
        instruction:
          "Pour the bubbling vegetable broth generously over noodles, garnish with spring onion greens, fresh coriander, lemon wedge, and a spoonful of fiery red chili paste.",
        duration: 60,
      },
    ],
    variants: ["ramen", "steamed-dimsum-momos", "nagaland-bamboo-shoot-chicken"],
  },
  {
    id: "manipuri-eromba",
    title: "Manipuri Eromba (Smoky Chili Potato-Veggie Mash)",
    englishName: "Fiery Manipuri Boiled Potato, Bamboo & Roasted Chili Chutney",
    regionalTitles: {
      northeast: "Authentic Manipuri Yongchak-Soibum Eromba (Smoky Chili Mash)",
      delhi: "Manipuri Smoky Boiled Vegetable & Chili Mash (Eromba)",
      mumbai: "Manipuri Roasted Chili & Bamboo Vegetable Mash (Eromba)",
      hyderabad: "Manipuri Spicy Vegetable & Bamboo Mash (Eromba)",
      kolkata: "Manipuri Smoky Chili Vegetable Mash (Eromba)",
      bengaluru: "Manipuri Eromba (Smoky Chili & Veggie Mash)",
    },
    searchAliases: ["eromba", "manipur", "northeast chutney", "smoky mash", "spicy chutney", "side dish"],
    description:
      "Traditional oil-free Manipuri comfort staple mashing soft boiled potatoes, green beans, and tender bamboo shoots with fire-roasted red chilies, spring onions, and fresh maroi herbs.",
    cuisine: "East & Northeast / Manipur / Vegetarian",
    category: "Street Food",
    isVeg: true,
    difficulty: "Easy",
    prepMinutes: 15,
    cookMinutes: 15,
    prepTime: "15 mins",
    cookTime: "15 mins",
    spiceLevel: "Fiery",
    servings: 3,
    heroImage: "/images/recipes/manipuri-eromba-wiki.jpg",
    ingredients: [
      { name: "Boiled Potatoes, French Beans & Boiled Bamboo Shoots", amount: 450, unit: "g", searchQuery: "Potatoes" },
      { name: "Fire-Roasted Dried Red Chilies (U-Morok or Guntur)", amount: 5, unit: "pcs", searchQuery: "Red Chilies" },
      { name: "Finely Sliced Spring Onions / Chives (Maroi Nakuppi)", amount: 0.75, unit: "cup", searchQuery: "Spring Onions" },
      { name: "Chopped Fresh Coriander & Garlic Cloves", amount: 0.5, unit: "cup", searchQuery: "Fresh Coriander" },
      { name: "Sea Salt & Warm Boiling Water Splash", amount: 1.5, unit: "tsp", searchQuery: "Salt" },
    ],
    steps: [
      {
        stepNumber: 1,
        title: "Boil Potatoes, Beans & Bamboo Shoots Tender",
        instruction:
          "Boil peeled diced potatoes, trimmed French beans, and sliced bamboo shoots in salted water for 10 minutes until completely mashable soft, reserving 1/4 cup hot broth.",
        duration: 600,
      },
      {
        stepNumber: 2,
        title: "Fire-Char Dried Red Chilies & Garlic",
        instruction:
          "Roast whole dried red chilies and unpeeled garlic cloves directly in a dry hot pan or over open flame for 2 minutes until smoky, blistered, and crisp.",
        duration: 120,
      },
      {
        stepNumber: 3,
        title: "Pound Smoky Chili-Garlic Paste in Mortar",
        instruction:
          "Crush charred chilies and peeled roasted garlic with sea salt in a mortar-pestle into a coarse smoky red paste.",
        duration: 120,
      },
      {
        stepNumber: 4,
        title: "Coarse-Mash Boiled Vegetables with Broth",
        instruction:
          "Mash boiled potatoes, beans, and bamboo shoots coarsely by hand or fork with the fiery chili paste and splashes of reserved hot broth into a lush chunky mash.",
        duration: 150,
      },
      {
        stepNumber: 5,
        title: "Fold Crisp Spring Onions & Fresh Coriander",
        instruction:
          "Fold in abundant finely chopped spring onions (maroi) and fresh coriander for crisp bright contrast, and serve alongside hot steamed rice.",
        duration: 60,
      },
    ],
    variants: ["bihari-litti-chokha", "nagaland-bamboo-shoot-chicken", "assamese-masor-tenga"],
  },
];
