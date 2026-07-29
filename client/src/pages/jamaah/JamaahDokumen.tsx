import React, { useState } from 'react'
import { FileText, Upload, CheckCircle2, Clock, AlertCircle, FlaskConical, ShieldCheck } from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface PilgrimDoc {
  type: 'Paspor' | 'KTP' | 'Vaksin Meningitis'
  fileName?: string
  status: 'verified' | 'in_progress' | 'unsubmitted' | 'rejected'
  notes?: string
}

export const JamaahDokumen: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [selectedDocType, setSelectedDocType] = useState<PilgrimDoc['type']>('Paspor')

  const [docs, setDocs] = useState<PilgrimDoc[]>([
    { type: 'Paspor', fileName: 'paspor_ahmad_zubair.pdf', status: 'verified' },
    { type: 'KTP', fileName: 'ktp_ahmad_zubair.jpg', status: 'verified' },
    { type: 'Vaksin Meningitis', fileName: undefined, status: 'unsubmitted', notes: 'Wajib menyertakan buku kuning ICV asli atau e-sertifikat SatuSehat.' }
  ])

  const handleFileUpload = (type: PilgrimDoc['type']) => {
    setDocs(docs.map(d => d.type === type ? { ...d, fileName: `upload_${type.toLowerCase()}_2026.pdf`, status: 'in_progress' } : d))
    toast.success(
      t(`📤 Berkas ${type} Berhasil Diunggah!`, `📤 ${type} Document Uploaded Successfully!`),
      t('Tim Admin Verifikasi Kemenag HQ akan memeriksa keabsahan berkas Anda dalam 24 jam.', 'HQ Ministry Verification Admin will inspect your file within 24 hours.')
    )
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Persiapan Visa & Keimigrasian Arab Saudi', 'Saudi Arabia Visa & Immigration Requirements')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Dokumen Keberangkatan Saya', 'My Departure Documents')}</h1>
        </div>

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
      </div>

      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Belum Ada Dokumen Unggahan Terdaftar", "No Travel Documents Uploaded")}
            description={t(
              "Anda belum mengunggah salinan paspor, KTP, maupun sertifikat vaksin meningitis. Pengurusan visa Umrah membutuhkan ketiga berkas ini paling lambat 30 hari sebelum jadwal keberangkatan.",
              "Please upload your passport scan, national ID, and meningitis certificate to initiate visa processing."
            )}
            actionLabel={t("Unggah Paspor Sekarang", "Upload Passport Now")}
            onAction={() => setIsQaEmptyMode(false)}
            icon={<FileText className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {docs.map((d) => (
            <div key={d.type} className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-xl flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold font-mono text-[#D4A24E]">📁 {d.type}</span>
                  <Badge 
                    variant={d.status === 'verified' ? 'success' : d.status === 'in_progress' ? 'gold' : 'danger'}
                    className="!text-xs font-bold"
                  >
                    {d.status === 'verified' ? '✓ TERVERIFIKASI' : d.status === 'in_progress' ? '⏳ SEDANG DIPERIKSA' : '⚠️ BELUM DIUNGGAH'}
                  </Badge>
                </div>

                <div className="p-4 rounded-2xl bg-[#1A1629] border border-white/10 text-xs">
                  {d.fileName ? (
                    <div className="space-y-1 font-mono">
                      <span className="text-zinc-500 block">FILE UNGGAHAN:</span>
                      <p className="text-white font-bold truncate">{d.fileName}</p>
                    </div>
                  ) : (
                    <p className="text-zinc-400 italic font-body">{d.notes || 'Belum ada file diunggah. Format PDF/JPG maksimal 5MB.'}</p>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <Button
                  variant={d.status === 'verified' ? 'secondary' : 'gold'}
                  size="md"
                  fullWidth
                  disabled={d.status === 'verified'}
                  onClick={() => handleFileUpload(d.type)}
                  icon={<Upload className="w-4 h-4" />}
                >
                  {d.status === 'verified' ? t('✓ Terverifikasi HQ', '✓ Verified by HQ') : t(`Unggah ${d.type} →`, `Upload ${d.type} →`)}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Security note */}
      <div className="p-5 rounded-2xl bg-[#14121F] border border-white/10 flex items-center gap-3 text-xs text-zinc-400 font-mono">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <span>Seluruh salinan identitas Anda disimpan secara terenkripsi menggunakan spesifikasi UU Pelindungan Data Pribadi (UU PDP No. 27/2022).</span>
      </div>
    </div>
  )
}

export default JamaahDokumen
