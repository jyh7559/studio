# Supabase Migration Execution Guide

Since the Supabase CLI installation faced issues, here are alternative methods to execute your migration:

## Method 1: Using Supabase Dashboard SQL Editor

1. Go to your Supabase dashboard: https://supabase.com/dashboard/
2. Select your project
3. Navigate to the "SQL" section in the left sidebar
4. Click on "New query"
5. Copy and paste the contents of your migration file (`20260120133000_full.sql`)
6. Click "Run" to execute the migration

## Method 2: Using psql or pgAdmin

1. Get your database connection details from the Supabase dashboard:
   - Host/URL
   - Port
   - Database name
   - Username
   - Password

2. Connect using psql:
```bash
psql -h <host> -p <port> -d <database> -U <username>
```

3. Execute the migration file:
```sql
\i path/to/20260120133000_full.sql
```

## Method 3: Using the Supabase JavaScript Client

If you prefer to run the migration programmatically, you can execute the SQL statements through your application:

```javascript
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_SERVICE_ROLE_KEY // Use service role key for migrations

const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Execute the migration SQL
const migrationSql = `
  -- Paste your migration SQL here
`;

const { data, error } = await supabase.rpc('execute_sql', { sql: migrationSql })

if (error) {
  console.error('Migration failed:', error)
} else {
  console.log('Migration successful:', data)
}
```

## Important Notes About Your Migration

Based on the review of your migration file (`20260120133000_full.sql`):

1. **Schema Name**: The schema is named "intelligene" - you may want to verify if this spelling is intentional or if it should be "intelligence"

2. **Extensions Required**: The migration uses `gen_random_uuid()` which requires the `pgcrypto` extension. Make sure this is enabled:
```sql
CREATE EXTENSION IF NOT EXISTS pgcrypto;
```

3. **Auth Dependency**: The migration relies on Supabase's auth system (`auth.users`). Ensure the auth schema is properly set up.

4. **RLS Policies**: The migration enables Row Level Security with policies that restrict access based on user IDs. This is good for security but make sure your application handles this appropriately.

5. **Indexes**: The migration creates several useful indexes for performance optimization.

## Pre-Migration Checklist

Before executing the migration:

1. ✅ Back up your database
2. ✅ Test the migration on a development/staging environment first
3. ✅ Verify that all dependent services/applications can handle the schema changes
4. ✅ Ensure you have the necessary permissions to execute DDL statements
5. ✅ Schedule the migration during low-traffic periods if this is a production database

## Post-Migration Verification

After executing the migration:

1. Verify that the tables were created in the `intelligene` schema
2. Test that RLS policies are working as expected
3. Confirm that indexes were created properly
4. Test your application's functionality with the new schema
5. Monitor for any performance changes 
