-- Supabase Database Schema for Intellizence Application

-- Create the intelligene schema if it doesn't exist
CREATE SCHEMA IF NOT EXISTS intelligene;

-- Create profiles table to store user information
CREATE TABLE IF NOT EXISTS intelligene.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  email TEXT UNIQUE,
  name TEXT,
  role TEXT DEFAULT 'user',
  company TEXT,
  plan TEXT DEFAULT 'starter',
  avatar TEXT,
  xp INTEGER DEFAULT 0,
  level INTEGER DEFAULT 1,
  streak INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create signals table
CREATE TABLE IF NOT EXISTS intelligene.signals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES intelligene.profiles(id) NOT NULL,
  title TEXT NOT NULL,
  company TEXT,
  category TEXT CHECK (category IN ('funding', 'ma', 'executive', 'expansion', 'product')),
  summary TEXT,
  confidence INTEGER CHECK (confidence >= 0 AND confidence <= 100),
  source_count INTEGER DEFAULT 1,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  amount TEXT,
  tags TEXT[],
  is_locked BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create datasets table
CREATE TABLE IF NOT EXISTS intelligene.datasets (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  record_count INTEGER DEFAULT 0,
  frequency TEXT,
  is_premium BOOLEAN DEFAULT FALSE,
  icon TEXT,
  color TEXT,
  tags TEXT[],
  columns JSONB, -- Store column definitions as JSON
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create alerts table
CREATE TABLE IF NOT EXISTS intelligene.alerts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES intelligene.profiles(id) NOT NULL,
  name TEXT NOT NULL,
  condition TEXT,
  channel TEXT CHECK (channel IN ('Email', 'Slack', 'Webhook')) DEFAULT 'Email',
  active BOOLEAN DEFAULT TRUE,
  last_triggered TIMESTAMP WITH TIME ZONE,
  frequency TEXT CHECK (frequency IN ('Real-time', 'Daily Digest')) DEFAULT 'Real-time',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create notifications table
CREATE TABLE IF NOT EXISTS intelligene.notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES intelligene.profiles(id) NOT NULL,
  title TEXT NOT NULL,
  time TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read BOOLEAN DEFAULT FALSE,
  type TEXT CHECK (type IN ('alert', 'system', 'mention')) DEFAULT 'system',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE intelligene.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligene.signals ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligene.datasets ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligene.alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE intelligene.notifications ENABLE ROW LEVEL SECURITY;

-- Create policies for RLS
CREATE POLICY "Users can view own profile" ON intelligene.profiles
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON intelligene.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own signals" ON intelligene.signals
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own signals" ON intelligene.signals
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own signals" ON intelligene.signals
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own alerts" ON intelligene.alerts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can create own alerts" ON intelligene.alerts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own alerts" ON intelligene.alerts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can view own notifications" ON intelligene.notifications
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications" ON intelligene.notifications
  FOR UPDATE USING (auth.uid() = user_id);

-- Create indexes for better performance
CREATE INDEX idx_signals_user_id ON intelligene.signals(user_id);
CREATE INDEX idx_signals_category ON intelligene.signals(category);
CREATE INDEX idx_signals_published_at ON intelligene.signals(published_at);
CREATE INDEX idx_alerts_user_id ON intelligene.alerts(user_id);
CREATE INDEX idx_notifications_user_id ON intelligene.notifications(user_id);
CREATE INDEX idx_notifications_read ON intelligene.notifications(read);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Attach the trigger to tables that need updated_at tracking
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON intelligene.profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_signals_updated_at BEFORE UPDATE ON intelligene.signals
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_datasets_updated_at BEFORE UPDATE ON intelligene.datasets
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();


CREATE TRIGGER update_alerts_updated_at BEFORE UPDATE ON intelligene.alerts
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- KEY FIXES: Grant permissions to custom schema
GRANT USAGE ON SCHEMA intelligene TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA intelligene TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA intelligene TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA intelligene TO anon, authenticated, service_role;

-- KEY FIX: Allow users to insert their own profile
CREATE POLICY "Users can insert own profile" ON intelligene.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

