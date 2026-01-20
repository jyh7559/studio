import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

async function main() {
    try {
        const envPath = path.resolve(process.cwd(), '.env.local');
        if (!fs.existsSync(envPath)) {
            console.error('.env.local not found');
            process.exit(1);
        }

        const envContent = fs.readFileSync(envPath, 'utf-8');
        const envVars: Record<string, string> = {};
        envContent.split('\n').forEach(line => {
            const parts = line.split('=');
            if (parts.length >= 2) {
                const key = parts[0].trim();
                let value = parts.slice(1).join('=').trim();
                if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
                    value = value.slice(1, -1);
                }
                envVars[key] = value;
            }
        });

        const url = envVars.NEXT_PUBLIC_SUPABASE_URL;
        const key = envVars.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        const serviceRoleKey = envVars.SUPABASE_SERVICE_ROLE_KEY;

        if (!url || !key || !serviceRoleKey) {
            console.error('Missing required key/url (need SUPABASE_SERVICE_ROLE_KEY for this test)');
            process.exit(1);
        }

        const supabase = createClient(url, key);
        const adminSupabase = createClient(url, serviceRoleKey);

        // 1. Ensure test user exists using Admin API
        const email = `test_perm_${Date.now()}@example.com`;
        const password = 'password123';

        console.log(`Creating test user ${email}...`);

        const { data: userData, error: createError } = await adminSupabase.auth.admin.createUser({
            email,
            password,
            email_confirm: true // Auto-confirm email
        });

        if (createError) {
            console.error('Failed to create test user:', createError.message);
            return;
        }

        const userId = userData.user.id;
        console.log('User created:', userId);

        // 2. Sign in as the user (to get the session/token context for RLS)
        const { error: signInError } = await supabase.auth.signInWithPassword({
            email,
            password
        });

        if (signInError) {
            console.error('Sign in failed:', signInError.message);
            return;
        }
        console.log('Signed in successfully.');

        // 3. Try to insert a profile
        console.log('Attempting to insert profile...');
        const { error: insertError } = await supabase
            .schema('intelligene')
            .from('profiles')
            .insert({
                id: userId,
                email: email,
                name: 'Test Permission User',
                role: 'user'
            });

        if (insertError) {
            console.error('FAILED: Profile insertion failed:', insertError.code, insertError.message, insertError.details);
            fs.writeFileSync('verify-error.log', JSON.stringify(insertError, null, 2));
            // Don't exit yet, clean up first
        } else {
            console.log('SUCCESS: Profile inserted successfully!');
        }

        // Cleanup
        await adminSupabase.auth.admin.deleteUser(userId);
        console.log('Cleanup: Deleted test user.');

        if (insertError) process.exit(1);

    } catch (err) {
        console.error('Script error:', err);
        process.exit(1);
    }
}

main();
