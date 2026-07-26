import React, { useState } from 'react'
import { 
  Share2, 
  Copy, 
  Award, 
  TrendingUp, 
  Users, 
  Download, 
  CheckCircle2, 
  Wallet, 
  Send, 
  Star, 
  ShieldCheck, 
  QrCode,
  Sparkles,
  HeartHandshake
} from 'lucide-react'
import { Button, Card, Badge, Modal, Input, useToast } from '../components/ui'
import { useLanguage } from '../lib/language'

interface ReferredPilgrim {
  id: string
  name: string
  packageTitle: string
  date: string
  status: 'paid' | 'pending'
  commission: number
  payoutStatus: 'settled' | 'in_escrow'
}

interface WaitingListItem {
  id: string
  fullName: string
  interest: 'Haji Khusus 2027' | 'Umrah I\'tikaf Ramadhan 1448H'
  phone: string
  registeredAt: string
}

export const AgentPortal: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  // Tab state
  const [activeTab, setActiveTab] = useState<'overview' | 'roster' | 'marketing' | 'waiting_list' | 'reviews'>('overview')
  const [referralCode] = useState<string>('USTADZ-RASYID-VIP')
  const [customCampaign, setCustomCampaign] = useState<string>('Kajian_Shubuh_Jumat')

  // Waiting List Modal State
  const [isWaitModalOpen, setIsWaitModalOpen] = useState(false)
  const [waitName, setWaitName] = useState('')
  const [waitPhone, setWaitPhone] = useState('')
  const [waitInterest, setWaitInterest] = useState<'Haji Khusus 2027' | 'Umrah I\'tikaf Ramadhan 1448H'>('Haji Khusus 2027')

  // Sample Referred Pilgrims
  const [referredList, setReferredList] = useState<ReferredPilgrim[]>([
    { id: 'REF-01', name: 'Bapak H. Iskandar Zulkarnaen', packageTitle: 'Umrah Executive Ramadhan 1447H', date: '22 Juli 2026', status: 'paid', commission: 2000000, payoutStatus: 'settled' },
    { id: 'REF-02', name: 'Ibu Hj. Rosmita Sari & Keluarga (3 Orang)', packageTitle: 'Umrah Executive Ramadhan 1447H', date: '25 Juli 2026', status: 'paid', commission: 6000000, payoutStatus: 'in_escrow' },
    { id: 'REF-03', name: 'Ustadz Kurnia Al-Fath (Group Jamaah Masjid)', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', date: '26 Juli 2026', status: 'pending', commission: 1500000, payoutStatus: 'in_escrow' }
  ])

  // Sample Waiting List
  const [waitingList, setWaitingList] = useState<WaitingListItem[]>([
    { id: 'WL-991', fullName: 'H. Bambang Soeprapto', interest: 'Haji Khusus 2027', phone: '081299887766', registeredAt: '20 Juli 2026' },
    { id: 'WL-992', fullName: 'drg. Maya Sofiana', interest: 'Umrah I\'tikaf Ramadhan 1448H', phone: '081377665544', registeredAt: '25 Juli 2026' }
  ])

  // Sample Reviews
  const reviews = [
    { id: 'REV-01', pilgrim: 'H. Ahmad Zubair (Jamaah VIP 2026)', rating: 5, package: 'Raffles Makkah Palace Direct', comment: 'Alhamdulillah, pelayanan Ajak Abi Travel benar-benar kelas atas! Tidak ada rasa lelah sedikit pun karena penerbangan direct Saudia dan letak hotel Raffles yang selangkah saja dari pintu gerbang King Abdulaziz Masjidil Haram. Kereta cepat Haramain juga ter-booking mulus Tanpa antre.', date: '24 Juli 2026' },
    { id: 'REV-02', pilgrim: 'Hj. Fatimah & Ibu Aminah', rating: 5, package: 'Umrah Executive Ramadhan', comment: 'Fitur Road to Haramain Tracker di aplikasi sangat menenangkan. Anak-anak kami di Jakarta bisa memantau pergerakan hotel dan e-visa kami secara realtime. Ustadz konsultan sangat sopan dan membimbing dengan sunnah murni.', date: '21 Juli 2026' },
    { id: 'REV-03', pilgrim: 'dr. Muhammad Farhan, Sp.PD', rating: 5, package: 'Reguler Eksklusif Musim Dingin', comment: 'Walaupun paket Reguler, namun standar lynanannya sungguh Executive! Oberoi Madinah dan pemandangan ke Raudhah luar biasa jernih. Manajemen patungan syariah sangat membantu keluarga kami berkumpul menuju tanah suci.', date: '18 Juli 2026' }
  ]

  const totalEarnings = referredList.reduce((sum, item) => sum + item.commission, 0)
  const settledEarnings = referredList.filter(i => i.payoutStatus === 'settled').reduce((sum, item) => sum + item.commission, 0)
  const pendingEscrow = totalEarnings - settledEarnings

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleCopyLink = () => {
    const fullLink = `https://ajakabi.id/?ref=${referralCode}&utm_campaign=${customCampaign}`
    navigator.clipboard?.writeText(fullLink)
    toast.success(t('🔗 Link Referral Eksklusif Tersalin!', '🔗 Exclusive Referral Link Copied!'), t('Bagikan ke grup WhatsApp Jamaah atau brosur pengajian Anda.', 'Share to WhatsApp groups or study brochures.'))
  }

  const handleRequestPayout = () => {
    toast.success(
      t('💵 Pengajuan Pencairan Komisi Syariah Diproses!', '💵 Sharia Commission Payout Requested!'),
      t(`Nominal ${formatIDR(pendingEscrow)} sedang dijadwalkan transfer via Bank BSI Syariah #8990-xxxx.`, `${formatIDR(pendingEscrow)} scheduled for transfer to BSI account.`)
    )
  }

  const handleAddWaitingList = (e: React.FormEvent) => {
    e.preventDefault()
    if (!waitName || !waitPhone) return
    const newItem: WaitingListItem = {
      id: `WL-${Date.now().toString().slice(-3)}`,
      fullName: waitName,
      phone: waitPhone,
      interest: waitInterest,
      registeredAt: new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
    }
    setWaitingList([newItem, ...waitingList])
    setIsWaitModalOpen(false)
    setWaitName('')
    setWaitPhone('')
    toast.success(
      t('📋 Jamaah Masuk Daftar Tunggu VIP (Waiting List)!', '📋 Pilgrim Registered to VIP Waiting List!'),
      t('Sistem akan mengirimkan pesan WhatsApp otomatis saat slot kursi buka.', 'Automated WhatsApp alerts will trigger upon slot release.')
    )
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body pb-28 selection:bg-[#D4A24E] selection:text-white">
      
      {/* Ambient Backdrop */}
      <div className="fixed top-1/3 right-1/4 w-[550px] h-[550px] bg-[#D4A24E]/15 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-0 left-10 w-[450px] h-[450px] bg-[#5B4FE8]/15 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Portal Agent Header Banner */}
      <div className="bg-[#14121F] border-b border-white/15 px-6 sm:px-10 py-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-3.5 py-1.5 rounded-full border border-amber-500/30">
              <Award className="w-4 h-4 text-amber-400" />
              <span>{t('PLATINUM EXECUTIVE AGENT & ADVISORY', 'PLATINUM EXECUTIVE AGENT & ADVISORY')}</span>
              <span>•</span>
              <span className="text-emerald-400 font-mono">KOMISI: RP 2.000.000 / SEAT VIP</span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white tracking-tight">
              {t('Portal Mitra & Ustadz Advisory HQ', 'Partner Portal & Advisory Command')}
            </h1>
            <p className="text-sm sm:text-base text-zinc-300">
              {t('Kelola pendaftaran jamaah binaan Anda, bagikan link referral ber-QR code, dan pantau komisi syariah yang dibayar tepat waktu.', 'Manage your congregation referrals, generate custom QR links, and track on-time Sharia commission settlements.')}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="gold" size="lg" onClick={handleCopyLink} icon={<Copy className="w-5 h-5" />} className="shadow-[0_0_25px_rgba(212,162,78,0.3)]">
              {t('Salin Link Referral Live', 'Copy Affiliate Link')}
            </Button>
            <Button variant="secondary" size="lg" onClick={() => setIsWaitModalOpen(true)} className="!bg-white/10 !text-white !border-white/20" icon={<Users className="w-5 h-5 text-[#D4A24E]" />}>
              {t('+ Tambah Waiting List', '+ Register Waiting List')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Agent Workspace */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-8 space-y-8">
        
        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 text-sm font-bold font-heading">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'overview' ? 'bg-[#D4A24E] text-[#14121F] font-bold shadow-lg shadow-[#D4A24E]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <TrendingUp className="w-4 h-4 text-[#14121F]" />
            <span>{t('1. Ikhtisar & Saldo Komisi', '1. Earnings & Overview')}</span>
          </button>

          <button
            onClick={() => setActiveTab('roster')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'roster' ? 'bg-[#D4A24E] text-[#14121F] font-bold shadow-lg shadow-[#D4A24E]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Users className="w-4 h-4" />
            <span>{t('2. Jamaah Binaan Yang Mendaftar', '2. Referred Jamaah Roster')}</span>
            <Badge variant="neutral" size="sm" className="!bg-[#14121F] !text-white">{referredList.length}</Badge>
          </button>

          <button
            onClick={() => setActiveTab('marketing')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'marketing' ? 'bg-[#D4A24E] text-[#14121F] font-bold shadow-lg shadow-[#D4A24E]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <QrCode className="w-4 h-4" />
            <span>{t('3. Generator QR & Brosur Marketing', '3. QR & Marketing Kit')}</span>
          </button>

          <button
            onClick={() => setActiveTab('waiting_list')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'waiting_list' ? 'bg-[#D4A24E] text-[#14121F] font-bold shadow-lg shadow-[#D4A24E]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>{t('4. Waiting List Haji Khusus 2027', '4. VIP Waiting List')}</span>
            <Badge variant="primary" size="sm" className="!text-[10px] !py-0 !px-1.5">{waitingList.length}</Badge>
          </button>

          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'reviews' ? 'bg-[#D4A24E] text-[#14121F] font-bold shadow-lg shadow-[#D4A24E]/30' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span>{t('5. Review & Testimoni 5★', '5. Verified 5★ Reviews')}</span>
          </button>
        </div>

        {/* ─── TAB 1: EARNINGS & OVERVIEW ─── */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-7 rounded-3xl bg-gradient-to-br from-[#1C182B] via-[#161324] to-[#14121F] border border-[#D4A24E]/50 shadow-2xl space-y-3 relative overflow-hidden">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#D4A24E] flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-[#D4A24E]" /> {t('Komisi Escrow Menunggu Cair', 'Pending Escrow Commission')}
                </span>
                <p className="text-3xl sm:text-4xl font-heading font-bold text-white">{formatIDR(pendingEscrow)}</p>
                <p className="text-xs text-zinc-300">✓ Dicairkan H+3 setelah jamaah memperoleh e-Visa Saudi resmi.</p>
                <div className="pt-2">
                  <Button variant="gold" size="sm" fullWidth onClick={handleRequestPayout}>
                    💵 {t('Ajukan Pencairan ke BSI Syariah', 'Request Payout to BSI')}
                  </Button>
                </div>
              </div>

              <div className="p-7 rounded-3xl bg-[#171426] border border-white/15 shadow-xl space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> {t('Komisi Lunas Terbayar', 'Settled & Paid Out Commission')}
                </span>
                <p className="text-3xl sm:text-4xl font-heading font-bold text-emerald-400">{formatIDR(settledEarnings)}</p>
                <p className="text-xs text-zinc-400">Tlah ditransfer ke Rek BSI Syariah 8990-xxxx a.n Ustadz Rasyid.</p>
                <div className="pt-2">
                  <Button variant="secondary" size="sm" fullWidth className="!bg-white/5 !text-zinc-300">
                    📑 {t('Unduh Bukti Transfer HQ', 'Download Transfer Receipt')}
                  </Button>
                </div>
              </div>

              <div className="p-7 rounded-3xl bg-[#171426] border border-white/15 shadow-xl space-y-3">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#A89FF5] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#5B4FE8]" /> {t('Level Kemitraan Mitra & Ustadz', 'Partner Tier & Benefits')}
                </span>
                <p className="text-2xl sm:text-3xl font-heading font-bold text-white">Platinum <span className="text-[#D4A24E]">VIP Agent</span></p>
                <div className="space-y-1 text-xs text-zinc-300 font-semibold">
                  <p>👑 Rp 2.000.000 komisi / Jamaah VIP Ramadhan</p>
                  <p>👑 Rp 1.500.000 komisi / Jamaah Reguler Autumn</p>
                  <p>👑 Gratis 1 Seat Umrah untuk setiap 25 jamaah berangkat!</p>
                </div>
              </div>

            </div>

            {/* Quick Affiliate Link Config */}
            <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
              <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                <div>
                  <span className="text-xs font-bold text-[#D4A24E] font-mono uppercase">{t('Kustomisasi Tautan Undangan Anda', 'Custom Affiliate Invitation URL')}</span>
                  <h3 className="text-2xl font-heading font-bold text-white">{t('Generator Link Referral Live & Campaign ID', 'Live Affiliate URL Generator & Campaign ID')}</h3>
                </div>
                <Badge variant="gold">Aktif 24/7 • Real-time Tracking</Badge>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 items-end">
                <div>
                  <Input 
                    label={t("Kode Referral Unik Anda", "Your Unique Affiliate ID")}
                    value={referralCode}
                    disabled
                  />
                </div>
                <div>
                  <Input 
                    label={t("Nama Kampanye / Pengajian (Opsional)", "Campaign / Event Name (Optional)")}
                    value={customCampaign}
                    onChange={(e) => setCustomCampaign(e.target.value)}
                    placeholder="Contoh: Majelis_Taalim_Senin"
                  />
                </div>
                <div>
                  <Button variant="gold" size="lg" fullWidth onClick={handleCopyLink} className="!h-12 font-bold">
                    📋 {t('Salin Link Lengkap', 'Copy Complete URL')}
                  </Button>
                </div>
              </div>
              <p className="text-xs font-mono text-zinc-400 bg-[#14121F] p-3.5 rounded-xl border border-white/10 truncate">
                🔗 Tautan Aktif: <b className="text-emerald-400">https://ajakabi.id/?ref={referralCode}&utm_campaign={customCampaign}</b>
              </p>
            </div>
          </div>
        )}

        {/* ─── TAB 2: REFERRED JAMAAH ROSTER ─── */}
        {activeTab === 'roster' && (
          <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4 flex justify-between items-center">
              <div>
                <span className="text-xs font-mono text-[#D4A24E] font-bold uppercase">{t('Roster Jamaah Binaan Anda', 'Your Referred Pilgrims Roster')}</span>
                <h3 className="text-2xl font-heading font-bold text-white">{t('Daftar Calon Jamaah Mendaftar via Link Anda', 'Pilgrims Registered Using Your Affiliate Link')}</h3>
              </div>
              <Badge variant="info" className="!font-bold">{t('Total 3 Transaksi Aktif', 'Total 3 Active Transactions')}</Badge>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/15">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-body">
                <thead>
                  <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 uppercase text-xs">
                    <th className="p-4">ID Ref</th>
                    <th className="p-4">{t('Nama Rombongan / Jamaah', 'Pilgrim / Group Name')}</th>
                    <th className="p-4">{t('Paket Dipesan & Tanggal', 'Booked Plan & Date')}</th>
                    <th className="p-4">{t('Status Bayar Jamaah', 'Pilgrim Payment')}</th>
                    <th className="p-4">{t('Komisi Anda (IDR)', 'Your Commission')}</th>
                    <th className="p-4 text-right">{t('Status Pencairan', 'Payout Status')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {referredList.map((ref) => (
                    <tr key={ref.id} className="hover:bg-white/5">
                      <td className="p-4 font-mono font-bold text-[#D4A24E]">{ref.id}</td>
                      <td className="p-4 font-bold text-white text-sm">{ref.name}</td>
                      <td className="p-4">
                        <p className="text-white font-medium">{ref.packageTitle}</p>
                        <span className="text-xs text-zinc-400 font-mono">{ref.date}</span>
                      </td>
                      <td className="p-4">
                        <Badge variant={ref.status === 'paid' ? 'success' : 'warning'} className="!text-xs font-bold">
                          {ref.status === 'paid' ? '✓ LUNAS (PAID)' : '⏳ PENDING'}
                        </Badge>
                      </td>
                      <td className="p-4 font-heading font-bold text-base text-[#D4A24E]">{formatIDR(ref.commission)}</td>
                      <td className="p-4 text-right">
                        <Badge variant={ref.payoutStatus === 'settled' ? 'success' : 'gold'} dot className="!text-xs font-mono font-bold">
                          {ref.payoutStatus === 'settled' ? '✓ CAIR (SETTLED)' : '⏳ ESCROW MENUNGGU VISA'}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 3: QR & MARKETING KIT ─── */}
        {activeTab === 'marketing' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 p-8 rounded-3xl bg-[#161324] border border-[#D4A24E]/50 shadow-2xl text-center space-y-6">
              <span className="text-xs font-bold text-[#D4A24E] font-mono uppercase block">{t('QR Code Resmi Jamaah Scan & Go', 'Official Scan & Go QR Code')}</span>
              <div className="w-56 h-56 mx-auto bg-white p-4 rounded-3xl shadow-[0_0_40px_rgba(212,162,78,0.3)] flex flex-col items-center justify-center border-4 border-[#14121F]">
                <QrCode className="w-40 h-40 text-[#14121F]" />
                <span className="text-[10px] font-mono font-bold text-zinc-800 mt-1">AJAKABI.ID/?REF=USTADZ-RASYID</span>
              </div>
              <p className="text-xs text-zinc-300 leading-relaxed font-body">
                {t('Tampilkan kode QR ini pada slide presentasi pengajian atau cetak di spanduk majelis taklim Anda. Jamaah cukup scan dengan kamera HP untuk mendaftar.', 'Display this QR code on presentations or banners. Pilgrims simply point their phone cameras to open your referral checkout flow.')}
              </p>
              <Button variant="gold" size="md" fullWidth onClick={() => toast.info('QR Code resolusi tinggi (PNG 4K) diunduh ke peramban Anda.')} icon={<Download className="w-4 h-4" />}>
                {t('Unduh QR Code 4K (PNG Transparent)', 'Download 4K Transparent QR')}
              </Button>
            </div>

            <div className="lg:col-span-7 p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-xs font-bold text-[#5B4FE8] uppercase font-mono">{t('Paket Grafis Promosi Media Sosial', 'Social Media Promotional Graphics Kit')}</span>
                <h3 className="text-2xl font-heading font-bold text-white">{t('Flyer Instagram & Brosur Digital PDF', 'Instagram Story Flyers & Digital Brochure PDFs')}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#1A1629] border border-white/15 space-y-3 group hover:border-[#D4A24E]/60 transition-all">
                  <div className="h-36 rounded-xl bg-zinc-900 overflow-hidden relative">
                    <img src="/images/kabah-hero.jpg" alt="Flyer VIP Ramadhan" className="w-full h-full object-cover group-hover:scale-105 transition-all" />
                    <Badge variant="gold" className="!absolute top-2 left-2 !text-[10px]">Story 1080x1920</Badge>
                  </div>
                  <h4 className="font-bold text-white text-sm">Flyer Story VIP Ramadhan Makkah View</h4>
                  <Button variant="secondary" size="sm" fullWidth className="!bg-white/10 !text-white !text-xs" onClick={() => toast.info('Mengunduh paket flyer Instagram Story...')}>
                    📥 {t('Unduh File HD (ZIP)', 'Download HD Files (ZIP)')}
                  </Button>
                </div>

                <div className="p-4 rounded-2xl bg-[#1A1629] border border-white/15 space-y-3 group hover:border-[#5B4FE8]/60 transition-all">
                  <div className="h-36 rounded-xl bg-zinc-900 overflow-hidden relative">
                    <img src="/images/nabawi-view.jpg" alt="Brosur Reguler Autumn" className="w-full h-full object-cover group-hover:scale-105 transition-all" />
                    <Badge variant="primary" className="!absolute top-2 left-2 !text-[10px]">PDF Katalog 12 Halaman</Badge>
                  </div>
                  <h4 className="font-bold text-white text-sm">Brosur Katalog Reguler Eksklusif Musim Dingin</h4>
                  <Button variant="secondary" size="sm" fullWidth className="!bg-white/10 !text-white !text-xs" onClick={() => toast.info('Mengunduh brosur PDF resmi Ajak Abi Travel...')}>
                    📥 {t('Unduh Brosur PDF 12 Hlm', 'Download 12-Page PDF Brochure')}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── TAB 4: WAITING LIST HAJI & UMRAH ─── */}
        {activeTab === 'waiting_list' && (
          <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <span className="text-xs font-bold text-purple-400 font-mono uppercase">{t('Manajemen Antrean Musim Puncak', 'Peak Season Queue Management')}</span>
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Daftar Tunggu (Waiting List) Haji Khusus 2027 & I\'tikaf', 'Waiting List Roster for Hajj 2027 & Ramadan')}</h3>
              </div>
              <Button variant="gold" size="md" onClick={() => setIsWaitModalOpen(true)} icon={<Users className="w-4 h-4" />}>
                {t('+ Daftarkan Jamaah ke Waiting List', '+ Add Pilgrim to Waiting List')}
              </Button>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-white/15">
              <table className="w-full text-left border-collapse text-xs sm:text-sm font-body">
                <thead>
                  <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 text-xs uppercase">
                    <th className="p-4">No Registrasi</th>
                    <th className="p-4">{t('Nama Calon Jamaah', 'Prospective Pilgrim Name')}</th>
                    <th className="p-4">{t('Minat Keberangkatan (Interest)', 'Preferred Pilgrimage Season')}</th>
                    <th className="p-4">Nomor WhatsApp</th>
                    <th className="p-4 text-right">Aksi Otomasi (WhatsApp Broadcast)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {waitingList.map((wl) => (
                    <tr key={wl.id} className="hover:bg-white/5">
                      <td className="p-4 font-mono font-bold text-purple-400">{wl.id}</td>
                      <td className="p-4 font-bold text-white text-sm">{wl.fullName}</td>
                      <td className="p-4">
                        <Badge variant={wl.interest.includes('Haji') ? 'gold' : 'primary'} className="!text-xs font-semibold">
                          {wl.interest}
                        </Badge>
                      </td>
                      <td className="p-4 font-mono text-zinc-300">{wl.phone}</td>
                      <td className="p-4 text-right">
                        <a href={`https://wa.me/62${wl.phone.replace(/^0/, '')}?text=Halo%20${wl.fullName},%20pembatalan%20kursi%20VIP%20Ajak%20Abi%20Travel%20baru%20saja%20terbuka...`} target="_blank" rel="noopener noreferrer">
                          <Button size="sm" variant="secondary" className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !text-xs !font-bold" icon={<Send className="w-3.5 h-3.5" />}>
                            📲 {t('Broadcast Kursi Terbuka via WA', 'Send Seat Release Alert via WA')}
                          </Button>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ─── TAB 5: VERIFIED 5★ REVIEWS & TESTIMONIALS ─── */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="text-center max-w-3xl mx-auto space-y-2">
              <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Kepuasan Jamaah adalah Kepastian Pahal', 'Pilgrim Trust is Our Sacred Mission')}</span>
              <h2 className="text-3xl font-heading font-bold text-white">{t('Testimoni & Ulasan Jamaah Terverifikasi (4.9 / 5.0 ★)', 'Verified Pilgrim Reviews & Testimonials (4.9 / 5.0 ★)')}</h2>
              <p className="text-sm text-zinc-400">{t('Seluruh ulasan disalurkan oleh jamaah pasca-keberangkatan dari hotel Raffles Makkah & Oberoi Madinah.', 'All evaluations are authenticated from returning pilgrims after staying at Raffles & Oberoi.')}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-7 rounded-3xl bg-[#171426] border border-white/15 shadow-2xl space-y-4 flex flex-col justify-between hover:border-[#D4A24E]/60 transition-all">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-body italic">
                      "{rev.comment}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
                    <div>
                      <p className="font-bold text-white font-heading">{rev.pilgrim}</p>
                      <span className="text-emerald-400 font-mono flex items-center gap-1 font-semibold mt-0.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> Verified VIP Jamaah
                      </span>
                    </div>
                    <Badge variant="neutral" size="sm" className="!bg-white/10 !text-zinc-300 !text-[10px]">{rev.package}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ─── MODAL TAMBAH WAITING LIST ─── */}
      <Modal
        isOpen={isWaitModalOpen}
        onClose={() => setIsWaitModalOpen(false)}
        title={t("Pendaftaran Waiting List Haji & Umrah VIP", "VIP Hajj & Umrah Waiting List Registry")}
        subtitle="Notifikasi prioritas WhatsApp saat pembukaan slot kursi"
        maxWidth="md"
      >
        <form onSubmit={handleAddWaitingList} className="space-y-5 font-body text-white">
          <Input 
            label={t("Nama Lengkap Calon Jamaah", "Prospective Pilgrim Full Name")}
            placeholder="Contoh: H. Bambang Soeprapto"
            required
            value={waitName}
            onChange={(e) => setWaitName(e.target.value)}
          />
          <Input 
            label={t("Nomor WhatsApp Aktif", "Active WhatsApp Phone Number")}
            placeholder="081234567890"
            required
            value={waitPhone}
            onChange={(e) => setWaitPhone(e.target.value)}
          />
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-wider text-zinc-300 block">{t("Minat Program Keberangkatan", "Program Interest")}</label>
            <select
              value={waitInterest}
              onChange={(e: any) => setWaitInterest(e.target.value)}
              className="w-full h-12 bg-[#1C182B] text-white text-sm rounded-xl px-4 border border-white/20 focus:border-[#D4A24E] focus:outline-none font-bold"
            >
              <option value="Haji Khusus 2027">Haji Khusus 2027 (Tanpa Antri Reguler)</option>
              <option value="Umrah I'tikaf Ramadhan 1448H">Umrah I'tikaf 10 Hari Terakhir Ramadhan 1448H</option>
            </select>
          </div>
          <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 leading-relaxed">
            ✓ Data jamaah dilindungi akreditasi Kemenag PPIU No. U.448/2024. Tanpa biaya uang muka (No DP required) untuk masuk antrean prioritas.
          </div>
          <Button type="submit" variant="gold" size="lg" fullWidth className="!font-bold shadow-[0_0_25px_rgba(212,162,78,0.4)]">
            ✓ {t("Simpan ke Daftar Tunggu VIP", "Save to VIP Waiting List")}
          </Button>
        </form>
      </Modal>

    </div>
  )
}

export default AgentPortal
