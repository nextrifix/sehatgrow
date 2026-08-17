import {
  Plant,
  Product,
  Category,
  Blog,
  FAQ,
  ClimateZone,
  City,
  Vitamin,
  Mineral,
  PlantNutrient,
  ResearchArticle,
  Disease,
  Pest,
  Course,
  Video
} from '../types/database.types';

// v2 Climate Zones
export const mockClimateZones: ClimateZone[] = [
  {
    id: 'zone-coastal',
    name: 'Coastal Arid',
    description: 'High humidity, mild winters (12°C - 25°C), and moderate summers (30°C - 38°C) with sea breezes.',
    avg_temp_summer: '30°C - 38°C',
    avg_temp_winter: '12°C - 25°C'
  },
  {
    id: 'zone-subtropical-semiarid',
    name: 'Semi-Arid Subtropical Plains',
    description: 'Extreme seasonal variations. Scorching summers (up to 46°C), chilly winters (3°C - 15°C), and monsoons in July-August.',
    avg_temp_summer: '35°C - 46°C',
    avg_temp_winter: '3°C - 18°C'
  },
  {
    id: 'zone-subtropical-arid',
    name: 'Arid Subtropical Desert',
    description: 'Very hot and dry summers (exceeding 48°C), dry mild winters, and negligible rainfall.',
    avg_temp_summer: '38°C - 49°C',
    avg_temp_winter: '8°C - 22°C'
  },
  {
    id: 'zone-highland',
    name: 'Highland Arid Temperate',
    description: 'Dry climate with freezing winters (with snow, below 0°C) and mild warm summers.',
    avg_temp_summer: '22°C - 32°C',
    avg_temp_winter: '-5°C - 12°C'
  },
  {
    id: 'zone-cold-desert',
    name: 'Cold Mountain Desert',
    description: 'Extreme high-altitude cold desert. Freezing dry winters and very short, cool growing seasons.',
    avg_temp_summer: '15°C - 28°C',
    avg_temp_winter: '-15°C - 5°C'
  }
];

// v2 Cities
export const mockCities: City[] = [
  { id: 'city-karachi', name: 'Karachi', province: 'Sindh', climate_zone_id: 'zone-coastal' },
  { id: 'city-lahore', name: 'Lahore', province: 'Punjab', climate_zone_id: 'zone-subtropical-semiarid' },
  { id: 'city-islamabad', name: 'Islamabad', province: 'KPK/Punjab Border', climate_zone_id: 'zone-subtropical-semiarid' },
  { id: 'city-multan', name: 'Multan', province: 'Punjab', climate_zone_id: 'zone-subtropical-arid' },
  { id: 'city-quetta', name: 'Quetta', province: 'Balochistan', climate_zone_id: 'zone-highland' },
  { id: 'city-gilgit', name: 'Gilgit', province: 'Gilgit-Baltistan', climate_zone_id: 'zone-cold-desert' }
];

// v2 Vitamins
export const mockVitamins: Vitamin[] = [
  { id: 'vit-a', name: 'Vitamin A (Beta-Carotene)', description: 'Essential for healthy vision, robust immune system, and skin cellular regeneration.', daily_recommended_intake: '900 mcg (Men), 700 mcg (Women)' },
  { id: 'vit-c', name: 'Vitamin C (Ascorbic Acid)', description: 'Powerful antioxidant supporting tissue repair, collagen synthesis, and iron absorption.', daily_recommended_intake: '90 mg (Men), 75 mg (Women)' },
  { id: 'vit-k', name: 'Vitamin K', description: 'Crucial for blood coagulation and works synergistically with calcium to maintain bone density.', daily_recommended_intake: '120 mcg (Men), 90 mcg (Women)' },
  { id: 'vit-folate', name: 'Folate (Vitamin B9)', description: 'Critical for DNA synthesis, red blood cell formation, and healthy fetal development during pregnancy.', daily_recommended_intake: '400 mcg' }
];

// v2 Minerals
export const mockMinerals: Mineral[] = [
  { id: 'min-iron', name: 'Iron (Non-Heme)', description: 'Key component of hemoglobin, transporting oxygen throughout the body. Critical to fight anemia, which is highly prevalent in Pakistani women.', daily_recommended_intake: '8 mg (Men), 18 mg (Women)' },
  { id: 'min-calcium', name: 'Calcium', description: 'Essential for structural bone density, teeth, muscle contraction, and blood vessel signaling.', daily_recommended_intake: '1,000 mg' },
  { id: 'min-magnesium', name: 'Magnesium', description: 'Regulates biochemical processes including nerve signals, blood pressure, and protein synthesis.', daily_recommended_intake: '400 mg' },
  { id: 'min-zinc', name: 'Zinc', description: 'Vital for immune function, wound healing, protein synthesis, and cellular division.', daily_recommended_intake: '11 mg (Men), 8 mg (Women)' }
];

