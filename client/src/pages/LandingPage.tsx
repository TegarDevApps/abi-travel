import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { 
  Compass, 
  Search, 
  Sparkles, 
  Star, 
  CheckCircle2, 
  Calendar, 
  Plane, 
  Building2, 
  ArrowRight, 
  Users, 
  ShieldCheck, 
  ChevronDown, 
  MessageCircle, 
  Award, 
  Lock,
  Layers,
  HeartHandshake,
  Filter,
  RefreshCw
} from 'lucide-react'
import { Button, Card, Badge, Modal, Skeleton, useToast } from '../components/ui'
import { useLanguage } from '../lib/language'
import { supabase } from '../lib/supabase'
import { useAuth } from '../providers/AuthProvider'

interface Package {
  id: string
  title: string
  type: 'umrah' | 'haji'
  description: string
  price: number
  departure_date: string
  return_date: string
  quota: number
  quota_filled: number
  airline: string
  hotel_makkah: string
  hotel_madinah: string
  hotel_rating: number
  itinerary: any[]
  highlights: string[]
  images: string[]
  status: string
}

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
}

export const LandingPage: React.FC = () => {
  const { t, language } = useLanguage()
  const { isAuthenticated } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const [packages, setPackages] = useState<Package[]>([])
  const [faqs, setFaqs] = useState<FAQItem[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
  const [openFaqId, setOpenFaqId] = useState<string | null>(null)

  const [searchQuery, setSearchQuery] = useState<string>('')
  const [filterType, setFilterType] = useState<'all' | 'umrah' | 'haji'>('all')
  const [maxBudget, setMaxBudget] = useState<number>(100000000)
  const [sortBy, setSortBy] = useState<'date' | 'price_asc' | 'price_desc'>('date')

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true)
      try {
        let packageList: Package[] = []
        try {
          const apiRes = await fetch('/api/packages')
          if (apiRes.ok) {
            const json = await apiRes.json()
            packageList = json.data
          }
        } catch (e) {
          const { data } = await supabase.from('travel_packages').select('*').in('status', ['published', 'soldout'])
          packageList = (data as Package[]) || []
        }

        if (packageList.length === 0) {
          packageList = [
            {
              id: 'vip-ramadhan-1447h',
              title: 'Umrah Executive Ramadhan 1447H — VIP Makkah View',
              type: 'umrah',
              description: 'Nikmati ibadah Umrah di bulan suci Ramadhan dengan fasilitas bintang 5 termegah. Menginap di Raffles Makkah Palace tepat di hadapan Masjidil Haram. Sudah termasuk layanan Kereta Cepat Haramain Express.',
              price: 42500000,
              departure_date: '2026-10-15',
              return_date: '2026-10-24',
              quota: 30,
              quota_filled: 24,
              airline: 'Saudia Airlines (Direct Jakarta - Madinah)',
              hotel_makkah: 'Raffles Makkah Palace (Bintang 5 - View Ka\'bah)',
              hotel_madinah: 'Oberoi Madinah (Bintang 5 - Depan Pelataran Nabawi)',
              hotel_rating: 5,
              itinerary: [
                { day: 1, title: 'Keberangkatan Jakarta - Madinah (Direct)', activities: ['Berkumpul di Lounge Ektatama Soekarno-Hatta', 'Penerbangan Saudia Airlines SV 815 ke Madinah', 'Check-in Oberoi Madinah'] },
                { day: 2, title: 'Ziarah Raudhah & Masjid Nabawi', activities: ['Ibadah Raudhah dengan Tasreh resmi', 'Kajian keislaman oleh Ustadz Ahlussunnah'] },
                { day: 3, title: 'Ziarah Kota Madinah', activities: ['Masjid Quba (Shalat Sunnah senilai Umrah)', 'Jabal Uhud & Pasar Kurma'] },
                { day: 4, title: 'Kereta Cepat Haramain ke Makkah & Umrah Pertama', activities: ['Mandi ihram di hotel', 'Naik Kereta Haramain Express (2 Jam)', 'Check-in Raffles Makkah & Thawaf Sa\'i'] }
              ],
              highlights: ['Hotel Depan Ka\'bah & Raudhah', 'Penerbangan Direct tanpa transit', 'Tiket Kereta Cepat Haramain', 'Free Al-Baik & Zamzam 5 Liter', 'Lounge Eksklusif Bandara'],
              images: ['/images/kabah-hero.jpg', '/images/nabawi-view.jpg', '/images/luxury-hotel.jpg'],
              status: 'published'
            },
            {
              id: 'reguler-autumn-2026',
              title: 'Umrah Reguler Eksklusif Musim Dingin (9 Hari)',
              type: 'umrah',
              description: 'Paket umrah terjangkau dengan pelayanan tetap berstandar Executive. Terbang langsung Jakarta - Madinah dengan Garuda Indonesia dan hotel berjarak jalan kaki yang sangat dekat dengan pelataran masjid.',
              price: 34500000,
              departure_date: '2026-11-10',
              return_date: '2026-11-19',
              quota: 40,
              quota_filled: 12,
              airline: 'Garuda Indonesia (GA 980 - Direct)',
              hotel_makkah: 'Anjum Hotel Makkah (Bintang 5)',
              hotel_madinah: 'Pullman Zamzam Madinah (Bintang 5)',
              hotel_rating: 5,
              itinerary: [
                { day: 1, title: 'Penerbangan Direct Jakarta ke Madinah', activities: ['Lounge eksklusif Bandara Soekarno Hatta', 'Penerbangan Garuda Indonesia GA 980'] },
                { day: 2, title: 'Ibadah Rutin di Masjid Nabawi & Raudhah', activities: ['Ziarah Makam Rasulullah SAW dan kedua sahabat', 'Ibadah i\'tikaf di Masjid Nabawi'] }
              ],
              highlights: ['Hotel Bintang 5 Pelataran', 'Penerbangan Garuda Indonesia Direct', 'Perbekalan Tas Exclusive & Koper Fiber'],
              images: ['/images/nabawi-view.jpg', '/images/luxury-hotel.jpg', '/images/kabah-hero.jpg'],
              status: 'published'
            }
          ]
        }
        setPackages(packageList)

        const { data: faqData } = await supabase.from('travel_faq').select('*').order('order_num', { ascending: true })
        if (faqData && faqData.length > 0) {
          setFaqs(faqData as FAQItem[])
        } else {
          setFaqs([
            { id: '1', question: 'Apakah ada jaminan kepastian berangkat di Ajak Abi Travel?', answer: 'Ya, 100% Dijamin Berangkat. Seluruh tiket pesawat dan reservasi kamar hotel di Makkah (Raffles Palace/Fairmont) maupun Madinah (Oberoi) dibayar lunas sebelum slot paket dibagikan kepada publik sesuai Regulasi PPIU Kemenag.', category: 'Akreditasi' },
            { id: '2', question: 'Bagaimana cara kerja fitur Road to Haramain Tracker?', answer: 'Road to Haramain Tracker adalah fitur timeline interaktif di dashboard Anda. Sejak pendaftaran, verifikasi paspor, suntik vaksin meningitis, terbitnya e-Visa Saudi, hingga nomor kamar hotel dan kursi kereta cepat Haramain Express dapat dimonitor secara realtime.', category: 'Fitur Aplikasi' },
            { id: '3', question: 'Apa syarat administrasi wajib dokumen pendaftaran umrah?', answer: 'Sesuai regulasi terbaru, calon jamaah wajib menyerahkan: Paspor asli dengan masa berlaku minimal 7 bulan sebelum tanggal keberangkatan, Kartu Keluarga (KK), KTP, Buku Nikah (bagi pasangan), serta Sertifikas Vaksin Meningitis.', category: 'Administrasi' }
          ])
        }
      } catch (err) {
        toast.error('Gagal memuat data live', 'Menggunakan mode offline ter-cache.')
      } finally {
        setIsLoading(false)
      }
    }
    fetchData()
  }, [])

  const filteredPackages = useMemo(() => {
    return packages
      .filter(pkg => {
        if (filterType !== 'all' && pkg.type !== filterType) return false
        if (pkg.price > maxBudget) return false
        if (searchQuery.trim() !== '') {
          const q = searchQuery.toLowerCase()
          return pkg.title.toLowerCase().includes(q) || pkg.hotel_makkah.toLowerCase().includes(q) || pkg.airline.toLowerCase().includes(q)
        }
        return true
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price
        if (sortBy === 'price_desc') return b.price - a.price
        return new Date(a.departure_date).getTime() - new Date(b.departure_date).getTime()
      })
  }, [packages, filterType, maxBudget, searchQuery, sortBy])

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleOpenDetail = (pkg: Package) => {
    setSelectedPackage(pkg)
    setIsModalOpen(true)
  }

  const handleStartBooking = (pkg: Package) => {
    setIsModalOpen(false)
    toast.success(
      t("Memasuki Alur Booking VIP", "Entering VIP Booking Flow"),
      t(`Menyiapkan form registrasi tempat duduk untuk paket ${pkg.title}.`, `Preparing seat reservation form for ${pkg.title}.`)
    )
    if (!isAuthenticated) {
      navigate('/login?redirect=' + encodeURIComponent(`/dashboard/jamaah/booking/${pkg.id}`))
    } else {
      navigate(`/dashboard/jamaah/booking/${pkg.id}`)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body selection:bg-[#5B4FE8] selection:text-white pb-24">
      
      {/* Ambient Lighting Decor */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-[#5B4FE8]/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed top-1/3 right-10 w-[450px] h-[450px] bg-[#D4A24E]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* ─── SECTION 1: HERO BANNER (SPACIOUS & LUXURIOUS) ─── */}
      <section className="px-6 sm:px-10 max-w-7xl mx-auto pt-10 sm:pt-16 pb-20 border-b border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          <div className="lg:col-span-7 space-y-7 text-left">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/5 border border-white/15 text-xs font-bold text-[#D4A24E] backdrop-blur-md shadow-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4A24E] animate-pulse shadow-[0_0_8px_#D4A24E]" />
              <span>{t('Akreditasi Kemenag RI • PPIU No. U.448/2024', 'Official Ministry Accredited • Lic No. U.448/2024')}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight leading-[1.12]">
              {t('Perjalanan Suci Bernuansa ', 'Sacred Journey Styled with ')}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4A24E] via-[#F3CE82] to-[#DC9F34]">
                {t('Eksklusif & Tenang', 'Exclusive Tranquility')}
              </span>
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-body max-w-xl">
              {t(
                'Platform travel Ajak Abi menghadirkan kepastian hotel Bintang 5 di depan pelataran Ka\'bah, penerbangan langsung tanpa transit (Direct), dan transparansi timeline interaktif Road to Haramain.',
                'Ajak Abi travel platform delivers guaranteed 5-Star hotels facing the Ka\'bah, direct flights without transit, and transparent Road to Haramain interactive timeline tracking.'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a href="#katalog-section">
                <Button size="lg" variant="primary" icon={<Compass className="w-5 h-5" />}>
                  {t('Eksplorasi Jadwal Paket', 'Explore Package Catalog')}
                </Button>
              </a>
              <a href="https://wa.me/6282221863509?text=Halo%20Ajak%20Abi%20Travel" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="secondary" className="!bg-white/10 !text-white !border-white/20 hover:!bg-white/20" icon={<MessageCircle className="w-4 h-4 text-[#D4A24E]" />}>
                  {t('Konsultasi Ustadz VIP', 'VIP Advisory Concierge')}
                </Button>
              </a>
            </div>

            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl">
              <div className="p-4 rounded-2xl bg-[#171426] border border-white/10 flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-heading font-bold text-white">100%</span>
                <span className="text-xs text-zinc-400 mt-1 font-medium">{t('Pasti Berangkat & Lunas', 'Guaranteed Departures')}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#171426] border border-white/10 flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-heading font-bold text-[#D4A24E]">Bintang 5</span>
                <span className="text-xs text-zinc-400 mt-1 font-medium">{t('Depan Pelataran Ka\'bah', 'Facing Haram Plaza')}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#171426] border border-white/10 flex flex-col justify-center">
                <span className="text-2xl sm:text-3xl font-heading font-bold text-emerald-400">4.9 ★</span>
                <span className="text-xs text-zinc-400 mt-1 font-medium">{t('Rating Jamaah Terverifikasi', 'Verified Jamaah Rating')}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="bg-[#161324] p-4 rounded-3xl border border-white/15 shadow-[0_20px_70px_rgba(0,0,0,0.7)] relative z-10 group">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl overflow-hidden bg-zinc-900">
                <img 
                  src="/images/kabah-hero.jpg" 
                  alt="Ka'bah Golden Hour View" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#161324] via-transparent to-transparent opacity-95" />
                
                <div className="absolute top-4 left-4">
                  <Badge variant="gold" dot className="!shadow-lg !bg-[#14121F]/95 !text-white !border-[#D4A24E]/60 !px-3 !py-1 !text-xs !backdrop-blur-md">
                    👑 VIP Ramadhan 1447H
                  </Badge>
                </div>

                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#14121F]/90 backdrop-blur-md border border-white/10 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#D4A24E] uppercase tracking-wider font-mono">RAFFLES MAKKAH PALACE</span>
                    <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">{t('Sisa 6 Seat', '6 Seats Left')}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-heading font-bold text-white leading-snug">
                    Umrah Executive Ramadhan — Makkah View
                  </h3>
                  <div className="pt-2 flex items-center justify-between border-t border-white/10">
                    <div>
                      <span className="text-[10px] text-zinc-400 block uppercase">{t('Harga All-In VIP', 'All-In Transparent Price')}</span>
                      <span className="text-xl font-bold text-white">Rp 42.500.000</span>
                    </div>
                    <Button 
                      size="sm" 
                      variant="gold" 
                      onClick={() => {
                        const target = packages.find(p => p.id === 'vip-ramadhan-1447h') || packages[0]
                        if (target) handleOpenDetail(target)
                      }}
                    >
                      {t('Lihat Detail', 'View Detail')}
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-[#D4A24E] rounded-full blur-3xl opacity-20 pointer-events-none" />
          </div>

        </div>
      </section>

      {/* ─── SECTION 2: INTERACTIVE PACKAGE CATALOG ─── */}
      <section id="katalog-section" className="px-6 sm:px-10 max-w-7xl mx-auto pt-16 pb-24">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D4A24E] bg-[#D4A24E]/10 px-4 py-1.5 rounded-full border border-[#D4A24E]/30 inline-block font-mono">
            {t('Katalog Jadwal Resmi', 'Official Departure Schedule')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            {t('Pilih Paket Ibadah Sesuai Rencana Anda', 'Choose Your Preferred Departure Plan')}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t(
              'Seluruh penerbangan menggunakan maskapai Direct (Saudia / Garuda) dan hotel di pelataran Masjidil Haram. Harga jujur & transparan tanpa tambahan di akhir.',
              'All departures utilize Direct flight carriers and hotels at Haramain plazas. Honest & transparent all-inclusive pricing with zero hidden fees.'
            )}
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-3xl bg-[#171426] border border-white/15 shadow-2xl mb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
            <div className="md:col-span-5 space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t('Cari Nama Paket / Maskapai / Hotel', 'Search Package / Airline / Hotel')}
              </label>
              <div className="relative flex items-center">
                <Search className="w-5 h-5 absolute left-4 text-zinc-400 pointer-events-none z-10" />
                <input 
                  type="text"
                  placeholder={t("Contoh: Raffles, Saudia, Ramadhan...", "E.g. Raffles, Saudia, Ramadan...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-12 bg-[#1E1A30] text-white text-sm rounded-xl pl-12 pr-4 border border-white/20 focus:border-[#5B4FE8] focus:outline-none focus:ring-2 focus:ring-[#5B4FE8]/40 placeholder:text-zinc-500 transition-all font-medium"
                />
              </div>
            </div>

            <div className="md:col-span-4 space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t('Jenis Paket Travel', 'Package Type')}
              </label>
              <div className="grid grid-cols-3 gap-2 bg-[#1E1A30] p-1.5 rounded-xl border border-white/15 text-xs font-bold">
                <button
                  onClick={() => setFilterType('all')}
                  className={`h-9 rounded-lg transition-all cursor-pointer ${filterType === 'all' ? 'bg-[#5B4FE8] text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
                >
                  {t('Semua', 'All')}
                </button>
                <button
                  onClick={() => setFilterType('umrah')}
                  className={`h-9 rounded-lg transition-all cursor-pointer ${filterType === 'umrah' ? 'bg-[#5B4FE8] text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
                >
                  Umrah
                </button>
                <button
                  onClick={() => setFilterType('haji')}
                  className={`h-9 rounded-lg transition-all cursor-pointer ${filterType === 'haji' ? 'bg-[#5B4FE8] text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
                >
                  Haji Khusus
                </button>
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <label className="text-xs font-bold text-zinc-300 uppercase tracking-wider block">
                {t('Urutkan Berdasarkan', 'Sort By')}
              </label>
              <div className="relative flex items-center">
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="w-full h-12 bg-[#1E1A30] text-white text-sm rounded-xl px-4 border border-white/20 focus:border-[#D4A24E] focus:outline-none appearance-none cursor-pointer font-semibold"
                >
                  <option value="date">{t('Keberangkatan Terdekat', 'Earliest Departure')}</option>
                  <option value="price_asc">{t('Harga: Rendah ke Tinggi', 'Price: Low to High')}</option>
                  <option value="price_desc">{t('Harga: Tinggi ke Rendah', 'Price: High to Low')}</option>
                </select>
                <ChevronDown className="w-5 h-5 absolute right-4 text-zinc-400 pointer-events-none" />
              </div>
            </div>

          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Skeleton variant="card" count={2} />
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="py-20 text-center bg-[#171426] rounded-3xl border border-white/10">
            <Search className="w-12 h-12 text-zinc-500 mx-auto mb-4 animate-pulse" />
            <h3 className="text-xl font-bold text-white">{t('Paket Tidak Ditemukan', 'No Packages Matching Your Criteria')}</h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto mt-2">
              {t('Coba ubah kata kunci pencarian atau ganti filter tipe ibadah Anda.', 'Try changing your search keyword or adjusting your filters.')}
            </p>
            <Button variant="secondary" size="md" onClick={() => { setSearchQuery(''); setFilterType('all'); }} className="mt-6 !bg-white/10 !text-white !border-white/20">
              <RefreshCw className="w-4 h-4 mr-2" /> {t('Reset Semua Filter', 'Reset All Filters')}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPackages.map((pkg) => {
              const availableSeats = pkg.quota - pkg.quota_filled
              return (
                <div 
                  key={pkg.id}
                  onClick={() => handleOpenDetail(pkg)}
                  className="bg-[#1C182B] rounded-3xl border border-white/15 hover:border-[#D4A24E]/60 transition-all duration-300 shadow-2xl overflow-hidden flex flex-col justify-between group cursor-pointer"
                >
                  <div>
                    <div className="relative h-72 w-full overflow-hidden bg-zinc-900">
                      <img 
                        src={pkg.images && pkg.images.length > 0 ? pkg.images[0] : '/images/kabah-hero.jpg'} 
                        alt={pkg.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C182B] via-transparent to-transparent opacity-90" />

                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <Badge variant="primary" className="!bg-[#14121F]/90 !text-white !border-[#5B4FE8]/60 !backdrop-blur-md">
                          ✈️ {pkg.airline.split('(')[0]}
                        </Badge>
                        <Badge variant={availableSeats <= 10 ? 'danger' : 'success'} dot className="!bg-[#14121F]/90 !text-white !backdrop-blur-md font-bold">
                          {t(`Sisa ${availableSeats} Seat`, `${availableSeats} Seats Left`)}
                        </Badge>
                      </div>
                    </div>

                    <div className="p-8 -mt-6 relative z-10 space-y-6">
                      <div>
                        <span className="text-xs text-[#D4A24E] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-2 font-mono">
                          <Calendar className="w-4 h-4 text-[#D4A24E]" /> {t('Keberangkatan', 'Departure')}: {new Date(pkg.departure_date).toLocaleDateString(language === 'ID' ? 'id-ID' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                        <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white group-hover:text-[#F3CE82] transition-colors leading-tight">
                          {pkg.title}
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-300 line-clamp-2 mt-3 leading-relaxed">
                          {pkg.description}
                        </p>
                      </div>

                      <div className="p-4 rounded-2xl bg-white/5 border border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="space-y-1">
                          <span className="text-zinc-400 flex items-center gap-1 font-semibold">
                            <Building2 className="w-4 h-4 text-[#D4A24E]" /> {t('Hotel Makkah (5★)', 'Makkah Hotel')}
                          </span>
                          <p className="font-bold text-white text-sm truncate">{pkg.hotel_makkah.split('(')[0]}</p>
                        </div>
                        <div className="space-y-1 sm:border-l sm:border-white/10 sm:pl-3">
                          <span className="text-zinc-400 flex items-center gap-1 font-semibold">
                            <Building2 className="w-4 h-4 text-emerald-400" /> {t('Hotel Madinah', 'Madinah Hotel')}
                          </span>
                          <p className="font-bold text-white text-sm truncate">{pkg.hotel_madinah.split('(')[0]}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 pt-1">
                        {pkg.highlights.slice(0, 3).map((h, i) => (
                          <span key={i} className="px-3 py-1 rounded-lg bg-[#14121F] text-zinc-300 text-xs font-medium border border-white/10">
                            ✓ {h}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-8 py-6 bg-[#14121F] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-4">
                    <div>
                      <span className="text-xs text-zinc-400 uppercase tracking-wider font-semibold block font-mono">{t('Harga All-In VIP', 'All-In Executive Price')}</span>
                      <p className="text-2xl sm:text-3xl font-bold text-[#D4A24E] mt-0.5">{formatIDR(pkg.price)}</p>
                    </div>
                    <Button variant="gold" size="md" icon={<ArrowRight className="w-4 h-4" />} onClick={(e) => { e.stopPropagation(); handleOpenDetail(pkg); }}>
                      {t('Pesan Sekarang', 'Reserve Seat')}
                    </Button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </section>

      {/* ─── SECTION 3: ROAD TO HARAMAIN TRACKER PREVIEW ─── */}
      <section id="tracker-preview" className="px-6 sm:px-10 max-w-7xl mx-auto py-12 border-b border-white/10">
        <div className="bg-gradient-to-br from-[#1C182B] via-[#171426] to-[#14121F] rounded-3xl p-8 sm:p-14 border border-[#5B4FE8]/40 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#5B4FE8]/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#5B4FE8]/20 border border-[#5B4FE8]/40 text-xs font-bold text-[#A89FF5]">
                <Layers className="w-4 h-4 text-[#5B4FE8]" />
                <span>{t('Teknologi Eksklusif Jamaah Dashboard', 'Exclusive Jamaah Dashboard Tech')}</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white leading-tight">
                {t('Road to Haramain — ', 'Road to Haramain — ')}
                <span className="text-[#D4A24E]">{t('Live Tracker Transparent', 'Interactive Live Tracker')}</span>
              </h2>

              <p className="text-base text-zinc-300 leading-relaxed font-body">
                {t(
                  'Tinggalkan rasa waswas travel konvensional. Di aplikasi Ajak Abi Travel, setiap tahapan dokumen Anda (Paspor, e-Visa Saudi, Suntik Meningitis, hingga nomor koper dan kamar hotel) dapat dimonitor secara real-time.',
                  'Leave behind conventional travel anxieties. On the Ajak Abi app, every single step—from passport review and Saudi e-Visa issuance to luggage delivery and hotel room numbers—is tracked strictly in real-time.'
                )}
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-2 text-sm font-semibold text-zinc-200">
                <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-emerald-400" /> {t('Notifikasi WhatsApp & Email', 'WhatsApp & Email Alerts')}</span>
                <span className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-[#D4A24E]" /> {t('E-Ticket Kereta Haramain Express', 'Haramain Train E-Ticket')}</span>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#14121F] p-6 sm:p-8 rounded-3xl border border-white/15 shadow-inner space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">{t('Simulasi Live Status Booking #ABI-901', 'Live Status Simulation #ABI-901')}</span>
                <Badge variant="info" dot>Realtime Sync</Badge>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/25">
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500 flex items-center justify-center text-emerald-400 font-bold text-xs shrink-0 mt-0.5">
                  ✓
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t('1. Verifikasi Paspor & Vaksin Meningitis', '1. Passport & Meningitis Vaccine Verification')}</h4>
                  <p className="text-xs text-emerald-400 mt-1">{t('Disetujui Tim Admin pada 26 Juli 2026 • Dokumen Lengkap', 'Approved by Admin Team on July 26, 2026 • Verified')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#D4A24E]/10 border border-[#D4A24E]/40 shadow-[0_0_20px_rgba(212,162,78,0.1)]">
                <div className="w-8 h-8 rounded-full bg-[#D4A24E] text-white flex items-center justify-center font-bold text-xs shrink-0 mt-0.5 animate-pulse">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2.5">
                    <span>{t('2. Penerbitan e-Visa Arab Saudi & Tasreh Raudhah', '2. Saudi e-Visa Issuance & Raudhah Tasreh')}</span>
                    <Badge variant="gold" size="sm" className="!text-[10px] !py-0 !px-1.5">{t('In Progress', 'In Progress')}</Badge>
                  </h4>
                  <p className="text-xs text-zinc-300 mt-1">{t('Sedang diajukan di sistem Kedutaan • Estimasi selesai H-10', 'Submitted to Saudi Consulate system • Estimated arrival D-10')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 opacity-60">
                <div className="w-8 h-8 rounded-full bg-zinc-800 text-zinc-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-300">{t('3. Distribusi Perlengkapan Koper & Buku Manasik', '3. Exclusive Luggage & Batik Kit Delivery')}</h4>
                  <p className="text-xs text-zinc-500 mt-1">{t('Akan dikirimkan ke alamat rumah via kurir eksklusif', 'Will be dispatched via insured executive courier')}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 4: WHY US & PRIVILEGES ─── */}
      <section id="keunggulan-section" className="px-6 sm:px-10 max-w-7xl mx-auto py-20">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#5B4FE8] bg-[#E8E6FB] px-3.5 py-1.5 rounded-full border border-[#5B4FE8]/30 inline-block font-mono">
            {t('Standar Executive', 'Executive Standards')}
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
            {t('Mengapa Memilih Ajak Abi Travel?', 'Why Pilgrims Trust Ajak Abi Travel')}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-8 rounded-3xl bg-[#171426] border border-white/15 space-y-4 hover:border-[#D4A24E]/60 transition-all shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-[#D4A24E]/10 border border-[#D4A24E]/30 flex items-center justify-center text-[#D4A24E]">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white">{t('100% Kepastian Seat Hotel', '100% Guaranteed Room Reserve')}</h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t(
                'Kamar di Raffles Makkah Palace, Fairmont, dan Oberoi Madinah telah dibayar lunas sebelum slot paket dibagikan. Tanpa risiko overbooked.',
                'Rooms at Raffles Makkah, Fairmont, and Oberoi Madinah are fully pre-paid before packages are launched. Zero risk of overbooked hotels.'
              )}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#171426] border border-white/15 space-y-4 hover:border-[#5B4FE8]/60 transition-all shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-[#5B4FE8]/10 border border-[#5B4FE8]/30 flex items-center justify-center text-[#5B4FE8]">
              <Plane className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white">{t('Direct Flight Tanpa Transit', 'Direct Non-Stop Flights')}</h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t(
                'Mengurangi kelelahan fisik saat ibadah. Kami secara eksklusif bermitra dengan Saudia Airlines dan Garuda Indonesia penerbangan langsung.',
                'Minimizing physical fatigue during pilgrimage. We exclusively partner with Saudia Airlines and Garuda Indonesia for direct routes.'
              )}
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#171426] border border-white/15 space-y-4 hover:border-emerald-500/60 transition-all shadow-xl">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Users className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-heading font-bold text-white">{t('Roommate Matcher & Patungan', 'Roommate Matcher & Savings')}</h3>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t(
                'Berangkat sendiri tetap nyaman dengan algoritma pencocokan teman sekamar sesuai preferensi usia & kebiasaan, atau menabung bersama keluarga.',
                'Travel solo peacefully with our roommate matching algorithm based on habits & age, or accumulate family savings with zero-interest collective vaults.'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ─── SECTION 5: FAQ ACCORDION ─── */}
      <section id="faq-section" className="px-6 sm:px-10 max-w-4xl mx-auto py-16">
        <div className="text-center mb-12 space-y-2">
          <h2 className="text-3xl font-heading font-bold text-white">{t('Pertanyaan yang Sering Diajukan', 'Frequently Asked Questions')}</h2>
          <p className="text-sm text-zinc-400">{t('Informasi transparan mengenai akreditasi, pembayaran, dan dokumen ibadah', 'Transparent answers on licensing, payment systems, and document policies')}</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openFaqId === faq.id
            return (
              <div key={faq.id} className="rounded-2xl bg-[#171426] border border-white/15 overflow-hidden transition-all duration-200">
                <button
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white text-base sm:text-lg cursor-pointer hover:bg-white/5 transition-colors font-heading"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-[#D4A24E] shrink-0 transition-transform duration-250 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 pt-2 text-sm sm:text-base text-zinc-300 leading-relaxed border-t border-white/10 font-body">
                    {faq.answer}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        <div className="mt-14 p-8 rounded-3xl bg-gradient-to-r from-[#5B4FE8]/25 to-[#D4A24E]/25 border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div>
            <h4 className="text-lg font-bold text-white font-heading">{t('Masih memiliki pertanyaan khusus?', 'Have further specialized inquiries?')}</h4>
            <p className="text-sm text-zinc-300 mt-1 font-body">{t('Ustadz konsultan dan tim advisory kami siap membimbing Anda via WhatsApp 24/7.', 'Our Ustadz consultants and advisory team are ready to guide you 24/7 via WhatsApp.')}</p>
          </div>
          <a href="https://wa.me/6282221863509?text=Halo%20Ajak%20Abi%20Travel" target="_blank" rel="noopener noreferrer">
            <Button variant="gold" size="lg" icon={<MessageCircle className="w-5 h-5" />}>
              {t('Chat via WhatsApp', 'Chat via WhatsApp')}
            </Button>
          </a>
        </div>
      </section>

      {/* ─── MODAL DETAIL PAKET (100% DARK EXECUTIVE LUXURY THEME, NO OVERLAP) ─── */}
      {selectedPackage && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedPackage.title}
          subtitle={`${t('Akreditasi PPIU No. U.448/2024', 'Ministry Lic No. U.448/2024')} • ${selectedPackage.airline}`}
          maxWidth="xl"
        >
          <div className="space-y-6 font-body text-white">
            
            {/* Image Banner */}
            <div className="relative h-64 -mx-7 -mt-2 sm:-mx-7 overflow-hidden bg-zinc-900 border-b border-white/10">
              <img src={selectedPackage.images?.[0] || '/images/kabah-hero.jpg'} alt={selectedPackage.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#161324] via-[#161324]/40 to-transparent opacity-95" />
              <div className="absolute bottom-4 left-7 flex items-center gap-3">
                <Badge variant="gold" className="!px-3 !py-1 !font-bold !bg-[#14121F]/90 !backdrop-blur-md">
                  {selectedPackage.type.toUpperCase()}
                </Badge>
                <Badge variant="success" dot className="!px-3 !py-1 !font-bold !bg-[#14121F]/90 !backdrop-blur-md">
                  {t(`Sisa Kuota: ${selectedPackage.quota - selectedPackage.quota_filled} Kursi`, `Seats Remaining: ${selectedPackage.quota - selectedPackage.quota_filled}`)}
                </Badge>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-[#D4A24E] uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#D4A24E]" /> {t('Ringkasan Paket Executive VIP', 'Executive VIP Package Summary')}
              </h4>
              <p className="text-sm sm:text-base text-zinc-200 leading-relaxed font-body">
                {selectedPackage.description}
              </p>
            </div>

            {/* Included Hospitality & Credentials — Executive Glass Dark Box */}
            <div className="p-5 rounded-2xl bg-[#1A1629] border border-[#D4A24E]/30 shadow-lg space-y-3.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#D4A24E] flex items-center gap-2 font-mono">
                <Star className="w-4 h-4 text-[#D4A24E] fill-[#D4A24E]" /> {t('Fasilitas & Hotel Bintang 5 Termasuk:', 'Included 5-Star Hospitality & Facilities:')}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm font-semibold text-zinc-200">
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5">
                  <Building2 className="w-4 h-4 text-[#D4A24E] shrink-0" /> 
                  <span className="truncate">Makkah: {selectedPackage.hotel_makkah}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5">
                  <Building2 className="w-4 h-4 text-emerald-400 shrink-0" /> 
                  <span className="truncate">Madinah: {selectedPackage.hotel_madinah}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5">
                  <Plane className="w-4 h-4 text-[#5B4FE8] shrink-0" /> 
                  <span className="truncate">Maskapai: {selectedPackage.airline}</span>
                </div>
                <div className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-[#A89FF5] shrink-0" /> 
                  <span>Kereta Cepat Haramain Express</span>
                </div>
              </div>
            </div>

            {/* Itinerary Timeline */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-[#5B4FE8] uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#5B4FE8]" /> {t('Rencana Perjalanan (Itinerary Harian)', 'Day-by-Day Sacred Itinerary')}
              </h4>
              <div className="space-y-5 max-h-64 overflow-y-auto pr-2 border-l-2 border-[#5B4FE8]/60 pl-5 ml-1">
                {selectedPackage.itinerary && selectedPackage.itinerary.map((it, idx) => (
                  <div key={idx} className="space-y-1.5 relative">
                    {/* Bullet marker */}
                    <div className="absolute -left-[27px] top-0.5 w-3 h-3 rounded-full bg-[#D4A24E] border-2 border-[#161324]" />
                    
                    <p className="text-sm font-bold text-white uppercase font-mono tracking-wide">
                      {t(`Hari ${it.day}: ${it.title}`, `Day ${it.day}: ${it.title}`)}
                    </p>
                    <ul className="list-disc pl-5 text-xs sm:text-sm text-zinc-300 space-y-1 font-body">
                      {it.activities.map((act: string, i: number) => (
                        <li key={i} className="leading-relaxed">{act}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Footer */}
            <div className="pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-6">
              <div>
                <span className="text-xs text-zinc-400 font-mono block uppercase">{t('Total Biaya Per Jamaah (All-in)', 'Total All-inclusive per Pilgrim')}</span>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-[#D4A24E] mt-0.5">{formatIDR(selectedPackage.price)}</p>
              </div>
              <div className="flex gap-3 w-full sm:w-auto">
                <Button variant="secondary" onClick={() => setIsModalOpen(false)} className="flex-1 sm:flex-initial !bg-white/10 !text-white hover:!bg-white/20">
                  {t('Tutup', 'Close')}
                </Button>
                <Button variant="gold" size="md" onClick={() => handleStartBooking(selectedPackage)} className="flex-1 sm:flex-initial shadow-[0_0_25px_rgba(212,162,78,0.3)]" icon={<ArrowRight className="w-5 h-5" />}>
                  {t('Ambil Slot & Pesan Sekarang', 'Reserve Slot & Book')}
                </Button>
              </div>
            </div>

          </div>
        </Modal>
      )}

    </div>
  )
}

export default LandingPage
