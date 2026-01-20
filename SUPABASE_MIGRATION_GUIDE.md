# Supabase Migration Guide

This guide documents the process of verifying the Supabase CLI installation and applying database migrations.

## Prerequisites

- Node.js and npm installed
- Supabase account and project
- Local Supabase project initialized

## Installing Supabase CLI

### Option 1: Using npm (Recommended)
```bash
npm install -g @supabase/cli
```

### Option 2: Using package manager for Windows

#### Using Scoop:
```bash
scoop install supabase
```

#### Using Chocolatey:
```bash
choco install supabase
```

### Option 3: Direct Binary Download

1. Download the appropriate binary from [Supabase CLI releases](https://github.com/supabase/cli/releases)
2. Extract the archive
3. Add the binary to your system PATH

## Verifying Installation

Run the following command to verify the CLI is installed correctly:
```bash
supabase --version
```

## Linking to Remote Project

1. Log in to your Supabase account:
```bash
supabase login
```

2. Link your local project to the remote project:
```bash
supabase link --project-ref <project-reference-id>
```

The project reference ID can be found in your Supabase dashboard URL: `https://supabase.com/dashboard/project/<project-reference-id>`

## Reviewing Migration Files

Before applying migrations, review the migration file for potential issues:

- Check for dependencies between tables
- Look for potential data loss operations
- Verify foreign key relationships
- Ensure proper rollback procedures are defined

Migration file to review: `20260120133000_full.sql`

## Applying Migrations

To apply the migration to the remote database:
```bash
supabase db push
```

This command will:
- Apply pending migrations to your local database
- Push schema changes to the linked remote project
- Handle any conflicts or errors during the process

## Verifying Migration Success

After applying the migration, verify success by:

1. Checking the database schema:
```bash
supabase db remote commit
```

2. Running a test query against the migrated tables

3. Checking the migration history:
```bash
supabase migration list
```

## Troubleshooting

### Common Issues:

1. **CLI not found**: Ensure the CLI is installed and in your PATH
2. **Authentication errors**: Run `supabase login` again
3. **Project not linked**: Run `supabase link --project-ref <project-id>`
4. **Network errors**: Check your internet connection and firewall settings

### Alternative Verification Methods:

If the CLI is not available, you can verify the migration through:
- Supabase Dashboard SQL Editor
- Direct database connection using psql or other database clients
- API calls to your Supabase project

## Migration File Details

- File: `20260120133000_full.sql`
- Expected execution order: 20260120133000
- Purpose: Full schema migration

## Rollback Procedures

In case of issues after migration:
```bash
supabase migration repair --version <previous-version>
```

Or use the dashboard to manage migrations manually.

## Best Practices

- Always backup your database before running migrations
- Test migrations on a development copy first
- Review migration files before applying
- Monitor application behavior after migrations
- Keep migration files under version control 
