BEGIN;

-- Create Categories Table
CREATE TABLE public.categories (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create Products Table
CREATE TABLE public.products (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    price DECIMAL(12,2) NOT NULL,
    category_id UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    image_url TEXT,
    material TEXT,
    dimensions TEXT,
    weight TEXT,
    stock INTEGER DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Create Cart Items Table
CREATE TABLE public.cart_items (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    quantity INTEGER DEFAULT 1 NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, product_id)
);

-- Create Wishlists Table
CREATE TABLE public.wishlists (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    product_id UUID REFERENCES public.products(id) ON DELETE CASCADE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    UNIQUE(user_id, product_id)
);

-- Enable RLS
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlists ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Allow public read access to categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Allow public read access to products" ON public.products FOR SELECT USING (true);

CREATE POLICY "Allow users to manage their own cart items" ON public.cart_items
    FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Allow users to manage their own wishlists" ON public.wishlists
    FOR ALL USING (auth.uid() = user_id);

-- Insert Sample Data
INSERT INTO public.categories (name, slug) VALUES
('Furniture', 'furniture'),
('Lighting', 'lighting'),
('Decor', 'decor'),
('Textiles', 'textiles');

DO $$
DECLARE
    furniture_id UUID;
    lighting_id UUID;
    decor_id UUID;
BEGIN
    SELECT id INTO furniture_id FROM public.categories WHERE slug = 'furniture';
    SELECT id INTO lighting_id FROM public.categories WHERE slug = 'lighting';
    SELECT id INTO decor_id FROM public.categories WHERE slug = 'decor';

    INSERT INTO public.products (name, description, price, category_id, image_url, material, dimensions, weight, stock) VALUES
    ('Velvet Accent Chair', 'A luxurious velvet accent chair that brings both comfort and sophistication to any room.', 850.00, furniture_id, 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?q=80&w=1000&auto=format&fit=crop', 'Premium Velvet, Solid Oak', '32"W x 30"D x 34"H', '45 lbs', 10),
    ('Minimalist Pendant Light', 'Sleek and modern pendant light for a clean aesthetic.', 320.00, lighting_id, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=1000&auto=format&fit=crop', 'Aluminum, LED', '12" Diameter', '5 lbs', 25),
    ('Ceramic Vase Set', 'Handcrafted ceramic vases in neutral tones.', 145.00, decor_id, 'https://images.unsplash.com/photo-1581783898377-1c85bf937427?q=80&w=1000&auto=format&fit=crop', 'Ceramic', 'Various sizes', '8 lbs', 50),
    ('Oak Dining Table', 'Solid oak dining table with a natural finish.', 1200.00, furniture_id, 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?q=80&w=1000&auto=format&fit=crop', 'Solid Oak', '72"L x 36"W x 30"H', '120 lbs', 5),
    ('Brass Floor Lamp', 'Elegant brass floor lamp with a warm glow.', 450.00, lighting_id, 'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?q=80&w=1000&auto=format&fit=crop', 'Brass, Linen', '60"H x 15"W', '12 lbs', 15),
    ('Abstract Wall Art', 'Modern abstract painting on canvas.', 280.00, decor_id, 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1000&auto=format&fit=crop', 'Canvas, Acrylic', '24" x 36"', '4 lbs', 20);
END $$;

COMMIT;
