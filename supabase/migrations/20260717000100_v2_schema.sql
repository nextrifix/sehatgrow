-- 20260717000100_v2_schema.sql
-- Expanded entities for SehatGrow v2

-- 1. Climate Zones Table
CREATE TABLE IF NOT EXISTS public.climate_zones (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    avg_temp_summer VARCHAR(50),
    avg_temp_winter VARCHAR(50),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Cities Table
CREATE TABLE IF NOT EXISTS public.cities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    province VARCHAR(100) NOT NULL,
    climate_zone_id UUID REFERENCES public.climate_zones(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Vitamins Table
CREATE TABLE IF NOT EXISTS public.vitamins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    daily_recommended_intake VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Minerals Table
CREATE TABLE IF NOT EXISTS public.minerals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    daily_recommended_intake VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 5. Plant Nutrients Mapping Table (Joint)
CREATE TABLE IF NOT EXISTS public.plant_nutrients (
    plant_id UUID REFERENCES public.plants(id) ON DELETE CASCADE,
    nutrient_type VARCHAR(20) CHECK (nutrient_type IN ('vitamin', 'mineral')),
    nutrient_id UUID NOT NULL,
    amount_per_100g VARCHAR(100) NOT NULL,
    daily_value_percentage INTEGER,
    PRIMARY KEY (plant_id, nutrient_type, nutrient_id)
);

-- 6. Research Articles Table
CREATE TABLE IF NOT EXISTS public.research_articles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    plant_id UUID REFERENCES public.plants(id) ON DELETE CASCADE,
    title VARCHAR(512) NOT NULL,
    journal VARCHAR(255),
    pub_year INTEGER,
    excerpt TEXT,
    url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Diseases Table
CREATE TABLE IF NOT EXISTS public.diseases (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    symptoms TEXT NOT NULL,
    organic_treatments TEXT[] NOT NULL DEFAULT '{}'::text[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Pests Table
CREATE TABLE IF NOT EXISTS public.pests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    damage_signs TEXT NOT NULL,
    organic_control TEXT[] NOT NULL DEFAULT '{}'::text[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. Plant Diseases mapping
CREATE TABLE IF NOT EXISTS public.plant_diseases (
    plant_id UUID REFERENCES public.plants(id) ON DELETE CASCADE,
    disease_id UUID REFERENCES public.diseases(id) ON DELETE CASCADE,
    PRIMARY KEY (plant_id, disease_id)
);

-- 10. Plant Pests mapping
CREATE TABLE IF NOT EXISTS public.plant_pests (
    plant_id UUID REFERENCES public.plants(id) ON DELETE CASCADE,
    pest_id UUID REFERENCES public.pests(id) ON DELETE CASCADE,
    PRIMARY KEY (plant_id, pest_id)
);

-- 11. Courses Table
CREATE TABLE IF NOT EXISTS public.courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    instructor VARCHAR(255) NOT NULL,
    price NUMERIC(10, 2) NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. Videos Table
CREATE TABLE IF NOT EXISTS public.videos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(255) NOT NULL,
    url TEXT NOT NULL,
    description TEXT,
    duration VARCHAR(50),
    plant_id UUID REFERENCES public.plants(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE public.climate_zones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.vitamins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.minerals ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.plant_nutrients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.research_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diseases ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.pests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.videos ENABLE ROW LEVEL SECURITY;

-- Read policies
CREATE POLICY "Allow public read-access to climate_zones" ON public.climate_zones FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to cities" ON public.cities FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to vitamins" ON public.vitamins FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to minerals" ON public.minerals FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to plant_nutrients" ON public.plant_nutrients FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to research_articles" ON public.research_articles FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to diseases" ON public.diseases FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to pests" ON public.pests FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to courses" ON public.courses FOR SELECT USING (true);
CREATE POLICY "Allow public read-access to videos" ON public.videos FOR SELECT USING (true);
