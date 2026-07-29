import React, { useState } from 'react'
import { Bell, CheckCircle2, MessageCircle, Clock, ShieldCheck, FlaskConical } from 'lucide-react'
import { Button, Badge, useToast, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface NotificationItem {
  id: string
  title: string
  content: string
  time: string
  isRead: boolean
  channel: 'WHATSAPP_GATEWAY' | 'SYSTEM' | 'FINANCE'
}

export const JamaahNotifikasi: React.FC = () => {
  const { t } = useLanguage()
  const toast = useToast()

  const [isQaEmptyMode, setIsQaEmptyMode] = useState(false)

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'NOTIF-01',
      title: 'Pemberitahuan Jadwal Manasik Akbar di Raffles Jakarta',
      content: 'Assalamu\'alaikum Wr. Wb. Seluruh jamaah Umrah Executive Ramadhan diundang hadir pada Manasik Akbar Minggu ini jam 09:00 WIB di Ballroom Raffles Jakarta.',
      time: '25 Juli 2026, 09:00 WIB',
      isRead: false,
      channel: 'WHATSAPP_GATEWAY'
    },
    {
      id: 'NOTIF-02',
      title: 'Verifikasi Paspor & KTP Telah Tuntas',
      content: 'Selamat! Berkas Paspor dan KTP Anda telah diverifikasi oleh tim Kemenag Ajak Abi Travel dan siap diproses ke sistem e-Visa Arab Saudi.',
      time: '20 Juli 2026, 14:15 WIB',
      isRead: false,
      channel: 'SYSTEM'
    },
    {
      id: 'NOTIF-03',
      title: 'Pembayaran DP Lunas Terkonfirmasi BSI Syariah',
      content: 'Dana sebesar Rp 85.000.000 telah terverifikasi dalam rekening escrow syariah. E-Receipt resmi telah diterbitkan dalam portal Anda.',
      time: '10 Juli 2026, 11:30 WIB',
      isRead: true,
      channel: 'FINANCE'
    }
  ])

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })))
    toast.success(t('✓ Semua notifikasi ditandai sudah dibaca', '✓ All notifications marked as read'))
  }

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Pusat Notifikasi & WhatsApp Advisory', 'Notification Center & WhatsApp Alerts')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Pesan & Pengumuman Saya', 'My Alerts & Announcements')}</h1>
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
            variant="secondary" 
            size="md" 
            onClick={handleMarkAllRead} 
            disabled={isQaEmptyMode || notifications.every(n => n.isRead)}
          >
            ✓ {t('Tandai Semua Dibaca', 'Mark All Read')}
          </Button>
        </div>
      </div>

      {isQaEmptyMode ? (
        <div className="p-8 sm:p-14 bg-[#161324] rounded-3xl border border-white/15 shadow-2xl">
          <EmptyState
            title={t("Belum Ada Notifikasi Masuk", "No Incoming Notifications")}
            description={t(
              "Seluruh pengumuman jadwal manasik, status dokumen visa, maupun verifikasi pembayaran akan otomatis dimunculkan di sini dan dikirim via WhatsApp Gateway.",
              "All manasik schedules, visa updates, and payment confirmations will appear here and sync to your WhatsApp."
            )}
            actionLabel={t("Refresh Notifikasi", "Refresh Notifications")}
            onAction={() => setIsQaEmptyMode(false)}
            icon={<Bell className="w-12 h-12 text-[#D4A24E]" />}
          />
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-6 rounded-3xl border transition-all duration-300 shadow-xl ${
                !notif.isRead
                  ? 'bg-[#1A162B] border-[#D4A24E]/50 shadow-[0_0_25px_rgba(212,162,78,0.1)]'
                  : 'bg-[#161324] border-white/15 opacity-80'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-2.5 py-1 rounded-lg border border-[#D4A24E]/30">
                    {notif.id}
                  </span>
                  <Badge variant={notif.channel === 'WHATSAPP_GATEWAY' ? 'success' : 'neutral'} className="!text-[10px] font-mono">
                    {notif.channel === 'WHATSAPP_GATEWAY' ? '🟢 WA GATEWAY' : notif.channel === 'FINANCE' ? '💳 FINANCE VAULT' : '🛡️ SYSTEM'}
                  </Badge>
                </div>
                <span className="text-xs text-zinc-500 font-mono">{notif.time}</span>
              </div>

              <div className="pt-3 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-heading font-bold text-white">{notif.title}</h3>
                  {!notif.isRead && (
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 shrink-0 animate-pulse" />
                  )}
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-body">{notif.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default JamaahNotifikasi
