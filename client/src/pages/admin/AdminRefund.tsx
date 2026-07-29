import React, { useState } from 'react'
import { CreditCard, CheckCircle2, AlertTriangle, FlaskConical } from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface RefundRequest {
  id: string
  pilgrimName: string
  packageTitle: string
  amount: number
  reason: string
  requestedAt: string
  status: 'pending' | 'approved' | 'rejected'
}

export const AdminRefund: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [refunds, setRefunds] = useState<RefundRequest[]>([
    {
      id: 'RF-2026-001',
      pilgrimName: 'Hj. Fatimah Zahra',
      packageTitle: 'Umrah Executive Ramadhan 1447H',
      amount: 42500000,
      reason: 'Sakit keras sebelum jadwal manasik (Surat Keterangan Rawat Inap RS Harapan Kita terlampir). Aturan 100% Refundable Force Majeure.',
      requestedAt: '24 Juli 2026, 11:30 WIB',
      status: 'pending'
    },
    {
      id: 'RF-2026-002',
      pilgrimName: 'Ibu Siti Aminah',
      packageTitle: 'Umrah Reguler Eksklusif Musim Dingin',
      amount: 45000000,
      reason: 'Pengalihan jadwal keberangkatan ke season berikutnya karena kendala cuti dinas.',
      requestedAt: '20 Juli 2026, 15:10 WIB',
      status: 'approved'
    }
  ])

  const handleApproveRefund = (id: string) => {
    setRefunds(refunds.map(r => r.id === id ? { ...r, status: 'approved' } : r))
    toast.success(
      t('✓ Pengembalian Dana (Refund) Disetujui!', '✓ Refund Request Approved!'),
      t('Dana akan diproses melalui rekening bank BSI Syariah jamaah dalam 2x24 jam.', 'Funds will be processed via BSI Syariah bank account within 2x24 hours.')
    )
  }

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Keuangan & Perlindungan Jamaah', 'Pilgrim Financial Protection')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Persetujuan Pengembalian Dana (Refunds)', 'Refund Request & Force Majeure Approvals')}</h1>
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

      {/* Refunds Queue */}
      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Tidak Ada Pengajuan Refund Dalam Sistem", "No Active Refund Requests")}
            description={t(
              "Seluruh jamaah terdaftar dalam kondisi sehat dan siap berangkat sesuai jadwal penerbangan direct. Belum ada klaim pengembalian dana atau pembatalan.",
              "All travelers are active and scheduled for non-stop departures. No cancellations or financial claims pending."
            )}
            actionLabel={t("Kembali Ke Roster Manifest", "Return to Roster Manifest")}
            onAction={() => window.location.href = '/dashboard/admin/manifest'}
            icon={<CreditCard className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <div className="space-y-6">
          {refunds.map((ref) => (
            <div key={ref.id} className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-xl flex flex-col md:flex-row justify-between gap-6 items-start md:items-center">
              <div className="space-y-2 max-w-2xl">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/20">
                    {ref.id}
                  </span>
                  <Badge variant={ref.status === 'approved' ? 'success' : 'warning'} className="!text-xs">
                    {ref.status === 'approved' ? '✓ REFUND DISETUJUI HQ' : '⏳ MENUNGGU REVIEW DIREKSI'}
                  </Badge>
                </div>
                <h3 className="text-xl font-heading font-bold text-white">{ref.pilgrimName} — <span className="text-[#D4A24E]">{formatIDR(ref.amount)}</span></h3>
                <p className="text-xs text-zinc-400 font-mono">{ref.packageTitle} • Diajukan: {ref.requestedAt}</p>
                <div className="p-3.5 rounded-2xl bg-[#1A1629] border border-white/10 text-xs text-zinc-300 leading-relaxed mt-2 flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><b>Alasan Klaim Jamaah:</b> {ref.reason}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
                <Button 
                  variant="gold" 
                  size="md" 
                  disabled={ref.status === 'approved'}
                  onClick={() => handleApproveRefund(ref.id)}
                  icon={<CheckCircle2 className="w-4 h-4" />}
                >
                  {ref.status === 'approved' ? '✓ Telah Disetujui' : t('Setujui 100% Refund', 'Approve 100% Refund')}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminRefund
