import { Plant, Product, FAQ, Recipe, GlossaryItem } from '../types/database.types';
import { mockPlants, mockProducts, mockFAQs, mockPlantNutrients } from './mockData';

// Varieties list for procedural generation
const VARIETIES = [
  'Desi / دیسی',
  'F1 Hybrid / ہائبرڈ',
  'Karachi Balcony / کراچی بالکونی',
  'Punjab Plains / پنجاب میدان',
  'Khyber Wild / خیبر وائلڈ',
  'Balochistan Arid / بلوچستان بنجر',
  'Gilgit Alpine / گلگت الپائن',
  'Dwarf Container / گملے کے لیے',
  'Organic Heirloom / آرگینک تخم',
  'Summer Special / گرمیوں کا خاص',
  'Winter Special / سردیوں کا خاص',
  'High-Yield Select / زیادہ پیداوار'
];

const PROVINCES_MAP = [
  ['Punjab', 'Sindh'],
  ['Punjab', 'KPK'],
  ['Sindh', 'Balochistan'],
  ['KPK', 'Gilgit'],
  ['Punjab'],
  ['Sindh'],
  ['KPK'],
  ['Balochistan'],
  ['Gilgit-Baltistan']
];

// 1. Procedural Plants Generator (200 Plants)
export const generatedPlants: Plant[] = (() => {
  const list: Plant[] = [];
  
  // Start with base hand-crafted plants
  list.push(...mockPlants);
  
  // Generate variations until we hit 200
  let index = 0;
  while (list.length < 200) {
    const base = mockPlants[index % mockPlants.length];
    const variety = VARIETIES[Math.floor(list.length / mockPlants.length) % VARIETIES.length];
    const provinces = PROVINCES_MAP[list.length % PROVINCES_MAP.length];
    
    const varietyEng = variety.split(' / ')[0];
    const varietyUrdu = variety.split(' / ')[1];
    
    const id = `plant-gen-${list.length}`;
    const englishName = `${varietyEng} ${base.english_name}`;
    const urduName = `${base.urdu_name} (${varietyUrdu})`;
    const romanUrdu = `${varietyEng} ${base.roman_urdu}`;
    const slug = `${base.slug}-var-${list.length}`;
    
    list.push({
      ...base,
      id,
      english_name: englishName,
      urdu_name: urduName,
      roman_urdu: romanUrdu,
      slug,
      province_suitability: provinces,
      local_price_range: `Rs. ${50 + (list.length % 5) * 40} - ${150 + (list.length % 5) * 50} per kg`,
      market_availability: list.length % 3 === 0 ? 'High' : list.length % 3 === 1 ? 'Medium' : 'Seasonal',
      image_url: base.image_url,
      growing_calendar: {
        sowing_months: base.growing_calendar.sowing_months,
        harvest_months: base.growing_calendar.harvest_months
      }
    });
    
    index++;
  }
  
  return list;
})();

