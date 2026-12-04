export interface RegionalProfile {
  id: string;
  regionName: string;
  badge: string;
  headlinePrefix: string;
  headlineHighlight: string;
  subtitle: string;
  popularPromptLabel: string;
  popularPrompts: string[];
  searchPlaceholder: string;
  signatureCarouselTitle: string;
  signatureCarouselSubtitle: string;
  signatureRecipeIds: string[];
  trendingRecipeIds: string[];
}

export const REGIONAL_PROFILES: Record<string, RegionalProfile> = {
  mumbai: {
    id: "mumbai",
    regionName: "Mumbai & Maharashtra",
    badge: "Mumbai & Maharashtrian Street Specials, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Mumbai & Maharashtrian Delights.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From buttery Pav Bhaji & spicy Misal to iconic Vada Pav & Kanda Poha, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Mumbai & Maharashtra:",
    popularPrompts: [
      "Pav Bhaji",
      "Vada Pav",
      "Kanda Poha",
      "Pani Puri",
      "Samosa",
      "Bombay Sandwich",
      "Butter Chicken",
      "Paneer Butter Masala",
      "Masala Chai",
      "Gajar Ka Halwa",
    ],
    searchPlaceholder: "Search Pav Bhaji, Vada Pav, Kanda Poha, Pani Puri...",
    signatureCarouselTitle: "Mumbai & Maharashtra Signature Street & Heritage Specials",
    signatureCarouselSubtitle: "Authentic recipes with pav bhaji masala, garlic thecha, toasted pav, and street chutneys",
    signatureRecipeIds: [
      "mumbai-pav-bhaji",
      "mumbai-vada-pav",
      "maharashtrian-kanda-poha",
      "mumbai-pani-puri",
      "punjabi-samosa",
      "bombay-masala-sandwich",
    ],
    trendingRecipeIds: [
      "mumbai-pav-bhaji",
      "mumbai-vada-pav",
      "butter-chicken",
      "paneer-butter-masala",
      "maharashtrian-kanda-poha",
      "classic-masala-dosa",
    ],
  },
  hyderabad: {
    id: "hyderabad",
    regionName: "Andhra & Telangana",
    badge: "Andhra & Telangana Special Curries, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Telugu & Global Curries.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From fiery Natu Kodi Pulusu & Gongura Mamsam to royal Gutti Vankaya & Tomato Pappu, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Telugu States:",
    popularPrompts: [
      "Natu Kodi Pulusu",
      "Gongura Mamsam",
      "Gutti Vankaya Kura",
      "Nellore Chepala Pulusu",
      "Andhra Tomato Pappu",
      "Hyderabadi Biryani",
      "Andhra Fry Biryani",
      "Bendakaya Vepudu",
      "Filter Coffee",
      "Gajar Ka Halwa",
    ],
    searchPlaceholder: "Search Natu Kodi, Gongura Mamsam, Gutti Vankaya, Tomato Pappu...",
    signatureCarouselTitle: "Andhra & Telangana Signature Curries (Veg & Non-Veg)",
    signatureCarouselSubtitle: "Authentic recipes with Guntur chilies, Gongura, poppy seeds, and traditional ghee popu",
    signatureRecipeIds: [
      "andhra-natu-kodi-pulusu",
      "gongura-mamsam-mutton",
      "telangana-mutton-curry",
      "nellore-chepala-pulusu",
      "andhra-tomato-pappu",
      "andhra-gongura-pappu",
      "gutti-vankaya-kura",
      "bendakaya-vepudu-fry",
    ],
    trendingRecipeIds: [
      "hyderabadi-dum-biryani",
      "andhra-natu-kodi-pulusu",
      "gongura-mamsam-mutton",
      "gutti-vankaya-kura",
      "andhra-tomato-pappu",
      "classic-masala-dosa",
    ],
  },
  bengaluru: {
    id: "bengaluru",
    regionName: "Bengaluru & Karnataka",
    badge: "Namma Bengaluru & Karnataka Tiffins, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Karnataka Tiffins & Curries.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From hot Bisi Bele Bath & Mysore Masala Dosa to crispy Ghee Podi Idli & Filter Coffee, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Bengaluru:",
    popularPrompts: [
      "Bisi Bele Bath",
      "Mysore Masala Dosa",
      "Rava Idli",
      "Ghee Podi Idli",
      "Filter Coffee",
      "Hyderabadi Biryani",
      "Butter Chicken",
      "Paneer Butter Masala",
    ],
    searchPlaceholder: "Search Bisi Bele Bath, Mysore Masala Dosa, Rava Idli, Filter Coffee...",
    signatureCarouselTitle: "Karnataka & Namma Bengaluru Heritage Specials",
    signatureCarouselSubtitle: "Crispy benne dosas, spiced tamarind dal-rice, ghee-soaked tiffins and filter coffee",
    signatureRecipeIds: [
      "karnataka-bisi-bele-bath",
      "mysore-masala-dosa",
      "crispy-ghee-podi-idli",
      "bangalore-rava-idli",
      "south-indian-filter-coffee",
      "classic-masala-dosa",
    ],
    trendingRecipeIds: [
      "mysore-masala-dosa",
      "karnataka-bisi-bele-bath",
      "crispy-ghee-podi-idli",
      "hyderabadi-dum-biryani",
      "south-indian-filter-coffee",
      "butter-chicken",
    ],
  },
  delhi: {
    id: "delhi",
    regionName: "Delhi NCR & North India",
    badge: "Dilli & North Indian Delicacies, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Dilli & North Indian Delights.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From smoky Butter Chicken & Dal Makhani to crispy Chole Bhature & Gajar Halwa, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Delhi NCR:",
    popularPrompts: [
      "Butter Chicken",
      "Chole Bhature",
      "Dal Makhani",
      "Paneer Butter Masala",
      "Gajar Ka Halwa",
      "Steamed Momos",
      "Aloo Paratha",
      "Kathi Roll",
    ],
    searchPlaceholder: "Search Butter Chicken, Chole Bhature, Dal Makhani, Paneer Tikka...",
    signatureCarouselTitle: "Delhi & Punjabi Royal Kitchen Classics",
    signatureCarouselSubtitle: "Rich makhani gravies, slow-cooked black lentils, clay tandoor flavors and warm halwa",
    signatureRecipeIds: [
      "butter-chicken",
      "delhi-chole-bhature",
      "dal-makhani",
      "paneer-butter-masala",
      "delhi-gajar-halwa",
      "steamed-dimsum-momos",
    ],
    trendingRecipeIds: [
      "butter-chicken",
      "delhi-chole-bhature",
      "dal-makhani",
      "paneer-butter-masala",
      "delhi-gajar-halwa",
      "hyderabadi-dum-biryani",
    ],
  },
  chennai: {
    id: "chennai",
    regionName: "Chennai & Tamil Nadu",
    badge: "Tamil Nadu & Chettinad Classics, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Tamil & Chettinad Delights.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From spicy Chettinad Chicken & crispy Medu Vada to piping hot Idli Sambar & Kumbakonam Filter Coffee, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Chennai & Tamil Nadu:",
    popularPrompts: [
      "Chettinad Chicken",
      "Medu Vada",
      "Idli Sambar",
      "Filter Coffee",
      "Classic Masala Dosa",
      "Hyderabadi Biryani",
      "Andhra Tomato Pappu",
    ],
    searchPlaceholder: "Search Chettinad Chicken, Medu Vada, Sambar, Filter Coffee...",
    signatureCarouselTitle: "Tamil Nadu & Chettinad Heritage Specials",
    signatureCarouselSubtitle: "Fresh stone-ground spices, fragrant curry leaves, roasted coconut and brass-pot brews",
    signatureRecipeIds: [
      "chettinad-chicken-curry",
      "medu-vada-sambar",
      "idli-sambar-delight",
      "south-indian-filter-coffee",
      "classic-masala-dosa",
      "crispy-ghee-podi-idli",
    ],
    trendingRecipeIds: [
      "chettinad-chicken-curry",
      "classic-masala-dosa",
      "medu-vada-sambar",
      "south-indian-filter-coffee",
      "hyderabadi-dum-biryani",
      "idli-sambar-delight",
    ],
  },
  kolkata: {
    id: "kolkata",
    regionName: "Kolkata & Bengal",
    badge: "Kolkata & Bengali Heritage Specials, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Kolkata & Bengali Flavors.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From fragrant Kolkata Biryani with potato to traditional Fish Curry & delicate Rasmalai, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Kolkata:",
    popularPrompts: [
      "Kolkata Biryani",
      "Bengali Fish Curry",
      "Kolkata Kathi Roll",
      "Rasmalai",
      "Steamed Momos",
      "Veg Hakka Noodles",
      "Butter Chicken",
    ],
    searchPlaceholder: "Search Kolkata Biryani, Fish Curry, Kathi Roll, Rasmalai...",
    signatureCarouselTitle: "Kolkata & Bengal Heritage Specials",
    signatureCarouselSubtitle: "Mustard oil fish curries, subtle aromatic biryanis with boiled aloo, and rich milk sweets",
    signatureRecipeIds: [
      "kolkata-chicken-biryani",
      "bengali-kosha-mangsho",
      "bengali-macher-jhol",
      "bengali-luchi-aloor-dum",
      "kolkata-chicken-kathi-roll",
      "bengali-rasgulla",
      "royal-rasmalai",
    ],
    trendingRecipeIds: [
      "kolkata-chicken-biryani",
      "bengali-kosha-mangsho",
      "bengali-macher-jhol",
      "kolkata-chicken-kathi-roll",
      "bengali-rasgulla",
      "steamed-dimsum-momos",
    ],
  },
  kerala: {
    id: "kerala",
    regionName: "Kerala",
    badge: "Kerala Sadhya, Malabar & Coastal Specials, Grocery Cart & Video Guides",
    headlinePrefix: "Authentic Kerala & Malabar Delights.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From flaky Malabar Parotta & Appam Veg Stew to Karimeen Pollichathu & Palada Payasam, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Kerala:",
    popularPrompts: [
      "Malabar Parotta",
      "Appam Veg Stew",
      "Avial",
      "Karimeen Pollichathu",
      "Palada Payasam",
      "Chettinad Chicken",
    ],
    searchPlaceholder: "Search Malabar Parotta, Appam, Avial, Karimeen Pollichathu...",
    signatureCarouselTitle: "Kerala & Malabar Coast Heritage Specials",
    signatureCarouselSubtitle: "Cold-pressed coconut oil, whole green pepper, banana-leaf roasts and Onam Sadhya classics",
    signatureRecipeIds: [
      "kerala-malabar-parotta-egg-roast",
      "kerala-appam-veg-stew",
      "kerala-avial",
      "kerala-karimeen-pollichathu",
      "kerala-palada-payasam",
      "chettinad-chicken-curry",
    ],
    trendingRecipeIds: [
      "kerala-malabar-parotta-egg-roast",
      "kerala-karimeen-pollichathu",
      "kerala-appam-veg-stew",
      "kerala-avial",
      "kerala-palada-payasam",
      "hyderabadi-dum-biryani",
    ],
  },
  gujarat: {
    id: "gujarat",
    regionName: "Gujarat",
    badge: "Authentic Gujarati Farsan, Thalis & Street Specials",
    headlinePrefix: "Authentic Gujarati & Kathiyawadi Delights.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From spongy Khaman Dhokla & winter Undhiyu to silky Khandvi & Methi Thepla, get instant ingredient checklists in",
    popularPromptLabel: "Popular in Gujarat:",
    popularPrompts: [
      "Khaman Dhokla",
      "Undhiyu",
      "Methi Thepla",
      "Khandvi",
      "Fafda Jalebi",
      "Pav Bhaji",
    ],
    searchPlaceholder: "Search Khaman Dhokla, Undhiyu, Methi Thepla, Khandvi...",
    signatureCarouselTitle: "Gujarat Farsan & Festive Thali Classics",
    signatureCarouselSubtitle: "Steamed chickpea sponges, sesame-mustard tadka, methi flatbreads and winter delicacies",
    signatureRecipeIds: [
      "gujarati-khaman-dhokla",
      "gujarati-undhiyu",
      "gujarati-methi-thepla",
      "gujarati-khandvi",
      "gujarati-fafda-jalebi",
      "maharashtrian-kanda-poha",
    ],
    trendingRecipeIds: [
      "gujarati-khaman-dhokla",
      "gujarati-fafda-jalebi",
      "gujarati-undhiyu",
      "gujarati-khandvi",
      "gujarati-methi-thepla",
      "mumbai-pav-bhaji",
    ],
  },
  rajasthan: {
    id: "rajasthan",
    regionName: "Rajasthan",
    badge: "Royal Rajasthani Mewari & Marwari Kitchens",
    headlinePrefix: "Authentic Rajasthani & Royal Mewari Flavors.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From smoky Dal Baati Churma & fiery Laal Maas to Jodhpuri Pyaz Kachori & Malai Ghewar, get instant checklists in",
    popularPromptLabel: "Popular in Rajasthan:",
    popularPrompts: [
      "Dal Baati Churma",
      "Laal Maas",
      "Gatte Ki Sabzi",
      "Pyaz Kachori",
      "Malai Ghewar",
      "Punjabi Samosa",
    ],
    searchPlaceholder: "Search Dal Baati Churma, Laal Maas, Gatte Ki Sabzi, Ghewar...",
    signatureCarouselTitle: "Royal Rajasthan Mewari & Marwari Heritage",
    signatureCarouselSubtitle: "Desi ghee baked baatis, Mathania red-chili slow braises, besan curries and Teej sweets",
    signatureRecipeIds: [
      "rajasthani-dal-baati-churma",
      "rajasthani-laal-maas",
      "rajasthani-gatte-ki-sabzi",
      "rajasthani-pyaz-kachori",
      "rajasthani-ghewar",
      "punjabi-samosa",
    ],
    trendingRecipeIds: [
      "rajasthani-dal-baati-churma",
      "rajasthani-laal-maas",
      "rajasthani-pyaz-kachori",
      "rajasthani-ghewar",
      "rajasthani-gatte-ki-sabzi",
      "butter-chicken",
    ],
  },
  punjab: {
    id: "punjab",
    regionName: "Punjab & Chandigarh",
    badge: "Punjabi Dhaba Classics, Tandoors & Kulhad Lassi",
    headlinePrefix: "Authentic Punjabi Dhaba & Tandoori Classics.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From winter Sarson Ka Saag & crispy Amritsari Kulcha to Tandoori Chicken & Sweet Lassi, get instant checklists in",
    popularPromptLabel: "Popular in Punjab:",
    popularPrompts: [
      "Sarson Ka Saag",
      "Amritsari Kulcha",
      "Tandoori Chicken",
      "Rajma Chawal",
      "Sweet Lassi",
      "Dal Makhani",
    ],
    searchPlaceholder: "Search Sarson Ka Saag, Amritsari Kulcha, Tandoori Chicken, Lassi...",
    signatureCarouselTitle: "Punjab Dhaba & Amritsari Royal Kitchen",
    signatureCarouselSubtitle: "Generous white makhan, charcoal tandoor roasts, slow-simmered lentils and kulhad lassi",
    signatureRecipeIds: [
      "punjabi-sarson-ka-saag",
      "amritsari-kulcha",
      "punjabi-tandoori-chicken",
      "punjabi-rajma-chawal",
      "punjabi-sweet-lassi",
      "dal-makhani",
    ],
    trendingRecipeIds: [
      "amritsari-kulcha",
      "butter-chicken",
      "punjabi-sarson-ka-saag",
      "punjabi-tandoori-chicken",
      "punjabi-sweet-lassi",
      "delhi-chole-bhature",
    ],
  },
  goa: {
    id: "goa",
    regionName: "Goa",
    badge: "Goan & Konkani Coastal Curries, Seafood & Coolers",
    headlinePrefix: "Authentic Goan & Konkani Coastal Flavors.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From tangy Goan Fish Curry (Xitti Kodi) & fiery Prawn Balchao to chilled Sol Kadhi, get instant checklists in",
    popularPromptLabel: "Popular in Goa:",
    popularPrompts: [
      "Goan Fish Curry",
      "Prawn Balchao",
      "Sol Kadhi",
      "Malabar Parotta",
      "Vada Pav",
      "Misal Pav",
    ],
    searchPlaceholder: "Search Goan Fish Curry, Prawn Balchao, Sol Kadhi, Xitti Kodi...",
    signatureCarouselTitle: "Goan & Konkan Coastal Specials",
    signatureCarouselSubtitle: "Fresh grated coconut, crimson Kashmiri chilies, sun-dried kokum and spiced coastal seafood",
    signatureRecipeIds: [
      "goan-fish-curry",
      "goan-prawn-balchao",
      "goan-sol-kadhi",
      "kerala-malabar-parotta-egg-roast",
      "maharashtrian-misal-pav",
      "andhra-royyala-iguru",
    ],
    trendingRecipeIds: [
      "goan-fish-curry",
      "goan-prawn-balchao",
      "goan-sol-kadhi",
      "mumbai-pav-bhaji",
      "kerala-karimeen-pollichathu",
      "hyderabadi-dum-biryani",
    ],
  },
  "up-bihar": {
    id: "up-bihar",
    regionName: "UP & Bihar",
    badge: "Awadhi Nawabi Kitchens, Banaras Chaat & Magadh Litti",
    headlinePrefix: "Authentic Awadhi, Banarasi & Bihari Delights.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From smoky Litti Chokha & Lucknowi Galouti Kebab to Awadhi Biryani & Banarasi Tamatar Chaat, get checklists in",
    popularPromptLabel: "Popular in UP & Bihar:",
    popularPrompts: [
      "Litti Chokha",
      "Galouti Kebab",
      "Awadhi Biryani",
      "Tamatar Chaat",
      "Shahi Tukda",
      "Punjabi Samosa",
    ],
    searchPlaceholder: "Search Litti Chokha, Galouti Kebab, Awadhi Biryani, Tamatar Chaat...",
    signatureCarouselTitle: "Awadhi Royal Kitchen, Varanasi & Bihar Specials",
    signatureCarouselSubtitle: "Mustard-oil smoky mashes, saffron-kewra biryanis, melt-in-mouth kebabs and rabdi desserts",
    signatureRecipeIds: [
      "bihari-litti-chokha",
      "lucknowi-galouti-kebab",
      "awadhi-mutton-biryani",
      "banarasi-tamatar-chaat",
      "shahi-tukda",
      "punjabi-samosa",
    ],
    trendingRecipeIds: [
      "bihari-litti-chokha",
      "awadhi-mutton-biryani",
      "lucknowi-galouti-kebab",
      "banarasi-tamatar-chaat",
      "shahi-tukda",
      "delhi-chole-bhature",
    ],
  },
  odisha: {
    id: "odisha",
    regionName: "Odisha",
    badge: "Odia Temple Kitchens, Coastal Curries & Chhena Sweets",
    headlinePrefix: "Authentic Odisha Temple & Coastal Classics.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From wholesome Puri Dalma & caramelized Chhena Poda to fluffy Luchi & Rasgulla, get instant checklists in",
    popularPromptLabel: "Popular in Odisha:",
    popularPrompts: [
      "Odisha Dalma",
      "Chhena Poda",
      "Rasgulla",
      "Bengali Fish Curry",
      "Kolkata Biryani",
      "Luchi Aloor Dum",
    ],
    searchPlaceholder: "Search Dalma, Chhena Poda, Rasgulla, Fish Curry...",
    signatureCarouselTitle: "Odisha Heritage Temple & Festive Classics",
    signatureCarouselSubtitle: "Panchforan ghee tadkas, roasted cumin-chili spice, slow-baked chhena and coastal curries",
    signatureRecipeIds: [
      "odisha-dalma",
      "odisha-chhena-poda",
      "bengali-rasgulla",
      "bengali-macher-jhol",
      "kolkata-chicken-biryani",
      "bengali-luchi-aloor-dum",
    ],
    trendingRecipeIds: [
      "odisha-dalma",
      "odisha-chhena-poda",
      "bengali-rasgulla",
      "bengali-macher-jhol",
      "kolkata-chicken-biryani",
      "hyderabadi-dum-biryani",
    ],
  },
  mp: {
    id: "mp",
    regionName: "Madhya Pradesh",
    badge: "Indore Sarafa Street Food & Malwa Kitchen Classics",
    headlinePrefix: "Authentic Indore & Malwa Central Indian Flavors.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From steamed Indori Poha-Jalebi & creamy Bhutte Ka Kees to Dal Bafla & Rabdi Malpua, get instant checklists in",
    popularPromptLabel: "Popular in Madhya Pradesh:",
    popularPrompts: [
      "Indori Poha Jalebi",
      "Bhutte Ka Kees",
      "Dal Bafla",
      "Rabdi Malpua",
      "Punjabi Samosa",
      "Dal Baati Churma",
    ],
    searchPlaceholder: "Search Indori Poha, Bhutte Ka Kees, Dal Bafla, Malpua...",
    signatureCarouselTitle: "Indore Sarafa & Malwa Heritage Specials",
    signatureCarouselSubtitle: "Tangy Jeeravan masala, milk-simmered sweet corn, desi ghee baflas and crisp jalebi-malpua",
    signatureRecipeIds: [
      "indori-poha-jalebi",
      "mp-bhutte-ka-kees",
      "mp-dal-bafla",
      "mp-malpua",
      "rajasthani-dal-baati-churma",
      "punjabi-samosa",
    ],
    trendingRecipeIds: [
      "indori-poha-jalebi",
      "mp-bhutte-ka-kees",
      "mp-dal-bafla",
      "mp-malpua",
      "delhi-chole-bhature",
      "butter-chicken",
    ],
  },
  northeast: {
    id: "northeast",
    regionName: "Assam & Northeast",
    badge: "Assamese, Naga, Manipuri & Himalayan Kitchens",
    headlinePrefix: "Authentic Assam & Northeast India Flavors.",
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: "From tangy Assamese Masor Tenga & Naga Bamboo-Shoot Chicken to piping hot Thukpa & Momos, get checklists in",
    popularPromptLabel: "Popular in Northeast India:",
    popularPrompts: [
      "Masor Tenga",
      "Bamboo Shoot Chicken",
      "Thukpa",
      "Manipuri Eromba",
      "Steamed Momos",
      "Chicken Momos",
    ],
    searchPlaceholder: "Search Masor Tenga, Bamboo Shoot Chicken, Thukpa, Eromba, Momos...",
    signatureCarouselTitle: "Assam, Nagaland, Manipur & Sikkim Specials",
    signatureCarouselSubtitle: "Light citrus fish broths, fermented bamboo shoots, smoky chilies and Himalayan noodle soups",
    signatureRecipeIds: [
      "assamese-masor-tenga",
      "nagaland-bamboo-shoot-chicken",
      "northeast-thukpa",
      "manipuri-eromba",
      "steamed-dimsum-momos",
      "chicken-momos",
    ],
    trendingRecipeIds: [
      "assamese-masor-tenga",
      "northeast-thukpa",
      "nagaland-bamboo-shoot-chicken",
      "steamed-dimsum-momos",
      "manipuri-eromba",
      "chicken-momos",
    ],
  },
};

