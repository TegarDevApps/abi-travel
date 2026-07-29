import React, { useState } from 'react'
import { Package, Truck, FlaskConical, CheckCircle2 } from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface PilgrimLuggage {
  id: string
  fullName: string
  packageTitle: string
  luggageStatus: 'ready' | 'shipped' | 'delivered'
  phone: string
  address: string
}

export const AdminInventaris: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [manifest, setManifest] = useState<PilgrimLuggage[]>([
    { id: 'ABI-001', fullName: 'H. Ahmad Zubair bin Hasan', packageTitle: 'Umrah Executive Ramadhan 1447H', luggageStatus: 'delivered', phone: '081234567891', address: 'Jl. Sudirman Raya No. 45, Jakarta Selatan' },
    { id: 'ABI-002', fullName: 'Hj. Fatimah Zahra binti Rasyid', packageTitle: 'Umrah Executive Ramadhan 1447H', luggageStatus: 'shipped', phone: '081234567892', address: 'Jl. Sudirman Raya No. 45, Jakarta Selatan' },
    { id: 'ABI-003', fullName: 'dr. Muhammad Farhan, Sp.PD', packageTitle: 'Umrah Reguler Eksklusif Musim Dingin', luggageStatus: 'ready', phone: '081345678901', address: 'Jl. Dago Asri No. 12, Bandung' },
    { id: 'ABI-004', fullName: 'Ir. H. Zulkifli Rasyid M.Sc', packageTitle: 'Umrah Executive Ramadhan 1447H', luggageStatus: 'delivered', phone: '081987654321', address: 'Jl. Kemang Raya No. 88, Jakarta Selatan' }
  ])

  const handleUpdateLuggage = (id: string, newStatus: 'ready' | 'shipped' | 'delivered') => {
    setManifest(manifest.map(m => m.id === id ? { ...m, luggageStatus: newStatus } : m))
    toast.info(t(`Status perlengkapan jamaah ${id} diperbarui!`, `Luggage status for ${id} updated!`))
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Manajemen Logistik & Perlengkapan Koper', 'Luggage & Kit Dispatch Control')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Inventaris Koper VIP, Ihram, & Buku Manasik', 'VIP Luggage, Ihram, & Guide Book Inventory')}</h1>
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

      {/* 3 Inventory Stat Cards */}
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

      {/* Luggage Dispatch Roster Table */}
      {isQaEmptyMode ? (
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
        <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
          <div className="border-b border-white/10 pb-4 flex justify-between items-center">
            <h2 className="text-xl font-heading font-bold text-white">{t('Daftar Pengantaran Koper ke Alamat Jamaah', 'Luggage & Kit Dispatch Control')}</h2>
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
              <tbody className="divide-y divide-white/10 font-body">
                {manifest.map((m) => (
                  <tr key={m.id} className="hover:bg-white/5">
                    <td className="p-4 font-bold text-white">{m.fullName}</td>
                    <td className="p-4 text-zinc-300 font-mono text-xs">{m.address} • {m.phone}</td>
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
      )}
    </div>
  )
}

export default AdminInventaris