// v2 FAQ categories
export const mockFAQs: FAQ[] = [
  {
    id: 'faq-1',
    question: 'What are microgreens and how do they differ from sprouts?',
    answer: 'Sprouts are germinated seeds eaten whole (seed, root, and shoot), grown entirely in water in dark conditions for 3-5 days. Microgreens are grown in a soil/coco coir medium, require light, and are harvested after 8-14 days by cutting the stem, leaving the roots behind. Microgreens have fully developed leaves and are much higher in fiber and chlorophyll.',
    category: 'General Gardening',
    created_at: new Date().toISOString()
  },
  {
    id: 'faq-2',
    question: 'How long does shipping take within Pakistan?',
    answer: 'We ship across Pakistan (Karachi, Lahore, Islamabad, Faisalabad, Peshawar, etc.). Standard delivery takes 2 to 4 working days. COD (Cash on Delivery) is fully supported.',
    category: 'Shipping & Delivery',
    created_at: new Date().toISOString()
  },
  {
    id: 'faq-3',
    question: 'What is hydroponics and is it expensive to start?',
    answer: 'Hydroponics is growing plants in water with nutrients, without soil. While professional setups can have a startup cost, you can build simple DIY Kratky setups using recycled plastic bottles or storage tubs for under Rs. 500. We sell concentrated nutrients that make starting very affordable.',
    category: 'Hydroponics',
    created_at: new Date().toISOString()
  }
];

export const mockCategories: Category[] = [
  {
    id: 'cat-seeds',
    name: 'Organic Seeds',
    slug: 'seeds',
    description: 'High-germination vegetable, herb, and microgreen seeds selected for Pakistan\'s climate.',
    image_url: '/images/categories/seeds.jpg',
    parent_id: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat-microgreens',
    name: 'Microgreens & Sprouting',
    slug: 'microgreens-sprouting',
    description: 'Grow ultra-nutritious mini greens at home. Easy kits, seeds, and trays.',
    image_url: '/images/categories/microgreens.jpg',
    parent_id: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat-hydroponics',
    name: 'Hydroponics & Aeroponics',
    slug: 'hydroponics-aeroponics',
    description: 'Soil-less smart farming setups and nutrient solutions for urban spaces.',
    image_url: '/images/categories/hydroponics.jpg',
    parent_id: null,
    created_at: new Date().toISOString(),
  },
  {
    id: 'cat-supplies',
    name: 'Organic Grow Media & Kits',
    slug: 'grow-media-kits',
    description: 'Coco peat, vermicompost, seed starting trays, and complete grow kits.',
    image_url: '/images/categories/supplies.jpg',
    parent_id: null,
    created_at: new Date().toISOString(),
  }
];

