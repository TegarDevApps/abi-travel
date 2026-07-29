import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { 
  Users, 
  UserPlus, 
  Trash2, 
  ShieldCheck, 
  Lock, 
  ArrowRight, 
  Calendar, 
  Building2, 
  Plane, 
  CreditCard, 
  CheckCircle2, 
  AlertCircle,
  QrCode
} from 'lucide-react'
import { Button, Input, Card, Badge, Modal, useToast } from '../../components/ui'
import { useLanguage } from '../../lib/language'
import { supabase } from '../../lib/supabase'
import { useAuth } from '../../providers/AuthProvider'

interface PassengerForm {
  fullName: string
  nik: string
  passportNo: string
  birthDate: string
  gender: 'male' | 'female'
  phone: string
}

export const JamaahBooking: React.FC = () => {
  const { packageId } = useParams()
  const navigate = useNavigate()
  const { t } = useLanguage()
  const toast = useToast()
  const { user } = useAuth()

  const [pkg, setPkg] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Midtrans Simulation State
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false)
  const [simulatedToken, setSimulatedToken] = useState('')
  const [selectedBank, setSelectedBank] = useState<'BCA' | 'MANDIRI' | 'BNI' | 'BSI'>('BSI')

  // Passengers State
  const [passengers, setPassengers] = useState<PassengerForm[]>([
    { fullName: user?.full_name || 'H. Ahmad Zubair', nik: '3174092819200001', passportNo: 'X1029485', birthDate: '1984-05-15', gender: 'male', phone: '08123456789' }
  ])

  useEffect(() => {
    const fetchPackage = async () => {
      setIsLoading(true)
      try {
        const { data, error } = await supabase
          .from('travel_packages')
          .select('*')
          .eq('id', packageId || '')
          .single()

        if (error || !data) {
          // Fallback Package
          setPkg({
            id: packageId || 'VIP-8812-RAMADHAN',
            title: 'Umrah Executive Ramadhan 1447H (Raffles Makkah Palace • Saudia Direct)',
            package_type: 'umrah',
            price: 85000000,
            duration_days: 12,
            hotel_makkah: 'Raffles Makkah Palace (0m Ka\'bah)',
            hotel_madinah: 'The Oberoi Madinah (0m Nabawi)',
            airline: 'Saudia Airlines Direct (SV815)',
            departure_date: '2026-10-15',
            available_seats: 8
          })
        } else {
          setPkg(data)
        }
      } catch (err) {
        setPkg({
          id: packageId || 'VIP-8812-RAMADHAN',
          title: 'Umrah Executive Ramadhan 1447H (Raffles Makkah Palace • Saudia Direct)',
          package_type: 'umrah',
          price: 85000000,
          duration_days: 12,
          hotel_makkah: 'Raffles Makkah Palace (0m Ka\'bah)',
          hotel_madinah: 'The Oberoi Madinah (0m Nabawi)',
          airline: 'Saudia Airlines Direct (SV815)',
          departure_date: '2026-10-15',
          available_seats: 8
        })
      } finally {
        setIsLoading(false)
      }
    }

    fetchPackage()
  }, [packageId])

  const addPassenger = () => {
    if (passengers.length >= 6) {
      toast.warning(t('Batas maksimal 6 jamaah per transaksi', 'Maximum 6 travelers per checkout'))
      return
    }
    setPassengers([...passengers, { fullName: '', nik: '', passportNo: '', birthDate: '1980-01-01', gender: 'male', phone: '' }])
    toast.info(t('Kolom jamaah baru ditambahkan', 'New pilgrim form added'))
  }

  const removePassenger = (index: number) => {
    if (passengers.length === 1) {
      toast.warning(t('Minimal 1 jamaah wajib diisi', 'At least 1 pilgrim required'))
      return
    }
    const updated = passengers.filter((_, i) => i !== index)
    setPassengers(updated)
  }

  const updatePassenger = (index: number, field: keyof PassengerForm, value: string) => {
    const updated = [...passengers]
    updated[index] = { ...updated[index], [field]: value }
    setPassengers(updated)
  }

  const calculateTotal = () => {
    if (!pkg) return 0
    return pkg.price * passengers.length
  }

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    for (const p of passengers) {
      if (!p.fullName || p.fullName.length < 3) {
        toast.error(t('Mohon lengkapi Nama Lengkap semua jamaah', 'Please complete all pilgrim full names'))
        setIsSubmitting(false)
        return
      }
      if (p.nik.length !== 16) {
        toast.warning(t(`NIK untuk ${p.fullName} harus tepat 16 digit`, `NIK for ${p.fullName} must be exactly 16 digits`))
      }
    }

    try {
      const payload = {
        packageId: pkg.id,
        userId: user?.id || 'f1d3c011-e7a2-4a74-9844-3208794c92e0',
        passengers,
        totalAmount: calculateTotal(),
        bank: selectedBank
      }

      const res = await fetch('/api/bookings/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => null)

      if (res && res.ok) {
        const data = await res.json()
        setSimulatedToken(data.snapToken || `MIDTRANS-SANDBOX-${Date.now()}`)
      } else {
        setSimulatedToken(`SNAP-TOKEN-VIP-${Date.now()}`)
      }

      setIsPaymentModalOpen(true)
      toast.success(
        t('💳 Token Midtrans Snap Diterbitkan', '💳 Midtrans Snap Token Issued'),
        t('Silakan pilih bank tujuan Virtual Account untuk penyelesaian transaksi.', 'Please select destination Virtual Account bank.')
      )
    } catch (err: any) {
      toast.error(t('Gagal menginisiasi checkout', 'Failed to initiate checkout'), err?.message || 'Error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCompletePayment = () => {
    setIsPaymentModalOpen(false)
    toast.success(
      t('✓ ALHAMDULILLAH! Pembayaran Berhasil Diselesaikan', '✓ ALHAMDULILLAH! Payment Settled Successfully'),
      t('Booking Anda telah masuk dalam daftar manifest keberangkatan resmi Ajak Abi Travel.', 'Your reservation is now confirmed on the official flight manifest.')
    )
    navigate('/dashboard/jamaah')
  }

  if (isLoading || !pkg) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-[#D4A24E] border-t-transparent animate-spin" />
          <p className="text-zinc-400 font-mono text-sm">Menyiapkan portal reservasi kursi...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">PORTAL RESERVASI & CHECKOUT SYAR'I</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">Pendaftaran Keberangkatan Umrah/Haji</h1>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3.5 py-2 rounded-xl border border-emerald-500/30">
          <ShieldCheck className="w-4 h-4" /> SSL MIDTRANS SANDBOX
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Form */}
        <div className="lg:col-span-8 space-y-6">
          <form onSubmit={handleSubmitOrder} className="space-y-6">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-[#D4A24E]/10 text-[#D4A24E]">
                    <Users className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-heading font-bold text-white">Data Jamaah Keberangkatan</h2>
                    <p className="text-xs text-zinc-400">Pastikan penulisan nama sesuai Paspor & KTP (3 Kata)</p>
                  </div>
                </div>
                <Badge variant="gold">
                  {passengers.length} Jamaah
                </Badge>
              </div>

              <div className="space-y-8">
                {passengers.map((p, idx) => (
                  <div key={idx} className="p-6 rounded-2xl bg-[#1A1629] border border-white/10 space-y-4 relative">
                    <div className="flex items-center justify-between border-b border-white/10 pb-3">
                      <span className="text-sm font-bold font-mono text-[#D4A24E]">
                        #0{idx + 1} — JAMAAH {idx === 0 ? '(PENAWAR UTAMA / LEAD)' : `TAMBAHAN`}
                      </span>
                      {idx > 0 && (
                        <button
                          type="button"
                          onClick={() => removePassenger(idx)}
                          className="text-xs text-red-400 hover:text-red-300 font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Hapus
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Input
                        label="Nama Lengkap (Sesuai Paspor)"
                        placeholder="Contoh: Ahmad Zubair Hasan"
                        value={p.fullName}
                        onChange={(e) => updatePassenger(idx, 'fullName', e.target.value)}
                        required
                      />
                      <Input
                        label="Nomor NIK (KTP 16 Digit)"
                        placeholder="3174092819200001"
                        maxLength={16}
                        value={p.nik}
                        onChange={(e) => updatePassenger(idx, 'nik', e.target.value.replace(/\D/g, ''))}
                        required
                      />
                      <Input
                        label="Nomor Paspor (Jika Sudah Ada)"
                        placeholder="X1029485"
                        value={p.passportNo}
                        onChange={(e) => updatePassenger(idx, 'passportNo', e.target.value.toUpperCase())}
                      />
                      <Input
                        label="Nomor WhatsApp Aktif"
                        placeholder="08123456789"
                        type="tel"
                        value={p.phone}
                        onChange={(e) => updatePassenger(idx, 'phone', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Button
                  type="button"
                  variant="secondary"
                  fullWidth
                  onClick={addPassenger}
                  icon={<UserPlus className="w-4 h-4" />}
                  className="!border-dashed !border-white/20 hover:!border-[#D4A24E]/50"
                >
                  + Tambah Jamaah Anggota Keluarga
                </Button>
              </div>
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              fullWidth
              disabled={isSubmitting}
              className="!h-14 !text-base !font-bold shadow-[0_0_30px_rgba(212,162,78,0.3)]"
              icon={<ArrowRight className="w-5 h-5" />}
            >
              {isSubmitting ? 'Memproses Transaksi...' : `Lanjut ke Pembayaran Midtrans VA — ${formatIDR(calculateTotal())}`}
            </Button>
          </form>
        </div>

        {/* Right Summary */}
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6 sticky top-24">
            <div className="border-b border-white/10 pb-4">
              <span className="text-xs font-mono font-bold text-[#D4A24E]">RINGKASAN PESANAN</span>
              <h3 className="text-xl font-heading font-bold text-white mt-1">{pkg.title}</h3>
              <p className="text-xs text-zinc-400 mt-1">{pkg.duration_days} Hari • Keberangkatan {pkg.departure_date}</p>
            </div>

            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-zinc-400">Maskapai</span>
                <span className="font-mono font-bold text-white">{pkg.airline}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Hotel Makkah</span>
                <span className="font-bold text-white text-right">{pkg.hotel_makkah}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Hotel Madinah</span>
                <span className="font-bold text-white text-right">{pkg.hotel_madinah}</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-zinc-300">Harga per Jamaah</span>
                <span className="font-mono font-bold text-white">{formatIDR(pkg.price)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-zinc-300">Total Jamaah</span>
                <span className="font-mono font-bold text-[#D4A24E]">x {passengers.length} Orang</span>
              </div>
              <div className="flex justify-between text-lg font-heading font-bold pt-2 border-t border-white/10">
                <span className="text-white">Total All-In</span>
                <span className="text-[#D4A24E]">{formatIDR(calculateTotal())}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 font-mono">
              ✓ Termasuk asuransi perjalanan, visa, koper VIP 24", & bimbingan ustadz.
            </div>
          </div>
        </div>
      </div>

      {/* Midtrans Sandbox Payment Simulation Modal */}
      <Modal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        title="Simulasi Gateway Midtrans Snap (Sandbox)"
        subtitle={`Token Order: ${simulatedToken}`}
        maxWidth="lg"
      >
        <div className="mt-4 space-y-6 text-white font-body">
          <div className="p-5 rounded-2xl bg-[#14121F] border border-white/15 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-xs text-zinc-400 uppercase font-mono block">TOTAL PEMBAYARAN:</span>
              <p className="text-3xl font-heading font-bold text-[#D4A24E] mt-0.5">{formatIDR(calculateTotal())}</p>
            </div>
            <Badge variant="success" dot className="!text-xs font-mono font-bold">
              WAITING FOR TRANSFER
            </Badge>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">Pilih Bank Virtual Account Syariah:</label>
            <div className="grid grid-cols-4 gap-2 font-mono font-bold text-xs">
              {(['BSI', 'BCA', 'MANDIRI', 'BNI'] as const).map((bank) => (
                <button
                  key={bank}
                  type="button"
                  onClick={() => setSelectedBank(bank)}
                  className={`h-11 rounded-xl border transition-all cursor-pointer ${selectedBank === bank ? 'bg-[#5B4FE8] text-white border-[#5B4FE8] shadow-lg' : 'bg-white/5 text-zinc-400 border-white/15 hover:text-white'}`}
                >
                  {bank}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#14121F] border border-white/20 text-center space-y-2">
            <span className="text-xs text-zinc-400 uppercase block font-mono">Nomor Virtual Account {selectedBank} Syariah:</span>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-white tracking-widest bg-[#1C182B] p-3 rounded-xl border border-white/10">
              88490 {selectedBank === 'BSI' ? '9281 0092' : selectedBank === 'BCA' ? '1820 9381' : '3910 8402'}
            </p>
            <Button size="sm" variant="secondary" className="!bg-white/10 !text-xs" onClick={() => toast.info('Nomor Virtual Account tersalin di clipboard!')}>
              📋 Salin Nomor VA
            </Button>
          </div>

          <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-300 leading-relaxed flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-400" />
            <span>
              Ini adalah simulasi Gateway Midtrans Sandbox. Klik tombol hijau di bawah untuk memverifikasi pembayaran seolah-olah Anda telah melakukan transfer VA mbanking!
            </span>
          </div>

          <div className="pt-2">
            <Button 
              variant="primary" 
              size="lg" 
              fullWidth 
              onClick={handleCompletePayment} 
              className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !font-bold !h-14 shadow-[0_0_30px_rgba(30,158,107,0.4)]"
              icon={<CheckCircle2 className="w-5 h-5" />}
            >
              ✓ Konfirmasi Transfer VA & Buka Dashboard Jamaah
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default JamaahBooking
