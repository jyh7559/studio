-- Fix permissions for intelligene schema
GRANT USAGE ON SCHEMA intelligene TO anon, authenticated, service_role;
GRANT ALL ON ALL TABLES IN SCHEMA intelligene TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA intelligene TO anon, authenticated, service_role;
GRANT ALL ON ALL ROUTINES IN SCHEMA intelligene TO anon, authenticated, service_role;