// Enriched Plant Database containing Pakistan v2 properties
export const mockPlants: Plant[] = [
  {
    id: 'plant-moringa',
    english_name: 'Moringa (Drumstick Tree)',
    urdu_name: 'سہانجنا',
    roman_urdu: 'Sohanjana',
    scientific_name: 'Moringa oleifera',
    family: 'Moringaceae',
    description: 'Known as the "Miracle Tree," Moringa is a fast-growing, drought-resistant tree native to the Indian subcontinent. Highly valued for its nutritious leaves and pods.',
    nutrition: 'Extremely rich in Protein, Vitamin B6, Vitamin C, Iron, Riboflavin (B2), and Vitamin A. Gram for gram, it has more potassium than bananas and more calcium than milk.',
    health_benefits: 'Powerful antioxidant, lowers blood sugar levels, reduces inflammation, lowers cholesterol, and protects against arsenic toxicity. Boosts immunity and general energy levels.',
    possible_risks: 'Moringa roots and bark can contain toxic substances; avoid root extracts. Consuming large quantities of leaves may have a mild laxative effect. Pregnant women should consult a doctor before consuming root extracts.',
    growing_difficulty: 'Easy',
    growing_time: '3-6 months for leaves, 1 year for pods',
    temperature: '25°C to 40°C (tolerates up to 48°C)',
    sunlight: 'Full Sun (6-8 hours daily)',
    water: 'Low (once established, very drought-tolerant)',
    indoor: false,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: false,
    aeroponics: false,
    microgreen: false,
    sprouting: false,
    harvest: 'Pluck fresh leaves from branches when the tree reaches 3-4 feet. Pruning encourages bushier leaf growth.',
    storage: 'Dry leaves in shade, crush them into a fine powder, and store in an airtight container for up to a year.',
    recipes: 'Moringa Leaf tea, Sohanjana pod curry (cooked with minced meat or potatoes), and Moringa green smoothies.',
    pakistani_climate: 'Thrives across Punjab, Sindh, and dry parts of Khyber Pakhtunkhwa. Highly heat-resistant.',
    growing_calendar: {
      sowing_months: ['March', 'April', 'July', 'August'],
      harvest_months: ['Year-round leaf harvesting', 'April to June for pods']
    },
    research_references: [
      { title: 'Nutritional and therapeutic values of Moringa oleifera', url: 'https://pubmed.ncbi.nlm.nih.gov/25374169/' },
      { title: 'Phytochemistry and pharmacology of Moringa', url: 'https://ncbi.nlm.nih.gov/pmc/articles/PMC8399104/' }
    ],
    faqs: [
      { question: 'Can I grow Moringa in a pot?', answer: 'Yes, use a 12-inch or larger pot and prune the tree regularly to keep it bushy.' },
      { question: 'Is Sohanjana winter-hardy?', answer: 'It sheds leaves in cold winters but bounces back rapidly in spring.' }
    ],
    slug: 'moringa-sohanjana',
    image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    // Localized v2
    pakistani_common_name: 'Sohanjana',
    province_suitability: ['Punjab', 'Sindh', 'KPK'],
    summer_winter: 'Year-round',
    market_availability: 'High in rural areas, medium in urban bazaars',
    local_price_range: 'Rs. 80 - 150 per kg (leaves)',
    traditional_uses: 'Flowers cooked in yogurt (Sohanjana Raita) for joint pain; leaves dried as a tea for stamina.',
    scientific_evidence: 'Clinical studies support its hypoglycemic activity, lowering HbA1c levels, and lipid-lowering qualities.',
    scientific_references: [
      { title: 'Therapeutic potential of Moringa oleifera leaves in chronic diseases', citation: 'Pakistan Journal of Pharmaceutical Sciences, 2019' }
    ]
  },
  {
    id: 'plant-wheatgrass',
    english_name: 'Wheatgrass',
    urdu_name: 'گندم کی گھاس',
    roman_urdu: 'Gandum Ki Ghaas',
    scientific_name: 'Triticum aestivum',
    family: 'Poaceae',
    description: 'Wheatgrass is the freshly sprouted first leaves of the common wheat plant, used as a food, drink, or dietary supplement. It is grown indoors or outdoors in shallow trays.',
    nutrition: 'Excellent source of Chlorophyll, Vitamin A, Vitamin C, Vitamin E, Iron, Calcium, Magnesium, and 17 amino acids (including 8 essential ones).',
    health_benefits: 'High in antioxidants, helps eliminate toxins, aids in healthy digestion, boosts metabolism, lowers cholesterol, and supports the immune system.',
    possible_risks: 'People with celiac disease or gluten sensitivity should consult a doctor, though the grass itself is gluten-free (gluten is in the seed). Mold can develop easily if overwatered.',
    growing_difficulty: 'Easy',
    growing_time: '7-10 days',
    temperature: '15°C to 24°C',
    sunlight: 'Indirect sunlight / Indoor light',
    water: 'Medium (mist daily, keep soil moist but not soggy)',
    indoor: true,
    outdoor: false,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: false,
    microgreen: true,
    sprouting: true,
    harvest: 'Cut with scissors just above the soil level when the grass is about 6-8 inches tall and starts to "split" (produce a second blade).',
    storage: 'Juice immediately for maximum nutrition. Uncut grass can be kept in the fridge in a damp towel for up to a week.',
    recipes: 'Fresh Wheatgrass Shots, Wheatgrass and Apple Ginger juice, Green booster bowls.',
    pakistani_climate: 'Grows indoors year-round. Perfect for summer indoors in AC or winters in a bright balcony.',
    growing_calendar: {
      sowing_months: ['Year-round (Indoors)'],
      harvest_months: ['Year-round (7-10 days post sowing)']
    },
    research_references: [
      { title: 'The Therapeutic Role of Wheatgrass Juice', url: 'https://pubmed.ncbi.nlm.nih.gov/26156538/' }
    ],
    faqs: [
      { question: 'Does wheatgrass taste bitter?', answer: 'It has a sweet, strong grassy flavor. Mixing it with apple or carrot juice makes it very palatable.' },
      { question: 'How do I prevent white mold?', answer: 'Ensure good air circulation, do not overwater, and keep temperatures moderate.' }
    ],
    slug: 'wheatgrass-gandum',
    image_url: 'https://images.unsplash.com/photo-1545155823-ce4a63162607?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    // Localized v2
    pakistani_common_name: 'Gandum Ki Ghaas',
    province_suitability: ['Punjab', 'Sindh', 'KPK', 'Balochistan', 'Gilgit'],
    summer_winter: 'Year-round',
    market_availability: 'Low in dry form, high as wheat grain in all bazaars',
    local_price_range: 'Rs. 300 - 500 per tray (grown)',
    traditional_uses: 'Used by local herbalists as a "blood purifier" and tonic for weakness.',
    scientific_evidence: 'High chlorophyll concentration functions as a radical scavenger. Improves red blood cell counts in clinical thalassemic trials.',
    scientific_references: [
      { title: 'Evaluation of Wheatgrass Juice Therapy in Patients with Transfusion Dependent Thalassemia', citation: 'Journal of Pediatric Oncology, 2017' }
    ]
  },
  {
    id: 'plant-coriander',
    english_name: 'Coriander (Cilantro)',
    urdu_name: 'دھنیا',
    roman_urdu: 'Dhania',
    scientific_name: 'Coriandrum sativum',
    family: 'Apiaceae',
    description: 'An essential herb in Pakistani kitchens. Every part of the plant is edible, but the fresh leaves and dried seeds are the most traditional parts used in cooking.',
    nutrition: 'Rich in Vitamin K, Vitamin A, Vitamin C, Folate, Potassium, and Manganese.',
    health_benefits: 'Helps lower blood sugar, rich in immune-boosting antioxidants, promotes brain, heart, skin, and gut health. Fights infections.',
    possible_risks: 'Generally safe. Rare allergic reactions can occur. People on blood thinners should maintain a consistent intake of greens due to high Vitamin K.',
    growing_difficulty: 'Easy',
    growing_time: '40-50 days',
    temperature: '10°C to 28°C (bolts to seed in hot Pakistani summers)',
    sunlight: 'Partial shade to full sun (4-6 hours)',
    water: 'Medium (regular watering, soil should remain damp)',
    indoor: true,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: true,
    microgreen: true,
    sprouting: false,
    harvest: 'Snip individual outer leaves as needed, or cut the entire plant 1 inch above soil level to allow regrowth.',
    storage: 'Wrap stems in a damp paper towel and keep in a plastic bag in the fridge, or place stems in a glass of water.',
    recipes: 'Dhania-Pudina Chutney, garnishing for Biryani, Korma, and Daal.',
    pakistani_climate: 'Thrives in Pakistan from September to April. Bolts (goes to seed) rapidly in the heat of May-August.',
    growing_calendar: {
      sowing_months: ['September', 'October', 'November', 'December', 'January', 'February'],
      harvest_months: ['October to April']
    },
    research_references: [
      { title: 'Antioxidant activity of Coriandrum sativum', url: 'https://pubmed.ncbi.nlm.nih.gov/23244471/' }
    ],
    faqs: [
      { question: 'Why is my coriander growing tall and flowering immediately?', answer: 'This is called bolting. It happens when the plant gets stressed by hot weather. Grow in partial shade in late spring.' },
      { question: 'Can I use kitchen whole coriander seeds for sowing?', answer: 'Yes! Split them gently into two halves and soak them overnight before sowing for best results.' }
    ],
    slug: 'coriander-dhania',
    image_url: 'https://images.unsplash.com/photo-1588879460618-924c6efcf057?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    // Localized v2
    pakistani_common_name: 'Sabz Dhania',
    province_suitability: ['Punjab', 'Sindh', 'KPK', 'Balochistan'],
    summer_winter: 'Winter',
    market_availability: 'Extremely High (all vegetable carts)',
    local_price_range: 'Rs. 20 - 40 per bundle',
    traditional_uses: 'Chutney consumed to treat digestive gas and cool the stomach during summer.',
    scientific_evidence: 'Essential oils (linalool) exhibit bactericidal and gut-relaxant actions.',
    scientific_references: [
      { title: 'Pharmacological activities of Coriander seeds', citation: 'Journal of Food Science, 2018' }
    ]
  },
  {
    id: 'plant-spinach',
    english_name: 'Spinach',
    urdu_name: 'پالک',
    roman_urdu: 'Palak',
    scientific_name: 'Spinacia oleracea',
    family: 'Amaranthaceae',
    description: 'Spinach is a leafy green winter vegetable widely cultivated in Pakistan. It is a nutritional powerhouse famous for its iron and vitamin content.',
    nutrition: 'Extremely high in Iron, Calcium, Vitamin A, Vitamin C, Vitamin K1, Folate, and Dietary Fiber.',
    health_benefits: 'Reduces oxidative stress, promotes eye health, helps regulate blood pressure, and aids in combating iron deficiency (anemia).',
    possible_risks: 'High in oxalates, which can contribute to kidney stones in susceptible individuals. Contains high Vitamin K1 which can interfere with blood thinners.',
    growing_difficulty: 'Easy',
    growing_time: '40-50 days',
    temperature: '10°C to 28°C',
    sunlight: 'Partial shade to full sun',
    water: 'Medium (keep soil moist but not soggy)',
    indoor: false,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: true,
    microgreen: true,
    sprouting: false,
    harvest: 'Snip the outer leaves when they reach 4 inches. Let the center keep growing for multiple harvests.',
    storage: 'Wrap in a dry paper towel and place in a zip-lock bag in the refrigerator for up to 5 days.',
    recipes: 'Palak Paneer, Aloo Palak, Spinach and egg skillet, Palak Pakora.',
    pakistani_climate: 'Thrives in Pakistani winters from September to February. Quickly bolts (goes to seed) in temperatures exceeding 32°C.',
    growing_calendar: {
      sowing_months: ['September', 'October', 'November', 'December'],
      harvest_months: ['November', 'December', 'January', 'February', 'March']
    },
    research_references: [
      { title: 'Iron bioavailability from spinach leaves', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    faqs: [
      { question: 'Why are my spinach leaves turning yellow?', answer: 'It is usually a sign of nitrogen deficiency in soil or overwatering. Apply compost tea.' }
    ],
    slug: 'spinach-palak',
    image_url: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    // Localized v2
    pakistani_common_name: 'Palak',
    province_suitability: ['Punjab', 'Sindh', 'KPK', 'Balochistan'],
    summer_winter: 'Winter',
    market_availability: 'Very High',
    local_price_range: 'Rs. 30 - 60 per bundle',
    traditional_uses: 'Traditionally cooked in iron pans to treat anemia and restore physical strength.',
    scientific_evidence: 'High concentration of iron and folate supports hemoglobin generation, although non-heme iron absorption should be paired with Vitamin C.',
    scientific_references: [
      { title: 'Nutritional evaluation of Spinacia oleracea grown in Punjab plains', citation: 'Pakistan Journal of Agricultural Research, 2021' }
    ]
  },
  {
    id: 'plant-fenugreek',
    english_name: 'Fenugreek',
    urdu_name: 'میتھی',
    roman_urdu: 'Methi',
    scientific_name: 'Trigonella foenum-graecum',
    family: 'Fabaceae',
    description: 'An annual herb with leaves used fresh or dried (Kasuri Methi). Widely cultivated in Pakistan during winter for both its culinary fragrance and medicinal benefits.',
    nutrition: 'Rich in dietary fiber, protein, iron, magnesium, manganese, and copper.',
    health_benefits: 'Helps control blood sugar and diabetes, increases testosterone in men, stimulates breast milk production, and reduces inflammation.',
    possible_risks: 'May cause mild digestive upset in high quantities. Can cause an odor in sweat. Avoid medicinal amounts during pregnancy as it may stimulate uterine contractions.',
    growing_difficulty: 'Easy',
    growing_time: '30-40 days',
    temperature: '12°C to 30°C',
    sunlight: 'Full Sun',
    water: 'Medium',
    indoor: false,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: false,
    microgreen: true,
    sprouting: true,
    harvest: 'Snip leaves when the plant is 5-6 inches tall. Can harvest 2-3 times before it flowers.',
    storage: 'Hang harvested bunches upside down in a dark ventilated room to dry, creating aromatic Kasuri Methi.',
    recipes: 'Aloo Methi, Methi Chicken, Methi Paratha.',
    pakistani_climate: 'Grows excellently in winter across Punjab and Sindh plains. Avoid growing in mid-summer.',
    growing_calendar: {
      sowing_months: ['September', 'October', 'November', 'December'],
      harvest_months: ['November', 'December', 'January', 'February', 'March']
    },
    research_references: [
      { title: 'Hypoglycemic and hypolipidemic effects of fenugreek seeds', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    faqs: [
      { question: 'Why does my Methi taste bitter?', answer: 'Fenugreek naturally contains bitter compounds. Rubbing fresh leaves with a bit of salt and rinsing before cooking removes excess bitterness.' }
    ],
    slug: 'fenugreek-methi',
    image_url: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    // Localized v2
    pakistani_common_name: 'Methi / Kasuri Methi',
    province_suitability: ['Punjab', 'Sindh', 'Balochistan', 'KPK'],
    summer_winter: 'Winter',
    market_availability: 'High',
    local_price_range: 'Rs. 40 - 80 per bundle',
    traditional_uses: 'Seeds soaked in water overnight for diabetes control; leaves consumed to treat stomach ulcers.',
    scientific_evidence: 'Soluble galactomannan fiber delays digestion and absorption of carbohydrates, improving glycemic response.',
    scientific_references: [
      { title: 'Therapeutic applications of fenugreek in Pakistan', citation: 'Journal of Ethnopharmacology, 2020' }
    ]
  },
  {
    id: 'plant-mint',
    english_name: 'Mint',
    urdu_name: 'پودینہ',
    roman_urdu: 'Pudina',
    scientific_name: 'Mentha spicata',
    family: 'Lamiaceae',
    description: 'Mint is a hardy, fast-spreading perennial herb. It is highly aromatic and an absolute staple in Pakistani households, used fresh daily for chutneys and summer drinks.',
    nutrition: 'Good source of Vitamin A, Iron, Manganese, and Folate. Rich in volatile essential oils like menthol.',
    health_benefits: 'Relieves digestive issues, alleviates symptoms of Irritable Bowel Syndrome (IBS), boosts brain function, and masks bad breath.',
    possible_risks: 'Generally safe. People with Gastroesophageal Reflux Disease (GERD) should avoid mint tea as it can relax the sphincter and worsen reflux.',
    growing_difficulty: 'Easy',
    growing_time: '25-35 days',
    temperature: '15°C to 35°C (needs partial shade in Pakistani summers above 40°C)',
    sunlight: 'Partial shade to indirect bright sun',
    water: 'High (soil must stay consistently damp)',
    indoor: true,
    outdoor: true,
    balcony: true,
    container_growing: true,
    hydroponics: true,
    aeroponics: true,
    microgreen: false,
    sprouting: false,
    harvest: 'Pinch off the top leaves regularly. This encourages the plant to branch out and become bushier.',
    storage: 'Wrap fresh stems in a dry newspaper or damp paper towel and keep in the refrigerator vegetable drawer.',
    recipes: 'Dhania-Pudina Chutney, Mint Margarita, Pudina Raita, Lemon Mint lemonade.',
    pakistani_climate: 'Grows year-round across Pakistan. In summer, keep in partial shade and water twice daily.',
    growing_calendar: {
      sowing_months: ['March', 'April', 'May', 'September', 'October'],
      harvest_months: ['Year-round (maximum harvest in spring/summer)']
    },
    research_references: [
      { title: 'Mentha spicata essential oil pharmacological actions', url: 'https://pubmed.ncbi.nlm.nih.gov/' }
    ],
    faqs: [
      { question: 'Why is my mint drying up?', answer: 'Mint has shallow roots and requires consistent moisture. If the soil dries out even once, the leaves will wilt rapidly. Water daily.' }
    ],
    slug: 'mint-pudina',
    image_url: 'https://images.unsplash.com/photo-1608686207856-001b95cf60ca?auto=format&fit=crop&q=80&w=800',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    // Localized v2
    pakistani_common_name: 'Pudina',
    province_suitability: ['Punjab', 'Sindh', 'KPK', 'Balochistan', 'Gilgit'],
    summer_winter: 'Year-round',
    market_availability: 'Extremely High',
    local_price_range: 'Rs. 15 - 30 per bundle',
    traditional_uses: 'Infusion of dried leaves used to cure nausea, gas, and stomach cramps.',
    scientific_evidence: 'Menthol exerts a relaxing effect on the gastrointestinal tract by blocking calcium channels in smooth muscle cells.',
    scientific_references: [
      { title: 'Antibacterial and antioxidant assessment of Mentha spicata extracts', citation: 'Journal of Chemical Society of Pakistan, 2018' }
    ]
  }
];

// Seed Products mapped to plants
export const mockProducts: Product[] = [
  {
    id: 'prod-moringa-seeds',
    name: 'Premium Moringa Seeds (PK-1 Variety) - 100g',
    slug: 'premium-moringa-seeds-pk1-100g',
    description: 'High-germination Moringa seeds selected for commercial and home cultivation. PK-1 is known for rapid leaf growth and sweet pods. Untreated, non-GMO, and organic.',
    price: 350,
    compare_at_price: 450,
    image_urls: ['https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-seeds',
    plant_id: 'plant-moringa',
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 5
  },
  {
    id: 'prod-wheatgrass-kit',
    name: 'Complete Organic Wheatgrass Grow Kit',
    slug: 'complete-organic-wheatgrass-grow-kit',
    description: 'Everything you need to grow fresh wheatgrass at home. Includes 2 heavy-duty grow trays, 500g of high-germination local wheat seeds, 1kg organic cocopeat, spray mister, and detailed growing instruction guide.',
    price: 950,
    compare_at_price: 1200,
    image_urls: ['https://images.unsplash.com/photo-1545155823-ce4a63162607?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-microgreens',
    plant_id: 'plant-wheatgrass',
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 12
  },
  {
    id: 'prod-spinach-seeds',
    name: 'Desi Palak (Spinach) Sowing Seeds - 200g',
    slug: 'desi-palak-spinach-seeds-200g',
    description: 'Organic non-hybrid local variety of spinach seeds. Selected for large, thick dark green leaves, excellent cold tolerance, and slow bolting. Purity rate >99%.',
    price: 180,
    compare_at_price: 240,
    image_urls: ['https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-seeds',
    plant_id: 'plant-spinach',
    is_featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 0
  },
  {
    id: 'prod-fenugreek-seeds',
    name: 'Kasuri Methi (Fenugreek) Seeds - 250g',
    slug: 'kasuri-methi-fenugreek-seeds-250g',
    description: 'Certified organic fenugreek seeds ideal for sprouts, microgreens, or sowing in winter garden pots. Highly fragrant and fast-growing.',
    price: 220,
    compare_at_price: 280,
    image_urls: ['https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-seeds',
    plant_id: 'plant-fenugreek',
    is_featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 2
  },
  {
    id: 'prod-hydro-nutrients',
    name: 'SehatGrow Hydroponics Nutrients (A & B Solution) - 1L Each',
    slug: 'sehatgrow-hydroponics-nutrients-ab-1l',
    description: 'Specially formulated nutrient solution for leafy greens, microgreens, and herbs. Contains all essential micro and macro elements required for robust root and leaf development in soil-less cultivation.',
    price: 1200,
    compare_at_price: 1500,
    image_urls: ['https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-hydroponics',
    plant_id: null,
    is_featured: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 15
  },
  {
    id: 'prod-coco-peat-brick',
    name: 'Compressed Coco Peat Brick - 5kg (Expands to 75L)',
    slug: 'compressed-coco-peat-brick-5kg',
    description: 'Premium low-EC, washed coco peat brick. Excellent water retention and soil aeration. The perfect growing medium for microgreens, seed starters, and container gardening.',
    price: 650,
    compare_at_price: 750,
    image_urls: ['https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-supplies',
    plant_id: null,
    is_featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 20
  },
  {
    id: 'prod-dhania-seeds',
    name: 'Desi Dhania (Coriander) Seeds for Sowing - 200g',
    slug: 'desi-dhania-coriander-seeds-200g',
    description: 'High-grade local variety of coriander seeds. Known for intense aroma, slow bolting, and large leaf size. Packed in moisture-proof resealable pouch.',
    price: 180,
    compare_at_price: 250,
    image_urls: ['https://images.unsplash.com/photo-1588879460618-924c6efcf057?auto=format&fit=crop&q=80&w=800'],
    category_id: 'cat-seeds',
    plant_id: 'plant-coriander',
    is_featured: false,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    stock_count: 0
  }
];

// Plant Nutrients mapping dataset
export interface MockPlantNutrient {
  plant_slug: string;
  nutrient_type: 'vitamin' | 'mineral';
  nutrient_slug: string;
  amount_per_100g: string;
  daily_value_percentage: number;
}

export const mockPlantNutrients: MockPlantNutrient[] = [
  { plant_slug: 'spinach-palak', nutrient_type: 'mineral', nutrient_slug: 'min-iron', amount_per_100g: '2.7 mg', daily_value_percentage: 15 },
  { plant_slug: 'spinach-palak', nutrient_type: 'vitamin', nutrient_slug: 'vit-a', amount_per_100g: '469 mcg', daily_value_percentage: 52 },
  { plant_slug: 'spinach-palak', nutrient_type: 'vitamin', nutrient_slug: 'vit-c', amount_per_100g: '28 mg', daily_value_percentage: 31 },
  { plant_slug: 'spinach-palak', nutrient_type: 'vitamin', nutrient_slug: 'vit-k', amount_per_100g: '483 mcg', daily_value_percentage: 402 },
  { plant_slug: 'moringa-sohanjana', nutrient_type: 'mineral', nutrient_slug: 'min-iron', amount_per_100g: '4.0 mg', daily_value_percentage: 22 },
  { plant_slug: 'moringa-sohanjana', nutrient_type: 'vitamin', nutrient_slug: 'vit-a', amount_per_100g: '378 mcg', daily_value_percentage: 42 },
  { plant_slug: 'moringa-sohanjana', nutrient_type: 'vitamin', nutrient_slug: 'vit-c', amount_per_100g: '51.7 mg', daily_value_percentage: 57 },
  { plant_slug: 'fenugreek-methi', nutrient_type: 'mineral', nutrient_slug: 'min-iron', amount_per_100g: '3.0 mg', daily_value_percentage: 17 },
  { plant_slug: 'fenugreek-methi', nutrient_type: 'vitamin', nutrient_slug: 'vit-folate', amount_per_100g: '57 mcg', daily_value_percentage: 14 },
  { plant_slug: 'wheatgrass-gandum', nutrient_type: 'vitamin', nutrient_slug: 'vit-c', amount_per_100g: '80 mg', daily_value_percentage: 89 },
  { plant_slug: 'wheatgrass-gandum', nutrient_type: 'mineral', nutrient_slug: 'min-iron', amount_per_100g: '3.6 mg', daily_value_percentage: 20 },
  { plant_slug: 'coriander-dhania', nutrient_type: 'vitamin', nutrient_slug: 'vit-k', amount_per_100g: '310 mcg', daily_value_percentage: 258 }
];

export const mockBlogs: Blog[] = [
  {
    id: 'blog-1',
    title: 'How to Grow Microgreens Indoors in Karachi/Lahore Summers',
    slug: 'how-to-grow-microgreens-indoors-karachi-lahore-summers',
    content: `Growing fresh vegetables in Pakistani summers can be extremely challenging due to temperature scaling past 40°C. However, microgreens provide a perfect solution because they are grown indoors in small trays, requiring very little space and minimal light.

Here are the step-by-step guidelines for indoor summer cultivation:
1. **Choose the Right Room**: Select a room with a temperature range of 22°C to 28°C (usually a room with occasional AC or decent ventilation).
2. **Use Coco Peat**: Do not use garden soil indoors. It holds pests and compaction. Organic coco peat is clean, holds water, and is perfect for seedlings.
3. **Lighting**: Bright indirect window light or a cheap LED bulb placed 8 inches above the tray is sufficient.
4. **Bottom Water**: Water the tray from the bottom to prevent damping-off (stem rot) which spreads rapidly in high humidity.

Try starting with Wheatgrass or Broccoli microgreens which sprout in under 10 days!`,
    author_id: 'user-admin',
    image_url: 'https://images.unsplash.com/photo-1592187270271-9a4b84faf2cb?auto=format&fit=crop&q=80&w=800',
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString()
  },
  {
    id: 'blog-2',
    title: 'The Miracle of Sohanjana (Moringa): Pakistan\'s Nutrition Powerhouse',
    slug: 'miracle-of-sohanjana-moringa-pakistan-nutrition-powerhouse',
    content: `Moringa oleifera, known locally as Sohanjana, has been used in Traditional Unani medicine for centuries. In recent years, global food scientists have classified it as a superfood due to its dense nutrient profile.

Why every Pakistani household needs a Moringa tree:
- **Drought and Heat Resistant**: Moringa thrives in hot provinces like Punjab and Sindh. It needs almost no maintenance once established.
- **Extreme Nutrient Density**: The leaves contain more Vitamin C than oranges, more calcium than milk, and more potassium than bananas.
- **Culinary Heritage**: In Punjab, Sohanjana flowers and pods are cooked with minced meat (Keema) or potatoes to create a delicious and healthy traditional dish.

Learn how to grow Moringa in a container on your balcony or yard using our premium PK-1 seeds!`,
    author_id: 'user-admin',
    image_url: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&q=80&w=800',
    published_at: new Date().toISOString(),
    created_at: new Date().toISOString()
  }
];

// Urdu Synonym search map for exact matching
export const searchSynonyms: Record<string, string> = {
  'palak': 'spinach-palak',
  'palaq': 'spinach-palak',
  'پالک': 'spinach-palak',
  'methi': 'fenugreek-methi',
  'میتھی': 'fenugreek-methi',
  'dhania': 'coriander-dhania',
  'dhaniya': 'coriander-dhania',
  'دھنیا': 'coriander-dhania',
  'sohanjana': 'moringa-sohanjana',
  'suhanjna': 'moringa-sohanjana',
  'سہانجنا': 'moringa-sohanjana',
  'pudina': 'mint-pudina',
  'podina': 'mint-pudina',
  'پودینہ': 'mint-pudina',
  'gandum': 'wheatgrass-gandum',
  'گندم': 'wheatgrass-gandum'
};

export interface MockDisease {
  id: string;
  name: string;
  symptoms: string;
  organic_treatments: string[];
  plant_slugs: string[];
}

export interface MockPest {
  id: string;
  name: string;
  description: string;
  damage_signs: string;
  organic_control: string[];
  plant_slugs: string[];
}

export const mockDiseases: MockDisease[] = [
  {
    id: 'dis-damping-off',
    name: 'Damping Off (Seedling Rot / روٹ سڑنا)',
    symptoms: 'Tiny stems collapse and wither at soil level, turning thin and dark; commonly affects spinach and microgreens in high humidity.',
    organic_treatments: [
      'Sprinkle ground cinnamon on soil (natural fungicide)',
      'Ensure proper ventilation with a small fan',
      'Water with diluted chamomile tea'
    ],
    plant_slugs: ['spinach-palak', 'wheatgrass-gandum']
  },
  {
    id: 'dis-powdery-mildew',
    name: 'Powdery Mildew (سفید پھپھوندی)',
    symptoms: 'White powdery spots on upper leaf surfaces, making leaves dry up and fall off.',
    organic_treatments: [
      'Spray mixture of 1 tbsp baking soda, 1 tsp liquid soap, and 1 gallon of water',
      'Provide maximum direct morning sunlight',
      'Pinch off heavily infected leaves immediately'
    ],
    plant_slugs: ['coriander-dhania', 'mint-pudina']
  }
];

export const mockPests: MockPest[] = [
  {
    id: 'pest-aphids',
    name: 'Aphids (سبز تیلا)',
    description: 'Small sap-sucking green or black insects that cluster under leaves, causing them to curl.',
    damage_signs: 'Sticky sap residue (honeydew) and curly leaf tips.',
    organic_control: [
      'Spray home-made organic Neem Oil mixture (1 tsp Neem Oil + 1/2 tsp dish soap in 1L water)',
      'Wash off with a sharp stream of fresh water in the morning'
    ],
    plant_slugs: ['moringa-sohanjana', 'spinach-palak', 'fenugreek-methi', 'coriander-dhania']
  },
  {
    id: 'pest-whitefly',
    name: 'Whiteflies (سفید مکھی)',
    description: 'Tiny white moth-like insects that fly up when the plant is disturbed.',
    damage_signs: 'Yellowing leaves, stunted growth, and soot-like mold on honeydew.',
    organic_control: [
      'Yellow sticky cards placed near pots',
      'Spray insecticidal soap or garlic extract spray'
    ],
    plant_slugs: ['moringa-sohanjana', 'mint-pudina']
  }
];
