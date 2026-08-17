export type Plant = {
  id: string;
  slug: string;
  english_name: string;
  urdu_name: string;
  roman_urdu: string;
  scientific_name: string;
  family: string;
  description: string;
  nutrition: string;
  health_benefits: string[];
  possible_risks: string[];
  growing_difficulty: "Easy" | "Medium" | "Hard";
  growing_time: string;
  temperature: string;
  sunlight: string;
  water: string;
  indoor: boolean;
  outdoor: boolean;
  balcony: boolean;
  container_growing: boolean;
  hydroponics: boolean;
  aeroponics: boolean;
  microgreen: boolean;
  sprouting: boolean;
  harvest: string;
  storage: string;
  recipes: string[];
  pakistani_climate: string;
  growing_calendar: Record<string, string>;
  research_references: string[];
  faqs: { question: string; answer: string }[];
  tags: string[];
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  compare_at_price?: number;
  sku: string;
  image_url: string;
  category: string;
  is_active: boolean;
  tags: string[];
  related_plants: string[]; // list of plant slugs
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  published_at: string;
  tags: string[];
  image_url: string;
};

export type Recipe = {
  id: string;
  slug: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  cooking_time: string;
  difficulty: string;
  plant_slug: string;
  nutrition_info: Record<string, string>;
  image_url: string;
};

