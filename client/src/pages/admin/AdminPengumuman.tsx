import React, { useState } from 'react'
import { Megaphone, Send, MessageSquare, CheckCircle2, FlaskConical } from 'lucide-react'
import { Button, Input, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface BroadcastItem {
  id: string
  title: string
  content: string
  targetGroup: 'all' | 'ramadhan_vip' | 'agents'
  sentAt: string
  recipientCount: number
}

export const AdminPengumuman: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [targetGroup, setTargetGroup] = useState<'all' | 'ramadhan_vip' | 'agents'>('all')

  const [broadcasts, setBroadcasts] = useState<BroadcastItem[]>([
    {
      id: 'BR-01',
      title: 'Pemberitahuan Jadwal Manasik Akbar di Raffles Jakarta',
      content: 'Assalamu\'alaikum Wr. Wb. Seluruh jamaah Umrah Executive Ramadhan diundang hadir pada Manasik Akbar Minggu ini jam 09:00 WIB di Ballroom Raffles Jakarta.',
      targetGroup: 'ramadhan_vip',
      sentAt: '25 Juli 2026, 09:00 WIB',
      recipientCount: 40
    },
    {
      id: 'BR-02',
      title: 'Pembaruan Kebijakan Biometrik Nusuk Saudi Arabia',
      content: 'Kementerian Haji Saudi meminta seluruh jamaah melakukan pemindaian sidik jari melalui aplikasi Saudi Visa Bio sebelum 30 Agustus 2026.',
      targetGroup: 'all',
      sentAt: '20 Juli 2026, 14:15 WIB',
      recipientCount: 120
    }
  ])

  const handleSendBroadcast = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title || !content) return

    const newBroadcast: BroadcastItem = {
      id: `BR-0${broadcasts.length + 1}`,
      title,
      content,
      targetGroup,
      sentAt: 'Baru saja',
      recipientCount: targetGroup === 'ramadhan_vip' ? 40 : targetGroup === 'agents' ? 15 : 120
    }

    setBroadcasts([newBroadcast, ...broadcasts])
    setTitle('')
    setContent('')
    toast.success(
      t('📡 Pengumuman Berhasil Dibroadcast!', '📡 Announcement Broadcast Dispatched!'),
      t('Pesan dikirim serentak melalui WhatsApp Gateway & Notifikasi Portal Jamaah.', 'Message sent across WhatsApp Gateway and Pilgrim Portal notifications.')
    )
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Komunikasi Massal & Instruksi Manasik', 'Mass Broadcast & Manasik Instructions')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Pengumuman & Broadcast WhatsApp/Email', 'Announcements & WhatsApp Gateway Dispatch')}</h1>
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Composer Form */}
        <div className="lg:col-span-5 p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6 h-fit">
          <div className="border-b border-white/10 pb-4 flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#D4A24E]" />
            <h2 className="text-xl font-heading font-bold text-white">{t('Buat Pesan Broadcast Baru', 'Compose New Broadcast Message')}</h2>
          </div>

          <form onSubmit={handleSendBroadcast} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Target Penerima</label>
              <select
                value={targetGroup}
                onChange={(e) => setTargetGroup(e.target.value as any)}
                className="w-full h-11 bg-[#1A1629] text-white text-xs rounded-xl px-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none cursor-pointer font-bold font-mono"
              >
                <option value="all">Semua Jamaah Aktif (120 Orang)</option>
                <option value="ramadhan_vip">Khusus Umrah Executive Ramadhan (40 Orang)</option>
                <option value="agents">Mitra & Agent Referral (15 Orang)</option>
              </select>
            </div>

            <Input 
              label={t("Judul Pengumuman", "Announcement Subject")}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Jadwal Manasik Akbar di Hotel Raffles..."
              required
            />

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">Isi Pesan Broadcast</label>
              <textarea
                rows={5}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Tulis instruksi lengkap atau pengingat jadwal..."
                required
                className="w-full bg-[#1A1629] text-white text-xs rounded-xl p-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none placeholder:text-zinc-600"
              />
            </div>

            <Button type="submit" variant="gold" size="lg" fullWidth icon={<Send className="w-4 h-4" />}>
              {t('Kirim Broadcast Serentak', 'Dispatch Broadcast Now')}
            </Button>
          </form>
        </div>

        {/* Broadcast Feed */}
        <div className="lg:col-span-7 space-y-6">
          <div className="border-b border-white/10 pb-4 flex justify-between items-center">
            <h2 className="text-xl font-heading font-bold text-white">{t('Riwayat Pengumuman Terkirim', 'Sent Broadcast History')}</h2>
            <Badge variant="success" dot>WhatsApp Gateway Connected</Badge>
          </div>

          {isQaEmptyMode ? (
            <div className="p-10 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
              <EmptyState
                title={t("Belum Ada Broadcast Pesan Terkirim", "Zero Broadcasts Dispatched")}
                description={t(
                  "Anda belum pernah membuat atau mengirimkan pesan pengumuman massal kepada jamaah atau mitra agen.",
                  "No announcements or instructions have been sent across WhatsApp or email channels yet."
                )}
                actionLabel={t("Buat Pesan Pertama", "Compose First Broadcast")}
                onAction={() => setIsQaEmptyMode(false)}
                icon={<MessageSquare className="w-12 h-12 text-[#D4A24E]" />}
              />
            </div>
          ) : (
            <div className="space-y-4">
              {broadcasts.map((b) => (
                <div key={b.id} className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-xl space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-2.5 py-1 rounded-lg border border-[#D4A24E]/30">
                        {b.id}
                      </span>
                      <Badge variant="neutral" className="!text-[10px] font-mono">
                        {b.targetGroup === 'all' ? '🌐 ALL ROSTER' : b.targetGroup === 'ramadhan_vip' ? '🕋 VIP RAMADHAN' : '🤝 AGENTS'}
                      </Badge>
                    </div>
                    <span className="text-xs text-zinc-500 font-mono">{b.sentAt}</span>
                  </div>

                  <h3 className="text-lg font-heading font-bold text-white">{b.title}</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed font-body">{b.content}</p>

                  <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-emerald-400 font-mono">
                    <span className="flex items-center gap-1"><CheckCircle2 className="w-3.5 h-3.5" /> Terkirim ke {b.recipientCount} Nomor WhatsApp</span>
                    <span>100% Delivered</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminPengumuman
