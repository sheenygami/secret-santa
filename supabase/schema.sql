-- Secret Santa Database Schema for Supabase (PostgreSQL)

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Participants table
CREATE TABLE IF NOT EXISTS participants (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    family VARCHAR(100) DEFAULT NULL,
    generation VARCHAR(100) DEFAULT NULL,
    cannot_draw VARCHAR(100) DEFAULT NULL,
    cannot_draw_year INT DEFAULT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- Families table
CREATE TABLE IF NOT EXISTS families (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    order_num INT DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- Assignments table (tracks who drew whom)
CREATE TABLE IF NOT EXISTS assignments (
    id SERIAL PRIMARY KEY,
    drawer_name VARCHAR(100) NOT NULL,
    giftee_name VARCHAR(100) NOT NULL,
    generation VARCHAR(100) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL,
    UNIQUE(drawer_name, generation)
);

-- Wishlists table (gift ideas each participant shares with their Secret Santa)
CREATE TABLE IF NOT EXISTS wishlists (
    id SERIAL PRIMARY KEY,
    owner_name VARCHAR(100) NOT NULL,
    generation VARCHAR(100) NOT NULL,
    item_name VARCHAR(255) NOT NULL,
    description TEXT DEFAULT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::TEXT, NOW()) NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE assignments ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlists ENABLE ROW LEVEL SECURITY;

-- Create policies for public read/write (simple approach for family app)
-- In production, you should restrict this properly
CREATE POLICY "Allow public read" ON participants FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON participants FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON participants FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON participants FOR DELETE USING (true);

CREATE POLICY "Allow public read families" ON families FOR SELECT USING (true);
CREATE POLICY "Allow public insert families" ON families FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update families" ON families FOR UPDATE USING (true);
CREATE POLICY "Allow public delete families" ON families FOR DELETE USING (true);

CREATE POLICY "Allow public read assignments" ON assignments FOR SELECT USING (true);
CREATE POLICY "Allow public insert assignments" ON assignments FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public delete assignments" ON assignments FOR DELETE USING (true);
CREATE POLICY "Allow public update assignments" ON assignments FOR UPDATE USING (true);

CREATE POLICY "Allow public read wishlists" ON wishlists FOR SELECT USING (true);
CREATE POLICY "Allow public insert wishlists" ON wishlists FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update wishlists" ON wishlists FOR UPDATE USING (true);
CREATE POLICY "Allow public delete wishlists" ON wishlists FOR DELETE USING (true);

-- Grant sequence usage to anon role (required for INSERT with auto-increment IDs)
GRANT USAGE ON SEQUENCE participants_id_seq TO anon;
GRANT USAGE ON SEQUENCE families_id_seq TO anon;
GRANT USAGE ON SEQUENCE assignments_id_seq TO anon;
GRANT USAGE ON SEQUENCE wishlists_id_seq TO anon;
GRANT ALL ON SEQUENCE participants_id_seq TO anon;
GRANT ALL ON SEQUENCE families_id_seq TO anon;
GRANT ALL ON SEQUENCE assignments_id_seq TO anon;
GRANT ALL ON SEQUENCE wishlists_id_seq TO anon;