export const MOCK_PLANTS: Plant[] = [
  {
    id: "p1",
    slug: "alfalfa-sprouts",
    english_name: "Alfalfa Sprouts",
    urdu_name: "الافالفا کونپلیں",
    roman_urdu: "Alfalfa Konpleen",
    scientific_name: "Medicago sativa",
    family: "Fabaceae",
    description: "Alfalfa sprouts are one of the most popular and nutrient-dense sprouting seeds available. They are extremely easy to grow in a glass jar or tray, requiring only water and indirect sunlight, maturing in just 5 to 7 days.",
    nutrition: "Rich in Vitamin K, Vitamin C, Folate, Iron, and Magnesium, while being exceptionally low in calories.",
    health_benefits: [
      "Helps lower blood cholesterol levels due to high saponin content",
      "Reduces oxidative stress and supports immune response",
      "Supports bone density and blood clotting regulation through Vitamin K"
    ],
    possible_risks: [
      "Raw sprouts carry a risk of foodborne illness (Salmonella/E. coli). Always sanitize seeds and equipment.",
      "Individuals with auto-immune disorders like Lupus should avoid alfalfa due to L-canavanine amino acid content."
    ],
    growing_difficulty: "Easy",
    growing_time: "5-7 Days",
    temperature: "18°C to 24°C (Ideal for Pakistani winters, or indoors with AC in summers)",
    sunlight: "Low indirect sunlight (keep in dark for first 3 days)",
    water: "Rinse 2-3 times daily",
    indoor: true,
    outdoor: false,
    balcony: true,
    container_growing: true,
    hydroponics: false,
    aeroponics: false,
    microgreen: false,
    sprouting: true,
    harvest: "Rinse and shake dry, place in direct window light for 2 hours to green up chlorophyll, then harvest.",
    storage: "Dry thoroughly and store in air-tight container in refrigerator (lasts 5-7 days).",
    recipes: ["Alfalfa & Avocado Salad", "Crunchy Sprouts Sandwich Wrapper", "Green Vitality Smoothie"],
    pakistani_climate: "Grows indoors year-round. In extremely hot summers (May-August), keep in the coolest room or air-conditioned space to prevent mold.",
    growing_calendar: {
      "Punjab & Sindh": "Best indoors from October to March.",
      "KPK & Gilgit": "Ideal indoors or shaded balconies from April to September."
    },
    research_references: [
      "Harvard T.H. Chan School of Public Health: The Health Benefits of Sprouts",
      "Pakistan Agricultural Research Council (PARC): Guide to Micro-farming at Home"
    ],
    faqs: [
      {
        question: "Why do my alfalfa sprouts smell sour?",
        answer: "This is usually caused by inadequate rinsing or poor drainage. Ensure your jar lid is tilted at a 45-degree angle to drain all water, and rinse 3 times a day in hot weather."
      },
      {
        question: "Can children eat alfalfa sprouts?",
        answer: "It is recommended to cook alfalfa sprouts lightly before serving to children or pregnant women to eliminate any potential bacterial risk."
      }
    ],
    tags: ["Sprouts", "Easy Grow", "High Vitamin K"]
  },
  {
    id: "p2",
    slug: "broccoli-microgreens",
    english_name: "Broccoli Microgreens",
    urdu_name: "بروکلی مائیکرو گرینز",
    roman_urdu: "Broccoli Microgreens",
    scientific_name: "Brassica oleracea var. italica",
    family: "Brassicaceae",
    description: "Broccoli microgreens are young broccoli plants harvested just 8-12 days after germination. They contain up to 40 times more sulforaphane—a potent antioxidant with anti-inflammatory properties—than mature broccoli crowns.",
    nutrition: "Incredible concentration of Sulforaphane, Vitamin C, Vitamin A, Calcium, and Fiber.",
    health_benefits: [
      "Potent anti-cancer properties powered by concentrated Sulforaphane",
      "Supports liver detoxification and cell longevity",
      "Reduces inflammation and improves insulin sensitivity"
    ],
    possible_risks: [
      "Ensure proper ventilation during the black-out stage to prevent damp-off mold."
    ],
    growing_difficulty: "Easy",
    growing_time: "8-10 Days",
    temperature: "15°C to 22°C",
    sunlight: "Medium to high indirect sunlight, or artificial grow lights",
    water: "Bottom-water the tray once daily after the root system establishes",
    indoor: true,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: false,
    microgreen: true,
    sprouting: false,
    harvest: "Cut with sharp clean scissors just above the soil line when the first true leaves start to emerge.",
    storage: "Wrap loosely in paper towels, place in a ventilated box, and refrigerate for up to 10 days.",
    recipes: ["Superfood Green Pizza Top", "Broccoli Microgreens Pesto", "Omelette Garnish"],
    pakistani_climate: "Highly successful in winter outdoors in plains, and year-round indoors in air-conditioned environments.",
    growing_calendar: {
      "All Areas": "Optimal growing outdoors in winter (November - February) and indoors in summer."
    },
    research_references: [
      "Johns Hopkins University Study on Chemoprotective properties of Broccoli Sprouts (1997)",
      "University of Agriculture Faisalabad (UAF) Micro-horticulture report"
    ],
    faqs: [
      {
        question: "What is the white fuzz on the roots?",
        answer: "Those are root hairs, not mold! Root hairs look like tiny white fibers holding onto the medium. Mold looks web-like, greasy, and smells bad."
      }
    ],
    tags: ["Microgreens", "Superfood", "Antioxidant"]
  },
  {
    id: "p3",
    slug: "mint-medicinal",
    english_name: "Mint (Pudina)",
    urdu_name: "پودینہ",
    roman_urdu: "Pudina",
    scientific_name: "Mentha spicata",
    family: "Lamiaceae",
    description: "Pudina (Mint) is a staple medicinal herb in Pakistani kitchens. Renowned for its refreshing aroma, it grows aggressively in containers, balconies, and garden patches, providing a continuous harvest of leaves for chutneys, tea, and digestion aids.",
    nutrition: "Rich in Menthol, Iron, Manganese, and Vitamin A.",
    health_benefits: [
      "Aids digestion and relieves symptoms of Irritable Bowel Syndrome (IBS)",
      "Provides rapid relief from gas, bloating, and stomach cramps",
      "Acts as a natural cooling agent in hot climates"
    ],
    possible_risks: [
      "Avoid consumption of concentrated mint oil in high quantities during pregnancy."
    ],
    growing_difficulty: "Easy",
    growing_time: "30-45 Days (From cuttings or seeds)",
    temperature: "20°C to 35°C (Perfect for Pakistani spring, summer, and autumn)",
    sunlight: "Partial shade to full sun",
    water: "Keep soil moist but not waterlogged",
    indoor: false,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: true,
    microgreen: false,
    sprouting: false,
    harvest: "Pinch off the top leaves to encourage bushier growth. Harvest as needed.",
    storage: "Keep stems in a glass of water on the counter, or wrap leaves in a damp paper towel in the fridge.",
    recipes: ["Mint Margaritas", "Pudina Chutney", "Mint & Lemon Kahwa"],
    pakistani_climate: "Grows like a weed across Pakistan. Needs extra watering in June-July.",
    growing_calendar: {
      "Pakistan Plains": "Plant in February-March or September-October for best results. Grows through the heat."
    },
    research_references: [
      "National Institute of Health: Phytochemical and therapeutic potential of Mentha",
      "HEJ Research Institute of Chemistry, Karachi: Traditional Herbs in Modern Therapeutics"
    ],
    faqs: [
      {
        question: "Why is my mint turning yellow?",
        answer: "Yellowing leaves usually point to overwatering or lack of nitrogen in the soil. Allow the top inch of soil to dry before watering again."
      }
    ],
    tags: ["Herbs", "Medicinal", "Aromatics", "Indestructible"]
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod1",
    slug: "broccoli-microgreen-seeds",
    name: "Premium Broccoli Microgreen Seeds (100g)",
    description: "High germination rate (98%+) broccoli seeds, non-GMO, untreated. Specially sourced for microgreen growers in Pakistan. Yields up to 6 full 10x20 grow trays.",
    price: 650,
    compare_at_price: 850,
    sku: "SG-SE-BRO-100",
    image_url: "/api/placeholder/300/300",
    category: "Seeds",
    is_active: true,
    tags: ["Seeds", "Microgreens", "Best Seller"],
    related_plants: ["broccoli-microgreens"]
  },
  {
    id: "prod2",
    slug: "alfalfa-sprout-seeds",
    name: "Organic Alfalfa Sprouting Seeds (200g)",
    description: "100% pure organic alfalfa seeds optimized for jar sprouting. Cleaned and tested to ensure zero pathogen risk when sprouted at home.",
    price: 490,
    compare_at_price: 550,
    sku: "SG-SE-ALF-200",
    image_url: "/api/placeholder/300/300",
    category: "Seeds",
    is_active: true,
    tags: ["Seeds", "Sprouts", "Easy"],
    related_plants: ["alfalfa-sprouts"]
  },
  {
    id: "prod3",
    slug: "home-sprouting-jar-kit",
    name: "Glass Sprouting Jar Kit (2-Pack)",
    description: "Includes 2 wide-mouth glass jars, 316-grade stainless steel mesh screen lids, and heavy-duty adjustable stands. Perfect angle drainage for alfalfa and mung beans.",
    price: 1850,
    compare_at_price: 2200,
    sku: "SG-KT-JAR-002",
    image_url: "/api/placeholder/300/300",
    category: "Equipment",
    is_active: true,
    tags: ["Kits", "Equipment", "Starter Pack"],
    related_plants: ["alfalfa-sprouts"]
  },
  {
    id: "prod4",
    slug: "coco-coir-pith-brick",
    name: "Compressed Coco Coir Brick (650g)",
    description: "Premium organic growing medium for microgreens and container gardening. Expands to 9 Liters of light, airy soil-alternative when water is added. Low EC.",
    price: 320,
    compare_at_price: 400,
    sku: "SG-ME-COCO-650",
    image_url: "/api/placeholder/300/300",
    category: "Growing Media",
    is_active: true,
    tags: ["Media", "Organic", "Gardening"],
    related_plants: ["broccoli-microgreens", "mint-medicinal"]
  }
];

