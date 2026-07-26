import React, { useState, useEffect } from 'react'
import { 
  Layers, 
  CheckCircle2, 
  Clock, 
  UploadCloud, 
  FileText, 
  UserCheck, 
  PiggyBank, 
  PlusCircle, 
  Award, 
  ShieldCheck, 
  ExternalLink,
  PhoneCall,
  Calendar,
  Building2,
  Plane,
  FlaskConical,
  RefreshCw,
  Sparkles
} from 'lucide-react'
import { Button, Card, Badge, Modal, Input, useToast, Skeleton, EmptyState } from '../components/ui'
import { useLanguage } from '../lib/language'
import { InvoiceModal } from '../components/dashboard/InvoiceModal'

interface TrackerStage {
  id: number
  title: string
  status: 'completed' | 'in_progress' | 'pending'
  date: string
  notes: string
}

export const JamaahDashboard: React.FC = () => {
  const { t, language } = useLanguage()
  const toast = useToast()

  // Tab State
  const [activeTab, setActiveTab] = useState<'tracker' | 'tabungan' | 'roommate' | 'dokumen'>('tracker')
  
  // Milestone 9 QA State: Empty State Simulator Toggle
  const [isQaEmptyMode, setIsQaEmptyMode] = useState<boolean>(false)
  
  const [isInvoiceOpen, setIsInvoiceOpen] = useState<boolean>(false)
  const [isDepositModalOpen, setIsDepositModalOpen] = useState<boolean>(false)
  const [depositAmount, setDepositAmount] = useState<string>('5000000')
  const [currentSavings, setCurrentSavings] = useState<number>(35000000)
  const [targetSavings] = useState<number>(85000000)
  const [selectedDocType, setSelectedDocType] = useState<string>('paspor')

  // Sample Road to Haramain Live Stages
  const stages: TrackerStage[] = [
    { id: 1, title: '1. Pembayaran & Verifikasi Dokumen Awal', status: 'completed', date: '26 Juli 2026', notes: 'Pembayaran Lunas via Midtrans Virtual Account BCA Syariah. Paspor terverifikasi.' },
    { id: 2, title: '2. Suntik Vaksin Meningitis & Buku Hijau', status: 'completed', date: '02 Agustus 2026', notes: 'Sertifikas ter-upload di platform Kemenkes SATUSEHAT. Bersih tanpa kendala.' },
    { id: 3, title: '3. Penerbitan e-Visa Arab Saudi & Tasreh Raudhah', status: 'in_progress', date: 'Estimasi 15 September 2026', notes: 'Sedang diproses oleh Kantor Konsuler Arab Saudi & sistem Nusuk HQ.' },
    { id: 4, title: '4. Bimbingan Manasik Umrah Eksekutif HQ', status: 'pending', date: 'Dijadwalkan 28 September 2026', notes: 'Pertemuan tatap muka di Ballrom Ajak Abi Headquarters Jakarta Raya + Kitab Panduan.' },
    { id: 5, title: '5. Distribusi Koper Fiber & Perlengkapan Batik', status: 'pending', date: 'H-14 Sebelum Keberangkatan', notes: 'Akan dikirim menggunakan asuransi kurir eksklusif ke alamat kediaman.' },
    { id: 6, title: '6. Keberangkatan via Soekarno-Hatta (Lounge VIP Ektatama)', status: 'pending', date: '15 Oktober 2026 (09:00 WIB)', notes: 'Siap menunaikan ibadah umrah yang makbul dan mabrur dengan tenangnya sunnah.' }
  ]

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleSimulateDeposit = (e: React.FormEvent) => {
    e.preventDefault()
    const amt = Number(depositAmount.replace(/\D/g, '')) || 5000000
    setCurrentSavings(prev => prev + amt)
    setIsDepositModalOpen(false)
    toast.success(
      t('Setoran Tabungan Berhasil Ditambahkan!', 'Savings Deposit Successfully Recorded!'),
      t(`Saldo baru Anda adalah ${formatIDR(currentSavings + amt)}.`, `New collective vault balance is ${formatIDR(currentSavings + amt)}.`)
    )
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      toast.info(t('Mengupload dokumen ke Supabase Storage...', 'Uploading file to Supabase Storage...'))
      setTimeout(() => {
        toast.success(t(`Dokumen ${selectedDocType.toUpperCase()} berhasil diunggah!`, `${selectedDocType.toUpperCase()} uploaded successfully!`), t('Menunggu verifikasi tim admin HQ.', 'Pending admin team review.'))
      }, 1500)
    }
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body pb-28 selection:bg-[#5B4FE8] selection:text-white">
      
      {/* Background Lighting */}
      <div className="fixed top-1/4 left-10 w-[500px] h-[500px] bg-[#5B4FE8]/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-10 right-10 w-[450px] h-[450px] bg-[#D4A24E]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Top Banner Executive Welcome */}
      <div className="bg-[#14121F] border-b border-white/15 px-6 sm:px-10 py-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex flex-wrap items-center gap-2 text-xs font-mono text-[#D4A24E]">
              <span>👑 PORTAL EXECUTIVE JAMAAH</span>
              <span>•</span>
              <span className="text-emerald-400 font-bold">✓ STATUS BOOKING: PAID & VERIFIED</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
              {t('Selamat Datang, H. Ahmad Zubair', 'Welcome, H. Ahmad Zubair')}
            </h1>
            <p className="text-sm text-zinc-300">
              {t('Paket Aktif: Umrah Executive Ramadhan 1447H (Raffles Makkah Palace • Saudia Direct)', 'Active Plan: Executive Ramadan Umrah 1447H (Raffles Makkah • Saudia Direct)')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Milestone 9 QA Toggle */}
            <button
              onClick={() => {
                setIsQaEmptyMode(!isQaEmptyMode)
                toast.info(
                  !isQaEmptyMode ? '🧪 Mode Uji Coba: Menampilkan Desain Data Nihil (Empty State)' : '✓ Mode Normal: Menampilkan Data Transaksi Live',
                  !isQaEmptyMode ? 'Mengujicoba UI saat jamaah belum memesan paket (Milestone 9 QA).' : 'Melanjutkan panduan keberangkatan H. Ahmad Zubair.'
                )
              }}
              className={`px-3.5 py-2.5 rounded-xl border font-mono font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                isQaEmptyMode ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'bg-white/5 text-zinc-400 border-white/15 hover:text-white hover:bg-white/10'
              }`}
              title="Toggle Empty State Testing (Milestone 9 QA)"
            >
              <FlaskConical className="w-4 h-4 text-amber-400" />
              <span>{isQaEmptyMode ? '🧪 QA: DATA NIHIL (ON)' : '🧪 QA: TOGGLE EMPTY STATE'}</span>
            </button>

            <Button 
              variant="gold" 
              size="md" 
              onClick={() => setIsInvoiceOpen(true)}
              disabled={isQaEmptyMode}
              icon={<FileText className="w-4 h-4" />}
            >
              {t('E-Receipt PDF', 'View E-Receipt')}
            </Button>

            <a href="https://wa.me/6282221863509?text=Halo%20Ustadz,%20saya%20Jamaah%20VIP%20ingin%20berkonsultasi" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" size="md" className="!bg-white/10 !text-white !border-white/20" icon={<PhoneCall className="w-4 h-4 text-[#D4A24E]" />}>
                {t('Chat Ustadz 24/7', '24/7 Advisory Chat')}
              </Button>
            </a>
          </div>
        </div>
      </div>

      {/* Main Dashboard Interactive Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-8 space-y-8">
        
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 text-sm font-bold font-heading">
          <button
            onClick={() => setActiveTab('tracker')}
            className={`px-6 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'tracker' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Layers className="w-4 h-4 text-[#D4A24E]" />
            <span>{t('Road to Haramain Tracker', 'Road to Haramain Tracker')}</span>
            <Badge variant="gold" size="sm" className="!text-[10px] !py-0 !px-1.5">Live</Badge>
          </button>

          <button
            onClick={() => setActiveTab('tabungan')}
            className={`px-6 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'tabungan' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <PiggyBank className="w-4 h-4 text-emerald-400" />
            <span>{t('Tabungan & Patungan Keluarga', 'Collective Savings Vault')}</span>
          </button>

          <button
            onClick={() => setActiveTab('roommate')}
            className={`px-6 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'roommate' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <UserCheck className="w-4 h-4 text-[#A89FF5]" />
            <span>{t('Roommate Matcher (Kamar 5★)', 'Roommate Matcher')}</span>
          </button>

          <button
            onClick={() => setActiveTab('dokumen')}
            className={`px-6 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'dokumen' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <UploadCloud className="w-4 h-4 text-amber-400" />
            <span>{t('Upload Dokumen Paspor / KTP', 'Document Upload Center')}</span>
          </button>
        </div>

        {/* ─── TAB 1: ROAD TO HARAMAIN TRACKER ─── */}
        {activeTab === 'tracker' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Belum Ada Paket Keberangkatan Aktif", "No Active Pilgrimage Plan Recorded")}
                description={t(
                  "Anda belum mendaftar di paket Umrah maupun Haji Khusus. Silakan kunjungi katalog jadwal resmi kami untuk mengaktifkan Road to Haramain Live Tracker.",
                  "You have not reserved a seat in our upcoming Umrah or Hajj departures. Explore our official catalog to begin tracking your sacred timeline."
                )}
                actionLabel={t("Eksplorasi Katalog Paket Umrah & Haji", "Explore Umrah & Hajj Package Catalog")}
                onAction={() => window.location.href = '/'}
                icon={<Sparkles className="w-12 h-12 text-[#D4A24E] animate-pulse" />}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-8 p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
                <div className="space-y-1 border-b border-white/10 pb-5">
                  <span className="text-xs font-bold font-mono uppercase tracking-wider text-[#D4A24E]">{t('Live Realtime Status • Booking ID #ABI-VIP-8812', 'Live Realtime Status • ID #ABI-VIP-8812')}</span>
                  <h2 className="text-2xl font-heading font-bold text-white">{t('Road to Haramain — Timeline Perjalanan Suci', 'Road to Haramain — Sacred Pilgrimage Timeline')}</h2>
                  <p className="text-sm text-zinc-400">{t('Pantau pergerakan visa, tiket kereta Haramain Express, hingga nomor kamar hotel Anda di Makkah & Madinah.', 'Monitor visa processing, Haramain Express rail tickets, down to your room assignments.')}</p>
                </div>

                <div className="space-y-6 relative before:absolute before:left-[21px] before:top-6 before:bottom-6 before:w-0.5 before:bg-white/15">
                  {stages.map((st) => (
                    <div key={st.id} className="relative flex items-start gap-6 group">
                      <div className={`w-11 h-11 rounded-2xl shrink-0 flex items-center justify-center font-bold text-sm z-10 shadow-lg transition-all ${
                        st.status === 'completed' 
                          ? 'bg-emerald-500 text-white shadow-emerald-500/30' 
                          : st.status === 'in_progress' 
                          ? 'bg-[#D4A24E] text-white animate-pulse shadow-[#D4A24E]/40' 
                          : 'bg-[#1D192B] text-zinc-500 border border-white/15'
                      }`}>
                        {st.status === 'completed' ? '✓' : st.id}
                      </div>

                      <div className={`flex-1 p-6 rounded-2xl border transition-all ${
                        st.status === 'in_progress' 
                          ? 'bg-[#1C182B] border-[#D4A24E]/50 shadow-[0_0_30px_rgba(212,162,78,0.15)]' 
                          : st.status === 'completed'
                          ? 'bg-[#171426] border-emerald-500/30' 
                          : 'bg-[#171426]/60 border-white/10 opacity-70'
                      }`}>
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3 mb-3">
                          <h4 className="text-base sm:text-lg font-bold text-white font-heading">{st.title}</h4>
                          <Badge 
                            variant={st.status === 'completed' ? 'success' : st.status === 'in_progress' ? 'gold' : 'neutral'}
                            className="!text-xs !px-2.5 !py-0.5 w-fit"
                          >
                            {st.status === 'completed' ? '✓ SELESAI' : st.status === 'in_progress' ? '⏳ SEDANG DIPROSES' : '🔒 MENUNGGU JADWAL'}
                          </Badge>
                        </div>
                        <p className="text-xs font-mono text-[#D4A24E] mb-2">{st.date}</p>
                        <p className="text-sm text-zinc-300 leading-relaxed font-body">{st.notes}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="p-7 rounded-3xl bg-[#1A1629] border border-[#D4A24E]/40 shadow-xl space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3">
                    <span className="text-xs font-bold text-[#D4A24E] uppercase font-mono">{t('E-Ticket Kereta Cepat', 'Haramain Train Rail Pass')}</span>
                    <Badge variant="gold">VIP Business Class</Badge>
                  </div>

                  <div className="text-center py-4 bg-[#14121F] rounded-2xl border border-white/10 space-y-3">
                    <p className="text-xs text-zinc-400 font-mono">HARAMAIN EXPRESS • MADINAH TO MAKKAH</p>
                    <p className="text-3xl font-heading font-bold text-white tracking-widest">300 KM/JAM</p>
                    <div className="p-2 bg-white rounded-xl inline-block">
                      <div className="w-32 h-32 bg-zinc-900 flex items-center justify-center text-white text-xs font-mono">
                        [ QR CODE LIVE ]
                      </div>
                    </div>
                    <p className="text-xs text-emerald-400 font-semibold">Seat: Gerbong 2 / Kursi 14A & 14B</p>
                  </div>
                  
                  <Button variant="secondary" fullWidth size="sm" className="!bg-white/10 !text-white" onClick={() => toast.info('E-Ticket Haramain Express terunduh di HP Anda.')}>
                    📥 {t('Unduh Pass Haramain Express', 'Download Haramain Express Pass')}
                  </Button>
                </div>
              </div>

            </div>
          )
        )}

        {/* ─── TAB 2: TABUNGAN & PATUNGAN KELUARGA ─── */}
        {activeTab === 'tabungan' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Vault Tabungan Umrah Masih Nihil (Rp 0)", "Savings Vault Balance is Empty (Rp 0)")}
                description={t(
                  "Anda belum mengaktifkan tabungan maupun patungan keberangkatan bersama keluarga. Mulai menabung dengan akad Wadiah tanpa bunga atau potongan biaya administrasi.",
                  "You have not initiated collective family savings for your Hajj or Umrah journey. Open a zero-interest Sharia vault today."
                )}
                actionLabel={t("+ Buka Setoran Awal Vault Syariah", "+ Open Initial Sharia Vault Deposit")}
                onAction={() => { setIsQaEmptyMode(false); setIsDepositModalOpen(true); }}
                icon={<PiggyBank className="w-12 h-12 text-emerald-400 animate-bounce" />}
              />
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="text-xs font-bold text-[#D4A24E] font-mono uppercase">{t('Tabungan & Patungan Syariah Tanpa Bunga', 'Zero-Interest Sharia Collective Vault')}</span>
                  <h2 className="text-3xl font-heading font-bold text-white">{t('Tabungan Umrah Keluarga H. Zubair', 'H. Zubair Family Umrah Vault')}</h2>
                </div>
                <Button 
                  variant="gold" 
                  size="lg" 
                  onClick={() => setIsDepositModalOpen(true)} 
                  icon={<PlusCircle className="w-5 h-5" />}
                >
                  {t('Tambah Setoran / Patungan', 'Add Deposit / Collective Pay')}
                </Button>
              </div>

              <div className="p-7 rounded-3xl bg-[#1A1629] border border-[#D4A24E]/30 space-y-4 shadow-xl">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs text-zinc-400 font-mono block uppercase">{t('Saldo Terkumpul Saat Ini', 'Current Accumulated Vault')}</span>
                    <p className="text-3xl sm:text-4xl font-heading font-bold text-[#D4A24E] mt-1">{formatIDR(currentSavings)}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-zinc-400 font-mono block uppercase">{t('Target Biaya 2 Jamaah VIP', 'Target for 2 VIP Pilgrims')}</span>
                    <p className="text-2xl font-bold text-white mt-1">{formatIDR(targetSavings)}</p>
                  </div>
                </div>

                <div className="w-full h-5 rounded-full bg-[#14121F] overflow-hidden border border-white/10 p-1">
                  <div 
                    className="h-full rounded-full bg-gradient-to-r from-[#5B4FE8] via-[#D4A24E] to-emerald-400 transition-all duration-700 shadow-[0_0_20px_rgba(212,162,78,0.6)]" 
                    style={{ width: `${Math.min(100, (currentSavings / targetSavings) * 100)}%` }}
                  />
                </div>

                <div className="flex justify-between items-center text-xs text-zinc-300 font-semibold pt-1">
                  <span>⚡ {Math.round((currentSavings / targetSavings) * 100)}% {t('Target Tercapai', 'Target Reached')}</span>
                  <span>{t(`Sisa kebutuhan: ${formatIDR(Math.max(0, targetSavings - currentSavings))}`, `Remaining needed: ${formatIDR(Math.max(0, targetSavings - currentSavings))}`)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-base font-bold text-white font-heading">{t('Riwayat Patungan & Setoran Terverifikasi', 'Verified Deposit History')}</h3>
                <div className="space-y-3">
                  <div className="p-4 rounded-2xl bg-[#171426] border border-white/10 flex justify-between items-center text-sm">
                    <div>
                      <p className="font-bold text-white">Setoran Rutin Bulanan — Ibu Hj. Fatimah</p>
                      <p className="text-xs text-zinc-400 font-mono">24 Juli 2026 • VA Mandiri Syariah</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-400">+ Rp 10.000.000</span>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#171426] border border-white/10 flex justify-between items-center text-sm">
                    <div>
                      <p className="font-bold text-white">Setoran Awal Pembuka Vault — H. Ahmad Zubair</p>
                      <p className="text-xs text-zinc-400 font-mono">10 Juni 2026 • VA BCA Syariah</p>
                    </div>
                    <span className="font-mono font-bold text-emerald-400">+ Rp 25.000.000</span>
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        {/* ─── TAB 3: ROOMMATE MATCHER ─── */}
        {activeTab === 'roommate' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Belum Ada Calon Roommate Yang Terunggah", "No Roommate Profiles Matching Query")}
                description={t(
                  "Sistem algoritma pencocokan teman sekamar untuk kamar hotel Bintang 5 sedang mengumpulkan profil usia dan preferensi jamaah rombongan Anda.",
                  "Our 5-Star hotel room-matching algorithm is currently assembling sleep and worship preference profiles for your group."
                )}
                actionLabel={t("Atur Preferensi Tidur & Kebiasaan Saya", "Set My Sleep & Worship Preferences")}
                onAction={() => toast.info('Membuka form preferensi tidur (Jam tidur, AC, dan hobi baca kitab).')}
                icon={<UserCheck className="w-12 h-12 text-[#A89FF5]" />}
              />
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
              <div className="border-b border-white/10 pb-6 space-y-2">
                <span className="text-xs font-bold text-[#D4A24E] font-mono uppercase">{t('Algoritma Pencocokan Kamar Hotel Bintang 5', '5-Star Hotel Roommate Matching Algorithm')}</span>
                <h2 className="text-3xl font-heading font-bold text-white">{t('Roommate Matcher & Preferensi Tidur', 'Roommate Matcher & Sleep Preferences')}</h2>
                <p className="text-sm text-zinc-400">{t('Kami mencocokkan teman sekamar Anda di Raffles Makkah Palace berdasarkan rentang usia dan kebiasaan beribadah agar istirahat tetap tenang.', 'We pair roommates at Raffles Makkah Palace based on age compatibility and worship routines for serene rest.')}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="p-7 rounded-3xl bg-[#1A1629] border border-[#5B4FE8]/50 space-y-5 relative overflow-hidden shadow-xl">
                  <Badge variant="primary" className="!bg-[#5B4FE8] !text-white !font-bold">✓ 98% MATCH COMPATIBLE</Badge>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-indigo-500/20 border-2 border-[#5B4FE8] flex items-center justify-center font-bold text-lg text-indigo-300">
                      HZ
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-bold text-white">H. Zulkifli Rasyid (44 Thn)</h4>
                      <p className="text-xs text-zinc-400">Pengusaha • Jakarta Selatan</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs text-zinc-300">
                    <p>🟢 <b>Preferensi Tidur:</b> Tidur di bawah jam 22:00 WIB</p>
                    <p>🟢 <b>Kebiasaan:</b> 100% Tidak Merokok, Rajin I'tikaf Shubuh</p>
                    <p>🟢 <b>Bahasa:</b> Indonesia, Inggris</p>
                  </div>
                  <Button variant="gold" fullWidth size="md" onClick={() => toast.success('Permintaan teman sekamar terkirim ke H. Zulkifli Rasyid!')}>
                    🤝 {t('Ajukan Jadi Teman Sekamar (Roommate)', 'Request as Roommate')}
                  </Button>
                </div>

                <div className="p-7 rounded-3xl bg-[#171426] border border-white/15 space-y-5 shadow-xl">
                  <Badge variant="gold">✓ 94% MATCH COMPATIBLE</Badge>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-amber-500/20 border-2 border-[#D4A24E] flex items-center justify-center font-bold text-lg text-amber-300">
                      MF
                    </div>
                    <div>
                      <h4 className="text-xl font-heading font-bold text-white">dr. Muhammad Farhan (40 Thn)</h4>
                      <p className="text-xs text-zinc-400">Dokter Spesialis • Bandung</p>
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2 text-xs text-zinc-300">
                    <p>🟢 <b>Preferensi Tidur:</b> Tidur tenang tanpa AC terlalu dingin</p>
                    <p>🟢 <b>Kebiasaan:</b> Tidak Merokok, Menyukai kajian setelah Maghrib</p>
                    <p>🟢 <b>Bahasa:</b> Indonesia, Sunda</p>
                  </div>
                  <Button variant="secondary" fullWidth size="md" className="!bg-white/10 !text-white" onClick={() => toast.success('Permintaan teman sekamar terkirim!')}>
                    🤝 {t('Ajukan Jadi Teman Sekamar (Roommate)', 'Request as Roommate')}
                  </Button>
                </div>
              </div>
            </div>
          )
        )}

        {/* ─── TAB 4: UPLOAD DOKUMEN ─── */}
        {activeTab === 'dokumen' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Belum Ada Berkas Paspor Yang Diunggah", "No Travel Documents Uploaded Yet")}
                description={t(
                  "Anda belum melampirkan foto Paspor asli, scan KTP, atau buku vaksin Meningitis. Dokumen diperlukan selesainya H-30 sebelum jadwal penerbangan Saudia Airlines.",
                  "Please attach high-resolution JPG or PDF scans of your passport and Meningitis card for embassy visa issuance."
                )}
                actionLabel={t("Buka Pusat Upload Berkas Keberangkatan", "Open Document Upload Center")}
                onAction={() => setIsQaEmptyMode(false)}
                icon={<UploadCloud className="w-12 h-12 text-amber-400 animate-pulse" />}
              />
            </div>
          ) : (
            <div className="p-8 sm:p-10 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
              <div className="border-b border-white/10 pb-6 space-y-2">
                <span className="text-xs font-bold text-[#D4A24E] font-mono uppercase">{t('Pusat Verifikasi Dokumen Kemenag & Kedutaan Saudi', 'Ministry & Saudi Embassy Document Verification Center')}</span>
                <h2 className="text-3xl font-heading font-bold text-white">{t('Upload Paspor, KTP, & Vaksin Meningitis', 'Upload Passport, KTP & Meningitis Card')}</h2>
                <p className="text-sm text-zinc-400">{t('File foto JPG/PNG atau PDF (Maks 5 MB) akan dienkripsi dan diunggah langsung ke kontainer aman Supabase Storage.', 'JPG/PNG or PDF files (Max 5MB) are directly encrypted into Supabase Cloud Storage containers.')}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {(['paspor', 'ktp', 'vaksin_meningitis'] as const).map((type) => (
                  <div key={type} className="p-6 rounded-3xl bg-[#171426] border border-white/15 space-y-4 flex flex-col justify-between shadow-xl">
                    <div>
                      <Badge variant={type === 'paspor' ? 'success' : 'gold'} className="!text-xs">
                        {type === 'paspor' ? '✓ TERVERIFIKASI' : '⏳ MENUNGGU FILE'}
                      </Badge>
                      <h4 className="text-lg font-heading font-bold text-white uppercase mt-3">
                        {type.replace('_', ' ')}
                      </h4>
                      <p className="text-xs text-zinc-400 mt-1">
                        {type === 'paspor' 
                          ? 'Paspor masa berlaku minimal 7 bulan sebelum Mei 2026.' 
                          : type === 'ktp' 
                          ? 'Scan KTP asli jernih & terbaca dengan NIK 16 digit.' 
                          : 'Sertifikas vaksin berbarcode dari faskes / SATUSEHAT.'}
                      </p>
                    </div>

                    <div className="relative pt-4 border-t border-white/10">
                      <input 
                        type="file" 
                        id={`upload-${type}`}
                        onChange={(e) => { setSelectedDocType(type); handleFileUpload(e); }}
                        className="hidden" 
                        accept="image/*,.pdf"
                      />
                      <label htmlFor={`upload-${type}`}>
                        <Button variant="secondary" fullWidth size="sm" className="!bg-white/10 !text-white cursor-pointer hover:!bg-white/20" icon={<UploadCloud className="w-4 h-4" />}>
                          {t(`Pilih File ${type.toUpperCase()}`, `Choose ${type.toUpperCase()}`)}
                        </Button>
                      </label>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

      </div>

      {/* ─── INVOICE PDF MODAL ─── */}
      <InvoiceModal 
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        bookingRef="VIP-8812-RAMADHAN"
        packageTitle="Umrah Executive Ramadhan 1447H (Raffles Makkah Palace)"
        passengers={[
          { fullName: 'H. Ahmad Zubair bin Hasan', nik: '3174092819200001', passportNo: 'X1029485' },
          { fullName: 'Hj. Fatimah Zahra binti Rasyid', nik: '3174092819200002', passportNo: 'X1029486' }
        ]}
        totalAmount={85000000}
        status="paid"
      />

      {/* ─── SIMULATED DEPOSIT MODAL ─── */}
      <Modal
        isOpen={isDepositModalOpen}
        onClose={() => setIsDepositModalOpen(false)}
        title={t("Tambah Setoran / Patungan Syariah", "Add Collective Sharia Deposit")}
        subtitle="Nomor Vault: #VAULT-ZUBAIR-001"
        maxWidth="sm"
      >
        <form onSubmit={handleSimulateDeposit} className="space-y-5 font-body text-white">
          <Input 
            label={t("Nominal Setoran / Patungan (IDR)", "Deposit Amount (IDR)")}
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value)}
            placeholder="5000000"
            required
          />
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300">
            ✓ Semua setoran dicatat 100% transparan tanpa potongan bunga atau administrasi di akun vault keluarga Anda.
          </div>
          <Button type="submit" variant="gold" size="lg" fullWidth>
            {t("Konfirmasi Tambah Saldo Vault", "Confirm Deposit Addition")}
          </Button>
        </form>
      </Modal>

    </div>
  )
}

export default JamaahDashboard
