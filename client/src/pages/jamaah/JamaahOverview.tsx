import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Briefcase, 
  CheckCircle2, 
  FileText, 
  PiggyBank, 
  HeartHandshake, 
  UserCheck, 
  Plane, 
  MapPin, 
  QrCode, 
  Download, 
  FlaskConical, 
  Award, 
  ArrowRight,
  ShieldCheck,
  CreditCard
} from 'lucide-react'
import { Button, Card, Badge, Modal, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'
import { useAuth } from '../../providers/AuthProvider'

interface Milestone {
  step: number
  title: string
  subtitle: string
  status: 'completed' | 'current' | 'pending'
  date?: string
}

export const JamaahOverview: React.FC = () => {
  const { t } = useLanguage()
  const { user } = useAuth()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [isInvoiceOpen, setIsInvoiceOpen] = useState(false)

  const milestones: Milestone[] = [
    { step: 1, title: 'Pembayaran Diterima', subtitle: 'Down Payment (DP) / Lunas terverifikasi oleh Finance HQ', status: 'completed', date: '10 Juli 2026' },
    { step: 2, title: 'Verifikasi Dokumen', subtitle: 'Paspor, KTP, dan Surat Mahram diperiksa oleh Tim Imigrasi', status: 'completed', date: '12 Juli 2026' },
    { step: 3, title: 'Penerbitan Visa & Tasreh', subtitle: 'Visa Umrah resmi Kerajaan Arab Saudi & Tasreh Raudhah nusuk', status: 'completed', date: '20 Juli 2026' },
    { step: 4, title: 'Pengiriman Koper & Perlengkapan', subtitle: 'Koper fiber VIP, kain ihram/batik dikirim ke rumah jamaah', status: 'current', date: '28 Juli 2026 (Proses Kurir)' },
    { step: 5, title: 'Manasik Akbar & Orientasi', subtitle: 'Bimbingan tatap muka bersama Ustadz Ahli Sunnah di Hotel Raffles', status: 'pending', date: '10 Agustus 2026' },
    { step: 6, title: 'Keberangkatan Bandara (Direct Flight)', subtitle: 'Penerbangan Saudia Airlines SV815 langsung menuju Madinah/Jeddah', status: 'pending', date: '15 Oktober 2026' },
    { step: 7, title: 'Ibadah di Tanah Suci & Kepulangan', subtitle: 'Pelaksanaan umrah mabrur dengan fasilitas hotel Bintang 5 pelataran', status: 'pending', date: '15 - 27 Oktober 2026' }
  ]

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  return (
    <div className="space-y-8">
      {/* Top Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#161324] via-[#1A162B] to-[#201B34] border border-white/15 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-3.5 py-1 rounded-full border border-[#D4A24E]/30">
            <Award className="w-4 h-4" /> PAKET TERDAFTAR: UMRAH EXECUTIVE RAMADHAN 1447H
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
            {t('Ahlan wa Sahlan', 'Welcome')}, <span className="text-[#D4A24E]">{user?.full_name || 'H. Ahmad Zubair'}</span>
          </h1>
          <p className="text-sm text-zinc-300 max-w-xl leading-relaxed">
            {t(
              'Perjalanan ibadah suci Anda dikelola langsung oleh tim profesional Ajak Abi Travel dengan standar akomodasi Bintang 5 pelataran Ka\'bah.',
              'Your sacred journey is managed directly by Ajak Abi Travel professionals with 5-Star accommodations on the Ka\'bah courtyard.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              setIsQaEmptyMode(!isQaEmptyMode)
              toast.info(!isQaEmptyMode ? '🧪 QA: Menampilkan status Data Nihil' : '✓ QA: Menempa kembali data operasional aktif')
            }}
            className={`px-3.5 py-2.5 rounded-xl border font-mono font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
              isQaEmptyMode ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-white/5 text-zinc-400 border-white/15 hover:text-white hover:bg-white/10'
            }`}
          >
            <FlaskConical className="w-4 h-4 text-amber-400" />
            <span>{isQaEmptyMode ? '🧪 QA: DATA NIHIL (ON)' : '🧪 QA: TOGGLE EMPTY STATE'}</span>
          </button>

          <Button 
            variant="gold" 
            size="md" 
            onClick={() => setIsInvoiceOpen(true)}
            icon={<FileText className="w-4 h-4" />}
          >
            {t('E-Receipt / Invoice', 'E-Receipt / Invoice')}
          </Button>
        </div>
      </div>

      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Belum Ada Jadwal Keberangkatan Terdaftar", "No Departure Packages Booked")}
            description={t(
              "Anda belum melakukan pemesanan slot atau pembayaran untuk paket umrah maupun haji khusus. Pilih jadwal keberangkatan impian Anda di katalog resmi kami.",
              "You have not reserved a seat or completed check-out for any travel package. Browse our departure catalog to begin your journey."
            )}
            actionLabel={t("Lihat Katalog Paket Keberangkatan →", "Browse Departure Catalog →")}
            onAction={() => window.location.href = '/paket'}
            icon={<Briefcase className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <>
          {/* Quick Nav Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link to="/dashboard/jamaah/dokumen" className="p-5 rounded-2xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all shadow-xl space-y-2">
              <FileText className="w-6 h-6 text-[#D4A24E]" />
              <p className="text-sm font-bold text-white">{t('Dokumen Saya', 'My Documents')}</p>
              <p className="text-xs text-emerald-400 font-semibold">✓ Paspor & KTP OK</p>
            </Link>
            <Link to="/dashboard/jamaah/tabungan" className="p-5 rounded-2xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all shadow-xl space-y-2">
              <PiggyBank className="w-6 h-6 text-[#5B4FE8]" />
              <p className="text-sm font-bold text-white">{t('Tabungan Umrah', 'Umrah Savings')}</p>
              <p className="text-xs text-zinc-400">Terkumpul 75%</p>
            </Link>
            <Link to="/dashboard/jamaah/patungan" className="p-5 rounded-2xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all shadow-xl space-y-2">
              <HeartHandshake className="w-6 h-6 text-emerald-400" />
              <p className="text-sm font-bold text-white">{t('Patungan Umrah', 'Family Collective')}</p>
              <p className="text-xs text-zinc-400">4 Anggota Keluarga</p>
            </Link>
            <Link to="/dashboard/jamaah/roommate" className="p-5 rounded-2xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all shadow-xl space-y-2">
              <UserCheck className="w-6 h-6 text-amber-400" />
              <p className="text-sm font-bold text-white">{t('Cari Roommate', 'Roommate Finder')}</p>
              <p className="text-xs text-amber-400 font-semibold">2 Rekomendasi</p>
            </Link>
          </div>

          {/* Road to Haramain Milestone Tracker */}
          <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4 flex justify-between items-center">
              <div>
                <span className="text-xs font-mono font-bold text-[#D4A24E] uppercase">{t('LIVE PROGRESS TRACKER', 'LIVE PROGRESS TRACKER')}</span>
                <h2 className="text-xl font-heading font-bold text-white">{t('Road to Haramain — 7 Tahapan Ibadah', 'Road to Haramain — 7 Pilgrimage Milestones')}</h2>
              </div>
              <Badge variant="gold">Langkah 4 dari 7</Badge>
            </div>

            <div className="space-y-4">
              {milestones.map((m) => (
                <div 
                  key={m.step}
                  className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    m.status === 'completed'
                      ? 'bg-emerald-500/10 border-emerald-500/30 text-white'
                      : m.status === 'current'
                      ? 'bg-[#D4A24E]/15 border-[#D4A24E]/50 text-white shadow-[0_0_30px_rgba(212,162,78,0.15)] font-bold'
                      : 'bg-white/5 border-white/10 text-zinc-400 opacity-70'
                  }`}
                >
                  <div className="flex items-start sm:items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-heading font-bold text-sm shrink-0 ${
                      m.status === 'completed'
                        ? 'bg-emerald-500 text-white'
                        : m.status === 'current'
                        ? 'bg-[#D4A24E] text-black animate-pulse'
                        : 'bg-zinc-800 text-zinc-400'
                    }`}>
                      {m.status === 'completed' ? <CheckCircle2 className="w-5 h-5" /> : m.step}
                    </div>
                    <div>
                      <h3 className="text-base font-bold">{m.title}</h3>
                      <p className="text-xs text-zinc-300 font-normal mt-0.5">{m.subtitle}</p>
                    </div>
                  </div>

                  {m.date && (
                    <span className="text-xs font-mono font-semibold px-3 py-1 rounded-lg bg-black/40 border border-white/10 shrink-0">
                      📅 {m.date}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Train Ticket E-Boarding Pass Card */}
          <div className="p-7 rounded-3xl bg-gradient-to-r from-[#1A162B] to-[#14121F] border border-[#D4A24E]/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E]">
                <Plane className="w-4 h-4" />
                <span>SAUDIA AIRLINES DIRECT FLIGHT (SV815)</span>
              </div>
              <h3 className="text-2xl font-heading font-bold text-white">
                Jakarta (CGK) → Madinah (MED) • Tanpa Transit
              </h3>
              <p className="text-xs text-zinc-300 font-mono">
                Keberangkatan: 15 Oktober 2026, 11:45 WIB • Gate 7 VIP Ektatama Lounge
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0 bg-black/40 p-4 rounded-2xl border border-white/10">
              <QrCode className="w-16 h-16 text-[#D4A24E]" />
              <div className="text-xs font-mono">
                <span className="text-zinc-400 block">PNR CODE</span>
                <p className="text-white font-bold text-base">SV-99182A</p>
                <span className="text-emerald-400 font-bold block mt-1">✓ TASREH READY</span>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Invoice Modal */}
      <Modal
        isOpen={isInvoiceOpen}
        onClose={() => setIsInvoiceOpen(false)}
        title={t("E-Receipt & Official Tax Invoice", "E-Receipt & Official Tax Invoice")}
        subtitle="PT Ajak Abi Travel Eksekutif • PPIU No. U.448/2024"
        maxWidth="lg"
      >
        <div className="mt-4 space-y-6 text-white font-body text-xs sm:text-sm">
          <div className="p-5 rounded-2xl bg-[#14121F] border border-white/15 space-y-4">
            <div className="flex justify-between border-b border-white/10 pb-3">
              <div>
                <span className="text-zinc-400 text-xs font-mono">INVOICE NO.</span>
                <p className="font-bold text-base text-[#D4A24E]">INV-2026/07/8812</p>
              </div>
              <div className="text-right">
                <span className="text-zinc-400 text-xs font-mono">TANGGAL TRANSAKSI</span>
                <p className="font-bold text-base">10 Juli 2026</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="text-zinc-500 block font-mono">DITAGIHKAN KEPADA</span>
                <p className="font-bold text-white text-sm mt-0.5">{user?.full_name || 'H. Ahmad Zubair'}</p>
                <p className="text-zinc-400">{user?.email || 'anda@email.com'}</p>
              </div>
              <div>
                <span className="text-zinc-500 block font-mono">PAKET KEBERANGKATAN</span>
                <p className="font-bold text-white text-sm mt-0.5">Umrah Executive Ramadhan 1447H</p>
                <p className="text-emerald-400 font-bold">✓ LUNAS (PAID)</p>
              </div>
            </div>

            <div className="border-t border-white/10 pt-3 flex justify-between items-center text-sm">
              <span className="font-bold">TOTAL PEMBAYARAN ALL-IN</span>
              <span className="text-2xl font-heading font-bold text-[#D4A24E]">{formatIDR(85000000)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <Button variant="secondary" onClick={() => setIsInvoiceOpen(false)}>
              {t('Tutup', 'Close')}
            </Button>
            <Button
              variant="gold"
              icon={<Download className="w-4 h-4" />}
              onClick={() => {
                toast.success(t('📄 Invoice Berhasil Diunduh!', '📄 Invoice Downloaded!'), t('File PDF tersimpan di folder Unduhan Anda.', 'PDF saved to your Downloads folder.'))
              }}
            >
              {t('Unduh PDF Resmi', 'Download Official PDF')}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default JamaahOverview
