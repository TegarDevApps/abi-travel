require('dotenv').config({ path: '../.env' });
global.WebSocket = require('ws');
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL || 'https://aegvojodllwtdtxqxbjs.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_KEY || '';

const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: { persistSession: false },
  realtime: { transport: require('ws') }
});

const SEED_USERS = [
  {
    email: 'admin@ajakabitravel.com',
    password: 'password123',
    fullName: 'Haji Ahmad (Admin HQ)',
    role: 'admin',
    phone: '081234567890'
  },
  {
    email: 'agent@ajakabitravel.com',
    password: 'password123',
    fullName: 'Ustaz Fauzi (Mitra Agent)',
    role: 'agent',
    phone: '081298765432'
  },
  {
    email: 'jamaah@ajakabitravel.com',
    password: 'password123',
    fullName: 'Bapak Ilham (Jamaah)',
    role: 'jamaah',
    phone: '081355557777'
  }
];

async function seedUsers() {
  console.log('🌱 Starting Supabase Users Seeding...');
  
  for (const u of SEED_USERS) {
    console.log(`\nProcessing user: ${u.email} (${u.role})...`);
    
    // 1. Check if user exists in GoTrue auth
    const listRes = await admin.auth.admin.listUsers();
    let user = listRes.data?.users?.find(x => x.email === u.email);
    
    if (!user) {
      console.log(`✨ Creating Auth user for ${u.email}...`);
      const createRes = await admin.auth.admin.createUser({
        email: u.email,
        password: u.password,
        email_confirm: true,
        user_metadata: {
          full_name: u.fullName,
          role: u.role
        }
      });
      if (createRes.error) {
        console.error(`❌ Error creating auth user ${u.email}:`, createRes.error.message);
        continue;
      }
      user = createRes.data.user;
      console.log(`✅ Auth user created with ID: ${user.id}`);
    } else {
      console.log(`🔄 Updating existing Auth user ${u.email}...`);
      await admin.auth.admin.updateUserById(user.id, {
        password: u.password,
        email_confirm: true,
        user_metadata: {
          full_name: u.fullName,
          role: u.role
        }
      });
      console.log(`✅ Auth user updated.`);
    }

    // 2. Insert or update record in travel_users table
    console.log(`📂 Syncing to travel_users database table...`);
    const upsertRes = await admin.from('travel_users').upsert({
      id: user.id,
      email: u.email,
      full_name: u.fullName,
      role: u.role,
      phone: u.phone
    }, { onConflict: 'id' });

    if (upsertRes.error) {
      console.warn(`⚠️ Warning syncing to travel_users table: ${upsertRes.error.message} (Will fallback to user_metadata gracefully)`);
    } else {
      console.log(`✅ Table travel_users synced successfully for ${u.email}`);
    }
  }

  console.log('\n🌟 Seeding Completed Successfully! You now have 3 dedicated test accounts.');
}

seedUsers().catch(err => {
  console.error('Fatal Seeding Error:', err);
  process.exit(1);
});
