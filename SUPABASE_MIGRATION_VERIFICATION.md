# Supabase Migration Verification

## Manual Verification Steps

After running your migration using one of the methods described in `SUPABASE_MIGRATION_EXECUTION.md`, you can verify the migration was successful by running these test queries:

### 1. Check if the schema was created
```sql
SELECT schema_name
FROM information_schema.schemata
WHERE schema_name = 'intelligene';
```

Expected result: The query should return one row with 'intelligene' as the schema name.

### 2. Verify all tables were created
```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'intelligene';
```

Expected result: Should return all five tables: `profiles`, `signals`, `datasets`, `alerts`, `notifications`.

### 3. Check the structure of a key table (profiles)
```sql
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_schema = 'intelligene' AND table_name = 'profiles'
ORDER BY ordinal_position;
```

Expected result: Should show all columns defined in the migration (id, email, name, etc.).

### 4. Test RLS policy by inserting and querying data
```sql
-- Insert a test profile (this would typically be done by an authenticated user)
INSERT INTO intelligene.profiles (id, email, name)
VALUES ('11111111-1111-1111-1111-111111111111', 'test@example.com', 'Test User');

-- Query should return the inserted record
SELECT * FROM intelligene.profiles WHERE email = 'test@example.com';
```

### 5. Verify indexes were created
```sql
SELECT indexname
FROM pg_indexes
WHERE schemaname = 'intelligene';
```

Expected result: Should include the indexes created in the migration (e.g., `idx_signals_user_id`, etc.).

### 6. Test the update trigger functionality
```sql
-- Update a record
UPDATE intelligene.profiles
SET name = 'Updated Test User'
WHERE email = 'test@example.com';

-- Check if updated_at was automatically updated
SELECT name, updated_at
FROM intelligene.profiles
WHERE email = 'test@example.com';
```

Expected result: The `updated_at` field should have a recent timestamp.

## Automated Verification Script

You can also create a simple script to automate these checks:

```javascript
import { createClient } from '@supabase/supabase-js';

async function verifyMigration() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

  console.log('Verifying schema...');
  const { data: schemas, error: schemaError } = await supabase
    .from('information_schema.schemata')
    .select('schema_name')
    .eq('schema_name', 'intelligene');

  if (schemaError) throw schemaError;
  console.log(`Schema exists: ${schemas.length > 0}`);

  console.log('Verifying tables...');
  const { data: tables, error: tablesError } = await supabase
    .from('information_schema.tables')
    .select('table_name')
    .eq('table_schema', 'intelligene');

  if (tablesError) throw tablesError;
  console.log(`Tables found: ${tables.map(t => t.table_name).join(', ')}`);

  console.log('Verification complete!');
}

verifyMigration().catch(console.error);
```

## Additional Checks

1. Verify that the `pgcrypto` extension is available (needed for `gen_random_uuid()`):
```sql
SELECT extname FROM pg_extension WHERE extname = 'pgcrypto';
```

2. Check that the update trigger function exists:
```sql
SELECT proname FROM pg_proc WHERE proname = 'update_updated_at_column';
```

3. Confirm RLS policies are enabled on all tables:
```sql
SELECT tablename, rowsecurity
FROM pg_tables
WHERE schemaname = 'intelligene';
```

All tables should show `rowsecurity = true`. 
