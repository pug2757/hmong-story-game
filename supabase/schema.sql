-- ========================================================
-- SCHEMAS & POLICIES FOR HMONG STORY GAME LEADERBOARD
-- ========================================================

-- 1. Create the leaderboard table
CREATE TABLE IF NOT EXISTS public.leaderboard (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    percentage INTEGER NOT NULL CHECK (percentage >= 0 AND percentage <= 100),
    level VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;

-- 3. Policy: Allow anyone (anon + authenticated) to READ entries
CREATE POLICY "Allow public read access"
ON public.leaderboard
FOR SELECT
TO public
USING (true);

-- 4. Policy: Allow anyone (anon + authenticated) to INSERT new score entries
CREATE POLICY "Allow public insert access"
ON public.leaderboard
FOR INSERT
TO public
WITH CHECK (true);

-- Note: UPDATE and DELETE policies are intentionally omitted to prevent tampering with scores.
