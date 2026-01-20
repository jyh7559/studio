import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

if (!supabaseUrl || !supabaseServiceRoleKey) {
  console.error('Missing required environment variables');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseServiceRoleKey);

async function createDemoUser() {
  console.log('Creating demo user...');

  try {
    // Create the demo user
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: 'demo@example.com',
      password: 'password123',
      email_confirm: true, // Auto-confirm the email
      user_metadata: {
        name: 'Demo User',
      }
    });

    if (authError) {
      if (authError.message.includes('User already exists')) {
        console.log('Demo user already exists');
        // Find the existing user
        const { data: { users }, error: userListError } = await supabase.auth.admin.listUsers();
        
        if (userListError) {
          console.error('Error listing users:', userListError);
          return;
        }
        
        const demoUser = users.find(u => u.email === 'demo@example.com');
        if (demoUser) {
          console.log('Demo user found with ID:', demoUser.id);
          
          // Update user to ensure email is confirmed
          const { error: updateError } = await supabase.auth.admin.updateUserById(demoUser.id, {
            email_confirm: true
          });
          
          if (updateError) {
            console.error('Error updating user confirmation:', updateError);
            return;
          }
          
          console.log('Demo user email confirmed');
        }
      } else {
        console.error('Error creating user:', authError);
        return;
      }
    } else {
      console.log('Demo user created successfully with ID:', authData.user?.id);
    }

    // Now create/update the profile in the profiles table
    const profileData = {
      id: authData?.user?.id!,
      email: 'demo@example.com',
      name: 'Demo User',
      role: 'user',
      company: 'Demo Company',
      plan: 'pro' as const,
      avatar: '',
      xp: 0,
      level: 1,
      streak: 0
    };

    const { error: profileError } = await supabase
      .from('profiles')
      .upsert([profileData], { onConflict: 'id' });

    if (profileError) {
      console.error('Error creating profile:', profileError);
      return;
    }

    console.log('Demo user profile created/updated successfully');
  } catch (error) {
    console.error('Unexpected error:', error);
  }
}

// Run the function if this file is executed directly
if (require.main === module) {
  createDemoUser().then(() => {
    console.log('Demo user initialization complete');
    process.exit(0);
  }).catch(error => {
    console.error('Demo user initialization failed:', error);
    process.exit(1);
  });
}

export { createDemoUser };