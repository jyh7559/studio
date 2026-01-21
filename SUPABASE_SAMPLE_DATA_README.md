# Pushing Sample Data Migration to Supabase

To add the sample data to your Supabase database, run the following command:

```bash
supabase db push
```

This command will execute all pending migrations, including the new sample data migration.

## Alternative Methods (if Supabase CLI is not available):

### Method 1: Using Supabase Dashboard SQL Editor
1. Go to your Supabase dashboard: https://supabase.com/dashboard/
2. Navigate to the "SQL Editor" tab
3. Copy and paste the contents of the migration file (`supabase/migrations/20260121100000_sample_data.sql`)
4. Click "Run" to execute the SQL

### Method 2: Using the Supabase JavaScript Client
If you prefer to insert data programmatically, you can use the SupabaseDBService methods in your application:

```javascript
import { SupabaseDBService } from '@/lib/supabase-db';

// Example: Insert a new signal
const newSignal = {
  user_id: 'user-uuid-here',
  title: 'Sample Signal Title',
  company: 'Sample Company',
  category: 'funding',
  summary: 'Sample summary of the signal',
  confidence: 85,
  source_count: 2,
  amount: '$5,000,000',
  tags: ['sample', 'demo']
};

const result = await SupabaseDBService.createSignal(newSignal);
console.log('Inserted signal:', result);
```

## Verifying the Data

After running the migration, you can verify that the sample data was inserted correctly by:

1. Checking the "Table Editor" in your Supabase dashboard
2. Running SQL queries in the SQL Editor:
   ```sql
   SELECT * FROM intelligene.profiles LIMIT 5;
   SELECT * FROM intelligene.signals LIMIT 5;
   SELECT * FROM intelligene.datasets LIMIT 5;
   ```