/**
 * Resolves the appropriate regional profile based on user's city/locality
 */
export function getRegionalProfile(city: string = "", locality: string = ""): RegionalProfile {
  const query = `${city} ${locality}`.toLowerCase().trim();

  // 1. Kerala
  if (
    query.includes("kerala") ||
    query.includes("kochi") ||
    query.includes("cochin") ||
    query.includes("trivandrum") ||
    query.includes("thiruvananthapuram") ||
    query.includes("kozhikode") ||
    query.includes("calicut") ||
    query.includes("thrissur")
  ) {
    return REGIONAL_PROFILES.kerala;
  }

  // 2. Goa
  if (
    query.includes("goa") ||
    query.includes("panaji") ||
    query.includes("panjim") ||
    query.includes("margao") ||
    query.includes("mapusa") ||
    query.includes("vasco")
  ) {
    return REGIONAL_PROFILES.goa;
  }

  // 3. Gujarat
  if (
    query.includes("gujarat") ||
    query.includes("ahmedabad") ||
    query.includes("surat") ||
    query.includes("vadodara") ||
    query.includes("baroda") ||
    query.includes("rajkot") ||
    query.includes("gandhinagar")
  ) {
    return REGIONAL_PROFILES.gujarat;
  }

  // 4. Rajasthan
  if (
    query.includes("rajasthan") ||
    query.includes("jaipur") ||
    query.includes("udaipur") ||
    query.includes("jodhpur") ||
    query.includes("bikaner") ||
    query.includes("ajmer") ||
    query.includes("kota")
  ) {
    return REGIONAL_PROFILES.rajasthan;
  }

  // 5. Punjab & Chandigarh
  if (
    query.includes("punjab") ||
    query.includes("chandigarh") ||
    query.includes("amritsar") ||
    query.includes("ludhiana") ||
    query.includes("jalandhar") ||
    query.includes("patiala")
  ) {
    return REGIONAL_PROFILES.punjab;
  }

  // 6. Uttar Pradesh & Bihar
  if (
    query.includes("lucknow") ||
    query.includes("patna") ||
    query.includes("varanasi") ||
    query.includes("banaras") ||
    query.includes("kanpur") ||
    query.includes("agra") ||
    query.includes("prayagraj") ||
    query.includes("uttar pradesh") ||
    query.includes("bihar") ||
    query.includes("gaya")
  ) {
    return REGIONAL_PROFILES["up-bihar"];
  }

  // 7. Odisha
  if (
    query.includes("odisha") ||
    query.includes("orissa") ||
    query.includes("bhubaneswar") ||
    query.includes("puri") ||
    query.includes("cuttack") ||
    query.includes("rourkela")
  ) {
    return REGIONAL_PROFILES.odisha;
  }

  // 8. Madhya Pradesh
  if (
    query.includes("indore") ||
    query.includes("bhopal") ||
    query.includes("ujjain") ||
    query.includes("gwalior") ||
    query.includes("jabalpur") ||
    query.includes("madhya pradesh")
  ) {
    return REGIONAL_PROFILES.mp;
  }

  // 9. Assam & Northeast
  if (
    query.includes("guwahati") ||
    query.includes("assam") ||
    query.includes("shillong") ||
    query.includes("meghalaya") ||
    query.includes("gangtok") ||
    query.includes("sikkim") ||
    query.includes("imphal") ||
    query.includes("manipur") ||
    query.includes("kohima") ||
    query.includes("nagaland") ||
    query.includes("agartala") ||
    query.includes("aizawl") ||
    query.includes("itanagar") ||
    query.includes("northeast")
  ) {
    return REGIONAL_PROFILES.northeast;
  }

  // 10. Mumbai / Maharashtra
  if (
    query.includes("mumbai") ||
    query.includes("bombay") ||
    query.includes("thane") ||
    query.includes("navi mumbai") ||
    query.includes("bandra") ||
    query.includes("andheri") ||
    query.includes("dadar") ||
    query.includes("pune") ||
    query.includes("nagpur") ||
    query.includes("nashik") ||
    query.includes("maharashtra")
  ) {
    return REGIONAL_PROFILES.mumbai;
  }

  // 11. Bengaluru / Karnataka
  if (
    query.includes("bengaluru") ||
    query.includes("bangalore") ||
    query.includes("mysuru") ||
    query.includes("mysore") ||
    query.includes("karnataka") ||
    query.includes("mangalore") ||
    query.includes("mangaluru") ||
    query.includes("indiranagar") ||
    query.includes("koramangala") ||
    query.includes("hsr") ||
    query.includes("whitefield")
  ) {
    return REGIONAL_PROFILES.bengaluru;
  }

  // 12. Delhi NCR / North Hills
  if (
    query.includes("delhi") ||
    query.includes("ncr") ||
    query.includes("gurgaon") ||
    query.includes("gurugram") ||
    query.includes("noida") ||
    query.includes("ghaziabad") ||
    query.includes("haryana") ||
    query.includes("srinagar") ||
    query.includes("kashmir") ||
    query.includes("shimla") ||
    query.includes("manali") ||
    query.includes("himachal") ||
    query.includes("dehradun") ||
    query.includes("uttarakhand")
  ) {
    return REGIONAL_PROFILES.delhi;
  }

  // 13. Chennai / Tamil Nadu
  if (
    query.includes("chennai") ||
    query.includes("madras") ||
    query.includes("tamil") ||
    query.includes("coimbatore") ||
    query.includes("madurai") ||
    query.includes("trichy") ||
    query.includes("salem")
  ) {
    return REGIONAL_PROFILES.chennai;
  }

  // 14. Kolkata / West Bengal
  if (
    query.includes("kolkata") ||
    query.includes("calcutta") ||
    query.includes("bengal") ||
    query.includes("howrah") ||
    query.includes("siliguri") ||
    query.includes("durgapur")
  ) {
    return REGIONAL_PROFILES.kolkata;
  }

  // 15. Andhra & Telangana
  if (
    query.includes("hyderabad") ||
    query.includes("secunderabad") ||
    query.includes("telangana") ||
    query.includes("andhra") ||
    query.includes("guntur") ||
    query.includes("vijayawada") ||
    query.includes("visakhapatnam") ||
    query.includes("vizag") ||
    query.includes("tirupati") ||
    query.includes("warangal") ||
    query.includes("kurnool") ||
    query.includes("nellore") ||
    query.includes("rajahmundry") ||
    query.includes("kakinada") ||
    query.includes("anantapur")
  ) {
    return REGIONAL_PROFILES.hyderabad;
  }

  // Neutral Pan-India showcase when location has not been selected or detected yet
  if (!query) {
    return {
      id: "india",
      regionName: "India",
      badge: "Pan-India Recipes, Grocery Cart & Video Guides",
      headlinePrefix: "Authentic Indian & Global Recipes.",
      headlineHighlight: "Cooked At Home In Minutes.",
      subtitle:
        "Browse every state openly—auto-detect or pick your city anytime to customize dish names for",
      popularPromptLabel: "Popular Across India:",
      popularPrompts: [
        "Hyderabadi Biryani",
        "Butter Chicken",
        "Undhiyu",
        "Odisha Dalma",
        "Malabar Parotta",
        "Pav Bhaji",
        "Dal Baati Churma",
        "Classic Masala Dosa",
        "Filter Coffee",
      ],
      searchPlaceholder: "Search 136 recipes across all Indian states, ingredients, or cuisines...",
      signatureCarouselTitle: "Pan-India Heritage Signature Classics",
      signatureCarouselSubtitle:
        "Iconic regional dishes from Gujarat, Odisha, Kerala, Punjab, Rajasthan, and South India",
      signatureRecipeIds: [
        "hyderabadi-dum-biryani",
        "butter-chicken",
        "gujarati-undhiyu",
        "odisha-dalma",
        "kerala-malabar-parotta-egg-roast",
        "rajasthani-dal-baati-churma",
      ],
      trendingRecipeIds: [
        "hyderabadi-dum-biryani",
        "mumbai-pav-bhaji",
        "butter-chicken",
        "classic-masala-dosa",
        "gujarati-khaman-dhokla",
        "delhi-gajar-halwa",
      ],
    };
  }

  // Generic fallback if none matched: dynamic profile for that custom city!
  const capitalizedCity = city ? city.charAt(0).toUpperCase() + city.slice(1) : "Your City";
  return {
    id: "custom",
    regionName: `${capitalizedCity} & Pan-India`,
    badge: `${capitalizedCity} Special Curries, Grocery Cart & Video Guides`,
    headlinePrefix: `Authentic ${capitalizedCity} & Regional Delights.`,
    headlineHighlight: "Cooked At Home In Minutes.",
    subtitle: `From classic curries & aromatic biryanis to quick tiffins & street snacks, get instant ingredient checklists in`,
    popularPromptLabel: `Popular in ${capitalizedCity}:`,
    popularPrompts: [
      "Hyderabadi Biryani",
      "Butter Chicken",
      "Pav Bhaji",
      "Classic Masala Dosa",
      "Paneer Butter Masala",
      "Natu Kodi Pulusu",
      "Filter Coffee",
      "Gajar Ka Halwa",
    ],
    searchPlaceholder: `Search recipes, spices, or snacks in ${capitalizedCity}...`,
    signatureCarouselTitle: `${capitalizedCity} & Regional Signature Curries`,
    signatureCarouselSubtitle: "Handpicked regional favorites crafted with authentic spices and step-by-step instructions",
    signatureRecipeIds: [
      "hyderabadi-dum-biryani",
      "mumbai-pav-bhaji",
      "butter-chicken",
      "andhra-tomato-pappu",
      "classic-masala-dosa",
      "paneer-butter-masala",
    ],
    trendingRecipeIds: [
      "hyderabadi-dum-biryani",
      "mumbai-pav-bhaji",
      "butter-chicken",
      "classic-masala-dosa",
      "andhra-tomato-pappu",
      "delhi-gajar-halwa",
    ],
  };
}
