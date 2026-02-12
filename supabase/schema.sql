-- QuickViza Database Schema
-- Run this in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  phone TEXT,
  country TEXT,
  is_admin BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Scholarships table
CREATE TABLE IF NOT EXISTS scholarships (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  country TEXT NOT NULL,
  level TEXT NOT NULL, -- Undergraduate, Graduate, PhD, Research
  deadline DATE NOT NULL,
  amount TEXT, -- e.g., "Full tuition", "$10,000", etc.
  requirements TEXT,
  application_link TEXT,
  eligibility TEXT,
  benefits TEXT,
  university TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Jobs table
CREATE TABLE IF NOT EXISTS jobs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  category TEXT NOT NULL, -- Healthcare, IT, Engineering, Education, Hospitality
  salary_range TEXT,
  requirements TEXT,
  application_link TEXT,
  job_type TEXT, -- Full-time, Part-time, Contract
  experience_level TEXT, -- Entry, Mid, Senior
  benefits TEXT,
  image_url TEXT,
  is_active BOOLEAN DEFAULT true,
  created_by UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Applications table
CREATE TABLE IF NOT EXISTS applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL, -- 'scholarship' or 'job'
  item_id UUID NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, reviewing, accepted, rejected
  application_data JSONB, -- Store form data
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Saved items table (bookmarks)
CREATE TABLE IF NOT EXISTS saved_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  item_type TEXT NOT NULL, -- 'scholarship' or 'job'
  item_id UUID NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, item_type, item_id)
);

-- Row Level Security (RLS) Policies

-- Profiles
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Scholarships
ALTER TABLE scholarships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Scholarships are viewable by everyone"
  ON scholarships FOR SELECT
  USING (is_active = true OR created_by = auth.uid());

CREATE POLICY "Admins can insert scholarships"
  ON scholarships FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can update scholarships"
  ON scholarships FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can delete scholarships"
  ON scholarships FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Jobs
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Jobs are viewable by everyone"
  ON jobs FOR SELECT
  USING (is_active = true OR created_by = auth.uid());

CREATE POLICY "Admins can insert jobs"
  ON jobs FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can update jobs"
  ON jobs FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Admins can delete jobs"
  ON jobs FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Applications
ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own applications"
  ON applications FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Admins can view all applications"
  ON applications FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

CREATE POLICY "Users can insert own applications"
  ON applications FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Admins can update applications"
  ON applications FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE id = auth.uid() AND is_admin = true
    )
  );

-- Saved items
ALTER TABLE saved_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own saved items"
  ON saved_items FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own saved items"
  ON saved_items FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can delete own saved items"
  ON saved_items FOR DELETE
  USING (user_id = auth.uid());

-- Triggers for updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_scholarships_updated_at BEFORE UPDATE ON scholarships
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_jobs_updated_at BEFORE UPDATE ON jobs
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Insert some sample data
INSERT INTO scholarships (title, description, country, level, deadline, amount, requirements, university, image_url) VALUES
('Fulbright Foreign Student Program', 'The Fulbright Program provides grants for graduate students, young professionals and artists from abroad to study and conduct research in the United States.', 'USA', 'Graduate', '2024-10-15', 'Full tuition + stipend', 'Bachelor degree, English proficiency, leadership potential', 'Various Universities', 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80'),
('DAAD Scholarships', 'The German Academic Exchange Service offers scholarships for international students to pursue higher education in Germany.', 'Germany', 'Graduate', '2024-09-30', '€850/month + tuition', 'Bachelor degree, German or English proficiency', 'German Universities', 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80'),
('Chevening Scholarships', 'UK government global scholarship programme, funded by the Foreign and Commonwealth Office and partner organisations.', 'UK', 'Graduate', '2024-11-07', 'Full tuition + living expenses', 'Work experience, leadership qualities, UK university offer', 'UK Universities', 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=800&q=80');

INSERT INTO jobs (title, description, company, country, category, salary_range, requirements, job_type, experience_level) VALUES
('Registered Nurse', 'Seeking experienced nurses for hospital positions. Sponsorship available for qualified candidates.', 'NHS Healthcare', 'UK', 'Healthcare', '£28,000 - £34,000', 'Nursing degree, registration, 2+ years experience', 'Full-time', 'Mid'),
('Software Engineer', 'Join our team building cutting-edge solutions. H1B sponsorship available.', 'Tech Solutions Inc', 'USA', 'IT', '$90,000 - $130,000', 'BS in CS or related field, 3+ years experience with React/Node.js', 'Full-time', 'Mid'),
('Civil Engineer', 'Infrastructure projects across Australia. Visa sponsorship for qualified engineers.', 'BuildCorp Australia', 'Australia', 'Engineering', 'AUD 80,000 - 100,000', 'Engineering degree, 5+ years experience, PE license preferred', 'Full-time', 'Senior');
