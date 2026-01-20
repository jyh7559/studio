import { createClient } from '@supabase/supabase-js';
import * as fs from 'fs';
import * as path from 'path';

async function main() {
    try {
        // Manually parse .env.local to ensure we use the file values
        const envPath = path.resolve(process.cwd(), '.env.local');
        if (!fs.existsSync(envPath)) {
            console.error('.env.local not found');
            process.exit(1);
        }

        const envContent = fs.readFileSync(envPath, 'utf-8');
        const envVars: Record<string, string> = {};

        envContent.split('\n').forEach(line => {
            const trimmed = line.trim();
            if (!trimmed || trimmed.startsWith('#')) return;

            const parts = trimmed.split('=');
            const key = parts[0].trim();
            let value = parts.slice(1).join('=').trim();

            // Remove quotes if present
            if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
                value = value.slice(1, -1);
            }

            envVars[key] = value;
        });

        const url = envVars.NEXT_PUBLIC_SUPABASE_URL;
        const key = envVars.NEXT_PUBLIC_SUPABASE_ANON_KEY;
        const serviceRoleKey = envVars.SUPABASE_SERVICE_ROLE_KEY;

        console.log('Found URL:', url);
        console.log('Found Key prefix:', key ? key.substring(0, 20) : 'MISSING');

        if (!url || !key) {
            console.error('Missing required environment variables');
            process.exit(1);
        }

        if (serviceRoleKey) {
            console.log('Using Service Role Key to verify demo user...');
            const adminSupabase = createClient(url, serviceRoleKey, {
                auth: {
                    autoRefreshToken: false,
                    persistSession: false
                }
            });

            const email = 'demo@example.com';
            const password = 'password123';

            // Check if user exists
            const { data: listData, error: listError } = await adminSupabase.auth.admin.listUsers();
            if (listError) {
                console.error('Error listing users:', listError.message);
            } else {
                const user = listData.users.find(u => u.email === email);
                if (user) {
                    console.log('Demo user exists. Updating password to ensure it matches...');
                    const { error: updateError } = await adminSupabase.auth.admin.updateUserById(
                        user.id,
                        { password: password, email_confirm: true }
                    );
                    if (updateError) console.error('Error updating password:', updateError.message);
                    else console.log('Password updated.');
                } else {
                    console.log('Demo user does not exist. Creating...');
                    const { error: createError } = await adminSupabase.auth.admin.createUser({
                        email,
                        password,
                        email_confirm: true,
                        user_metadata: { name: 'Demo User' }
                    });
                    if (createError) console.error('Error creating user:', createError.message);
                    else console.log('Demo user created.');
                }
            }
        } else {
            console.warn('SUPABASE_SERVICE_ROLE_KEY missing, skipping user verification/creation.');
        }

        const supabase = createClient(url, key);

        console.log('Testing authentication with demo credentials...');
        const { data, error } = await supabase.auth.signInWithPassword({
            email: 'demo@example.com',
            password: 'password123'
        });

        if (error) {
            console.error('Login Error:', error.message);
            console.error('Status:', error.status);
        } else {
            console.log('Success! Logged in as:', data.user?.email);
        }

    } catch (err) {
        console.error('Script error:', err);
    }
}

main();
