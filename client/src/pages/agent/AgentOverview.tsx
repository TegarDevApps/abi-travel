import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, 
  Wallet, 
  TrendingUp, 
  Copy, 
  MessageCircle, 
  Star, 
  Award, 
  Share2, 
  FlaskConical, 
  ShieldCheck,
  CheckCircle2,
  Plus
} from 'lucide-react'
import { Button, Card, Badge, Modal, Input, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'
import { useAuth } from '../../providers/AuthProvider'

interface WaitingListItem {
  id: string
  fullName: string
  packageInterest: string
  phone: string
  status: 'contacted' | 'uncontacted' | 'converted'
  registeredAt: string
}

interface ReviewItem {
  id: string
  pilgrimName: string
  packageTitle: string
  rating: number
  comment: string
  date: string
}

export const AgentOverview: React.FC = () => {
  const { t } = useLanguage()
  const { user } = useAuth()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [isWaitingModalOpen, setIsWaitingModalOpen] = useState(false)
  const [newWaitName, setNewWaitName] = useState('')
  const [newWaitPhone, setNewWaitPhone] = useState('')
  const [newWaitPackage, setNewWaitPackage] = useState('Umrah Executive Ramadhan 1447H')

  const [waitingList, setWaitingList] = useState<WaitingListItem[]>([
    { id: 'WL-01', fullName: 'Bapak Hendra Saputra', packageInterest: 'Umrah Executive Ramadhan 1447H', phone: '6281234567891', status: 'uncontacted', registeredAt: '26 Juli 2026' },
    { id: 'WL-02', fullName: 'Ibu Ratna Kumala', packageInterest: 'Umrah Reguler Eksklusif Musim Dingin', phone: '6281234567892', status: 'contacted', registeredAt: '25 Juli 2026' }
  ])

  const [reviews] = useState<ReviewItem[]>([
    {
      id: 'REV-01',
      pilgrimName: 'H. Ahmad Zubair (Jamaah Anda)',
      packageTitle: 'Umrah Executive Ramadhan 1447H',
      rating: 5,
      comment: 'Pelayanan Ustadz Farid dan akomodasi Raffles Makkah benar-benar bintang lima. Pemandangan langsung Ka\'bah dari jendela kamar sangat menenangkan jiwa.',
      date: '10 Juli 2026'
    },
    {
      id: 'REV-02',
      pilgrimName: 'Hj. Fatimah Zahra',
      packageTitle: 'Umrah Executive Ramadhan 1447H',
      rating: 5,
      comment: 'Makanan sangat lezat dan bimbingan manasik sesuai Sunnah. Sangat merekomendasikan travel Ajak Abi ini untuk keluarga besar.',
      date: '10 Juli 2026'
    }
  ])

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const affiliateUrl = `https://ajakabi.id/register?ref=${user?.id?.substring(0, 8) || 'MITRA88'}`

  const handleCopyLink = () => {
    navigator.clipboard.writeText(affiliateUrl)
    toast.success(
      t('📋 Link Referral Tersalin!', '📋 Referral Link Copied!'),
      t('Bagikan ke calon jamaah. Ketika mereka mendaftar, komisi otomatis tercatat atas nama Anda.', 'Share with prospective pilgrims to track automatic commissions.')
    )
  }

  const handleAddWaiting = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newWaitName || !newWaitPhone) return

    const newItem: WaitingListItem = {
      id: `WL-0${waitingList.length + 1}`,
      fullName: newWaitName,
      packageInterest: newWaitPackage,
      phone: newWaitPhone.startsWith('0') ? '62' + newWaitPhone.substring(1) : newWaitPhone,
      status: 'uncontacted',
      registeredAt: 'Baru saja'
    }

    setWaitingList([newItem, ...waitingList])
    setNewWaitName('')
    setNewWaitPhone('')
    setIsWaitingModalOpen(false)
    toast.success(t('✓ Calon Jamaah Ditambahkan ke Waiting List', '✓ Prospective Pilgrim Added to Waiting List'))
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-[#161324] via-[#1A162B] to-[#201B34] border border-white/15 shadow-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3.5 py-1 rounded-full border border-emerald-500/30">
            <Award className="w-4 h-4" /> MITRA & AGENT AFFILIATE PORTAL • TIER GOLD
          </div>
          <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
            {t('Selamat Datang, Mitra', 'Welcome, Partner')} <span className="text-[#D4A24E]">{user?.full_name || 'Ustadz Mitra'}</span>
          </h1>
          <p className="text-sm text-zinc-300 max-w-xl leading-relaxed">
            {t(
              'Pantau komisi real-time, bagikan tautan referral eksklusif, dan kelola antrean jamaah calon umrah dalam satu portal kemitraan syariah.',
              'Monitor real-time Sharia commissions, share affiliate links, and manage prospective pilgrim queues in a unified portal.'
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

          <Link to="/dashboard/agent/komisi">
            <Button variant="gold" size="md">
              💰 {t('Pencairan Komisi', 'Payout Request')}
            </Button>
          </Link>
        </div>
      </div>

      {/* 3 Earnings Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-[#161324] border border-[#D4A24E]/40 shadow-xl space-y-2">
          <span className="text-xs font-bold text-zinc-400 font-mono uppercase">TOTAL KOMISI DICAIRKAN (SETTLED)</span>
          <p className="text-3xl font-heading font-bold text-[#D4A24E]">{formatIDR(15000000)}</p>
          <p className="text-xs text-zinc-300">✓ 5 Jamaah Lunas Berangkat</p>
        </div>

        <div className="p-6 rounded-3xl bg-[#161324] border border-[#5B4FE8]/40 shadow-xl space-y-2">
          <span className="text-xs font-bold text-zinc-400 font-mono uppercase">KOMISI PENDING ESCROW</span>
          <p className="text-3xl font-heading font-bold text-white">{formatIDR(6000000)}</p>
          <p className="text-xs text-amber-400">⏳ 2 Jamaah Menunggu Pelunasan</p>
        </div>

        <div className="p-6 rounded-3xl bg-[#161324] border border-emerald-500/40 shadow-xl space-y-2">
          <span className="text-xs font-bold text-zinc-400 font-mono uppercase">STATUS LEVEL KEMITRAAN</span>
          <p className="text-3xl font-heading font-bold text-white">TIER <span className="text-emerald-400">GOLD</span></p>
          <p className="text-xs text-emerald-400 font-semibold">Komisi Rp 3.000.000 / Jamaah VIP</p>
        </div>
      </div>

      {/* Affiliate Referral Generator Bar */}
      <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-lg font-heading font-bold text-white">{t('Tautan Referral Kemitraan Anda', 'Your Exclusive Affiliate Link')}</h2>
          <p className="text-xs text-zinc-400">Bagikan tautan ini. Cookies pelacakan tersimpan 90 hari di perangkat calon jamaah.</p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="flex-1 md:w-80 h-12 bg-[#1A1629] border border-white/15 rounded-2xl px-4 flex items-center justify-between text-xs font-mono text-zinc-300">
            <span className="truncate">{affiliateUrl}</span>
          </div>
          <Button variant="gold" size="md" onClick={handleCopyLink} icon={<Copy className="w-4 h-4" />}>
            {t('Salin Link', 'Copy Link')}
          </Button>
        </div>
      </div>

      {/* Waiting List Section */}
      <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
        <div className="border-b border-white/10 pb-4 flex justify-between items-center">
          <div>
            <span className="text-xs font-mono font-bold text-[#D4A24E] uppercase">LEAD NURTURING & WA BROADCAST</span>
            <h2 className="text-xl font-heading font-bold text-white">{t('Daftar Tunggu Calon Jamaah (Waiting List)', 'Prospective Pilgrim Waiting List')}</h2>
          </div>
          <Button variant="gold" size="sm" onClick={() => setIsWaitingModalOpen(true)} disabled={isQaEmptyMode} icon={<Plus className="w-4 h-4" />}>
            + Tambah Lead
          </Button>
        </div>

        {isQaEmptyMode ? (
          <div className="p-8 bg-[#14121F] rounded-2xl border border-white/10">
            <EmptyState
              title={t("Waiting List Calon Jamaah Kosong", "Prospective Waiting List Empty")}
              description={t(
                "Belum ada calon jamaah terdaftar dalam daftar tunggu Anda. Bagikan tautan referral untuk mulai menangkap prospek otomatis.",
                "No prospective leads captured yet. Share your affiliate URL to start tracking referrals."
              )}
              actionLabel={t("Salin Link Referral", "Copy Referral Link")}
              onAction={handleCopyLink}
              icon={<Users className="w-12 h-12 text-[#D4A24E]" />}
            />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/15">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 text-xs uppercase">
                  <th className="p-4">Nama Prospek</th>
                  <th className="p-4">Minat Paket Umrah</th>
                  <th className="p-4">Status Hubungi</th>
                  <th className="p-4 text-right">Aksi WhatsApp Advisory</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-body">
                {waitingList.map((item) => (
                  <tr key={item.id} className="hover:bg-white/5">
                    <td className="p-4">
                      <p className="font-bold text-white">{item.fullName}</p>
                      <span className="text-xs text-zinc-400 font-mono">Daftar: {item.registeredAt}</span>
                    </td>
                    <td className="p-4 text-zinc-300">{item.packageInterest}</td>
                    <td className="p-4">
                      <Badge variant={item.status === 'contacted' ? 'success' : 'warning'} className="!text-xs">
                        {item.status === 'contacted' ? '✓ DIHUBUNGI' : '⏳ BELUM DIHUBUNGI'}
                      </Badge>
                    </td>
                    <td className="p-4 text-right">
                      <a
                        href={`https://wa.me/${item.phone}?text=Assalamu%27alaikum%20${encodeURIComponent(item.fullName)},%20saya%20mitra%20Ajak%20Abi%20Travel...`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Button size="sm" variant="secondary" className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !text-xs">
                          <MessageCircle className="w-3.5 h-3.5 mr-1" /> WhatsApp Prospek
                        </Button>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reviews Feed */}
      <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
        <div className="border-b border-white/10 pb-4 flex justify-between items-center">
          <h2 className="text-xl font-heading font-bold text-white">{t('Testimoni & Review Jamaah Anda', 'Your Referred Pilgrim Reviews')}</h2>
          <Badge variant="success">★ 5.0 Rata-rata Kepuasan</Badge>
        </div>

        {isQaEmptyMode ? (
          <div className="p-8 bg-[#14121F] rounded-2xl border border-white/10">
            <EmptyState
              title={t("Belum Ada Ulasan Masuk", "No Reviews Submitted Yet")}
              description={t("Ulasan dan bintang kepuasan akan muncul begitu jamaah referral Anda kembali dari Tanah Suci.", "Reviews and ratings appear automatically once your referred pilgrims return from the Holy Land.")}
              actionLabel={t("Lihat Roster Jamaah", "View Roster")}
              onAction={() => window.location.href = '/dashboard/agent/referral'}
              icon={<Star className="w-12 h-12 text-[#D4A24E]" />}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <div key={rev.id} className="p-6 rounded-3xl bg-[#1A1629] border border-white/10 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs text-zinc-500 font-mono">{rev.date}</span>
                </div>
                <h3 className="text-base font-bold text-white">{rev.pilgrimName}</h3>
                <p className="text-xs text-zinc-400 font-mono">{rev.packageTitle}</p>
                <p className="text-xs text-zinc-300 leading-relaxed italic">"{rev.comment}"</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Lead Modal */}
      <Modal
        isOpen={isWaitingModalOpen}
        onClose={() => setIsWaitingModalOpen(false)}
        title={t("Tambah Lead Waiting List", "Add Waiting List Lead")}
        subtitle="Simpan data calon jamaah ke dalam CRM Kemitraan Anda"
        maxWidth="md"
      >
        <form onSubmit={handleAddWaiting} className="mt-4 space-y-4 font-body text-left">
          <Input 
            label="Nama Lengkap Prospek"
            placeholder="Contoh: Bapak Hendra Saputra"
            value={newWaitName}
            onChange={(e) => setNewWaitName(e.target.value)}
            required
          />
          <Input 
            label="Nomor WhatsApp"
            placeholder="08123456789"
            value={newWaitPhone}
            onChange={(e) => setNewWaitPhone(e.target.value)}
            required
          />
          <div>
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Minat Paket Keberangkatan</label>
            <select
              value={newWaitPackage}
              onChange={(e) => setNewWaitPackage(e.target.value)}
              className="w-full h-11 bg-[#1A1629] text-white text-xs rounded-xl px-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none"
            >
              <option value="Umrah Executive Ramadhan 1447H">Umrah Executive Ramadhan 1447H</option>
              <option value="Umrah Reguler Eksklusif Musim Dingin">Umrah Reguler Eksklusif Musim Dingin</option>
              <option value="Haji Khusus Furoda Eksekutif 1448H">Haji Khusus Furoda Eksekutif 1448H</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setIsWaitingModalOpen(false)}>
              {t('Batal', 'Cancel')}
            </Button>
            <Button variant="gold" type="submit">
              {t('Simpan Lead Prospek', 'Save Lead')}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default AgentOverview
