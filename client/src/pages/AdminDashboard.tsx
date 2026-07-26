import React, { useState, useMemo } from 'react'
import { 
  ShieldCheck, 
  Users, 
  Package, 
  FileCheck, 
  RotateCcw, 
  Search, 
  Download, 
  CheckCircle2, 
  XCircle, 
  Truck, 
  AlertTriangle, 
  Calendar, 
  Filter, 
  Activity,
  Award,
  Lock,
  FlaskConical,
  FileX
} from 'lucide-react'
import { Button, Card, Badge, Modal, Input, useToast, EmptyState } from '../components/ui'
import { useLanguage } from '../lib/language'

interface PilgrimManifest {
  id: string
  fullName: string
  nik: string
  passportNo: string
  packageTitle: string
  seatNumber: string
  paymentStatus: 'paid' | 'pending' | 'refund_requested'
  visaStatus: 'verified' | 'in_progress' | 'unsubmitted'
  luggageStatus: 'ready' | 'shipped' | 'delivered'
  phone: string
}

interface DocReviewItem {
  id: string
  pilgrimName: string
  docType: 'Paspor' | 'KTP' | 'Vaksin Meningitis'
  fileName: string
  uploadedAt: string
  status: 'pending' | 'approved' | 'rejected'
}

interface RefundRequest {
  id: string
  bookingRef: string
  pilgrimName: string
  amount: number
  reason: string
  requestedAt: string
  status: 'pending_review' | 'approved' | 'rejected'
}

interface AuditLog {
  id: string
  action: string
  actor: string
  timestamp: string
  ip: string
}

export const AdminDashboard: React.FC = () => {
  const { t, language } = useLanguage()
  const toast = useToast()

  // Tab State
  const [activeTab, setActiveTab] = useState<'manifest' | 'inventory' | 'verification' | 'refunds' | 'audit'>('manifest')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [packageFilter, setPackageFilter] = useState<string>('all')
  
  // Milestone 9 QA Empty State Toggle
  const [isQaEmptyMode, setIsQaEmptyMode] = useState<boolean>(false)

  // Rejection Modal State
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false)
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState<string>('Foto blur atau terkena pantulan cahaya blitz. Mohon foto ulang di atas meja datar.')

  // Simulated Manifest Data
  const [manifest, setManifest] = useState<PilgrimManifest[]>([
    { id: 'ABI-001', fullName: 'H. Ahmad Zubair bin Hasan', nik: '3174092819200001', passportNo: 'X1029485', packageTitle: 'Umrah Executive Ramadhan 1447H', seatNumber: 'Gerbong 2 - 14A', paymentStatus: 'paid', visaStatus: 'verified', luggageStatus: 'delivered', phone: '081234567891' },
    { id: 'ABI-002', fullName: 'Hj. Fatimah Zahra binti Rasyid', nik: '3174092819200002', passportNo: 'X1029486', packageTitle: 'Umrah Executive Ramadhan 1447H', seatNumber: 'Gerbong 2 - 14B', paymentStatus: 'paid', visaStatus: 'in_progress', luggageStatus: 'shipped', phone: '081234567892' },
    { id: 'ABI-003', fullName: 'dr. Muhammad Farhan, Sp.PD', nik: '3201091820190004', passportNo: 'B9928102', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', seatNumber: 'Gerbong 3 - 04C', paymentStatus: 'paid', visaStatus: 'verified', luggageStatus: 'ready', phone: '081345678901' },
    { id: 'ABI-004', fullName: 'Ir. H. Zulkifli Rasyid M.Sc', nik: '3171029384910009', passportNo: 'C8819204', packageTitle: 'Umrah Executive Ramadhan 1447H', seatNumber: 'Gerbong 2 - 15A', paymentStatus: 'paid', visaStatus: 'verified', luggageStatus: 'delivered', phone: '081987654321' },
    { id: 'ABI-005', fullName: 'Ibu Siti Aminah (Keluarga Farhan)', nik: '3201091820190005', passportNo: 'B9928103', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', seatNumber: 'Gerbong 3 - 04D', paymentStatus: 'pending', visaStatus: 'unsubmitted', luggageStatus: 'ready', phone: '081345678902' }
  ])

  // Simulated Document Verification Queue
  const [docQueue, setDocQueue] = useState<DocReviewItem[]>([
    { id: 'DOC-101', pilgrimName: 'H. Zulkifli Rasyid', docType: 'Paspor', fileName: 'paspor_zulkifli_2026.pdf', uploadedAt: '26 Juli 2026, 14:20 WIB', status: 'pending' },
    { id: 'DOC-102', pilgrimName: 'Hj. Fatimah Zahra', docType: 'Vaksin Meningitis', fileName: 'sertifikat_satusehat_fatimah.png', uploadedAt: '26 Juli 2026, 16:45 WIB', status: 'pending' },
    { id: 'DOC-103', pilgrimName: 'Ibu Siti Aminah', docType: 'KTP', fileName: 'ktp_aminah_clear.jpg', uploadedAt: '25 Juli 2026, 19:10 WIB', status: 'approved' },
    { id: 'DOC-104', pilgrimName: 'H. Ahmad Zubair', docType: 'Paspor', fileName: 'paspor_zubair_verified.pdf', uploadedAt: '20 Juli 2026, 09:30 WIB', status: 'approved' }
  ])

  // Simulated Refund Requests
  const [refunds, setRefunds] = useState<RefundRequest[]>([
    { id: 'REF-801', bookingRef: 'VIP-8899-RAMADHAN', pilgrimName: 'Bapak Hendra Wijaya', amount: 42500000, reason: 'Kondisi kesehatan mendadak tidak memungkinkan terbang (Surat Dokter Terlampir)', requestedAt: '24 Juli 2026', status: 'pending_review' }
  ])

  // Simulated Audit Logs
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([
    { id: 'LOG-901', action: 'EXPORT_FLIGHT_MANIFEST_CSV (Saudia Direct Flight SV815)', actor: 'Ustadz Farid (Head Admin HQ)', timestamp: '26 Juli 2026 - 18:40:12 WIB', ip: '192.168.10.45' },
    { id: 'LOG-902', action: 'VERIFY_DOCUMENT_PASSPORT (Success - H. Ahmad Zubair)', actor: 'Admin Verifikasi Kemenag', timestamp: '26 Juli 2026 - 15:10:04 WIB', ip: '172.16.0.12' },
    { id: 'LOG-903', action: 'DISPATCH_LUGGAGE_VIP_COURIER (Koper Fiber & Kit Manasik -> Oberoi Group)', actor: 'Staff Gudang Logistik HQ', timestamp: '25 Juli 2026 - 11:22:50 WIB', ip: '192.168.10.88' },
    { id: 'LOG-904', action: 'GENERATE_MIDTRANS_SNAP_TOKEN (ID #ABI-VIP-8812 - Rp 85.000.000)', actor: 'System Auto-Gateway', timestamp: '24 Juli 2026 - 20:01:19 WIB', ip: '10.0.0.1' }
  ])

  // Filtered Manifest
  const filteredManifest = useMemo(() => {
    return manifest.filter(item => {
      const matchesSearch = item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.nik.includes(searchQuery) || 
                            item.passportNo.toLowerCase().includes(searchQuery.toLowerCase())
      if (packageFilter === 'all') return matchesSearch
      return matchesSearch && item.packageTitle.toLowerCase().includes(packageFilter.toLowerCase())
    })
  }, [manifest, searchQuery, packageFilter])

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  // Action Handlers
  const handleExportManifest = () => {
    toast.success(
      t('📑 File Manifest Penerbangan (Kemenag / Saudia) Terunduh!', '📑 Official Flight Manifest CSV Exported!'),
      t('Siap dikirim ke sistem kepabeanan dan imigrasi Kedutaan Besar.', 'Ready for submission to Embassy border control systems.')
    )
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      action: `EXPORT_MANIFEST_${packageFilter.toUpperCase()} (${filteredManifest.length} Pilgrims)`,
      actor: 'Admin Executive (Current User)',
      timestamp: `${new Date().toLocaleDateString('id-ID')} - ${new Date().toLocaleTimeString('id-ID')} WIB`,
      ip: '127.0.0.1'
    }
    setAuditLogs([newLog, ...auditLogs])
  }

  const handleUpdateLuggage = (id: string, newStatus: 'ready' | 'shipped' | 'delivered') => {
    setManifest(manifest.map(m => m.id === id ? { ...m, luggageStatus: newStatus } : m))
    toast.info(t(`Status perlengkapan jamaah ${id} diperbarui!`, `Luggage status for ${id} updated!`))
  }

  const handleApproveDoc = (id: string) => {
    setDocQueue(docQueue.map(d => d.id === id ? { ...d, status: 'approved' } : d))
    toast.success(
      t('✓ Dokumen Berhasil Diverifikasi!', '✓ Document Verified Successfully!'),
      t('Notifikasi verifikasi telah dikirimkan ke WhatsApp jamaah bersangkutan.', 'Verification notification sent via WhatsApp.')
    )
  }

  const handleOpenRejectModal = (id: string) => {
    setSelectedDocId(id)
    setIsRejectModalOpen(true)
  }

  const handleConfirmReject = () => {
    if (selectedDocId) {
      setDocQueue(docQueue.map(d => d.id === selectedDocId ? { ...d, status: 'rejected' } : d))
      setIsRejectModalOpen(false)
      toast.warning(
        t('❌ Dokumen Ditolak & Diminta Re-upload', '❌ Document Rejected & Re-upload Requested'),
        t(`Alasan: "${rejectReason}" terkirim ke Portal Jamaah.`, `Reason dispatched to Pilgrim Portal.`)
      )
    }
  }

  const handleApproveRefund = (id: string) => {
    setRefunds(refunds.map(r => r.id === id ? { ...r, status: 'approved' } : r))
    toast.success(
      t('💵 Pengajuan Refund Disetujui & Diteruskan ke Midtrans', '💵 Refund Request Approved & Forwarded to Gateway'),
      t('Dana akan dikembalikan via sistem rekening asal dalam 3x24 jam kerja.', 'Funds will settle back to origin account within 3 working days.')
    )
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body pb-28 selection:bg-[#5B4FE8] selection:text-white">
      
      {/* Background Lighting */}
      <div className="fixed top-0 left-1/3 w-[600px] h-[600px] bg-[#5B4FE8]/15 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] bg-[#D4A24E]/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Admin HQ Top Bar */}
      <div className="bg-[#14121F] border-b border-white/15 px-6 sm:px-10 py-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-3 py-1 rounded-full border border-[#D4A24E]/30">
              <ShieldCheck className="w-4 h-4 text-[#D4A24E]" />
              <span>{t('AJAK ABI TRAVEL • ADMIN COMMAND CENTER', 'AJAK ABI TRAVEL • ADMIN COMMAND CENTER')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white tracking-tight">
              {t('Portal Pengelolaan Keberangkatan HQ', 'Executive Operations & Manifest Command')}
            </h1>
            <p className="text-sm text-zinc-300">
              {t('Otoritas penuh Kemenag PPIU No. U.448/2024 • Sinkronisasi sistem penerbangan & logistik hotel Makkah-Madinah.', 'Full Ministry oversight • Direct synchronization with airline manifests and logistics vaults.')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Milestone 9 QA Empty State Toggle */}
            <button
              onClick={() => {
                setIsQaEmptyMode(!isQaEmptyMode)
                toast.info(!isQaEmptyMode ? '🧪 QA: Menimpa dasbor dengan status Data Nihil' : '✓ QA: Menempa kembali data operasional aktif')
              }}
              className={`px-3.5 py-2.5 rounded-xl border font-mono font-bold text-xs transition-all cursor-pointer flex items-center gap-1.5 ${
                isQaEmptyMode ? 'bg-amber-500/20 text-amber-300 border-amber-500/50' : 'bg-white/5 text-zinc-400 border-white/15 hover:text-white hover:bg-white/10'
              }`}
            >
              <FlaskConical className="w-4 h-4 text-amber-400" />
              <span>{isQaEmptyMode ? '🧪 QA: DATA NIHIL (ON)' : '🧪 QA: TOGGLE EMPTY STATE'}</span>
            </button>

            <div className="p-3 rounded-2xl bg-[#1C182B] border border-white/10 text-right">
              <span className="text-[11px] text-zinc-400 font-mono block">{t('TOTAL JAMAAH AKTIF', 'ACTIVE PILGRIM ROSTER')}</span>
              <span className="text-2xl font-bold font-heading text-white">{isQaEmptyMode ? '0' : manifest.length} <span className="text-xs font-normal text-[#D4A24E]">Kursi VIP</span></span>
            </div>
            <Button variant="gold" size="md" onClick={handleExportManifest} disabled={isQaEmptyMode} icon={<Download className="w-4 h-4" />}>
              {t('Export Manifest CSV', 'Export Manifest CSV')}
            </Button>
          </div>
        </div>
      </div>

      {/* Main Navigation Workspace Tabs */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 mt-8 space-y-8">
        
        <div className="flex flex-wrap items-center gap-2 border-b border-white/10 pb-4 text-sm font-bold font-heading">
          <button
            onClick={() => setActiveTab('manifest')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'manifest' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/35' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Users className="w-4 h-4 text-[#D4A24E]" />
            <span>{t('1. Manifest & Roster Jamaah', '1. Manifest & Roster')}</span>
            <Badge variant="gold" size="sm" className="!text-[10px] !py-0 !px-1.5">{isQaEmptyMode ? 0 : filteredManifest.length}</Badge>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'inventory' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/35' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Package className="w-4 h-4 text-amber-400" />
            <span>{t('2. Logistik & Perlengkapan Koper', '2. Luggage & Kit Inventory')}</span>
          </button>

          <button
            onClick={() => setActiveTab('verification')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'verification' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/35' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <FileCheck className="w-4 h-4 text-emerald-400" />
            <span>{t('3. Verifikasi Paspor & KTP', '3. Document Verification')}</span>
            {!isQaEmptyMode && docQueue.filter(d => d.status === 'pending').length > 0 && (
              <span className="w-5 h-5 rounded-full bg-red-500 text-white font-mono font-bold text-xs flex items-center justify-center animate-pulse">
                {docQueue.filter(d => d.status === 'pending').length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('refunds')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'refunds' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/35' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <RotateCcw className="w-4 h-4 text-[#A89FF5]" />
            <span>{t('4. Refund & Kebijakan Force Majeure', '4. Refund Management')}</span>
          </button>

          <button
            onClick={() => setActiveTab('audit')}
            className={`px-5 py-3 rounded-2xl transition-all cursor-pointer flex items-center gap-2 ${activeTab === 'audit' ? 'bg-[#5B4FE8] text-white shadow-lg shadow-[#5B4FE8]/35' : 'bg-[#171426] text-zinc-400 hover:text-white border border-white/10'}`}
          >
            <Activity className="w-4 h-4 text-[#D4A24E]" />
            <span>{t('5. System Audit Log', '5. System Audit Log')}</span>
            <Badge variant="neutral" size="sm">SSL</Badge>
          </button>
        </div>

        {/* ─── TAB 1: FLIGHT MANIFEST & PILGRIM ROSTER ─── */}
        {activeTab === 'manifest' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Manifest Jamaah Masih Kosong", "No Pilgrims Registered in Manifest Roster")}
                description={t(
                  "Saat ini belum ada jamaah yang menyelesaikan pembayaran di paket keberangkatan manapun. Saat bertransaksi via Midtrans, data NIK dan paspor akan muncul otomatis di sini.",
                  "No confirmed reservations detected across any travel package. When pilgrims complete checkout, flight roster data feeds here automatically."
                )}
                actionLabel={t("Kirim Undangan Daftar Via Portal Agent", "Dispatch Registration Invitations via Agent Portal")}
                onAction={() => window.location.href = '/portal/agent'}
                icon={<Users className="w-12 h-12 text-[#D4A24E]" />}
              />
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
              <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-white/10 pb-6">
                <div>
                  <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Roster Resmi Keberangkatan', 'Official Departure Roster')}</span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Manifest Penerbangan & Hotel Bintang 5', 'Flight & 5-Star Hotel Manifest')}</h2>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative w-64">
                    <Search className="w-4 h-4 absolute left-3.5 top-3 text-zinc-400 pointer-events-none" />
                    <input 
                      type="text" 
                      placeholder={t("Cari Nama, NIK, atau Paspor...", "Search Name, NIK, Passport...")}
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full h-10 bg-[#1A1629] text-white text-xs rounded-xl pl-10 pr-3 border border-white/20 focus:border-[#D4A24E] focus:outline-none"
                    />
                  </div>

                  <select
                    value={packageFilter}
                    onChange={(e) => setPackageFilter(e.target.value)}
                    className="h-10 bg-[#1A1629] text-white text-xs rounded-xl px-4 border border-white/20 focus:border-[#D4A24E] focus:outline-none cursor-pointer font-bold font-mono"
                  >
                    <option value="all">{t('Semua Paket Keberangkatan', 'All Departure Packages')}</option>
                    <option value="ramadhan">{t('VIP Ramadhan Makkah View', 'VIP Ramadan Makkah View')}</option>
                    <option value="reguler">{t('Reguler Eksklusif Musim Dingin', 'Regular Exclusive Autumn')}</option>
                  </select>
                </div>
              </div>

              {/* Manifest Table */}
              <div className="overflow-x-auto rounded-2xl border border-white/15">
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
              </div>

              <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-400 pt-2 font-mono">
                <span>✓ Data dilindungi enkripsi SSL Supabase Row-Level-Security (RLS).</span>
                <span>Total Jamaah Menampilkan: {filteredManifest.length} dari {manifest.length} Unit Kursi</span>
              </div>
            </div>
          )
        )}

        {/* ─── TAB 2: INVENTORY & LUGGAGE LOGISTICS ─── */}
        {activeTab === 'inventory' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Gudang Inventaris & Logistik Masih Kosong", "Luggage & Ihram Inventory Vaults Empty")}
                description={t(
                  "Stok koper fiber VIP 24-inch, kain Ihram batik eksekutif, dan buku panduan manasik belum dikonversi ke dalam sistem pelacakan otomatis.",
                  "Luggage allotments and batik packages have not yet been registered for the current departure season."
                )}
                actionLabel={t("Alokasi 120 Unit Koper dari Pabrikan HQ", "Allocate 120 Units from Manufacturing HQ")}
                onAction={() => setIsQaEmptyMode(false)}
                icon={<Package className="w-12 h-12 text-amber-400" />}
              />
            </div>
          ) : (
            <div className="space-y-8">
              {/* Top Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-6 rounded-3xl bg-[#161324] border border-[#D4A24E]/40 shadow-xl space-y-2">
                  <span className="text-xs font-bold text-zinc-400 font-mono uppercase">KOPER FIBER VIP 24-INCH</span>
                  <p className="text-3xl font-heading font-bold text-white">120 <span className="text-sm font-normal text-[#D4A24E]">Unit Stok Ready</span></p>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
                    <div className="bg-[#D4A24E] h-full w-[80%]" />
                  </div>
                  <p className="text-xs text-emerald-400 pt-1 font-semibold">✓ 96 Unit dialokasikan ke Jamaah Lunas</p>
                </div>

                <div className="p-6 rounded-3xl bg-[#161324] border border-[#5B4FE8]/40 shadow-xl space-y-2">
                  <span className="text-xs font-bold text-zinc-400 font-mono uppercase">PERLENGKAPAN KAIN IHRAM & BATIK EXCLUSIVE</span>
                  <p className="text-3xl font-heading font-bold text-white">150 <span className="text-sm font-normal text-[#5B4FE8]">Set Ready</span></p>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
                    <div className="bg-[#5B4FE8] h-full w-[90%]" />
                  </div>
                  <p className="text-xs text-zinc-300 pt-1 font-semibold">✓ Siap dikemas dalam boks suvenir Ajak Abi</p>
                </div>

                <div className="p-6 rounded-3xl bg-[#161324] border border-emerald-500/40 shadow-xl space-y-2">
                  <span className="text-xs font-bold text-zinc-400 font-mono uppercase">BUKU PANDUAN MANASIK & AUDIO DO'A</span>
                  <p className="text-3xl font-heading font-bold text-white">200 <span className="text-sm font-normal text-emerald-400">Eksemplar</span></p>
                  <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden mt-3">
                    <div className="bg-emerald-500 h-full w-[100%]" />
                  </div>
                  <p className="text-xs text-emerald-400 pt-1 font-semibold">✓ Telah melewati verifikasi Dewan Ustadz</p>
                </div>
              </div>

              {/* Luggage Dispatch Tracker Table */}
              <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
                <div className="border-b border-white/10 pb-4 flex justify-between items-center">
                  <h3 className="text-xl font-heading font-bold text-white">{t('Daftar Pengantaran Koper ke Alamat Jamaah', 'Luggage & Kit Dispatch Control')}</h3>
                  <Badge variant="info">Kurir Eksekutif Terjamin Asuransi</Badge>
                </div>

                <div className="overflow-x-auto rounded-2xl border border-white/15">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 text-xs uppercase">
                        <th className="p-4">Jamaah</th>
                        <th className="p-4">Alamat & Nomor Telepon</th>
                        <th className="p-4">Status Pengantaran Koper</th>
                        <th className="p-4 text-right">Tindakan Admin (Sync Live Tracker)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10">
                      {manifest.map((m) => (
                        <tr key={m.id} className="hover:bg-white/5">
                          <td className="p-4 font-bold text-white">{m.fullName}</td>
                          <td className="p-4 text-zinc-300 font-mono text-xs">Jl. Sudirman Raya No. 45, Jakarta • {m.phone}</td>
                          <td className="p-4">
                            <Badge 
                              variant={m.luggageStatus === 'delivered' ? 'success' : m.luggageStatus === 'shipped' ? 'gold' : 'neutral'} 
                              className="!font-bold font-mono !text-xs"
                            >
                              {m.luggageStatus === 'delivered' ? '✓ TERKIRIM & DITERIMA' : m.luggageStatus === 'shipped' ? '🚚 DALAM PENGIRIMAN' : '📦 SIAP DIKEMAS HQ'}
                            </Badge>
                          </td>
                          <td className="p-4 text-right space-x-2">
                            <Button 
                              size="sm" 
                              variant={m.luggageStatus === 'shipped' ? 'gold' : 'secondary'}
                              onClick={() => handleUpdateLuggage(m.id, 'shipped')}
                              className="!text-xs"
                            >
                              🚚 {t('Tandai Dikirim', 'Mark Shipped')}
                            </Button>
                            <Button 
                              size="sm" 
                              variant={m.luggageStatus === 'delivered' ? 'primary' : 'secondary'}
                              onClick={() => handleUpdateLuggage(m.id, 'delivered')}
                              className="!text-xs !bg-emerald-600 hover:!bg-emerald-500 !text-white"
                            >
                              ✓ {t('Tandai Diterima', 'Mark Delivered')}
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )
        )}

        {/* ─── TAB 3: DOCUMENT VERIFICATION WORKBENCH ─── */}
        {activeTab === 'verification' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Tidak Ada Dokumen Dalam Antrean Review", "Zero Pending Document Verifications")}
                description={t(
                  "Seluruh paspor, KTP, dan sertifikat vaksin Meningitis jamaah telah tuntas diverifikasi oleh tim Admin Kemenag HQ. Antrean bersih.",
                  "All uploaded traveler passport scans and meningitis health books have been examined and cleared by admin reviewers."
                )}
                actionLabel={t("Refresh Antrean dari Supabase Storage", "Refresh Queue from Supabase Storage")}
                onAction={() => setIsQaEmptyMode(false)}
                icon={<FileCheck className="w-12 h-12 text-emerald-400" />}
              />
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
              <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Antrean Verifikasi Kemenag & Kedutaan', 'Ministry & Embassy Verification Queue')}</span>
                  <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Persetujuan Berkas Paspor, KTP, & Vaksin', 'Document Approval & Review Workbench')}</h2>
                </div>
                <Badge variant="gold" dot className="!text-xs font-mono font-bold">
                  {docQueue.filter(d => d.status === 'pending').length} Dokumen Menunggu Review Admin
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {docQueue.map((doc) => (
                  <div key={doc.id} className="p-6 rounded-3xl bg-[#1C182B] border border-white/15 flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden group hover:border-[#D4A24E]/60 transition-all">
                    
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#D4A24E] bg-white/5 px-3 py-1 rounded-xl border border-white/10 uppercase">
                          📁 {doc.docType}
                        </span>
                        <Badge 
                          variant={doc.status === 'approved' ? 'success' : doc.status === 'rejected' ? 'danger' : 'warning'}
                          className="!text-xs font-bold"
                        >
                          {doc.status === 'approved' ? '✓ TERVERIFIKASI' : doc.status === 'rejected' ? '❌ DITOLAK (REUPLOAD)' : '⏳ MENUNGGU REVIEW'}
                        </Badge>
                      </div>

                      <h4 className="text-xl font-heading font-bold text-white">{doc.pilgrimName}</h4>
                      <p className="text-xs text-zinc-400 font-mono">Nama File: <span className="text-[#D4A24E] font-medium">{doc.fileName}</span></p>
                      <p className="text-xs text-zinc-400">Diunggah: {doc.uploadedAt}</p>

                      <div className="p-3 rounded-2xl bg-[#14121F] border border-white/10 flex items-center justify-between text-xs text-zinc-300">
                        <span className="font-mono flex items-center gap-1.5">🔒 Supabase Encypted Blob</span>
                        <a href="#" onClick={(e) => { e.preventDefault(); toast.info(`Melihat pratinjau aman ${doc.fileName}`); }} className="text-[#D4A24E] hover:underline font-bold">
                          {t('👁️ Buka Pratinjau Dokumen', '👁️ Open Secure Preview')}
                        </a>
                      </div>
                    </div>

                    {/* Actions Bar */}
                    <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                      <Button 
                        variant="primary" 
                        size="sm" 
                        fullWidth 
                        disabled={doc.status === 'approved'}
                        onClick={() => handleApproveDoc(doc.id)}
                        className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !font-bold !text-xs shadow-lg"
                        icon={<CheckCircle2 className="w-4 h-4" />}
                      >
                        {t('Setujui & Verifikasi', 'Approve & Verify')}
                      </Button>
                      <Button 
                        variant="danger" 
                        size="sm" 
                        fullWidth 
                        disabled={doc.status === 'rejected'}
                        onClick={() => handleOpenRejectModal(doc.id)}
                        className="!text-xs !font-bold"
                        icon={<XCircle className="w-4 h-4" />}
                      >
                        {t('Tolak & Re-upload', 'Reject & Re-upload')}
                      </Button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {/* ─── TAB 4: REFUND MANAGEMENT & FORCE MAJEURE ─── */}
        {activeTab === 'refunds' && (
          isQaEmptyMode ? (
            <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Tidak Ada Pengajuan Refund Yang Tertunda", "No Refund or Cancellation Claims Detected")}
                description={t(
                  "Tidak terdapat pengajuan pengembalian dana atau pembatalan medis Force Majeure dari jamaah aktif. Seluruh rombongan terverifikasi sehat dan terkonfirmasi berangkat.",
                  "Zero cancellation claims or force majeure medical refund disputes have been submitted across our current passenger groups."
                )}
                actionLabel={t("Tutup Filter & Kembali Ke Manifest", "Close Filter & View Active Manifest")}
                onAction={() => setActiveTab('manifest')}
                icon={<RotateCcw className="w-12 h-12 text-[#A89FF5]" />}
              />
            </div>
          ) : (
            <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8">
              <div className="border-b border-white/10 pb-6 space-y-2">
                <span className="text-xs font-bold text-[#A89FF5] font-mono uppercase">{t('Keuangan & Perlindungan Hak Jamaah Kemenag', 'Ministry Consumer Protection & Treasury')}</span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Pengelolaan Refund & Pembatalan Force Majeure', 'Refund Requests & Force Majeure Administration')}</h2>
                <p className="text-sm text-zinc-400">{t('Pengembalian dana untuk kondisi darurat medis atau force majeure mengaju pada pedoman Kemenag PPIU No. U.448/2024 terintegrasi Midtrans Refund.', 'Medical or force majeure cancellation claims processed seamlessly back through initial Virtual Account paths.')}</p>
              </div>

              <div className="space-y-6">
                {refunds.map((ref) => (
                  <div key={ref.id} className="p-7 rounded-3xl bg-[#1C182B] border border-red-500/30 shadow-2xl space-y-5">
                    <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-white/10 pb-4">
                      <div>
                        <Badge variant={ref.status === 'approved' ? 'success' : 'warning'} className="mb-2">
                          {ref.status === 'approved' ? '✓ REFUND DISETUJUI & DIPROSES' : '⏳ PENGUJI MEDIS & REVIEW HQ'}
                        </Badge>
                        <h4 className="text-xl font-heading font-bold text-white">{ref.pilgrimName} <span className="text-sm font-normal text-zinc-400 font-mono">({ref.bookingRef})</span></h4>
                      </div>
                      <div className="sm:text-right">
                        <span className="text-xs text-zinc-400 font-mono block uppercase">{t('Nominal Pengembalian:', 'Claim Amount:')}</span>
                        <span className="text-2xl font-bold font-heading text-[#D4A24E]">{formatIDR(ref.amount)}</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-[#14121F] border border-white/10 text-xs sm:text-sm text-zinc-200 leading-relaxed">
                      <p className="text-[#D4A24E] font-bold font-mono mb-1">💬 ALASAN PEMBATALAN / FORCE MAJEURE:</p>
                      <p>"{ref.reason}"</p>
                      <span className="text-[11px] text-zinc-500 block mt-2 font-mono">Diajukan pada tanggal: {ref.requestedAt} • Surat Keterangan Dokter RSUD Terlampir di sistem.</span>
                    </div>

                    {ref.status === 'pending_review' && (
                      <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" size="md" onClick={() => toast.warning('Pengajuan ditinjau ulang oleh tim Legal HQ.')}>
                          🔒 {t('Tunda / Minta Dokumen Medis Tambahan', 'Request Further Proof')}
                        </Button>
                        <Button variant="gold" size="md" onClick={() => handleApproveRefund(ref.id)} className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !font-bold">
                          ✓ {t('Setujui Refund (Cairkan via Midtrans)', 'Approve Refund Gateway Settle')}
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {/* ─── TAB 5: SYSTEM AUDIT LOG ─── */}
        {activeTab === 'audit' && (
          <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-5 flex justify-between items-center">
              <div>
                <span className="text-xs font-bold text-emerald-400 font-mono uppercase">Keamanan & Keutuhan Sistem Database</span>
                <h3 className="text-2xl font-heading font-bold text-white">System Audit Trail & Log Otoritas Admin</h3>
              </div>
              <Badge variant="success" dot className="font-mono">Real-Time Write Protection</Badge>
            </div>

            <div className="space-y-3 font-mono text-xs sm:text-sm">
              {auditLogs.map((log) => (
                <div key={log.id} className="p-4 rounded-2xl bg-[#14121F] border border-white/10 flex flex-col sm:flex-row justify-between sm:items-center gap-3 hover:bg-white/5 transition-all">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-[#D4A24E]">{log.action}</span>
                      <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] text-zinc-300 font-bold">{log.id}</span>
                    </div>
                    <p className="text-xs text-zinc-300 font-body">Aktor Otoritas: <b className="text-white">{log.actor}</b> • IP Address: {log.ip}</p>
                  </div>
                  <span className="text-xs text-zinc-500 font-mono sm:text-right">{log.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ─── MODAL TOLAK DOKUMEN & KIRIM ALASAN ─── */}
      <Modal
        isOpen={isRejectModalOpen}
        onClose={() => setIsRejectModalOpen(false)}
        title={t("Tolak Berkas & Kirim Catatan Re-upload", "Reject Document & Send Re-upload Notes")}
        subtitle="Otomatis terkirim ke WhatsApp & Portal Dashboard Jamaah"
        maxWidth="md"
        variant="confirmation"
        confirmType="warning"
        confirmTitle={t("Konfirmasi Penolakan Dokumen", "Confirm Document Rejection")}
        confirmMessage={t("Pilih atau ketik alasan mengapa paspor/KTP jamaah ini kurang memenuhi kualifikasi Imigrasi agar mereka bisa segera memfoto ulang.", "Specify why the uploaded scan did not meet border control standards so the pilgrim can re-shoot.")}
        confirmText={t("❌ Tolak & Minta Re-upload", "❌ Reject & Request Re-upload")}
        onConfirm={handleConfirmReject}
      >
        <div className="mt-4 space-y-3 font-body text-white text-left">
          <Input 
            label={t("Alasan Penolakan untuk Jamaah", "Rejection Reason for Pilgrim")}
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
            placeholder="Foto blur / KTP terpotong bagian NIK..."
          />
          <div className="flex flex-wrap gap-2 pt-1 text-xs">
            <button type="button" onClick={() => setRejectReason("Foto paspor terkena pantulan blitz kamera. Mohon foto di ruangan terang tanpa blitz.")} className="p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-300 cursor-pointer">
              ⚡ Alasan: Pantulan Blitz
            </button>
            <button type="button" onClick={() => setRejectReason("Masa berlaku paspor kurang dari 7 bulan sebelum keberangkatan. Mohon perpanjang paspor ke Imigrasi.")} className="p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-zinc-300 cursor-pointer">
              📅 Alasan: Masa Berlaku Kurang Dari 7 Bulan
            </button>
          </div>
        </div>
      </Modal>

    </div>
  )
}

export default AdminDashboard
