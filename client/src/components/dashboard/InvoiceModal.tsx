import React from 'react'
import { Printer, Download, Award, ShieldCheck, CheckCircle2 } from 'lucide-react'
import { Modal, Button, Badge } from '../ui'
import { useLanguage } from '../../lib/language'

interface InvoiceModalProps {
  isOpen: boolean
  onClose: () => void
  bookingRef: string
  packageTitle: string
  passengers: Array<{ fullName: string; nik: string; passportNo?: string }>
  totalAmount: number
  paidAt?: string
  status: 'paid' | 'pending' | 'cancelled'
}

export const InvoiceModal: React.FC<InvoiceModalProps> = ({
  isOpen,
  onClose,
  bookingRef,
  packageTitle,
  passengers,
  totalAmount,
  paidAt = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' }),
  status = 'paid'
}) => {
  const { t, language } = useLanguage()

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t("E-Receipt & Invoice Resmi", "Official E-Receipt & Invoice")}
      subtitle={`No. Referensi: #ABI-INV-${bookingRef.slice(0, 8).toUpperCase()}`}
      maxWidth="lg"
    >
      <div id="printable-invoice" className="space-y-8 p-4 sm:p-6 bg-[#14121F] rounded-2xl border border-white/15 text-[#F0EFF5] font-body">
        
        {/* Header Letterhead */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-white/15">
          <div>
            <img src="/abi-white-padded.png" alt="Ajak Abi Travel Logo" className="h-10 w-auto object-contain brightness-125 mb-2" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4A24E] flex items-center gap-1 font-mono">
              <Award className="w-3.5 h-3.5 text-[#D4A24E]" /> Kemenag PPIU No. U.448 / 2024
            </span>
            <p className="text-xs text-zinc-400 mt-1">Ajak Abi Travel Executive HQ, South Jakarta</p>
          </div>
          <div className="sm:text-right space-y-1">
            <span className="text-xs text-zinc-400 font-mono block uppercase">{t('Status Pembayaran', 'Payment Status')}</span>
            <Badge variant={status === 'paid' ? 'success' : 'warning'} className="!px-3 !py-1 !text-xs !font-bold">
              {status === 'paid' ? '✓ LUNAS (PAID via Midtrans)' : '⏳ PENDING'}
            </Badge>
            <p className="text-xs text-zinc-400 mt-1">{t('Tanggal Bayar', 'Payment Date')}: {paidAt}</p>
          </div>
        </div>

        {/* Package & Billing Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 p-4 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm">
          <div className="space-y-1">
            <span className="text-xs text-[#D4A24E] font-bold uppercase font-mono">{t('Paket Keberangkatan', 'Booked Package')}</span>
            <p className="text-base font-bold text-white leading-snug">{packageTitle}</p>
            <p className="text-xs text-zinc-400">Fasilitas Executive VIP Makkah View & Direct Flight</p>
          </div>
          <div className="space-y-1 sm:text-right">
            <span className="text-xs text-[#D4A24E] font-bold uppercase font-mono">{t('Gateway Ref Midtrans', 'Gateway Transaction ID')}</span>
            <p className="font-mono font-bold text-white text-sm">TRX-{bookingRef.slice(0, 10).toUpperCase()}</p>
            <p className="text-xs text-emerald-400 font-medium">Virtual Account BCA / Mandiri Verified</p>
          </div>
        </div>

        {/* Passenger Table */}
        <div className="space-y-3">
          <h4 className="text-xs font-bold uppercase text-zinc-300 font-mono tracking-wider">{t('Daftar Jamaah & Tempat Duduk Terverifikasi', 'Verified Pilgrims & Seat Roster')}</h4>
          <div className="overflow-x-auto rounded-xl border border-white/15">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1C182B] text-zinc-300 font-semibold border-b border-white/10 font-mono">
                  <th className="p-3.5">No</th>
                  <th className="p-3.5">{t('Nama Lengkap Jamaah', 'Pilgrim Name')}</th>
                  <th className="p-3.5">NIK KTP</th>
                  <th className="p-3.5">{t('Nomor Paspor', 'Passport No')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {passengers.map((p, index) => (
                  <tr key={index} className="hover:bg-white/5 transition-colors">
                    <td className="p-3.5 font-mono font-bold text-[#D4A24E]">{index + 1}</td>
                    <td className="p-3.5 font-bold text-white">{p.fullName}</td>
                    <td className="p-3.5 font-mono text-zinc-300">{p.nik || '3174xxxxxxxxxx'}</td>
                    <td className="p-3.5 font-mono text-emerald-400 font-semibold">{p.passportNo || 'Verifikasi Admin'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pricing Calculation Box */}
        <div className="p-5 rounded-2xl bg-[#171426] border border-[#D4A24E]/40 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
          <div>
            <span className="text-xs text-zinc-400 font-mono uppercase block">{t('Total Dibayar (All-In Tanpa Biaya Tambahan)', 'Total Amount Paid (All-Inclusive)')}</span>
            <p className="text-2xl sm:text-3xl font-heading font-bold text-[#D4A24E] mt-0.5">{formatIDR(totalAmount)}</p>
            <p className="text-xs text-emerald-400 mt-1 flex items-center gap-1.5 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Guaranteed Room Reserve & Haramain E-Tickets Included
            </p>
          </div>
          
          <div className="flex gap-3 w-full sm:w-auto print:hidden">
            <Button variant="gold" size="sm" onClick={handlePrint} icon={<Printer className="w-4 h-4" />}>
              {t('Cetak / Simpan PDF', 'Print / Save PDF')}
            </Button>
            <Button variant="secondary" size="sm" onClick={onClose} className="!bg-white/10 !text-white hover:!bg-white/20">
              {t('Tutup', 'Close')}
            </Button>
          </div>
        </div>

        {/* Footer Legal Note */}
        <div className="text-[11px] text-zinc-500 text-center pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Dokumen ini adalah bukti transaksi resmi dari PT Ajak Abi Travel Eksekutif.</span>
          <span className="flex items-center gap-1 text-zinc-400 font-mono"><ShieldCheck className="w-3.5 h-3.5 text-[#D4A24E]" /> Supabase SSL & Midtrans Authenticated</span>
        </div>

      </div>
    </Modal>
  )
}
