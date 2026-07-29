import React, { useState, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Search, 
  Filter, 
  Calendar, 
  Star, 
  Award, 
  Plane, 
  Sparkles, 
  ShieldCheck, 
  ChevronRight, 
  CheckCircle2,
  Building2,
  Lock
} from 'lucide-react'
import { Button, Card, Badge, Modal, useToast, EmptyState } from '../components/ui'
import { useLanguage } from '../lib/language'
import { useAuth } from '../providers/AuthProvider'

interface PackageItem {
  id: string
  title: string
  type: 'umrah' | 'haji'
  description: string
  price: number
  departureDate: string
  airline: string
  hotelMakkah: string
  hotelMadinah: string
  hotelRating: number
  quota: number
  quotaFilled: number
  highlights: string[]
  images: string[]
}

export const CatalogPage: React.FC = () => {
  const { t } = useLanguage()
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const toast = useToast()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'all' | 'umrah' | 'haji'>('all')
  const [sortBy, setSortBy] = useState<'price_asc' | 'price_desc' | 'date'>('date')

  const packages: PackageItem[] = [
    {
      id: 'VIP-8812-RAMADHAN',
      title: 'Umrah Executive Ramadhan 1447H (Raffles Makkah Palace • Saudia Direct)',
      type: 'umrah',
      description: 'Paket ibadah eksklusif 12 hari di bulan suci Ramadhan dengan pemandangan langsung ke pelataran Ka\'bah dari kamar hotel Anda.',
      price: 85000000,
      departureDate: '15 Oktober 2026',
      airline: 'Saudia Airlines Direct (SV815)',
      hotelMakkah: 'Raffles Makkah Palace (0m Ka\'bah)',
      hotelMadinah: 'The Oberoi Madinah (0m Nabawi)',
      hotelRating: 5,
      quota: 40,
      quotaFilled: 32,
      highlights: ['Direct Makkah View', 'Kereta Cepat Haramain VIP', 'Bimbingan Ustadz Ahli Sunnah', 'Lounge VIP Bandara Ektatama'],
      images: ['/kabah_hero_view_1785067658535.jpg', '/nabawi_mosque_view_1785067670331.jpg']
    },
    {
      id: 'REG-5501-WINTER',
      title: 'Umrah Reguler Eksklusif Musim Dingin (Fairmont Makkah • Garuda Direct)',
      type: 'umrah',
      description: 'Kombinasi sempurna kenyamanan bintang 5 dan efisiensi waktu 9 hari dengan cuaca sejuk bersahabat di Kota Suci.',
      price: 45000000,
      departureDate: '28 November 2026',
      airline: 'Garuda Indonesia Direct (GA980)',
      hotelMakkah: 'Fairmont Makkah Clock Royal Tower',
      hotelMadinah: 'Dar Al Taqwa Madinah',
      hotelRating: 5,
      quota: 45,
      quotaFilled: 18,
      highlights: ['Hotel Bintang 5 Pelataran', 'Bus Luxury Mercedes-Benz', 'Ziarah Thaif VIP', 'Asuransi Kesehatan Kover Penuh'],
      images: ['/nabawi_mosque_view_1785067670331.jpg', '/luxury_hotel_view_1785067736341.jpg']
    },
    {
      id: 'HAJJ-2027-VIP',
      title: 'Haji Khusus Furoda Eksekutif 1448H (Tenda Maktab 111 VIP Mina)',
      type: 'haji',
      description: 'Keberangkatan pasti tanpa antre dengan visa Mujamala resmi Kerajaan Arab Saudi serta layanan tenda VIP ber-AC sentral di Arafah & Mina.',
      price: 380000000,
      departureDate: '20 Mei 2027',
      airline: 'Saudia Airlines First / Business Direct',
      hotelMakkah: 'Raffles Makkah Palace (Royal Suite)',
      hotelMadinah: 'The Oberoi Madinah (Royal Suite)',
      hotelRating: 5,
      quota: 20,
      quotaFilled: 14,
      highlights: ['Visa Furoda Resmi Bergaransi', 'Maktab 111 VIP Mina', 'Dokter Pribadi & Paramedis 24 Jam', 'Manasik Eksklusif di HQ'],
      images: ['/luxury_hotel_view_1785067736341.jpg', '/kabah_hero_view_1785067658535.jpg']
    }
  ]

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const filteredPackages = useMemo(() => {
    return packages
      .filter((pkg) => {
        const matchesQuery = pkg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             pkg.hotelMakkah.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             pkg.description.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesType = selectedType === 'all' || pkg.type === selectedType
        return matchesQuery && matchesType
      })
      .sort((a, b) => {
        if (sortBy === 'price_asc') return a.price - b.price
        if (sortBy === 'price_desc') return b.price - a.price
        return 0
      })
  }, [packages, searchQuery, selectedType, sortBy])

  // Alur Ambil Slot & Pesan Sekarang sesuai pesanan
  const handleReserve = (packageId: string) => {
    const targetUrl = `/dashboard/jamaah/booking/${packageId}`
    if (!isAuthenticated) {
      toast.info(
        t('Autentikasi Diperlukan', 'Authentication Required'),
        t('Silakan masuk atau daftar terlebih dahulu untuk melanjutkan pendaftaran slot Anda.', 'Please login or create an account to proceed with seat reservation.')
      )
      navigate(`/login?redirect=${encodeURIComponent(targetUrl)}`)
    } else if (user?.role === 'jamaah') {
      navigate(targetUrl)
    } else {
      toast.warning(
        t('Akses Khusus Jamaah', 'Pilgrim Only Access'),
        t('Akun admin atau mitra agen tidak dapat melakukan booking pemesanan ibadah.', 'Admin or Agent accounts cannot book pilgrim packages.')
      )
    }
  }

  return (
    <div className="pb-28">
      {/* Catalog Top Header */}
      <div className="bg-[#14121F] border-b border-white/15 px-6 sm:px-10 py-16">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-3.5 py-1.5 rounded-full border border-[#D4A24E]/30">
            <Award className="w-4 h-4" /> KATALOG BERGARANSI 100% PASTI BERANGKAT • PPIU NO. U.448/2024
          </div>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white tracking-tight">
            {t('Katalog Paket Umrah & Haji Khusus', 'Executive Umrah & Hajj Package Catalog')}
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 max-w-3xl leading-relaxed">
            {t(
              'Pilih jadwal keberangkatan yang sesuai dengan rencana keluarga Anda. Seluruh paket menggunakan penerbangan langsung (Direct Flight) tanpa transit serta hotel Bintang 5 pelataran Masjidil Haram.',
              'Select a departure schedule that fits your family timeline. All itineraries feature non-stop direct flights and 5-Star accommodations on the Masjidil Haram courtyard.'
            )}
          </p>

          {/* Search & Filter Bar */}
          <div className="pt-4 grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-6 relative">
              <Search className="w-5 h-5 absolute left-4 top-3.5 text-zinc-400 pointer-events-none" />
              <input
                type="text"
                placeholder={t('Cari nama paket, hotel Makkah, maskapai...', 'Search package title, hotel, airline...')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 bg-[#1A1629] text-white text-sm rounded-2xl pl-12 pr-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none"
              />
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as any)}
                className="w-full h-12 bg-[#1A1629] text-white text-sm rounded-2xl px-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none cursor-pointer font-bold font-mono"
              >
                <option value="all">{t('Semua Jenis Paket (Umrah & Haji)', 'All Packages (Umrah & Hajj)')}</option>
                <option value="umrah">{t('Khusus Paket Umrah VIP', 'Umrah VIP Only')}</option>
                <option value="haji">{t('Khusus Haji Khusus Furoda', 'Hajj Furoda VIP Only')}</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full h-12 bg-[#1A1629] text-white text-sm rounded-2xl px-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none cursor-pointer font-bold font-mono"
              >
                <option value="date">{t('Urutkan: Tanggal Keberangkatan', 'Sort: Departure Date')}</option>
                <option value="price_asc">{t('Urutkan: Harga Terendah', 'Sort: Lowest Price')}</option>
                <option value="price_desc">{t('Urutkan: Harga Tertinggi', 'Sort: Highest Price')}</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Package Roster List */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-12">
        {filteredPackages.length === 0 ? (
          <EmptyState
            title={t('Tidak Ada Paket Sesuai Pencarian Anda', 'No Packages Found Matching Query')}
            description={t('Silakan ubah kata kunci pencarian atau reset filter kategori untuk melihat jadwal keberangkatan resmi.', 'Please adjust your search keywords or clear filters to view official departure schedules.')}
            actionLabel={t('Reset Filter Katalog', 'Reset Catalog Filter')}
            onAction={() => { setSearchQuery(''); setSelectedType('all'); }}
          />
        ) : (
          <div className="space-y-10">
            {filteredPackages.map((pkg) => {
              const progressPct = Math.round((pkg.quotaFilled / pkg.quota) * 100)
              const seatsLeft = pkg.quota - pkg.quotaFilled

              return (
                <div
                  key={pkg.id}
                  className="p-6 sm:p-8 rounded-3xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all duration-300 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  {/* Left: Thumbnail & Badges */}
                  <div className="lg:col-span-5 space-y-4">
                    <div className="relative h-64 rounded-2xl overflow-hidden border border-white/10 group">
                      <img
                        src={pkg.images[0]}
                        alt={pkg.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0B14] via-transparent to-transparent opacity-80" />
                      
                      <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                        <Badge variant="gold" className="!text-xs !font-bold">
                          {pkg.type === 'umrah' ? '🕋 UMRAH EXECUTIVE' : '🕌 HAJI KHUSUS FURODA'}
                        </Badge>
                        <Badge variant="success" dot className="!text-xs !font-bold">
                          PASTI BERANGKAT
                        </Badge>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white">
                        <span className="flex items-center gap-1 font-mono font-bold bg-black/60 px-3 py-1.5 rounded-xl border border-white/20">
                          <Plane className="w-3.5 h-3.5 text-[#D4A24E]" /> {pkg.airline}
                        </span>
                        <span className="font-mono bg-[#D4A24E] text-black font-bold px-2.5 py-1 rounded-xl">
                          5★ LUXURY
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-[#1A1629] border border-white/10">
                        <span className="text-zinc-500 font-mono block">MAKKAH HOTEL</span>
                        <p className="text-white font-bold truncate mt-0.5">{pkg.hotelMakkah}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-[#1A1629] border border-white/10">
                        <span className="text-zinc-500 font-mono block">MADINAH HOTEL</span>
                        <p className="text-white font-bold truncate mt-0.5">{pkg.hotelMadinah}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Details, Highlights & Booking CTA */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-2">
                      <div className="flex items-center gap-3 text-xs font-mono text-[#D4A24E]">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> Keberangkatan: <b>{pkg.departureDate}</b>
                        </span>
                        <span>•</span>
                        <span className="text-emerald-400 font-bold">✓ Sisa {seatsLeft} Kursi VIP</span>
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white leading-tight">
                        {pkg.title}
                      </h3>
                      <p className="text-sm text-zinc-300 leading-relaxed">
                        {pkg.description}
                      </p>
                    </div>

                    {/* Facility Tags */}
                    <div className="flex flex-wrap gap-2">
                      {pkg.highlights.map((feat, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-xs text-zinc-300 font-medium flex items-center gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A24E]" /> {feat}
                        </span>
                      ))}
                    </div>

                    {/* Quota Bar */}
                    <div className="p-4 rounded-2xl bg-[#1A1629] border border-white/10 space-y-2">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-zinc-400">KUOTA BERANGKAT: {pkg.quotaFilled} / {pkg.quota} JAMAAH</span>
                        <span className="text-[#D4A24E] font-bold">{progressPct}% TERISI</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#5B4FE8] to-[#D4A24E] rounded-full"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Price & Action */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-white/10">
                      <div>
                        <span className="text-xs text-zinc-400 font-mono block">ALL-IN EXECUTIVE PRICE</span>
                        <p className="text-3xl sm:text-4xl font-heading font-bold text-[#D4A24E]">
                          {formatIDR(pkg.price)}
                        </p>
                        <span className="text-[11px] text-zinc-500 font-mono">Termasuk visa, tiket pesawat, hotel 5★, & manasik</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <Button
                          variant="gold"
                          size="lg"
                          onClick={() => handleReserve(pkg.id)}
                          className="!font-bold shadow-[0_0_30px_rgba(212,162,78,0.3)]"
                        >
                          {isAuthenticated ? '🕋 Ambil Slot & Pesan Sekarang' : '🔒 Login untuk Ambil Slot'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default CatalogPage