export const MOCK_BLOGS: BlogPost[] = [
  {
    id: "b1",
    slug: "sprouting-in-pakistan-summer",
    title: "How to Beat the Pakistan Heat: Growing Sprouts in Summer",
    excerpt: "Sprouting in Karachi or Lahore summers can lead to mold if done wrong. Here are 5 expert tips to ensure clean, crisp sprouts even when it is 40°C outside.",
    content: "Growing sprouts inside Pakistani households is a fantastic way to consume living greens. However, the high humidity and high temperatures of Karachi, Lahore, and Multan summers present a unique challenge: mold and rot. To prevent this, always rinse your seeds with ice-cold water, place your sprouting jar in the absolute coolest room in the house (ideally air-conditioned), and clean your jars using food-grade vinegar before starting. Additionally, double the drainage angle to ensure no stagnant water remains at the bottom.",
    author: "Zainab Raza (CTO & Urban Farmer)",
    published_at: "July 12, 2026",
    tags: ["Gardening Tips", "Summer Care", "Sprouts"],
    image_url: "/api/placeholder/600/400"
  },
  {
    id: "b2",
    slug: "microgreens-vs-sprouts",
    title: "Microgreens vs. Sprouts: What is the Difference and Which is Healthier?",
    excerpt: "While they sound similar, microgreens and sprouts are grown, harvested, and eaten differently. Discover which one fits your routine and health goals.",
    content: "Sprouts are germinated seeds eaten whole (root, seed, and shoot), typically grown in water without soil over 3-7 days. Microgreens are grown in soil or coco coir, take 8-21 days, and are harvested by cutting the stem, leaving the roots. In terms of nutrition, broccoli microgreens have exceptionally high levels of sulforaphane, while alfalfa sprouts contain incredible amounts of Vitamin K. Learn how to grow both in your Pakistani kitchen with our beginner-friendly kits.",
    author: "Dr. Kamran Malik (Nutrition Advisor)",
    published_at: "June 30, 2026",
    tags: ["Nutrition", "Education", "Superfoods"],
    image_url: "/api/placeholder/600/400"
  }
];

export const MOCK_RECIPES: Recipe[] = [
  {
    id: "r1",
    slug: "sehat-sprout-chaat",
    title: "Healthy Sprout Chaat (Pakistani Style)",
    description: "A nutritious, high-protein twist on traditional street chaat, packed with crunchy alfalfa sprouts, fresh tomatoes, cucumbers, and a zesty lemon-tamarind dressing.",
    ingredients: [
      "1 cup alfalfa sprouts (freshly harvested)",
      "1/2 cup boiled chickpeas (kabuli chana)",
      "1 medium tomato, finely chopped",
      "1 small cucumber, finely chopped",
      "1 green chili, deseeded and chopped (optional)",
      "1 tbsp freshly squeezed lemon juice",
      "1 tsp chaat masala",
      "Fresh mint and coriander leaves for garnish"
    ],
    instructions: [
      "In a large bowl, combine the boiled chickpeas, chopped tomatoes, cucumbers, and green chilis.",
      "Add the chaat masala and fresh lemon juice, mixing thoroughly.",
      "Gently fold in the fresh alfalfa sprouts (avoid over-mixing to keep them crisp).",
      "Garnish with chopped mint, coriander leaves, and serve chilled."
    ],
    cooking_time: "10 mins",
    difficulty: "Easy",
    plant_slug: "alfalfa-sprouts",
    nutrition_info: {
      "Calories": "140 kcal",
      "Protein": "6g",
      "Carbs": "22g",
      "Fiber": "5g"
    },
    image_url: "/api/placeholder/400/300"
  }
];
