-- Family Circle Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Families table
CREATE TABLE families (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  streak INTEGER DEFAULT 0,
  last_activity_date DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Members table
CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  avatar_emoji TEXT DEFAULT '😊',
  joined_at TIMESTAMPTZ DEFAULT NOW()
);

-- Prompts table
CREATE TABLE prompts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  text TEXT NOT NULL,
  category TEXT DEFAULT 'general',
  used_date DATE
);

-- Responses table
CREATE TABLE responses (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  family_id UUID NOT NULL REFERENCES families(id) ON DELETE CASCADE,
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  prompt_id UUID NOT NULL REFERENCES prompts(id) ON DELETE CASCADE,
  content TEXT,
  photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Reactions table
CREATE TABLE reactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  response_id UUID NOT NULL REFERENCES responses(id) ON DELETE CASCADE,
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(response_id, member_id, emoji)
);

-- Comments table
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  response_id UUID NOT NULL REFERENCES responses(id) ON DELETE CASCADE,
  member_id UUID NOT NULL REFERENCES members(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for better performance
CREATE INDEX idx_members_family_id ON members(family_id);
CREATE INDEX idx_responses_family_id ON responses(family_id);
CREATE INDEX idx_responses_prompt_id ON responses(prompt_id);
CREATE INDEX idx_responses_member_id ON responses(member_id);
CREATE INDEX idx_reactions_response_id ON reactions(response_id);
CREATE INDEX idx_comments_response_id ON comments(response_id);
CREATE INDEX idx_prompts_used_date ON prompts(used_date);
CREATE INDEX idx_families_code ON families(code);

-- Row Level Security
ALTER TABLE families ENABLE ROW LEVEL SECURITY;
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
ALTER TABLE prompts ENABLE ROW LEVEL SECURITY;
ALTER TABLE responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Policies (allow all for MVP - no auth)
CREATE POLICY "Allow all on families" ON families FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on members" ON members FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on prompts" ON prompts FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on responses" ON responses FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on reactions" ON reactions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all on comments" ON comments FOR ALL USING (true) WITH CHECK (true);

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE families;
ALTER PUBLICATION supabase_realtime ADD TABLE members;
ALTER PUBLICATION supabase_realtime ADD TABLE responses;
ALTER PUBLICATION supabase_realtime ADD TABLE reactions;
ALTER PUBLICATION supabase_realtime ADD TABLE comments;

-- Seed prompts
INSERT INTO prompts (text, category) VALUES
  ('What''s your earliest childhood memory?', 'memories'),
  ('Tell us about a family vacation you''ll never forget', 'memories'),
  ('What was your favorite toy or game growing up?', 'memories'),
  ('Describe a meal that reminds you of home', 'memories'),
  ('What''s a family tradition you cherish?', 'memories'),
  ('Share a funny story from when you were younger', 'memories'),
  ('What''s the best advice you''ve ever received?', 'memories'),
  ('Tell us about a time you laughed until you cried', 'memories'),
  ('What are you grateful for today?', 'gratitude'),
  ('Who in the family has inspired you lately?', 'gratitude'),
  ('What''s something small that made you smile this week?', 'gratitude'),
  ('Share a moment from today that brought you joy', 'gratitude'),
  ('What''s something you appreciate about our family?', 'gratitude'),
  ('If you could travel anywhere tomorrow, where would you go?', 'dreams'),
  ('What''s something on your bucket list?', 'dreams'),
  ('If you could have any superpower, what would it be?', 'dreams'),
  ('What would you do with a million dollars?', 'dreams'),
  ('Describe your perfect day off', 'dreams'),
  ('What song is stuck in your head right now?', 'fun'),
  ('If you were a pizza topping, what would you be?', 'fun'),
  ('What''s your current favorite snack?', 'fun'),
  ('Share a photo of what''s in front of you right now', 'photo'),
  ('What movie could you watch over and over?', 'fun'),
  ('What''s making you laugh lately?', 'fun'),
  ('If you could have dinner with anyone (alive or dead), who?', 'fun'),
  ('What''s something you wish others knew about you?', 'deep'),
  ('What''s a skill you''d love to learn?', 'deep'),
  ('What are you looking forward to this month?', 'deep'),
  ('What''s the nicest thing someone has done for you recently?', 'deep'),
  ('What''s something that''s been on your mind?', 'deep'),
  ('Share a goal you''re working toward', 'deep'),
  ('What''s your comfort food?', 'favorites'),
  ('What''s a book or show you''d recommend?', 'favorites'),
  ('What''s your favorite season and why?', 'favorites'),
  ('What''s a song that always puts you in a good mood?', 'favorites'),
  ('What''s your favorite thing about weekends?', 'favorites'),
  ('Show us your view right now 📸', 'photo'),
  ('Share a photo of something that made you happy today', 'photo'),
  ('Show us what you''re eating or drinking ☕', 'photo'),
  ('Share a selfie! 🤳', 'photo'),
  ('Show us your workspace or where you are', 'photo');
