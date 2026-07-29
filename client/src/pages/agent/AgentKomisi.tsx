import React, { useState } from 'react'
import { Wallet, CreditCard, ArrowUpRight, CheckCircle2, AlertCircle, ShieldCheck, FlaskConical } from 'lucide-react'
import { Button, Badge, Modal, Input, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface CommissionPayout {
  id: string
  amount: number
  bank: string
  accountNumber: string
  status: 'settled' | 'pending'
  requestedAt: string
}

export const AgentKomisi: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [isPayoutModalOpen, setIsPayoutModalOpen] = useState(false)
  const [bankAccount, setBankAccount] = useState('7123984019 (BSI Syariah)')
  const [payoutAmount, setPayoutAmount] = useState('15000000')

  const [payouts, setPayouts] = useState<CommissionPayout[]>([
    { id: 'PO-2026-001', amount: 9000000, bank: 'BSI Syariah', accountNumber: '7123984019', status: 'settled', requestedAt: '12 Juli 2026' },
    { id: 'PO-2026-002', amount: 6000000, bank: 'BSI Syariah', accountNumber: '7123984019', status: 'settled', requestedAt: '20 Juli 2026' }
  ])

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleRequestPayout = (e: React.FormEvent) => {
    e.preventDefault()
    const amt = parseInt(payoutAmount.replace(/\D/g, ''), 10)
    if (!amt || amt < 1000000) {
      toast.warning(t('Minimal pencairan komisi adalah Rp 1.000.000', 'Minimum commission payout is Rp 1,000,000'))
      return
    }

    const newPayout: CommissionPayout = {
      id: `PO-2026-00${payouts.length + 1}`,
      amount: amt,
      bank: 'BSI Syariah',
      accountNumber: bankAccount,
      status: 'pending',
      requestedAt: 'Baru saja'
    }

    setPayouts([newPayout, ...payouts])
    setIsPayoutModalOpen(false)
    toast.success(
      t('💳 Permintaan Pencairan Komisi Diajukan!', '💳 Commission Payout Request Submitted!'),
      t('Tim Keuangan HQ akan memverifikasi dan mentransfer dana ke rekening BSI Syariah Anda dalam 24 jam.', 'HQ Finance will verify and transfer funds to your BSI Syariah account within 24 hours.')
    )
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Keuangan & Pencairan Bagi Hasil Syariah', 'Sharia Commission Payout Control')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Komisi & Pencairan Dana Mitra', 'Partner Commissions & Payouts')}</h1>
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

          <Button 
            variant="gold" 
            size="md" 
            onClick={() => setIsPayoutModalOpen(true)}
            disabled={isQaEmptyMode}
            icon={<Wallet className="w-4 h-4" />}
          >
            {t('Ajukan Pencairan Ke BSI', 'Request Payout to BSI')}
          </Button>
        </div>
      </div>

      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Belum Ada Riwayat Komisi atau Pencairan", "Zero Commissions or Payouts Recorded")}
            description={t(
              "Komisi sebesar Rp 3.000.000 per jamaah VIP akan dikreditkan otomatis ke dompet kemitraan Anda segera setelah jamaah referral menyelesaikan pembayaran DP/Lunas.",
              "A commission of Rp 3,000,000 per VIP pilgrim is credited automatically as soon as your referral completes checkout."
            )}
            actionLabel={t("Lihat Kit Marketing Referral", "View Referral Marketing Kit")}
            onAction={() => window.location.href = '/dashboard/agent/referral'}
            icon={<Wallet className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <>
          {/* Commission Breakdown Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-r from-[#1A162B] to-[#161324] border border-[#D4A24E]/40 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold text-zinc-400 uppercase">TOTAL KOMISI TERSEDIA UNTUK DICAIRKAN</span>
              <p className="text-3xl sm:text-5xl font-heading font-bold text-[#D4A24E]">
                {formatIDR(15000000)}
              </p>
              <span className="text-xs text-emerald-400 font-semibold block">✓ Siap ditransfer ke rekening BSI Syariah Anda tanpa potongan</span>
            </div>

            <div className="flex flex-col gap-2 w-full md:w-auto">
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 text-xs font-mono">
                <span className="text-zinc-500 block">REKENING PENCAIRAN UTAMA:</span>
                <p className="text-white font-bold mt-0.5">BSI SYARIAH • 712-3984-019</p>
                <span className="text-zinc-400">a.n. Ustadz Farid Mitra Ajak Abi</span>
              </div>
            </div>
          </div>

          {/* Payout History */}
          <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <div className="border-b border-white/10 pb-4 flex justify-between items-center">
              <h2 className="text-xl font-heading font-bold text-white">{t('Riwayat Pencairan Komisi (Payouts)', 'Commission Payout History')}</h2>
              <Badge variant="success">Sharia Escrow Verified</Badge>
            </div>

            <div className="space-y-3 font-mono">
              {payouts.map((po) => (
                <div key={po.id} className="p-5 rounded-2xl bg-[#14121F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[#D4A24E] font-bold block">{po.id} • {po.requestedAt}</span>
                    <p className="text-white font-body text-base font-bold mt-1">Transfer {po.bank} ({po.accountNumber})</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-emerald-400">{formatIDR(po.amount)}</span>
                    <Badge variant={po.status === 'settled' ? 'success' : 'warning'}>
                      {po.status === 'settled' ? '✓ DICAIRKAN' : '⏳ DALAM PROSES HQ'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Request Payout Modal */}
      <Modal
        isOpen={isPayoutModalOpen}
        onClose={() => setIsPayoutModalOpen(false)}
        title={t("Ajukan Pencairan Komisi Mitra", "Request Commission Payout")}
        subtitle="Dana ditransfer langsung dari rekening Escrow HQ ke BSI Syariah Anda"
        maxWidth="md"
      >
        <form onSubmit={handleRequestPayout} className="mt-4 space-y-4 font-body text-left">
          <Input 
            label="Nomor Rekening Bank BSI Syariah / Mandiri"
            value={bankAccount}
            onChange={(e) => setBankAccount(e.target.value)}
            required
          />
          <Input 
            label="Nominal Pencairan (IDR)"
            value={payoutAmount}
            onChange={(e) => setPayoutAmount(e.target.value.replace(/\D/g, ''))}
            required
          />
          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 font-mono">
            ✓ Tanpa biaya transfer antar bank syariah. Dana cair maksimal 1x24 jam kerja.
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setIsPayoutModalOpen(false)}>
              {t('Batal', 'Cancel')}
            </Button>
            <Button variant="gold" type="submit" icon={<Wallet className="w-4 h-4" />}>
              {t('Konfirmasi Pencairan Dana', 'Confirm Payout Request')}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default AgentKomisi
