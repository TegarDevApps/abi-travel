import React, { useState } from 'react'
import { 
  FileCheck, 
  CheckCircle2, 
  XCircle, 
  FlaskConical, 
  ShieldCheck 
} from 'lucide-react'
import { Button, Badge, Modal, Input, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface DocReviewItem {
  id: string
  pilgrimName: string
  docType: 'Paspor' | 'KTP' | 'Vaksin Meningitis'
  fileName: string
  uploadedAt: string
  status: 'pending' | 'approved' | 'rejected'
}

export const AdminVerifikasi: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false)
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null)
  const [rejectReason, setRejectReason] = useState('Foto blur atau terkena pantulan cahaya blitz. Mohon foto ulang di atas meja datar.')

  const [docQueue, setDocQueue] = useState<DocReviewItem[]>([
    { id: 'DOC-101', pilgrimName: 'H. Zulkifli Rasyid', docType: 'Paspor', fileName: 'paspor_zulkifli_2026.pdf', uploadedAt: '26 Juli 2026, 14:20 WIB', status: 'pending' },
    { id: 'DOC-102', pilgrimName: 'Hj. Fatimah Zahra', docType: 'Vaksin Meningitis', fileName: 'sertifikat_satusehat_fatimah.png', uploadedAt: '26 Juli 2026, 16:45 WIB', status: 'pending' },
    { id: 'DOC-103', pilgrimName: 'Ibu Siti Aminah', docType: 'KTP', fileName: 'ktp_aminah_clear.jpg', uploadedAt: '25 Juli 2026, 19:10 WIB', status: 'approved' },
    { id: 'DOC-104', pilgrimName: 'H. Ahmad Zubair', docType: 'Paspor', fileName: 'paspor_zubair_verified.pdf', uploadedAt: '20 Juli 2026, 09:30 WIB', status: 'approved' }
  ])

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

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Antrean Verifikasi Kemenag & Kedutaan', 'Ministry & Embassy Verification Queue')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Persetujuan Berkas Paspor, KTP, & Vaksin', 'Document Approval & Review Workbench')}</h1>
        </div>

        <div className="flex items-center gap-3">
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

          <Badge variant="gold" dot className="!text-xs font-mono font-bold">
            {docQueue.filter(d => d.status === 'pending').length} Dokumen Pending
          </Badge>
        </div>
      </div>

      {/* Verification Queue Grid */}
      {isQaEmptyMode ? (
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {docQueue.map((doc) => (
            <div key={doc.id} className="p-6 rounded-3xl bg-[#161324] border border-white/15 flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden group hover:border-[#D4A24E]/60 transition-all">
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

                <h3 className="text-xl font-heading font-bold text-white">{doc.pilgrimName}</h3>
                <p className="text-xs text-zinc-400 font-mono">Nama File: <span className="text-[#D4A24E] font-medium">{doc.fileName}</span></p>
                <p className="text-xs text-zinc-400">Diunggah: {doc.uploadedAt}</p>

                <div className="p-3 rounded-2xl bg-[#14121F] border border-white/10 flex items-center justify-between text-xs text-zinc-300">
                  <span className="font-mono flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Supabase Encrypted Blob</span>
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
      )}

      {/* Rejection Modal */}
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

export default AdminVerifikasi
