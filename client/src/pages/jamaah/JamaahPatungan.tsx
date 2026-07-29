import React, { useState } from 'react'
import { HeartHandshake, Users, Plus, CheckCircle2, FlaskConical, Share2 } from 'lucide-react'
import { Button, Badge, Modal, Input, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface FamilyMember {
  id: string
  name: string
  relation: string
  contributed: number
  target: number
}

export const JamaahPatungan: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)
  const [inviteEmail, setInviteEmail] = useState('')

  const [members, setMembers] = useState<FamilyMember[]>([
    { id: 'FM-1', name: 'H. Ahmad Zubair (Kepala Keluarga)', relation: 'Suami / Lead', contributed: 40000000, target: 45000000 },
    { id: 'FM-2', name: 'Hj. Fatimah Zahra', relation: 'Istri', contributed: 35000000, target: 45000000 },
    { id: 'FM-3', name: 'Zaid bin Zubair', relation: 'Anak Sulung', contributed: 20000000, target: 45000000 },
    { id: 'FM-4', name: 'Aisyah binti Zubair', relation: 'Anak Bungsu', contributed: 15000000, target: 45000000 }
  ])

  const totalContributed = members.reduce((sum, m) => sum + m.contributed, 0)
  const totalTarget = members.reduce((sum, m) => sum + m.target, 0)
  const progressPct = Math.round((totalContributed / totalTarget) * 100)

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num)
  }

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inviteEmail) return
    toast.success(
      t('📩 Undangan Patungan Keluarga Terkirim!', '📩 Family Collective Invite Sent!'),
      t(`Undangan dikirim ke ${inviteEmail} via WhatsApp & Email.`, `Invitation dispatched to ${inviteEmail}.`)
    )
    setIsInviteModalOpen(false)
    setInviteEmail('')
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-emerald-400 uppercase">{t('Program Ibadah Keluarga Sakinah', 'Blessed Family Collective Worship')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Patungan Umrah Bersama Keluarga', 'Family Collective Umrah Savings')}</h1>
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
            onClick={() => setIsInviteModalOpen(true)}
            disabled={isQaEmptyMode}
            icon={<Plus className="w-4 h-4" />}
          >
            {t('Undang Anggota Keluarga', 'Invite Family Member')}
          </Button>
        </div>
      </div>

      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Belum Ada Grup Patungan Keluarga", "No Collective Family Group Formed")}
            description={t(
              "Wujudkan ibadah Umrah bersama orang tua dan anak-anak melalui fitur patungan keluarga. Setiap anggota dapat menyetor langsung dari akun masing-masing ke target grup.",
              "Enable collective Umrah savings for your family. Each member can contribute from their own portal toward a unified family package."
            )}
            actionLabel={t("Buat Grup Keluarga Baru", "Create Family Group")}
            onAction={() => setIsQaEmptyMode(false)}
            icon={<HeartHandshake className="w-12 h-12 text-emerald-400" />}
          />
        </div>
      ) : (
        <>
          {/* Family Collective Banner */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-[#1A162B] via-[#161324] to-[#14121F] border border-emerald-500/40 shadow-2xl space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono font-bold text-emerald-400">TOTAL DANA KELUARGA TERKUMPUL (4 ANGGOTA)</span>
                <p className="text-3xl sm:text-5xl font-heading font-bold text-white mt-1">
                  {formatIDR(totalContributed)} <span className="text-base font-normal text-zinc-400">/ {formatIDR(totalTarget)}</span>
                </p>
              </div>
              <Badge variant="success" className="!text-sm !py-2 !px-4">
                {progressPct}% Terkumpul
              </Badge>
            </div>

            <div className="w-full bg-zinc-800 h-3 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-emerald-500 to-[#D4A24E] h-full rounded-full transition-all duration-1000"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Members Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {members.map((m) => {
              const mPct = Math.round((m.contributed / m.target) * 100)
              return (
                <div key={m.id} className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-xl space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-heading font-bold text-white">{m.name}</h3>
                      <span className="text-xs font-mono text-[#D4A24E]">{m.relation}</span>
                    </div>
                    <Badge variant="neutral" className="!text-xs font-mono">
                      {mPct}%
                    </Badge>
                  </div>

                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-zinc-400">Terkumpul: {formatIDR(m.contributed)}</span>
                      <span className="text-zinc-500">Target: {formatIDR(m.target)}</span>
                    </div>
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                      <div className="bg-[#D4A24E] h-full" style={{ width: `${mPct}%` }} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}

      {/* Invite Modal */}
      <Modal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        title={t("Undang Anggota Keluarga ke Grup Patungan", "Invite Family Member to Collective Group")}
        subtitle="Undangan dikirim langsung ke nomor WhatsApp atau Email"
        maxWidth="md"
      >
        <form onSubmit={handleInvite} className="mt-4 space-y-4 font-body text-left">
          <Input
            label={t("Alamat Email / WhatsApp Anggota Keluarga", "Family Member Email / WhatsApp")}
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="istri@email.com / 08123456789"
            required
          />
          <div className="flex justify-end gap-3 pt-2">
            <Button variant="secondary" type="button" onClick={() => setIsInviteModalOpen(false)}>
              {t('Batal', 'Cancel')}
            </Button>
            <Button variant="gold" type="submit" icon={<Share2 className="w-4 h-4" />}>
              {t('Kirim Undangan Sekarang', 'Send Invitation Now')}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}

export default JamaahPatungan
