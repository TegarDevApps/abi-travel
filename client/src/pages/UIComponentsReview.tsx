import React, { useState } from 'react'
import { 
  Button, 
  Input, 
  Card, 
  Badge, 
  Modal, 
  Skeleton, 
  useToast, 
  Avatar, 
  EmptyState 
} from '../components/ui'
import { 
  Sparkles, 
  ShieldCheck, 
  Compass, 
  Plane, 
  HeartHandshake, 
  CheckCircle2, 
  Search, 
  Bell, 
  ArrowRight,
  UserCheck,
  Award,
  Calendar,
  MapPin,
  Star,
  Lock,
  ChevronRight,
  Layers,
  Zap
} from 'lucide-react'

export const UIComponentsReview: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [inputError, setInputError] = useState('')
  const [activeTab, setActiveTab] = useState<'overview' | 'booking' | 'tracker' | 'components'>('overview')
  
  const toast = useToast()

  const handleTestErrorInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
    if (e.target.value.length > 0 && e.target.value.length < 16) {
      setInputError('Nomor NIK KTP wajib tepat 16 digit Sesuai Data Kependudukan')
    } else {
      setInputError('')
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body pb-32 selection:bg-[#5B4FE8] selection:text-white">
      {/* Glow Backdrop Decor */}
      <div className="fixed top-0 left-1/4 w-96 h-96 bg-[#5B4FE8]/15 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse" />
      <div className="fixed top-1/3 right-10 w-[30rem] h-[30rem] bg-[#D4A24E]/10 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Luxury Navigation Header */}
      <header className="sticky top-0 z-50 bg-[#0D0B14]/80 backdrop-blur-xl border-b border-white/10 px-6 sm:px-10 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src="/abi-purple.png" alt="Ajak Abi Travel" className="h-11 w-auto object-contain brightness-200" />
            <div className="hidden sm:flex flex-col">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D4A24E] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5 text-[#D4A24E]" /> Executive HQ • PPIU No. U.448/2024
              </span>
              <span className="text-[10px] text-zinc-400">Milestone 1 : Production Design System</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Badge variant="gold" dot className="hidden md:inline-flex">
              ✨ Ready for Milestone 2 (DB Migration)
            </Badge>
            <Button 
              variant="gold" 
              size="sm" 
              icon={<Sparkles className="w-4 h-4" />}
              onClick={() => toast.success("Desain Disetujui!", "Fondasi UI berkelas produksi siap digunakan. Melangkah ke Database Supabase.")}
            >
              Approve Desain & Lanjut
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Banner Section (Linear/Stripe Luxury Travel Inspiration) */}
      <section className="relative px-6 pt-16 pb-20 max-w-7xl mx-auto overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Text */}
          <div className="lg:col-span-7 space-y-6 text-left z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-zinc-300 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#D4A24E] animate-pulse" />
              <span>Platform Manajemen Umrah & Haji Terbaik</span>
              <ChevronRight className="w-3.5 h-3.5 text-zinc-500" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight leading-[1.1]">
              Perjalanan Suci Bernuansa <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A24E] via-[#F2CA80] to-[#E3A842]">Eksklusif & Tenang</span>
            </h1>

            <p className="text-lg sm:text-xl text-zinc-300 leading-relaxed font-body max-w-2xl">
              Platform Ajak Abi Travel menyatukan teknologi transparansi live tracker <em>Road to Haramain</em>, kepastian jadwal, dan pelayanan VIP berakreditasi resmi Kemenag RI.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Button size="lg" variant="primary" icon={<Compass className="w-5 h-5" />} onClick={() => {
                const elem = document.getElementById('showcase-section')
                elem?.scrollIntoView({ behavior: 'smooth' })
              }}>
                Eksplorasi Katalog Paket
              </Button>
              <Button size="lg" variant="secondary" className="!bg-white/10 !text-white !border-white/20 hover:!bg-white/20" icon={<Lock className="w-4 h-4 text-[#D4A24E]" />} onClick={() => setIsModalOpen(true)}>
                Jaminan Keberangkatan
              </Button>
            </div>

            {/* Trust Metrics */}
            <div className="pt-8 border-t border-white/10 grid grid-cols-3 gap-6">
              <div>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-white">100%</p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">Berangkat Sesuai Jadwal</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-[#D4A24E]">Bintang 5</p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">Hotel Depan Masjidil Haram</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-emerald-400">4.9 ★</p>
                <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">Rating Jamaah Terverifikasi</p>
              </div>
            </div>
          </div>

          {/* Right Column Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 bg-[#161324] p-3 rounded-3xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.6)] group">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden">
                <img 
                  src="/images/kabah-hero.jpg" 
                  alt="Ka'bah Golden Hour" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161324] via-transparent to-transparent opacity-90" />
                
                {/* Floating Tag */}
                <div className="absolute top-4 left-4">
                  <Badge variant="gold" dot className="!shadow-lg !bg-[#14121F]/90 !text-white !border-[#D4A24E]/60 !backdrop-blur-md">
                    👑 VIP Ramadhan 1447H
                  </Badge>
                </div>
                
                {/* Bottom Overlay Info */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#14121F]/85 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-[#D4A24E] font-bold uppercase tracking-wider">Raffles Makkah Palace</p>
                    <p className="text-base font-bold text-white mt-0.5">Direct Saudia Airlines</p>
                  </div>
                  <Button size="sm" variant="gold" onClick={() => toast.info("Membuka Detail", "Paket Umrah Ramadhan sisa 4 seat lagi.")}>
                    Pesan
                  </Button>
                </div>
              </div>
            </div>
            {/* Background Glows */}
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#D4A24E] rounded-full blur-2xl opacity-20 pointer-events-none" />
          </div>

        </div>
      </section>

      {/* Interactive Feature Tabs */}
      <section id="showcase-section" className="max-w-7xl mx-auto px-6 pt-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4A24E] bg-[#D4A24E]/10 px-3 py-1 rounded-full border border-[#D4A24E]/20">
              Desain Kustom Eksklusif
            </span>
            <h2 className="text-3xl font-heading font-bold text-white mt-3">
              Showcase Komponen & Alur Aplikasi
            </h2>
            <p className="text-sm text-zinc-400 mt-1 max-w-xl">
              Setiap elemen UI dibangun menggunakan token desain presisi (Fraunces + Plus Jakarta Sans, Elevation halus, dan Micro-animations) jauh dari kesan template AI konvensional.
            </p>
          </div>

          {/* Tab Selection */}
          <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${activeTab === 'overview' ? 'bg-[#5B4FE8] text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
            >
              🏆 Katalog Paket (Bento)
            </button>
            <button
              onClick={() => setActiveTab('components')}
              className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-xl transition-all cursor-pointer ${activeTab === 'components' ? 'bg-[#D4A24E] text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
            >
              🧩 Uji Komponen UI Primitives
            </button>
          </div>
        </div>

        {/* TAB 1: OVERVIEW & CATALOG BENTO GRID */}
        {activeTab === 'overview' && (
          <div className="space-y-12 animate-fade-in">
            {/* Bento Grid Packages Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              
              {/* Card 1: Main VIP Feature (Span 7) */}
              <div className="md:col-span-7 bg-[#1C182B] rounded-3xl p-7 sm:p-8 border border-white/10 shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-[#5B4FE8]/60 transition-all duration-300">
                <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-[#5B4FE8]/20 to-transparent rounded-full blur-2xl pointer-events-none" />
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <Badge variant="primary" dot className="!bg-[#5B4FE8]/20 !text-[#A89FF5] !border-[#5B4FE8]/40">
                      Keberangkatan Terdekat: 15 Oktober 2026
                    </Badge>
                    <span className="text-xs text-zinc-400 font-semibold flex items-center gap-1">
                      <Star className="w-4 h-4 text-[#D4A24E] fill-[#D4A24E]" /> 5.0 (120 Ulasan)
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white group-hover:text-[#A89FF5] transition-colors">
                    Umrah Plus Turki Autumn (12 Hari) — Maskapai Turkish Airlines
                  </h3>
                  
                  <p className="mt-3 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-xl">
                    Menginap di Hotel Fairmont Makkah (Viuw langsung Ka'bah) dan Oberoi Madinah. Sudah termasuk tiket kereta cepat Haramain Express (Makkah - Madinah 2 Jam).
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold">Harga All-In VIP</span>
                    <div className="flex items-baseline gap-2 mt-0.5">
                      <span className="text-2xl sm:text-3xl font-bold text-[#D4A24E]">Rp 45.900.000</span>
                      <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Sisa 6 Seat</span>
                    </div>
                  </div>
                  <Button variant="gold" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                    Pesan & Ambil Slot
                  </Button>
                </div>
              </div>

              {/* Card 2: Luxury Nabawi Experience (Span 5) */}
              <div className="md:col-span-5 bg-[#171424] rounded-3xl p-6 sm:p-7 border border-white/10 shadow-xl flex flex-col justify-between relative group hover:border-[#D4A24E]/50 transition-all duration-300">
                <div>
                  <div className="relative h-48 -mx-7 -mt-7 mb-6 overflow-hidden rounded-t-3xl">
                    <img src="/images/nabawi-view.jpg" alt="Masjid Nabawi Umbrellas" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 right-3">
                      <Badge variant="success" dot className="!bg-[#14121F]/90 !text-emerald-300 !border-emerald-500/50">
                        Keberangkatan November
                      </Badge>
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-bold text-white">
                    Umrah Reguler Eksklusif (9 Hari)
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
                    Penerbangan langsung tanpa transit (Direct Jakarta - Madinah) dengan Garuda Indonesia. Hotel Bintang 5 dekat pelataran Masjid Nabawi.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] text-zinc-400">Mulai dari</span>
                    <p className="text-xl font-bold text-white">Rp 34.500.000</p>
                  </div>
                  <Button variant="primary" size="sm">Lihat Detail</Button>
                </div>
              </div>

              {/* Card 3: Road to Haramain Tracker Preview (Span 6) */}
              <div className="md:col-span-6 bg-gradient-to-br from-[#1C182B] to-[#141121] rounded-3xl p-7 border border-white/10 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#D4A24E] bg-[#D4A24E]/10 px-3 py-1 rounded-full border border-[#D4A24E]/30 flex items-center gap-1.5">
                      <Layers className="w-3.5 h-3.5" /> Fitur Unggulan Dashboard
                    </span>
                    <Badge variant="info" dot>Live Sync</Badge>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-white">
                    Road to Haramain — Interactive Live Tracker
                  </h3>
                  <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                    Tinggalkan ketidakpastian travel konvensional. Jamaah dapat melacak progres keberangkatan step-by-step di dashboard secara transparan.
                  </p>

                  {/* Mock Tracker Stepper */}
                  <div className="mt-6 p-4 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 font-bold text-xs">
                        ✓
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">1. Verifikasi Paspor & Dokumen</p>
                        <p className="text-xs text-emerald-400">Disetujui Admin pada 22 Juli 2026</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#D4A24E]/20 border border-[#D4A24E] flex items-center justify-center text-[#D4A24E] font-bold text-xs animate-pulse">
                        2
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-bold text-white">2. Penerbitan E-Visa Saudi & Manasik</p>
                        <p className="text-xs text-[#D4A24E]">Sedang diproses di Keduasan • Jadwal Manasik H-14</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <Button variant="secondary" size="sm" fullWidth className="!bg-white/10 !text-white !border-white/20">
                    Buka Preview Full Tracker
                  </Button>
                </div>
              </div>

              {/* Card 4: Roommate Finder & Patungan (Span 6) */}
              <div className="md:col-span-6 bg-[#161324] rounded-3xl p-7 border border-white/10 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/30 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5" /> Inovasi Eksklusif
                    </span>
                    <Badge variant="gold">Patungan & Tabungan Umrah</Badge>
                  </div>

                  <h3 className="text-2xl font-heading font-bold text-white">
                    Roommate Matching & Tabungan Kolektif
                  </h3>
                  <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                    Berangkat sendiri tidak lagi khawatir. Algoritma kami membantu mencocokkan teman sekamar (Roommate) berdasarkan usia, kebiasaan tidur, dan domisili.
                  </p>

                  <div className="mt-6 p-4 rounded-2xl bg-gradient-to-r from-white/5 to-[#5B4FE8]/10 border border-white/10 flex items-center gap-4">
                    <Avatar name="Ahmad Zaki" size="lg" status="online" roleBadge="Jamaah" />
                    <div>
                      <p className="text-sm font-bold text-white">Ahmad Zaki (32 Thn, Jakarta)</p>
                      <p className="text-xs text-zinc-300">Preferensi: Tidak merokok, bangun awal untuk Tahajud</p>
                      <span className="inline-block mt-1 text-[11px] font-semibold text-emerald-400">✓ 98% Match Suggestion</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex gap-3">
                  <Button variant="primary" size="sm" className="flex-1">
                    Uji Roommate Matcher
                  </Button>
                  <Button variant="ghost" size="sm" className="text-[#D4A24E]">
                    Info Tabungan
                  </Button>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: UI PRIMITIVES DEEP TEST */}
        {activeTab === 'components' && (
          <div className="space-y-10 animate-fade-in bg-white text-[#14121F] p-8 sm:p-10 rounded-3xl shadow-2xl border border-[#D6D4E0]">
            <div className="border-b border-[#E2E1E8] pb-6">
              <span className="text-xs font-bold uppercase tracking-wider text-[#5B4FE8] bg-[#E8E6FB] px-3 py-1 rounded-md border border-[#5B4FE8]/30">
                Mode White Background (Dashboard Standard)
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-[#14121F] mt-2">
                Pemeriksaan Komponen Primitif (Tokens Review)
              </h2>
              <p className="text-sm text-[#4E4B61] mt-1">
                Di bawah ini adalah pengujian interaktif untuk form input, tombol, badge semantic, dan toast notifikasi.
              </p>
            </div>

            {/* Section A: Buttons */}
            <div className="space-y-4">
              <h4 className="text-base font-heading font-bold text-[#14121F] border-l-4 border-[#5B4FE8] pl-3 py-0.5">
                1. Button Variants (Hover & Klik untuk menguji transisi)
              </h4>
              <div className="p-6 rounded-2xl bg-[#FAFAF9] border border-[#E0DFE8] flex flex-wrap gap-4 items-center">
                <Button variant="primary" size="md">Primary Button (#5B4FE8)</Button>
                <Button variant="gold" size="md" icon={<Sparkles className="w-4 h-4" />}>Gold VIP Action</Button>
                <Button variant="secondary" size="md">Secondary Option</Button>
                <Button variant="danger" size="md">Danger Delete</Button>
                <Button variant="primary" isLoading>Loading State</Button>
              </div>
            </div>

            {/* Section B: Inputs */}
            <div className="space-y-4">
              <h4 className="text-base font-heading font-bold text-[#14121F] border-l-4 border-[#5B4FE8] pl-3 py-0.5">
                2. Input Fields & Validation Error State (Tanpa Overlap Ikon)
              </h4>
              <div className="p-6 rounded-2xl bg-[#FAFAF9] border border-[#E0DFE8] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input 
                  label="Nama Lengkap Sesuai Paspor" 
                  placeholder="Muhammad Abdullah" 
                  required 
                  leftIcon={<UserCheck className="w-5 h-5" />} 
                />
                <Input 
                  label="Nomor Induk Kependudukan (NIK KTP)" 
                  placeholder="3171234567890001" 
                  value={inputValue}
                  onChange={handleTestErrorInput}
                  error={inputError}
                  helperText={!inputError ? "Ketik kurang dari 16 digit untuk melihat desain error state" : undefined}
                  required 
                />
                <Input 
                  label="Status Sertifikas Vaksin Meningitis" 
                  defaultValue="Sertifikasi Resmi terverifikasi Kemenag RI" 
                  success 
                />
                <Input 
                  label="Kode Mitra Referral Agent" 
                  placeholder="ABI-HQ-EXCLUSIVE" 
                  disabled 
                  helperText="Otomatis terkunci untuk pemesanan HQ langsung" 
                />
              </div>
            </div>

            {/* Section C: Toasts & Badges */}
            <div className="space-y-4">
              <h4 className="text-base font-heading font-bold text-[#14121F] border-l-4 border-[#5B4FE8] pl-3 py-0.5">
                3. Semantic Status Badges & Interactive Floating Toasts
              </h4>
              <div className="p-6 rounded-2xl bg-[#FAFAF9] border border-[#E0DFE8] space-y-6">
                <div className="flex flex-wrap gap-2.5">
                  <Badge variant="success" dot>Pembayaran Lunas</Badge>
                  <Badge variant="warning" dot>Review Paspor Pending</Badge>
                  <Badge variant="danger" dot>Dokumen Ditolak</Badge>
                  <Badge variant="info" dot>E-Visa Arab Saudi Ready</Badge>
                  <Badge variant="gold" dot>VIP Roommate Match 99%</Badge>
                </div>

                <div className="pt-4 border-t border-[#E0DFE8] flex flex-wrap gap-3">
                  <Button variant="primary" size="sm" onClick={() => toast.success("Pembayaran Berhasil Tercatat!", "Midtrans VA BCA sebesar Rp 10.000.000 telah masuk ke Tabungan Umrah.")}>
                    Tes Toast Sukses (Hijau)
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => toast.error("Gagal Upload Dokumen", "Ukuran file paspor melebihi batas maksimal 5MB.")}>
                    Tes Toast Error (Merah)
                  </Button>
                  <Button variant="gold" size="sm" onClick={() => setIsConfirmOpen(true)}>
                    Buka Modal Konfirmasi (24px Radius)
                  </Button>
                </div>
              </div>
            </div>

            {/* Section D: Skeleton Loaders */}
            <div className="space-y-4">
              <h4 className="text-base font-heading font-bold text-[#14121F] border-l-4 border-[#5B4FE8] pl-3 py-0.5">
                4. Elegant Shimmer Skeletons (Bukan Spinner Polos)
              </h4>
              <div className="p-6 rounded-2xl bg-[#FAFAF9] border border-[#E0DFE8] space-y-4">
                <Skeleton variant="table-row" count={2} />
              </div>
            </div>

          </div>
        )}
      </section>

      {/* Standard Modal Demo */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Jaminan Eksklusif Ajak Abi Travel"
        subtitle="Sertifikasi Resmi Kementerian Agama RI • PPIU No. U.448/2024"
      >
        <div className="space-y-4 font-body text-[#14121F]">
          <p className="text-sm leading-relaxed text-[#3D3A4D]">
            Seluruh jadwal keberangkatan Ajak Abi Travel menggunakan prinsip <strong>Kepastian Kepemilikan Seat & Hotel</strong>. Kamar hotel di Raffles Makkah dan Oberoi Madinah telah direservasi sebelum penjualan dibuka kepada publik.
          </p>
          <div className="p-4 rounded-xl bg-[#FAFAF9] border border-[#E0DFE8] space-y-2">
            <p className="text-xs font-bold uppercase text-[#5B4FE8]">Keunggulan Layanan VIP:</p>
            <ul className="text-xs text-[#4E4B61] list-disc pl-5 space-y-1">
              <li>Tiket Kereta Cepat Haramain Express (Makkah - Madinah 2 Jam)</li>
              <li>Pendampingan Ustadz pembimbing tersertifikasi berwawasan Ahlussunnah</li>
              <li>Transparan dengan Live Tracker & Digital E-Ticket di aplikasi ini</li>
            </ul>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-[#E0DFE8]">
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Tutup Windows</Button>
            <Button variant="primary" onClick={() => { setIsModalOpen(false); toast.success("Sertifikasi Dikonfirmasi"); }}>
              Mengerti & Lanjutkan
            </Button>
          </div>
        </div>
      </Modal>

      {/* Confirmation Modal Demo */}
      <Modal
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        variant="confirmation"
        confirmType="warning"
        confirmTitle="Lanjutkan ke Milestone 2: Database & Auth?"
        confirmMessage="Desain token dan komponen dasar kini telah sepenuhnya disempurnakan (Borders bergaya tinggi, ukuran input 44px selaras, transisi hover 250ms, serta mode dark/luxury). Siap untuk memproses 21 tabel PostgreSQL di Supabase Anda!"
        confirmText="Lanjut ke Milestone 2 Sekarang"
        cancelText="Review Kembali UI"
        onConfirm={() => {
          setIsConfirmOpen(false)
          toast.success("Melangkah Ke Milestone 2", "Menginisialisasi skema migration untuk tabel Supabase...")
        }}
      />

      {/* Footer */}
      <footer className="mt-24 border-t border-white/10 pt-12 text-center text-xs text-zinc-500 space-y-3">
        <p className="font-semibold text-zinc-400">© 2026 Ajak Abi Travel • Exclusive Headquarters • Umrah & Hajj Platform</p>
        <p>Built with React 19 • TypeScript • Tailwind v4 Bespoke Tokens • Supabase Realtime • Midtrans Integration</p>
      </footer>
    </div>
  )
}

export default UIComponentsReview
