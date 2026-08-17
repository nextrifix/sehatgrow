-- 20260717000200_indexes_and_rls.sql
-- Security hardening and performance indexes for SehatGrow production launch

-- 1. Create B-Tree Indexes on lookup and join keys to prevent full table scans under load
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);
CREATE INDEX IF NOT EXISTS idx_plants_slug ON public.plants(slug);
CREATE INDEX IF NOT EXISTS idx_products_slug ON public.products(slug);
CREATE INDEX IF NOT EXISTS idx_products_plant_id ON public.products(plant_id);
CREATE INDEX IF NOT EXISTS idx_recipes_slug ON public.recipes(slug);
CREATE INDEX IF NOT EXISTS idx_growing_guides_slug ON public.growing_guides(slug);
CREATE INDEX IF NOT EXISTS idx_growing_guides_plant_id ON public.growing_guides(plant_id);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON public.order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_addresses_user_id ON public.addresses(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_order_id ON public.payments(order_id);

-- 2. Define secure write policies for client e-commerce transactions

-- Addresses Write Policies
CREATE POLICY "Allow users to create own addresses" ON public.addresses
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow users to update own addresses" ON public.addresses
    FOR UPDATE USING (auth.uid() = user_id);

-- Orders Write Policies
CREATE POLICY "Allow users to place own orders" ON public.orders
    FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Allow users to update own pending orders" ON public.orders
    FOR UPDATE USING (auth.uid() = user_id);

-- Order Items Write Policies
CREATE POLICY "Allow users to insert own order items" ON public.order_items
    FOR INSERT WITH CHECK (EXISTS (
        SELECT 1 FROM public.orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
    ));

-- Payments Write Policies
CREATE POLICY "Allow users to record own payments" ON public.payments
    FOR INSERT WITH CHECK (EXISTS (
        SELECT 1 FROM public.orders WHERE orders.id = payments.order_id AND orders.user_id = auth.uid()
    ));

-- Reviews Write Policies
CREATE POLICY "Allow users to submit own reviews" ON public.reviews
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 3. Configure Administrative write policies for Plants, Products and content tables

-- Helper function to check if user has admin role
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.user_roles ur 
    JOIN public.roles r ON ur.role_id = r.id 
    WHERE ur.user_id = auth.uid() AND r.name = 'admin'
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Helper function to check if user has seller role
CREATE OR REPLACE FUNCTION public.is_seller()
RETURNS BOOLEAN AS $$
BEGIN
  RETURN EXISTS (
    SELECT 1 FROM public.user_roles ur 
    JOIN public.roles r ON ur.role_id = r.id 
    WHERE ur.user_id = auth.uid() AND (r.name = 'seller' OR r.name = 'admin')
  );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Categories Admin Policies
CREATE POLICY "Allow admin write-access to categories" ON public.categories 
    FOR ALL USING (public.is_admin());

-- Plants Admin Policies
CREATE POLICY "Allow admin write-access to plants" ON public.plants 
    FOR ALL USING (public.is_admin());

-- Products Seller & Admin Policies
CREATE POLICY "Allow seller write-access to products" ON public.products 
    FOR ALL USING (public.is_seller());

-- Recipes Admin Policies
CREATE POLICY "Allow admin write-access to recipes" ON public.recipes 
    FOR ALL USING (public.is_admin());

-- Growing Guides Admin Policies
CREATE POLICY "Allow admin write-access to growing_guides" ON public.growing_guides 
    FOR ALL USING (public.is_admin());

-- FAQs Admin Policies
CREATE POLICY "Allow admin write-access to faqs" ON public.faqs 
    FOR ALL USING (public.is_admin());

-- Blogs Seller & Admin Policies
CREATE POLICY "Allow seller write-access to blogs" ON public.blogs 
    FOR ALL USING (public.is_seller());
