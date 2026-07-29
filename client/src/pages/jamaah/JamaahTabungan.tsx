import React, { useState } from 'react'
import { PiggyBank, PlusCircle, ArrowUpRight, CheckCircle2, ShieldCheck, FlaskConical } from 'lucide-react'
import { Button, Badge, Modal, Input, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface SavingsTransaction {
  id: string
  date: string
  amount: number
  method: string
  status: 'settled' | 'pending'
}

export const JamaahTabungan: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [isDepositModalOpen, setIsDepositModalOpen] = useState(false)
  const [depositAmount, setDepositAmount] = useState('5000000')

  const [currentSavings, setCurrentSavings] = useState(33750000)
  const targetSavings = 45000000

  const [transactions, setTransactions] = useState<SavingsTransaction[]>([
    { id: 'TB-001', date: '10 Juli 2026', amount: 15000000, method: 'Virtual Account BSI Syariah', status: 'settled' },
    { id: 'TB-002', date: '15 Juli 2026', amount: 10000000, method: 'Transfer m-Banking BCA', status: 'settled' },
    { id: 'TB-003', date: '22 Juli 2026', amount: 8750000, method: 'Virtual Account Mandiri Syariah', status: 'settled' }
  ])

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleDeposit = () => {
    const amt = parseInt(depositAmount.replace(/\D/g, ''), 10)
    if (!amt || amt < 500000) {
      toast.warning(t('Minimal setoran tabungan adalah Rp 500.000', 'Minimum savings deposit is Rp 500,000'))
      return
    }

    const newTx: SavingsTransaction = {
      id: `TB-00${transactions.length + 1}`,
      date: 'Baru saja',
      amount: amt,
      method: 'Simulasi VA Midtrans Sandbox',
      status: 'settled'
    }

    setTransactions([newTx, ...transactions])
    setCurrentSavings(prev => prev + amt)
    setIsDepositModalOpen(false)
    toast.success(
      t('✓ Setoran Tabungan Umrah Berhasil Ditambahkan!', '✓ Umrah Savings Deposit Added Successfully!'),
      t('Dana tersimpan aman dalam escrow account syariah Ajak Abi Travel.', 'Funds secured in Ajak Abi Sharia escrow vault.')
    )
  }

  const progressPct = Math.min(Math.round((currentSavings / targetSavings) * 100), 100)

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Rencana Keuangan Sharia Escrow', 'Sharia Escrow Financial Plan')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Tabungan Umrah & Haji Mandiri', 'Personal Umrah & Hajj Savings Vault')}</h1>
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
            onClick={() => setIsDepositModalOpen(true)}
            disabled={isQaEmptyMode}
            icon={<PlusCircle className="w-4 h-4" />}
          >
            {t('Setor Tabungan Baru', 'Make New Deposit')}
          </Button>
        </div>
      </div>

      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Belum Ada Rekening Tabungan Umrah Aktif", "No Umrah Savings Vault Opened Yet")}
            description={t(
              "Mulai langkah suci Anda dengan membuka rekening tabungan syariah tanpa riba. Setoran awal ringan mulai Rp 500.000 dengan fleksibilitas tanggal keberangkatan.",
              "Start your sacred journey by opening an interest-free Sharia savings vault with deposits starting at Rp 500,000."
            )}
            actionLabel={t("Buka Rekening & Setor Awal", "Open Vault & Make Initial Deposit")}
            onAction={() => { setIsQaEmptyMode(false); setIsDepositModalOpen(true); }}
            icon={<PiggyBank className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <>
          {/* Savings Vault Progress Card */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1A162B] via-[#161324] to-[#14121F] border border-[#D4A24E]/40 shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-zinc-400">TARGET TABUNGAN: UMRAH REGULER WINTER 1448H</span>
                <p className="text-3xl sm:text-5xl font-heading font-bold text-white mt-1">
                  {formatIDR(currentSavings)} <span className="text-base font-normal text-zinc-400">/ {formatIDR(targetSavings)}</span>
                </p>
              </div>
              <Badge variant="gold" className="!text-sm !py-2 !px-4">
                {progressPct}% Terkumpul
              </Badge>
            </div>

            <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-[#5B4FE8] via-[#D4A24E] to-[#D4A24E] h-full rounded-full transition-all duration-1000"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-zinc-300 font-mono">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> 100% Sharia Escrow Account BSI Syariah (Tanpa Potongan / Biaya Admin).</span>
              <span className="text-[#D4A24E] font-bold">Sisa kekurangan: {formatIDR(Math.max(targetSavings - currentSavings, 0))}</span>
            </div>
          </div>

          {/* Transactions History */}
          <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <h2 className="text-xl font-heading font-bold text-white">{t('Riwayat Setoran Tabungan', 'Savings Deposit History')}</h2>

            <div className="space-y-3 font-mono">
              {transactions.map((tx) => (
                <div key={tx.id} className="p-5 rounded-2xl bg-[#14121F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[#D4A24E] font-bold block">{tx.id} • {tx.date}</span>
                    <p className="text-white font-body text-base font-bold mt-1">{tx.method}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-emerald-400">+ {formatIDR(tx.amount)}</span>
                    <Badge variant="success">✓ SETTLED</Badge>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* Deposit Modal */}
      <Modal
        isOpen={isDepositModalOpen}
        onClose={() => setIsDepositModalOpen(false)}
        title={t("Setor Tabungan Umrah Syariah", "Deposit to Umrah Savings Vault")}
        subtitle="Virtual Account BSI Syariah • Konfirmasi Otomatis"
        maxWidth="md"
        variant="confirmation"
        confirmTitle={t("Konfirmasi Nominal Setoran", "Confirm Deposit Amount")}
        confirmMessage={t("Pilih atau ketik nominal dana yang ingin Anda tambahkan ke dalam saldo tabungan umrah Anda.", "Select or enter the deposit amount for your Umrah savings vault.")}
        confirmText={t("💳 Lanjut Transfer VA", "💳 Continue to VA Transfer")}
        onConfirm={handleDeposit}
      >
        <div className="mt-4 space-y-4 font-body text-left">
          <Input 
            label={t("Nominal Setoran (IDR)", "Deposit Amount (IDR)")}
            value={depositAmount}
            onChange={(e) => setDepositAmount(e.target.value.replace(/\D/g, ''))}
            placeholder="5000000"
          />
          <div className="grid grid-cols-3 gap-2 text-xs">
            {['1000000', '5000000', '10000000'].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setDepositAmount(amt)}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold cursor-pointer"
              >
                + {formatIDR(parseInt(amt, 10))}
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default JamaahTabungan
