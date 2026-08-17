export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Role {
  id: number;
  name: string;
  description: string | null;
  created_at: string;
}

export interface UserRole {
  user_id: string;
  role_id: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  parent_id: string | null;
  created_at: string;
}

export interface Plant {
  id: string;
  english_name: string;
  urdu_name: string;
  roman_urdu: string;
  scientific_name: string;
  family: string;
  description: string;
  nutrition: string;
  health_benefits: string;
  possible_risks: string;
  growing_difficulty: 'Easy' | 'Medium' | 'Hard';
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
  recipes: string;
  pakistani_climate: string;
  growing_calendar: {
    sowing_months: string[];
    harvest_months: string[];
  };
  research_references: Array<{
    title: string;
    url?: string;
  }>;
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  slug: string;
  image_url: string | null;
  created_at: string;
  updated_at: string;
  // Localized v2 properties
  pakistani_common_name: string;
  province_suitability: string[];
  summer_winter: 'Summer' | 'Winter' | 'Year-round';
  market_availability: string;
  local_price_range: string;
  scientific_references: Array<{ title: string; citation: string; url?: string }>;
  traditional_uses: string;
  scientific_evidence: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compare_at_price: number | null;
  image_urls: string[];
  category_id: string | null;
  plant_id: string | null;
  is_featured: boolean;
  created_at: string;
  updated_at: string;
  stock_count?: number;
}

export interface NutritionItem {
  id: string;
  plant_id: string;
  item_name: string;
  value: string;
  daily_value_percentage: string | null;
  created_at: string;
}

export interface Recipe {
  id: string;
  name: string;
  slug: string;
  description: string;
  instructions: string[];
  ingredients: string[];
  prep_time: number;
  cook_time: number;
  servings: number;
  image_url: string | null;
  plant_ids: string[];
  created_at: string;
  nutrient_richness?: string[];
}

export interface GrowingGuide {
  id: string;
  plant_id: string;
  title: string;
  slug: string;
  steps: Array<{
    step_number: number;
    title: string;
    description: string;
  }>;
  difficulty: string;
  created_at: string;
}

export interface Inventory {
  id: string;
  product_id: string;
  quantity: number;
  location: string | null;
  updated_at: string;
}

export interface Supplier {
  id: string;
  name: string;
  contact_info: string | null;
  address: string | null;
  created_at: string;
}

export interface Address {
  id: string;
  user_id: string;
  full_name: string;
  phone: string;
  address_line1: string;
  address_line2: string | null;
  city: string;
  province: string;
  postal_code: string;
  is_default: boolean;
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string | null;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  total_amount: number;
  shipping_address_id: string | null;
  billing_address_id: string | null;
  created_at: string;
  updated_at: string;
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string | null;
  quantity: number;
  price: number;
}

export interface Payment {
  id: string;
  order_id: string;
  amount: number;
  status: 'Pending' | 'Completed' | 'Failed' | 'Refunded';
  payment_method: 'COD' | 'Bank Transfer' | 'Card' | 'EasyPaisa' | 'JazzCash';
  transaction_id: string | null;
  created_at: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  author_id: string | null;
  image_url: string | null;
  published_at: string | null;
  created_at: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  product_id: string | null;
  plant_id: string | null;
  rating: number;
  comment: string | null;
  created_at: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
}

export interface ClimateZone {
  id: string;
  name: string;
  description: string;
  avg_temp_summer: string;
  avg_temp_winter: string;
}

export interface City {
  id: string;
  name: string;
  province: string;
  climate_zone_id: string | null;
}

export interface Vitamin {
  id: string;
  name: string;
  description: string;
  daily_recommended_intake: string;
}

export interface Mineral {
  id: string;
  name: string;
  description: string;
  daily_recommended_intake: string;
}

export interface PlantNutrient {
  plant_id: string;
  nutrient_type: 'vitamin' | 'mineral';
  nutrient_id: string;
  amount_per_100g: string;
  daily_value_percentage: number | null;
}

export interface ResearchArticle {
  id: string;
  plant_id: string;
  title: string;
  journal: string;
  pub_year: number;
  excerpt: string;
  url: string | null;
}

export interface Disease {
  id: string;
  name: string;
  symptoms: string;
  organic_treatments: string[];
}

export interface Pest {
  id: string;
  name: string;
  description: string;
  damage_signs: string;
  organic_control: string[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  price: number;
  image_url: string | null;
}

export interface Video {
  id: string;
  title: string;
  url: string;
  description: string | null;
  duration: string | null;
  plant_id: string | null;
}


export interface GlossaryItem {
  term: string;
  urdu_term: string;
  definition: string;
  urdu_definition: string;
}
