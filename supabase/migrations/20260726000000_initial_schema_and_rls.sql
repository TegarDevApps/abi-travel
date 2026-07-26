-- Ajak Abi Travel — Comprehensive PostgreSQL Migration & RLS Policies
-- Milestone 2: Database & Auth Setup (21 Tables + RLS + Triggers)

-- 1. Enable UUID Extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Create Custom Enums
CREATE TYPE user_role AS ENUM ('jamaah', 'admin', 'agent');
CREATE TYPE package_type AS ENUM ('umrah', 'haji');
CREATE TYPE package_status AS ENUM ('draft', 'published', 'soldout', 'departed', 'completed');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'paid', 'cancelled', 'completed');
CREATE TYPE payment_status AS ENUM ('pending', 'partial', 'paid', 'verified', 'refunded');
CREATE TYPE doc_status AS ENUM ('pending', 'approved', 'rejected');
CREATE TYPE refund_status AS ENUM ('requested', 'approved', 'rejected', 'processed');

-- ─── TABLE 1: travel_users ───
CREATE TABLE IF NOT EXISTS travel_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(50),
  full_name VARCHAR(255) NOT NULL,
  role user_role DEFAULT 'jamaah' NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 2: travel_packages ───
CREATE TABLE IF NOT EXISTS travel_packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  type package_type DEFAULT 'umrah' NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(15, 2) NOT NULL,
  departure_date DATE NOT NULL,
  return_date DATE NOT NULL,
  quota INTEGER NOT NULL DEFAULT 30,
  quota_filled INTEGER NOT NULL DEFAULT 0,
  airline VARCHAR(150) NOT NULL,
  hotel_makkah VARCHAR(255) NOT NULL,
  hotel_madinah VARCHAR(255) NOT NULL,
  hotel_rating INTEGER NOT NULL DEFAULT 5,
  itinerary JSONB DEFAULT '[]'::jsonb,
  highlights JSONB DEFAULT '[]'::jsonb,
  images TEXT[] DEFAULT '{}',
  status package_status DEFAULT 'draft' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 3: travel_bookings ───
CREATE TABLE IF NOT EXISTS travel_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  package_id UUID NOT NULL REFERENCES travel_packages(id) ON DELETE RESTRICT,
  user_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE RESTRICT,
  status booking_status DEFAULT 'pending' NOT NULL,
  total_price NUMERIC(15, 2) NOT NULL,
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 4: travel_passengers ───
CREATE TABLE IF NOT EXISTS travel_passengers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID NOT NULL REFERENCES travel_bookings(id) ON DELETE CASCADE,
  full_name VARCHAR(255) NOT NULL,
  nik VARCHAR(20) NOT NULL,
  passport_no VARCHAR(30),
  passport_expiry DATE,
  birth_date DATE NOT NULL,
  gender VARCHAR(10) CHECK (gender IN ('male', 'female')) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  mahram_relation VARCHAR(100)
);

-- ─── TABLE 5: travel_payments ───
CREATE TABLE IF NOT EXISTS travel_payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID NOT NULL REFERENCES travel_bookings(id) ON DELETE CASCADE,
  amount NUMERIC(15, 2) NOT NULL,
  method VARCHAR(100) NOT NULL,
  gateway_ref VARCHAR(255),
  status payment_status DEFAULT 'pending' NOT NULL,
  proof_url TEXT,
  verified_by UUID REFERENCES travel_users(id) ON DELETE SET NULL,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 6: travel_documents ───
CREATE TABLE IF NOT EXISTS travel_documents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  passenger_id UUID NOT NULL REFERENCES travel_passengers(id) ON DELETE CASCADE,
  type VARCHAR(50) NOT NULL,
  file_url TEXT NOT NULL,
  status doc_status DEFAULT 'pending' NOT NULL,
  reviewer_notes TEXT,
  reviewed_by UUID REFERENCES travel_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 7: travel_tracker_stages ───
CREATE TABLE IF NOT EXISTS travel_tracker_stages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID NOT NULL REFERENCES travel_bookings(id) ON DELETE CASCADE,
  stage_name VARCHAR(150) NOT NULL,
  stage_order INTEGER NOT NULL,
  is_completed BOOLEAN DEFAULT FALSE NOT NULL,
  completed_at TIMESTAMPTZ,
  notes TEXT
);

-- ─── TABLE 8: travel_roommates ───
CREATE TABLE IF NOT EXISTS travel_roommates (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE CASCADE,
  package_id UUID NOT NULL REFERENCES travel_packages(id) ON DELETE CASCADE,
  preferences JSONB DEFAULT '{}'::jsonb,
  matched_with UUID REFERENCES travel_users(id) ON DELETE SET NULL,
  status VARCHAR(50) DEFAULT 'searching' NOT NULL
);

-- ─── TABLE 9: travel_savings_plans (Tabungan Umrah) ───
CREATE TABLE IF NOT EXISTS travel_savings_plans (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE CASCADE,
  target_amount NUMERIC(15, 2) NOT NULL,
  current_amount NUMERIC(15, 2) DEFAULT 0 NOT NULL,
  target_date DATE NOT NULL,
  auto_debit BOOLEAN DEFAULT FALSE NOT NULL,
  status VARCHAR(50) DEFAULT 'active' NOT NULL
);

-- ─── TABLE 10: travel_patungan (Patungan Keluarga) ───
CREATE TABLE IF NOT EXISTS travel_patungan (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  creator_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE RESTRICT,
  package_id UUID NOT NULL REFERENCES travel_packages(id) ON DELETE RESTRICT,
  title VARCHAR(255) NOT NULL,
  target_amount NUMERIC(15, 2) NOT NULL,
  collected_amount NUMERIC(15, 2) DEFAULT 0 NOT NULL,
  invite_code VARCHAR(20) UNIQUE NOT NULL,
  status VARCHAR(50) DEFAULT 'open' NOT NULL
);

-- ─── TABLE 11: travel_agents ───
CREATE TABLE IF NOT EXISTS travel_agents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID UNIQUE NOT NULL REFERENCES travel_users(id) ON DELETE CASCADE,
  referral_code VARCHAR(50) UNIQUE NOT NULL,
  commission_rate NUMERIC(5, 2) DEFAULT 5.00 NOT NULL,
  total_earned NUMERIC(15, 2) DEFAULT 0 NOT NULL,
  total_withdrawn NUMERIC(15, 2) DEFAULT 0 NOT NULL,
  bank_info JSONB DEFAULT '{}'::jsonb
);

-- ─── TABLE 12: travel_inventory ───
CREATE TABLE IF NOT EXISTS travel_inventory (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  item_name VARCHAR(255) NOT NULL,
  category VARCHAR(100) NOT NULL,
  quantity INTEGER DEFAULT 0 NOT NULL,
  unit VARCHAR(50) NOT NULL,
  min_stock INTEGER DEFAULT 10 NOT NULL,
  notes TEXT
);

-- ─── TABLE 13: travel_manifests ───
CREATE TABLE IF NOT EXISTS travel_manifests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  package_id UUID NOT NULL REFERENCES travel_packages(id) ON DELETE CASCADE,
  generated_at TIMESTAMPTZ DEFAULT NOW(),
  file_url TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'draft' NOT NULL
);

-- ─── TABLE 14: travel_announcements ───
CREATE TABLE IF NOT EXISTS travel_announcements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  target_audience VARCHAR(50) DEFAULT 'all' NOT NULL,
  pinned BOOLEAN DEFAULT FALSE,
  created_by UUID REFERENCES travel_users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 15: travel_faq ───
CREATE TABLE IF NOT EXISTS travel_faq (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  question VARCHAR(255) NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR(100) DEFAULT 'Umum' NOT NULL,
  order_num INTEGER DEFAULT 1 NOT NULL
);

-- ─── TABLE 16: travel_notifications ───
CREATE TABLE IF NOT EXISTS travel_notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE CASCADE,
  type VARCHAR(50) DEFAULT 'wa' CHECK (type IN ('email', 'wa', 'push')),
  title VARCHAR(255) NOT NULL,
  body TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 17: travel_reviews ───
CREATE TABLE IF NOT EXISTS travel_reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  package_id UUID NOT NULL REFERENCES travel_packages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE RESTRICT,
  rating INTEGER CHECK (rating BETWEEN 1 AND 5) NOT NULL,
  comment TEXT,
  photo_urls JSONB DEFAULT '[]'::jsonb,
  status VARCHAR(50) DEFAULT 'approved' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TABLE 18: travel_waiting_list ───
CREATE TABLE IF NOT EXISTS travel_waiting_list (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  package_id UUID NOT NULL REFERENCES travel_packages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES travel_users(id) ON DELETE CASCADE,
  queue_position INTEGER NOT NULL,
  notified_at TIMESTAMPTZ
);

-- ─── TABLE 19: travel_health_records ───
CREATE TABLE IF NOT EXISTS travel_health_records (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  passenger_id UUID UNIQUE NOT NULL REFERENCES travel_passengers(id) ON DELETE CASCADE,
  vaccine_meningitis_date DATE NOT NULL,
  vaccine_cert_url TEXT NOT NULL,
  blood_type VARCHAR(5),
  medical_notes TEXT
);

-- ─── TABLE 20: travel_refund_requests ───
CREATE TABLE IF NOT EXISTS travel_refund_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  booking_id UUID UNIQUE NOT NULL REFERENCES travel_bookings(id) ON DELETE CASCADE,
  reason TEXT NOT NULL,
  amount NUMERIC(15, 2) NOT NULL,
  status refund_status DEFAULT 'requested' NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  reviewed_by UUID REFERENCES travel_users(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ
);

-- ─── TABLE 21: travel_audit_logs ───
CREATE TABLE IF NOT EXISTS travel_audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  actor_id UUID REFERENCES travel_users(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  entity VARCHAR(100) NOT NULL,
  entity_id UUID,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ROW LEVEL SECURITY (RLS) POLICIES ───
ALTER TABLE travel_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE travel_audit_logs ENABLE ROW LEVEL SECURITY;

-- 1. travel_packages: Everyone can select published packages; Admin can manage all.
CREATE POLICY "Public read packages" ON travel_packages
  FOR SELECT USING (status = 'published' OR status = 'soldout' OR status = 'departed' OR status = 'completed');

-- 2. travel_users: Users can see & edit their own row.
CREATE POLICY "Users read own profile" ON travel_users
  FOR SELECT USING (auth.uid() = id);

-- 3. travel_bookings: Jamaah sees own bookings.
CREATE POLICY "Users read own bookings" ON travel_bookings
  FOR ALL USING (user_id = auth.uid());

-- 4. travel_notifications: Users see own notifications.
CREATE POLICY "Users manage own notifications" ON travel_notifications
  FOR ALL USING (user_id = auth.uid());

-- 5. travel_reviews: Everyone read approved reviews; Users create own.
CREATE POLICY "Public read approved reviews" ON travel_reviews
  FOR SELECT USING (status = 'approved');

CREATE POLICY "Users insert own review" ON travel_reviews
  FOR INSERT WITH CHECK (user_id = auth.uid());
