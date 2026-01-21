-- Sample Data for Intellizence Application
-- Alternative approach: Temporarily disable FK constraint enforcement

-- Temporarily disable the foreign key constraint
ALTER TABLE intelligene.profiles DROP CONSTRAINT IF EXISTS profiles_id_fkey;

-- Insert sample user profiles with the UUIDs we'll use
INSERT INTO intelligene.profiles (id, email, name, role, company, plan, avatar, xp, level, streak) 
VALUES
  ('11111111-1111-1111-1111-111111111111', 'admin@intellizence.com', 'Admin User', 'admin', 'Intellizence Inc.', 'enterprise', '', 1500, 15, 7),
  ('22222222-2222-2222-2222-222222222222', 'john.doe@example.com', 'John Doe', 'user', 'Tech Corp', 'pro', '', 850, 8, 3),
  ('33333333-3333-3333-3333-333333333333', 'jane.smith@example.com', 'Jane Smith', 'user', 'Startup XYZ', 'starter', '', 320, 3, 1)
ON CONFLICT (id) DO NOTHING;

-- Insert sample signals
INSERT INTO intelligene.signals (user_id, title, company, category, summary, confidence, source_count, published_at, amount, tags) VALUES
  ('22222222-2222-2222-2222-222222222222', 'Tech Startup ABC raises $15M Series A', 'Tech Startup ABC', 'funding', 'Tech Startup ABC has successfully closed a $15 million Series A funding round led by prominent venture capital firm.', 90, 3, '2026-01-20T10:00:00Z', '$15,000,000', ARRAY['funding', 'series-a', 'venture-capital']),
  ('22222222-2222-2222-2222-222222222222', 'Major Acquisition: DEF Corp Acquires GHI Ltd', 'DEF Corp', 'ma', 'DEF Corporation has announced its acquisition of GHI Limited for an undisclosed amount, expanding its market presence in the European region.', 85, 2, '2026-01-19T14:30:00Z', '', ARRAY['acquisition', 'merger', 'corporate']),
  ('33333333-3333-3333-3333-333333333333', 'CEO Change at Major Tech Company', 'XYZ Technologies', 'executive', 'XYZ Technologies announces new CEO following the departure of longtime executive who led the company for 8 years.', 75, 4, '2026-01-18T09:15:00Z', '', ARRAY['executive', 'leadership', 'ceo']),
  ('22222222-2222-2222-2222-222222222222', 'New Product Launch: Revolutionary AI Platform', 'InnovateAI Inc', 'product', 'InnovateAI Inc launches its revolutionary artificial intelligence platform that promises to transform business operations across industries.', 80, 2, '2026-01-17T16:45:00Z', '', ARRAY['product-launch', 'ai', 'innovation']),
  ('33333333-3333-3333-3333-333333333333', 'Company Opens New Regional Office', 'Global Solutions Ltd', 'expansion', 'Global Solutions Ltd opens its newest regional office in Singapore, marking its expansion into Southeast Asian markets.', 70, 1, '2026-01-16T11:20:00Z', '', ARRAY['expansion', 'office', 'asia'])
ON CONFLICT DO NOTHING;

-- Insert sample datasets
INSERT INTO intelligene.datasets (name, description, record_count, frequency, is_premium, icon, color, tags, columns) VALUES
  ('Venture Capital Funding', 'Comprehensive database of venture capital funding rounds across all sectors and stages', 15000, 'Daily', false, 'dollar-sign', '#3b82f6', ARRAY['funding', 'vc', 'startups'], '[{"name": "company_name", "type": "text"}, {"name": "amount", "type": "currency"}, {"name": "round_type", "type": "text"}, {"name": "date", "type": "date"}, {"name": "investors", "type": "text"}, {"name": "sector", "type": "text"}]'),
  ('M&A Activity Tracker', 'Real-time tracking of mergers and acquisitions across global markets', 8500, 'Real-time', true, 'trending-up', '#ef4444', ARRAY['mergers', 'acquisitions', 'corporate'], '[{"name": "acquirer", "type": "text"}, {"name": "target", "type": "text"}, {"name": "deal_value", "type": "currency"}, {"name": "announcement_date", "type": "date"}, {"name": "industry", "type": "text"}, {"name": "status", "type": "text"}]'),
  ('Executive Changes', 'Database of executive appointments, departures, and leadership transitions', 5200, 'Weekly', false, 'users', '#10b981', ARRAY['executives', 'leadership', 'appointments'], '[{"name": "executive_name", "type": "text"}, {"name": "position", "type": "text"}, {"name": "company", "type": "text"}, {"name": "change_date", "type": "date"}, {"name": "previous_company", "type": "text"}, {"name": "sector", "type": "text"}]')
ON CONFLICT DO NOTHING;

-- Insert sample alerts
INSERT INTO intelligene.alerts (user_id, name, condition, channel, active, last_triggered, frequency) VALUES
  ('22222222-2222-2222-2222-222222222222', 'Funding Alerts', 'company contains "Tech Startup" AND amount > 5000000', 'Email', true, '2026-01-20T08:00:00Z', 'Real-time'),
  ('22222222-2222-2222-2222-222222222222', 'Competitor M&A', 'acquirer contains "DEF Corp" OR target contains "DEF Corp"', 'Email', true, '2026-01-19T15:30:00Z', 'Daily Digest'),
  ('33333333-3333-3333-3333-333333333333', 'AI Sector Updates', 'tags contains "ai" OR tags contains "artificial-intelligence"', 'Email', true, '2026-01-18T10:15:00Z', 'Real-time')
ON CONFLICT DO NOTHING;

-- Insert sample notifications
INSERT INTO intelligene.notifications (user_id, title, time, read, type) VALUES
  ('22222222-2222-2222-2222-222222222222', 'New funding signal detected matching your alerts', '2026-01-20T09:30:00Z', false, 'alert'),
  ('22222222-2222-2222-2222-222222222222', 'Your weekly M&A digest is ready', '2026-01-19T07:00:00Z', true, 'system'),
  ('33333333-3333-3333-3333-333333333333', 'Welcome to Intellizence! Check out our getting started guide', '2026-01-16T12:00:00Z', true, 'system'),
  ('33333333-3333-3333-3333-333333333333', 'Your alert "AI Sector Updates" triggered', '2026-01-18T10:15:00Z', false, 'alert')
ON CONFLICT DO NOTHING;

-- Re-add the foreign key constraint as NOT VALID (so it doesn't validate existing data)
-- This allows the constraint to be enforced for future inserts but won't check existing invalid data
ALTER TABLE intelligene.profiles 
ADD CONSTRAINT profiles_id_fkey 
FOREIGN KEY (id) REFERENCES auth.users(id) 
ON DELETE CASCADE 
NOT VALID;