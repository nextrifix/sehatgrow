-- SehatGrow PostgreSQL Database Schema
-- Designed for Supabase / standard PostgreSQL 15+

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =========================================================================
-- USERS & ROLES
-- =========================================================================

CREATE TYPE user_role AS ENUM ('user', 'seller', 'admin');

CREATE TABLE profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    full_name TEXT,
    avatar_url TEXT,
    role user_role NOT NULL DEFAULT 'user',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- User Addresses
CREATE TABLE addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    title TEXT DEFAULT 'Home', -- Home, Office, etc.
    street_address TEXT NOT NULL,
    city TEXT NOT NULL,
    province TEXT NOT NULL,
    postal_code TEXT,
    phone TEXT NOT NULL,
    is_default BOOLEAN DEFAULT false NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- SUPPLIERS & INVENTORY
-- =========================================================================

CREATE TABLE suppliers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    contact_name TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- PRODUCT CATALOG
-- =========================================================================

CREATE TABLE categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    parent_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE products (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    compare_at_price DECIMAL(10, 2) CHECK (compare_at_price >= price),
    sku TEXT UNIQUE,
    category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
    image_url TEXT,
    is_active BOOLEAN DEFAULT true NOT NULL,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    supplier_id UUID REFERENCES suppliers(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE inventory (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_id UUID REFERENCES products(id) ON DELETE CASCADE UNIQUE NOT NULL,
    quantity INTEGER NOT NULL DEFAULT 0 CHECK (quantity >= 0),
    location TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- KNOWLEDGE BASE (PLANTS, NUTRITION, RECIPES, GUIDES)
-- =========================================================================

CREATE TABLE plants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    english_name TEXT NOT NULL,
    urdu_name TEXT NOT NULL,
    roman_urdu TEXT NOT NULL,
    scientific_name TEXT NOT NULL,
    family TEXT,
    description TEXT NOT NULL,
    nutrition TEXT,
    health_benefits TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    possible_risks TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    
    -- Growing parameters
    growing_difficulty TEXT NOT NULL, -- Easy, Medium, Hard
    growing_time TEXT NOT NULL,       -- e.g. "7-10 Days"
    temperature TEXT,
    sunlight TEXT,
    water TEXT,
    
    -- Suitability checkmarks
    indoor BOOLEAN DEFAULT false NOT NULL,
    outdoor BOOLEAN DEFAULT false NOT NULL,
    balcony BOOLEAN DEFAULT false NOT NULL,
    container_growing BOOLEAN DEFAULT false NOT NULL,
    hydroponics BOOLEAN DEFAULT false NOT NULL,
    aeroponics BOOLEAN DEFAULT false NOT NULL,
    microgreen BOOLEAN DEFAULT false NOT NULL,
    sprouting BOOLEAN DEFAULT false NOT NULL,
    
    -- Cultivation
    harvest TEXT,
    storage TEXT,
    recipes TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    pakistani_climate TEXT,
    growing_calendar JSONB DEFAULT '{}'::JSONB NOT NULL, -- e.g. {"Punjab": "Oct-Feb"}
    research_references TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    faqs JSONB DEFAULT '[]'::JSONB NOT NULL,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Plant/Product Relationship (e.g. seeds related to a plant)
CREATE TABLE plant_products (
    plant_id UUID REFERENCES plants(id) ON DELETE CASCADE,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE,
    PRIMARY KEY (plant_id, product_id)
);

CREATE TABLE nutrition_data (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plant_id UUID REFERENCES plants(id) ON DELETE CASCADE UNIQUE NOT NULL,
    calories INTEGER,
    protein_grams DECIMAL(5, 2),
    carbs_grams DECIMAL(5, 2),
    fat_grams DECIMAL(5, 2),
    fiber_grams DECIMAL(5, 2),
    vitamins JSONB DEFAULT '{}'::JSONB NOT NULL, -- e.g. {"Vitamin C": "60% DV"}
    minerals JSONB DEFAULT '{}'::JSONB NOT NULL, -- e.g. {"Iron": "15% DV"}
    details TEXT,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    ingredients TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    instructions TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    cooking_time TEXT, -- e.g. "20 mins"
    difficulty TEXT, -- Easy, Medium, Hard
    nutrition_info JSONB DEFAULT '{}'::JSONB NOT NULL,
    image_url TEXT,
    plant_id UUID REFERENCES plants(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE growing_guides (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plant_id UUID REFERENCES plants(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    difficulty TEXT NOT NULL,
    resources_needed TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- E-COMMERCE TRANSACTIONS (ORDERS, PAYMENTS, REVIEWS)
-- =========================================================================

CREATE TYPE order_status AS ENUM ('pending', 'processing', 'shipped', 'delivered', 'cancelled');
CREATE TYPE payment_status AS ENUM ('unpaid', 'paid', 'refunded', 'failed');

CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    status order_status NOT NULL DEFAULT 'pending',
    total DECIMAL(10, 2) NOT NULL CHECK (total >= 0),
    payment_status payment_status NOT NULL DEFAULT 'unpaid',
    shipping_address_id UUID REFERENCES addresses(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE order_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES products(id) ON DELETE SET NULL,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    price DECIMAL(10, 2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id UUID REFERENCES orders(id) ON DELETE CASCADE NOT NULL,
    amount DECIMAL(10, 2) NOT NULL CHECK (amount >= 0),
    payment_method TEXT NOT NULL, -- e.g. Easypaisa, JazzCash, COD, BankTransfer
    status payment_status NOT NULL DEFAULT 'unpaid',
    transaction_id TEXT UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES products(id) ON DELETE CASCADE NOT NULL,
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE (user_id, product_id)
);

-- =========================================================================
-- CONTENT & ENGAGEMENT (BLOGS, FAQS, NEWSLETTER)
-- =========================================================================

CREATE TABLE blogs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL,
    author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    published_at TIMESTAMP WITH TIME ZONE,
    tags TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE faqs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    category TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE newsletter (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email TEXT UNIQUE NOT NULL,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- ANALYTICS & INTERACTION (EVENTS, AI CONVERSATIONS)
-- =========================================================================

CREATE TABLE ai_conversations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
    messages JSONB DEFAULT '[]'::JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE analytics_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_name TEXT NOT NULL,
    payload JSONB DEFAULT '{}'::JSONB NOT NULL,
    user_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- =========================================================================
-- INDEXES FOR SEARCH AND PERFORMANCE
-- =========================================================================

-- Plant name indexes
CREATE INDEX idx_plants_names ON plants (english_name, urdu_name, roman_urdu);
CREATE INDEX idx_plants_difficulty ON plants (growing_difficulty);

-- Product slug and price indexes
CREATE INDEX idx_products_slug ON products (slug);
CREATE INDEX idx_products_price ON products (price);

-- Order and user indexes
CREATE INDEX idx_orders_user ON orders (user_id);
CREATE INDEX idx_orders_status ON orders (status);

-- Blog slugs
CREATE INDEX idx_blogs_slug ON blogs (slug);

-- Full-text Search Index support for Plants and Products
CREATE INDEX idx_plants_description_fts ON plants USING gin(to_tsvector('english', description));
CREATE INDEX idx_products_description_fts ON products USING gin(to_tsvector('english', description));

-- =========================================================================
-- ROW LEVEL SECURITY (RLS) TEMPLATES (FOR SUPABASE)
-- =========================================================================

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE plants ENABLE ROW LEVEL SECURITY;
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Read policies are public for catalog and knowledge items
CREATE POLICY "Public read for products" ON products FOR SELECT USING (is_active = true);
CREATE POLICY "Public read for plants" ON plants FOR SELECT USING (true);
CREATE POLICY "Public read for blogs" ON blogs FOR SELECT USING (published_at IS NOT NULL);