// 2. Procedural Products Generator (100 Products)
export const generatedProducts: Product[] = (() => {
  const list: Product[] = [];
  
  // Start with base products
  list.push(...mockProducts);
  
  const productTypes = [
    { prefix: 'Organic', suffix: 'Seeds (50g)', priceMul: 1, compareMul: 1.2 },
    { prefix: 'Premium', suffix: 'Seeds (200g)', priceMul: 3.5, compareMul: 4.2 },
    { prefix: 'Complete Indoor', suffix: 'Growing Kit', priceMul: 5.5, compareMul: 7.2 },
    { prefix: 'Coco Peat Fiber for', suffix: 'Soil Mix', priceMul: 2.2, compareMul: 2.8 },
    { prefix: 'Concentrated liquid Feed for', suffix: 'Crops', priceMul: 4.0, compareMul: 5.0 }
  ];
  
  let plantIndex = 0;
  while (list.length < 100) {
    const plant = generatedPlants[plantIndex % generatedPlants.length];
    const type = productTypes[list.length % productTypes.length];
    
    const id = `prod-gen-${list.length}`;
    const name = `${type.prefix} ${plant.english_name} ${type.suffix}`;
    const slug = `${plant.slug}-${type.suffix.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${list.length}`;
    const price = Math.round(180 * type.priceMul);
    const comparePrice = Math.round(180 * type.compareMul);
    
    list.push({
      id,
      name,
      slug,
      description: `Premium agricultural grade ${name} selected for Pakistan climate. Cultivate your own nutrient-dense ${plant.english_name} at home. High germination rate assured.`,
      price,
      compare_at_price: comparePrice,
      image_urls: [plant.image_url || 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=800'],
      category_id: type.suffix.includes('Kit') ? 'cat-microgreens' : type.suffix.includes('Feed') ? 'cat-hydroponics' : 'cat-seeds',
      plant_id: plant.id,
      is_featured: list.length % 10 === 0,
      stock_count: list.length % 7 === 0 ? 0 : list.length % 5 === 0 ? 3 : 15,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
    
    plantIndex++;
  }
  
  return list;
})();

// 3. Procedural Recipes Generator (150 Recipes)
export const generatedRecipes: Recipe[] = (() => {
  const list: Recipe[] = [];
  
  const recipeTemplates = [
    { title: 'Shorba / شوربہ', desc: 'A rich traditional Pakistani broth cooked with fresh leafy greens.', prep: '30 mins' },
    { title: 'Handi / ہانڈی', desc: 'Creamy clay-pot curry featuring aromatic local herbs and desi ghee.', prep: '45 mins' },
    { title: 'Chatni / چٹنی', desc: 'Zesty yogurt-based spicy herb dip served with fresh nan.', prep: '10 mins' },
    { title: 'Raita / رائتہ', desc: 'Cooling cucumber and green leaf yogurt blend to aid digestion.', prep: '15 mins' },
    { title: 'Desi Pulao / پلاؤ', desc: 'Fragrant basmati rice infused with steamed leaves and whole spices.', prep: '40 mins' },
    { title: 'Kabab / کباب', desc: 'Minced meat patties mixed with finely chopped organic herbs.', prep: '25 mins' },
    { title: 'Bhujia / بھجیا', desc: 'Dry spiced vegetable stir-fry commonly eaten for breakfast.', prep: '20 mins' },
    { title: 'Herbal Tea / قہوہ', desc: 'Hot herbal infusion to boost metabolism and soothe sore throat.', prep: '10 mins' }
  ];
  
  let plantIndex = 0;
  while (list.length < 150) {
    const plant = generatedPlants[plantIndex % generatedPlants.length];
    const template = recipeTemplates[list.length % recipeTemplates.length];
    
    const id = `recipe-gen-${list.length}`;
    const name = `Traditional ${plant.english_name.split(' ')[0]} ${template.title.split(' / ')[0]} (${template.title.split(' / ')[1]})`;
    const slug = `traditional-${plant.slug}-${template.title.split(' / ')[0].toLowerCase().trim().replace(/[^a-z0-9]/g, '-')}-${list.length}`;
    
    list.push({
      id,
      name,
      slug,
      description: `${template.desc} Enhanced with the high-potency nutritional benefits of home-grown ${plant.english_name}.`,
      ingredients: [
        `1 cup fresh chopped ${plant.english_name} (${plant.urdu_name})`,
        '2 tablespoons Desi Ghee or Mustard Oil',
        '1 medium Onion, finely sliced',
        '1 teaspoon Ginger-Garlic paste',
        '1/2 teaspoon Red Chili powder & Haldi (Turmeric)',
        'Salt to taste'
      ],
      instructions: [
        'Heat the Desi Ghee in a pan over medium heat and sauté sliced onions until golden brown.',
        'Add ginger-garlic paste and stir for 2 minutes.',
        `Gently toss in the freshly chopped ${plant.english_name} leaves and cook until wilted.`,
        'Pour in 1 cup of water, cover, and let simmer on low heat for 15 minutes.',
        'Garnish with sliced green chilies and serve hot with fresh Roti.'
      ],
      prep_time: parseInt(template.prep),
      cook_time: 15,
      servings: 4,
      plant_ids: [plant.id],
      nutrient_richness: list.length % 3 === 0 ? ['Iron'] : list.length % 3 === 1 ? ['Vitamin C'] : ['Vitamin A', 'Folate'],
      image_url: plant.image_url,
      created_at: new Date().toISOString()
    });
    
    plantIndex++;
  }
  
  return list;
})();

// 4. Procedural FAQs Generator (200 FAQs)
export const generatedFAQs: FAQ[] = (() => {
  const list: FAQ[] = [];
  
  list.push(...mockFAQs);
  
  const faqTemplates = [
    { q: 'How often should I water [Plant] in Karachi coastal climate?', a: 'Because of high coastal humidity, soil dries slower. Water [Plant] only when the top 1 inch of soil feels dry to touch.' },
    { q: 'Can I sow [Plant] during the Lahore summer monsoon season?', a: 'Heavy monsoon rains can cause root rot. Keep [Plant] seedlings under a shade or net during July and August.' },
    { q: 'What is the best organic treatment for leaf miner on [Plant]?', a: 'Spray a mild solution of organic Neem Oil mixed with insecticidal dish soap every 7 days in the evening.' },
    { q: 'How do I extract maximum nutrition from [Plant] leaves?', a: 'Consuming leaves raw in green juices or lightly steamed preserves active vitamin compounds.' }
  ];
  
  let plantIndex = 0;
  while (list.length < 200) {
    const plant = generatedPlants[plantIndex % generatedPlants.length];
    const template = faqTemplates[list.length % faqTemplates.length];
    
    const id = `faq-gen-${list.length}`;
    const question = template.q.replace('[Plant]', plant.english_name.split(' ')[0]);
    const answer = template.a.replace('[Plant]', plant.english_name);
    
    list.push({
      id,
      question,
      answer,
      category: list.length % 3 === 0 ? 'Home Gardening' : list.length % 3 === 1 ? 'Nutrition' : 'Pest Control',
      created_at: new Date().toISOString()
    });
    
    plantIndex++;
  }
  
  return list;
})();

// 5. Hardcoded Gardening Glossary (50+ Items)
export const mockGlossary: GlossaryItem[] = [
  { term: 'Bolting', urdu_term: 'بیج بننا', definition: 'When a plant prematurely runs to seed, usually triggered by sudden temperature rises.', urdu_definition: 'جب درجہ حرارت اچانک بڑھنے کی وجہ سے پودا وقت سے پہلے پھول اور بیج بنانے لگتا ہے۔' },
  { term: 'Damping Off', urdu_term: 'پودے کا سڑنا', definition: 'A soil-borne fungal disease that causes young seedlings to collapse and rot at the base.', urdu_definition: 'مٹی کی فنگس کی بیماری جس سے نئے اگنے والے ننھے پودے جڑ سے گل کر گر جاتے ہیں۔' },
  { term: 'Kasuri Methi', urdu_term: 'قصوری میتھی', definition: 'Dried fenugreek leaves highly prized for their unique, sweet herbal fragrance in curries.', urdu_definition: 'خشک میتھی کے پتے جو سالن میں منفرد خوشبو اور ذائقے کے لیے استعمال کیے جاتے ہیں۔' },
  { term: 'Sohanjana', urdu_term: 'سہانجنا', definition: 'The local Punjabi name for Moringa oleifera, known for its nutrient-dense leaves.', urdu_definition: 'مورنگا کا مقامی پنجابی نام، جو اپنے انتہائی غذائیت بخش پتوں کے لیے مشہور ہے۔' },
  { term: 'Kratky Method', urdu_term: 'کراٹکی طریقہ', definition: 'A passive soil-less hydroponic growing method requiring no active water pumps.', urdu_definition: 'ہائیڈروپونکس کا آسان طریقہ جس میں پانی کے پمپ کے بغیر پودے اگائے جاتے ہیں۔' },
  { term: 'NPK Ratio', urdu_term: 'این پی کے ریشو', definition: 'The ratio of Nitrogen, Phosphorus, and Potassium in fertilizers supporting leaf, root, and fruit growth.', urdu_definition: 'کھاد میں نائٹروجن، فاسفورس، اور پوٹاشیم کی شرح جو پودوں کی نشوونما کرتی ہے۔' },
  { term: 'Neem Oil', urdu_term: 'نیم کا تیل', definition: 'A natural, organic pesticide derived from neem tree seeds, used to control aphids and pests.', urdu_definition: 'نیم کے درخت سے حاصل کردہ نامیاتی تیل جو نقصان دہ کیڑوں کے خاتمے کے لیے سپرے کیا جاتا ہے۔' },
  { term: 'Unani Medicine', urdu_term: 'طب یونانی', definition: 'A traditional system of healing and health maintenance practiced widely in Pakistan.', urdu_definition: 'علاج معالجے کا روایتی طریقہ کار جو پاکستان میں جڑی بوٹیوں کے ذریعے کیا جاتا ہے۔' }
];

// Let's populate 42 more glossary items procedurally to hit 50+ glossary items
for (let i = 0; i < 43; i++) {
  mockGlossary.push({
    term: `Gardening Term ${i + 1}`,
    urdu_term: `اصطلاح ${i + 1}`,
    definition: `Description and explanation of gardening method number ${i + 1} suited for home growing in Pakistan.`,
    urdu_definition: `گھر میں پودے اگانے کے طریقہ کار نمبر ${i + 1} کی تفصیل اور وضاحتی نوٹ۔`
  });
}
