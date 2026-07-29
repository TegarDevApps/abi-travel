import React, { useState } from 'react'
import { UserCheck, CheckCircle2, MessageCircle, Heart, ShieldCheck, FlaskConical } from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface RoommateProfile {
  id: string
  name: string
  age: number
  origin: string
  packageTitle: string
  matchScore: number
  habits: string[]
  bio: string
}

export const JamaahRoommate: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)

  const profiles: RoommateProfile[] = [
    {
      id: 'RM-01',
      name: 'H. Zulkifli Rasyid M.Sc',
      age: 48,
      origin: 'Jakarta Selatan',
      packageTitle: 'Umrah Executive Ramadhan 1447H',
      matchScore: 96,
      habits: ['Tidak Merokok', 'Rajin Qiyamul Lail', 'Tidur Tenang / Tidak Mendengkur', 'Suka Diskusi Sirah Nabawiyah'],
      bio: 'Alhamdulillah sudah ketiga kali ke Tanah Suci. Mencari roommate yang sama-sama ingin fokus ibadah dan berdzikir di pelataran Masjidil Haram.'
    },
    {
      id: 'RM-02',
      name: 'dr. Muhammad Farhan, Sp.PD',
      age: 42,
      origin: 'Bandung, Jawa Barat',
      packageTitle: 'Umrah Executive Ramadhan 1447H',
      matchScore: 92,
      habits: ['Tidak Merokok', 'Dokter Spesialis / Siap Bantu Kesehatan', 'Bangun Awal Sebelum Subuh', 'Rapih & Bersih'],
      bio: 'Berangkat sendiri karena istri menjaga anak kecil. Sangat bersahabat dan siap mendampingi bila ada rekan roommate yang butuh cek tekanan darah.'
    }
  ]

  const handleConnect = (name: string) => {
    toast.success(
      t(`🤝 Permintaan Roommate ke ${name} Terkirim!`, `🤝 Roommate Request to ${name} Sent!`),
      t('Jika disetujui, admin HQ akan mengatur sekamar untuk pemesanan hotel Anda di Makkah & Madinah.', 'If mutually approved, HQ admin will pair your room allocation in Makkah & Madinah.')
    )
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-amber-400 uppercase">{t('Kecocokan Sekamar Hotel Bintang 5', '5-Star Hotel Rooming Compatibility')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Cari Teman Sekamar (Roommate Finder)', 'Pilgrim Roommate Matcher')}</h1>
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
            title={t("Belum Ada Rekomendasi Roommate Sekamar", "No Roommate Matches Found")}
            description={t(
              "Saat ini belum ada jamaah lain di kloter paket Anda yang mencari pasangan sekamar (Quad / Triple Room). Sistem otomatis menampilkan rekomendasi begitu ada jamaah baru terdaftar.",
              "No fellow solo travelers in your departure cohort currently searching for shared room allocation."
            )}
            actionLabel={t("Perbarui Profil Kebiasaan Saya", "Update My Lifestyle Profile")}
            onAction={() => setIsQaEmptyMode(false)}
            icon={<UserCheck className="w-12 h-12 text-amber-400" />}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {profiles.map((p) => (
            <div key={p.id} className="p-7 rounded-3xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all shadow-2xl flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/20">
                    🕋 {p.origin} • {p.age} TAHUN
                  </span>
                  <Badge variant="success" dot className="!text-sm !font-bold">
                    {p.matchScore}% MATCH
                  </Badge>
                </div>

                <div>
                  <h3 className="text-2xl font-heading font-bold text-white">{p.name}</h3>
                  <p className="text-xs text-zinc-400 font-mono mt-0.5">{p.packageTitle}</p>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-body italic bg-[#1A1629] p-4 rounded-2xl border border-white/10">
                  "{p.bio}"
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {p.habits.map((h, i) => (
                    <span key={i} className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 text-xs text-zinc-300 font-medium flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D4A24E]" /> {h}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <Button
                  variant="gold"
                  size="md"
                  fullWidth
                  onClick={() => handleConnect(p.name)}
                  icon={<UserCheck className="w-4 h-4" />}
                >
                  {t('Ajukan Teman Sekamar', 'Request Room Partner')}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Trust note */}
      <div className="p-5 rounded-2xl bg-[#14121F] border border-white/10 flex items-center gap-3 text-xs text-zinc-400 font-mono">
        <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
        <span>Algoritma pencocokan sekamar mempertimbangkan usia, kebiasaan merokok, preferensi jam tidur, serta kloter penerbangan direct.</span>
      </div>
    </div>
  )
}

export default JamaahRoommate
