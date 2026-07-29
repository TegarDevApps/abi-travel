import React, { useState } from 'react'
import { Link2, Users, QrCode, Download, Share2, ShieldCheck, FlaskConical } from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface ReferredPilgrim {
  id: string
  fullName: string
  packageTitle: string
  status: 'paid' | 'pending'
  commission: number
  registeredDate: string
}

export const AgentReferral: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)

  const [roster] = useState<ReferredPilgrim[]>([
    { id: 'REF-001', fullName: 'H. Ahmad Zubair bin Hasan', packageTitle: 'Umrah Executive Ramadhan 1447H', status: 'paid', commission: 3000000, registeredDate: '10 Juli 2026' },
    { id: 'REF-002', fullName: 'Hj. Fatimah Zahra binti Rasyid', packageTitle: 'Umrah Executive Ramadhan 1447H', status: 'paid', commission: 3000000, registeredDate: '10 Juli 2026' },
    { id: 'REF-003', fullName: 'dr. Muhammad Farhan, Sp.PD', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', status: 'pending', commission: 3000000, registeredDate: '15 Juli 2026' }
  ])

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleDownloadFlyer = () => {
    toast.success(
      t('🖼️ Kit Marketing PDF & Flyer Berhasil Diunduh!', '🖼️ Marketing Flyer Kit Downloaded!'),
      t('Siap dibagikan ke media sosial atau diprint untuk presentasi pengajian.', 'Ready for social media sharing or printed presentations.')
    )
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-emerald-400 uppercase">{t('Roster Jamaah Kemitraan & Kit Marketing', 'Referred Pilgrim Roster & Marketing Kit')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Referral Saya & Alat Promosi QR', 'My Referrals & Promotional QR Toolkit')}</h1>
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

      {/* QR Code & Marketing Kit Card */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-[#1A162B] to-[#14121F] border border-white/15 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-8 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-3 py-1 rounded-full border border-[#D4A24E]/30">
            <QrCode className="w-4 h-4" /> KODE QR PROMOSI EKSKLUSIF AGEN
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            {t('Unduh Kit Marketing Digital & Flyer Ber-QR', 'Download Digital Marketing Kit & QR Flyers')}
          </h2>
          <p className="text-sm text-zinc-300 leading-relaxed max-w-2xl">
            {t(
              'Gunakan brosur digital beresolusi tinggi dengan Kode QR dan Kode Agen Anda tertanam otomatis. Calon jamaah yang memindai QR akan langsung tercatat sebagai jamaah referral Anda.',
              'Use high-resolution digital brochures with your embedded QR and Agent Code. Pilgrims scanning the flyer are automatically bound to your commission profile.'
            )}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="gold" size="md" onClick={handleDownloadFlyer} icon={<Download className="w-4 h-4" />}>
              {t('Unduh Paket Flyer PDF & IG Story', 'Download Flyer PDF & IG Story Bundle')}
            </Button>
            <Button variant="secondary" size="md" onClick={() => toast.info('Kode QR tersalin ke clipboard')}>
              📋 Salin Gambar QR Code
            </Button>
          </div>
        </div>

        <div className="md:col-span-4 flex justify-center">
          <div className="p-6 rounded-2xl bg-white text-black text-center space-y-2 shadow-2xl">
            <QrCode className="w-32 h-32 mx-auto text-[#14121F]" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest block text-zinc-600">AGEN ID: MITRA-8812</span>
            <p className="text-xs font-bold font-heading">Ajak Abi Travel Executive</p>
          </div>
        </div>
      </div>

      {/* Roster of Referred Pilgrims */}
      <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
        <div className="border-b border-white/10 pb-4 flex justify-between items-center">
          <h2 className="text-xl font-heading font-bold text-white">{t('Roster Jamaah Hasil Referral Anda', 'Your Referred Pilgrim Roster')}</h2>
          <Badge variant="gold">Komisi Rp 3.000.000 / Jamaah VIP</Badge>
        </div>

        {isQaEmptyMode ? (
          <div className="p-8 bg-[#14121F] rounded-2xl border border-white/10">
            <EmptyState
              title={t("Belum Ada Jamaah Mendaftar dari Referral Anda", "No Referred Pilgrims Registered")}
              description={t(
                "Daftar ini akan menampilkan seluruh jamaah yang mendaftar menggunakan tautan referral atau kode QR agen Anda.",
                "This table displays all pilgrims who registered using your referral link or agent QR code."
              )}
              actionLabel={t("Bagikan Link Sekarang", "Share Referral Link Now")}
              onAction={() => toast.info('Link referral dibagikan')}
              icon={<Users className="w-12 h-12 text-[#D4A24E]" />}
            />
          </div>
        ) : (
          <div className="overflow-x-auto rounded-2xl border border-white/15">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 text-xs uppercase">
                  <th className="p-4">Nama Jamaah</th>
                  <th className="p-4">Paket Keberangkatan</th>
                  <th className="p-4">Status Pembayaran</th>
                  <th className="p-4">Perkiraan Komisi</th>
                  <th className="p-4 text-right">Tanggal Daftar</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 font-body">
                {roster.map((r) => (
                  <tr key={r.id} className="hover:bg-white/5">
                    <td className="p-4 font-bold text-white">{r.fullName}</td>
                    <td className="p-4 text-zinc-300">{r.packageTitle}</td>
                    <td className="p-4">
                      <Badge variant={r.status === 'paid' ? 'success' : 'warning'} className="!text-xs">
                        {r.status === 'paid' ? '✓ LUNAS' : '⏳ PENDING'}
                      </Badge>
                    </td>
                    <td className="p-4 font-mono font-bold text-[#D4A24E]">{formatIDR(r.commission)}</td>
                    <td className="p-4 text-right text-zinc-400 font-mono text-xs">{r.registeredDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AgentReferral
