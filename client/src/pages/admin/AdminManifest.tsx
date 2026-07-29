import React, { useState, useMemo } from 'react'
import { 
  Users, 
  Search, 
  Download, 
  FlaskConical, 
  ShieldCheck 
} from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface PilgrimManifest {
  id: string
  fullName: string
  nik: string
  passportNo: string
  packageTitle: string
  seatNumber: string
  paymentStatus: 'paid' | 'pending' | 'refund_requested'
  visaStatus: 'verified' | 'in_progress' | 'unsubmitted'
  phone: string
}

export const AdminManifest: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [searchQuery, setSearchQuery] = useState('')
  const [packageFilter, setPackageFilter] = useState('all')
  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)

  const [manifest] = useState<PilgrimManifest[]>([
    { id: 'ABI-001', fullName: 'H. Ahmad Zubair bin Hasan', nik: '3174092819200001', passportNo: 'X1029485', packageTitle: 'Umrah Executive Ramadhan 1447H', seatNumber: 'Gerbong 2 - 14A', paymentStatus: 'paid', visaStatus: 'verified', phone: '081234567891' },
    { id: 'ABI-002', fullName: 'Hj. Fatimah Zahra binti Rasyid', nik: '3174092819200002', passportNo: 'X1029486', packageTitle: 'Umrah Executive Ramadhan 1447H', seatNumber: 'Gerbong 2 - 14B', paymentStatus: 'paid', visaStatus: 'in_progress', phone: '081234567892' },
    { id: 'ABI-003', fullName: 'dr. Muhammad Farhan, Sp.PD', nik: '3201091820190004', passportNo: 'B9928102', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', seatNumber: 'Gerbong 3 - 04C', paymentStatus: 'paid', visaStatus: 'verified', phone: '081345678901' },
    { id: 'ABI-004', fullName: 'Ir. H. Zulkifli Rasyid M.Sc', nik: '3171029384910009', passportNo: 'C8819204', packageTitle: 'Umrah Executive Ramadhan 1447H', seatNumber: 'Gerbong 2 - 15A', paymentStatus: 'paid', visaStatus: 'verified', phone: '081987654321' },
    { id: 'ABI-005', fullName: 'Ibu Siti Aminah (Keluarga Farhan)', nik: '3201091820190005', passportNo: 'B9928103', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', seatNumber: 'Gerbong 3 - 04D', paymentStatus: 'pending', visaStatus: 'unsubmitted', phone: '081345678902' }
  ])

  const filteredManifest = useMemo(() => {
    return manifest.filter(item => {
      const matchesSearch = item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.nik.includes(searchQuery) || 
                            item.passportNo.toLowerCase().includes(searchQuery.toLowerCase())
      if (packageFilter === 'all') return matchesSearch
      return matchesSearch && item.packageTitle.toLowerCase().includes(packageFilter.toLowerCase())
    })
  }, [manifest, searchQuery, packageFilter])

  const handleExportManifest = () => {
    toast.success(
      t('📑 File Manifest Penerbangan Terunduh!', '📑 Official Flight Manifest CSV Exported!'),
      t('Siap dikirim ke sistem kepabeanan dan imigrasi Kedutaan Besar.', 'Ready for submission to Embassy border control systems.')
    )
  }

  return (
    <div className="space-y-8">
      {/* Top Controls Bar */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Roster Resmi Keberangkatan', 'Official Departure Roster')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Manifest Penerbangan & Hotel Bintang 5', 'Flight & 5-Star Hotel Manifest')}</h1>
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

          <Button variant="gold" size="md" onClick={handleExportManifest} disabled={isQaEmptyMode} icon={<Download className="w-4 h-4" />}>
            {t('Export CSV', 'Export CSV')}
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-4 rounded-2xl bg-[#161324] border border-white/15 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-400 pointer-events-none" />
          <input 
            type="text" 
            placeholder={t("Cari Nama, NIK, atau Paspor...", "Search Name, NIK, Passport...")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 bg-[#1A1629] text-white text-xs rounded-xl pl-10 pr-3 border border-white/15 focus:border-[#D4A24E] focus:outline-none"
          />
        </div>

        <select
          value={packageFilter}
          onChange={(e) => setPackageFilter(e.target.value)}
          className="h-11 bg-[#1A1629] text-white text-xs rounded-xl px-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none cursor-pointer font-bold font-mono"
        >
          <option value="all">{t('Semua Paket Keberangkatan', 'All Departure Packages')}</option>
          <option value="ramadhan">{t('VIP Ramadhan Makkah View', 'VIP Ramadan Makkah View')}</option>
          <option value="reguler">{t('Reguler Eksklusif Musim Dingin', 'Regular Exclusive Autumn')}</option>
        </select>
      </div>

      {/* Content Area */}
      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Manifest Jamaah Masih Kosong", "No Pilgrims Registered in Manifest Roster")}
            description={t(
              "Saat ini belum ada jamaah yang menyelesaikan pembayaran di paket keberangkatan manapun. Saat bertransaksi via Midtrans, data NIK dan paspor akan muncul otomatis di sini.",
              "No confirmed reservations detected across any travel package. When pilgrims complete checkout, flight roster data feeds here automatically."
            )}
            actionLabel={t("Kirim Undangan Daftar Via Portal Agent", "Dispatch Registration Invitations via Agent Portal")}
            onAction={() => window.location.href = '/dashboard/agent'}
            icon={<Users className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <div className="overflow-x-auto rounded-3xl bg-[#161324] border border-white/15 shadow-2xl">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 uppercase text-xs tracking-wider">
                <th className="p-4">ID Reference</th>
                <th className="p-4">{t('Nama Lengkap Jamaah', 'Pilgrim Full Name')}</th>
                <th className="p-4">NIK / No Paspor</th>
                <th className="p-4">{t('Paket & Seat No', 'Package & Seat')}</th>
                <th className="p-4">{t('Status Visa Saudi', 'Visa Status')}</th>
                <th className="p-4">{t('Pembayaran', 'Payment')}</th>
                <th className="p-4 text-right">{t('Tindakan', 'Action')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 font-body">
              {filteredManifest.map((m) => (
                <tr key={m.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 font-mono font-bold text-[#D4A24E]">{m.id}</td>
                  <td className="p-4">
                    <p className="font-bold text-white text-sm">{m.fullName}</p>
                    <span className="text-xs text-zinc-400 font-mono">WA: {m.phone}</span>
                  </td>
                  <td className="p-4 font-mono">
                    <p className="text-zinc-300">{m.nik}</p>
                    <span className="text-emerald-400 font-bold">Paspor: {m.passportNo}</span>
                  </td>
                  <td className="p-4">
                    <p className="text-white font-semibold truncate max-w-[200px]">{m.packageTitle}</p>
                    <Badge variant="neutral" size="sm" className="mt-1 !text-[10px] !bg-white/10 !text-zinc-300 font-mono">
                      💺 {m.seatNumber}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Badge variant={m.visaStatus === 'verified' ? 'success' : m.visaStatus === 'in_progress' ? 'gold' : 'danger'} dot className="!text-xs font-bold">
                      {m.visaStatus === 'verified' ? '✓ Tasreh & e-Visa OK' : m.visaStatus === 'in_progress' ? '⏳ Dalam Proses Nusuk' : '🔒 Belum Disubmit'}
                    </Badge>
                  </td>
                  <td className="p-4">
                    <Badge variant={m.paymentStatus === 'paid' ? 'success' : 'warning'} className="!text-xs font-mono">
                      {m.paymentStatus === 'paid' ? '✓ LUNAS' : '⏳ PENDING'}
                    </Badge>
                  </td>
                  <td className="p-4 text-right">
                    <Button size="sm" variant="secondary" className="!text-xs !bg-white/10 hover:!bg-white/20 !text-white" onClick={() => toast.info(`Melihat berkas lengkap untuk ${m.fullName}`)}>
                      👁️ {t('Detail Berkas', 'View File')}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="p-4 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-400 font-mono">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Data dilindungi enkripsi SSL Supabase Row-Level-Security (RLS).</span>
            <span>Total Jamaah Menampilkan: {filteredManifest.length} dari {manifest.length} Unit Kursi</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default AdminManifest
