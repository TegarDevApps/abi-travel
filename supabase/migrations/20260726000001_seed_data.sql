-- Ajak Abi Travel — Initial Database Seeding Script
-- Contains sample VIP packages, FAQ items, and admin/agent prototypes

-- 1. Seed FAQ Items
INSERT INTO travel_faq (question, answer, category, order_num)
VALUES
('Apakah ada jaminan kepastian berangkat di Ajak Abi Travel?', 'Ya, 100% Dijamin Berangkat. Seluruh tiket pesawat dan reservasi kamar hotel di Makkah (Raffles Palace/Fairmont) maupun Madinah (Oberoi) dibayar lunas sebelum slot paket dibagikan kepada publik sesuai Regulasi PPIU Kemenag.', 'Keberangkatan & Akreditasi', 1),
('Bagaimana cara kerja fitur Road to Haramain Tracker?', 'Road to Haramain Tracker adalah fitur timeline interaktif di dashboard Anda. Sejak pendaftaran, verifikasi paspor, suntik vaksin meningitis, terbitnya e-Visa Saudi, hingga nomor kamar hotel dan kursi kereta cepat Haramain Express dapat dimonitor secara realtime.', 'Fitur Aplikasi & Tracker', 2),
('Apa syarat administrasi wajib dokumen pendaftaran umrah?', 'Sesuai regulasi terbaru, calon jamaah wajib menyerahkan: Paspor asli dengan masa berlaku minimal 7 bulan sebelum tanggal keberangkatan, Kartu Keluarga (KK), KTP, Buku Nikah (bagi pasangan), serta Sertifikas Vaksin Meningitis.', 'Dokumen & Administrasi', 3),
('Bagaimana sistem Tabungan Umrah & Patungan Keluarga bekerja?', 'Fitur Tabungan Umrah memungkinkan jamaah menabung secara mandiri atau bersama keluarga (Patungan) tanpa bunga dan bebas tenor. Anda bisa menyetor via Virtual Account/Midtrans kapanpun, dan progres tabungan akan terupdate real-time menuju target biaya paket impian.', 'Tabungan & Pembayaran', 4)
ON CONFLICT DO NOTHING;

-- 2. Seed Sample VIP Packages
INSERT INTO travel_packages (
  title, type, description, price, departure_date, return_date, quota, quota_filled, 
  airline, hotel_makkah, hotel_madinah, hotel_rating, itinerary, highlights, images, status
)
VALUES
(
  'Umrah Executive Ramadhan 1447H — VIP Makkah View',
  'umrah',
  'Nikmati ibadah Umrah di bulan suci Ramadhan dengan fasilitas bintang 5 termegah. Menginap di Raffles Makkah Palace tepat di hadapan Masjidil Haram. Sudah termasuk layanan Kereta Cepat Haramain Express.',
  42500000.00,
  '2026-10-15',
  '2026-10-24',
  30,
  24,
  'Saudia Airlines (Direct Jakarta - Madinah)',
  'Raffles Makkah Palace (Bintang 5 - View Ka''bah)',
  'Oberoi Madinah (Bintang 5 - Depan Pelataran Nabawi)',
  5,
  '[
    {"day": 1, "title": "Keberangkatan dari Jakarta ke Madinah", "activities": ["Berkumpul di Lounge Ektatama Bandara Soekarno-Hatta", "Penerbangan langsung Saudia Airlines SV 815 ke Madinah", "Check-in di Hotel Oberoi Madinah dan ibadah di Masjid Nabawi"]},
    {"day": 2, "title": "Ziarah Raudhah & Masjid Nabawi", "activities": ["Ibadah shalat dhuha dan Ziarah Raudhah dengan Tasreh resmi", "Kajian keislaman oleh Ustadz pembimbing tersertifikasi", "Ibadah shalat fardhu berjamaah di Masjid Nabawi"]},
    {"day": 3, "title": "Ziarah Kota Madinah (Masjid Quba & Jabal Uhud)", "activities": ["Ziarah ke Masjid Quba (Shalat Sunnah 2 Rakaat senilai Umrah)", "Kunjungan bersejarah ke Lembah dan Makam Syuhada Jabal Uhud", "Belanja kurma di Pasar Kurma Madinah"]},
    {"day": 4, "title": "Perjalanan Menuju Makkah (Kereta Haramain) & Umrah Pertama", "activities": ["Mandi ihram di hotel Madinah", "Keberangkatan ke Makkah menggunakan Kereta Cepat Haramain Express (2 Jam)", "Check-in di Raffles Makkah Palace", "Melakukan rukun Umrah (Thawaf, Sa''i, dan Tahallul) didampingi Muthawwif"]}
  ]'::jsonb,
  '["Hotel Depan Ka''bah & Raudhah", "Penerbangan Direct tanpa transit", "Tiket Kereta Cepat Haramain", "Free Al-Baik & Zamzam 5 Liter", "Lounge Eksklusif Bandara"]'::jsonb,
  ARRAY['/images/kabah-hero.jpg', '/images/nabawi-view.jpg', '/images/luxury-hotel.jpg'],
  'published'
),
(
  'Umrah Reguler Eksklusif Musim Dingin (9 Hari)',
  'umrah',
  'Paket umrah terjangkau dengan pelayanan tetap berstandar Executive. Terbang langsung Jakarta - Madinah dengan Garuda Indonesia dan hotel berjarak jalan kaki yang sangat dekat dengan pelataran masjid.',
  34500000.00,
  '2026-11-10',
  '2026-11-19',
  40,
  12,
  'Garuda Indonesia (GA 980)',
  'Anjum Hotel Makkah (Bintang 5)',
  'Pullman Zamzam Madinah (Bintang 5)',
  5,
  '[
    {"day": 1, "title": "Penerbangan Direct Jakarta ke Madinah", "activities": ["Lounge eksklusif Bandara Soekarno Hatta", "Penerbangan Garuda Indonesia GA 980", "Check-in hotel Madinah"]},
    {"day": 2, "title": "Ibadah Rutin di Masjid Nabawi & Raudhah", "activities": ["Ziarah Makam Rasulullah SAW dan kedua sahabat", "Ibadah i''tikaf di Masjid Nabawi"]}
  ]'::jsonb,
  '["Hotel Bintang 5 Pelataran", "Penerbangan Garuda Indonesia Direct", "Perbekalan Tas Exclusive & Koper Fiber"]'::jsonb,
  ARRAY['/images/nabawi-view.jpg', '/images/luxury-hotel.jpg', '/images/kabah-hero.jpg'],
  'published'
)
ON CONFLICT DO NOTHING;
