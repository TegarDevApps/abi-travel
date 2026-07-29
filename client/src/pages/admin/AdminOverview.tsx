import React from 'react'
import { Link } from 'react-router-dom'
import { Users, FileCheck, Package, CreditCard, Activity, ArrowUpRight, ShieldCheck, Megaphone } from 'lucide-react'
import { useLanguage } from '../../lib/language'
import { Card, Badge, Button } from '../../components/ui'

export const AdminOverview: React.FC = () => {
  const { t } = useLanguage()

  const stats = [
    {
      title: 'Total Jamaah Aktif',
      titleEN: 'Active Pilgrim Roster',
      value: '120',
      subtitle: '40 Kursi VIP Ramadhan Terisi',
      icon: Users,
      color: 'text-[#D4A24E] bg-[#D4A24E]/10 border-[#D4A24E]/30',
      link: '/dashboard/admin/manifest'
    },
    {
      title: 'Dokumen Menunggu Review',
      titleEN: 'Pending Document Reviews',
      value: '2',
      subtitle: 'Antrean Paspor & KTP',
      icon: FileCheck,
      color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
      link: '/dashboard/admin/verifikasi',
      badge: '2 Pending'
    },
    {
      title: 'Stok Koper VIP Ready',
      titleEN: 'VIP Luggage Stock Ready',
      value: '96 / 120',
      subtitle: '24 Unit Sedang Dikirim Kurir',
      icon: Package,
      color: 'text-[#5B4FE8] bg-[#5B4FE8]/10 border-[#5B4FE8]/30',
      link: '/dashboard/admin/inventaris'
    },
    {
      title: 'Pengajuan Refund Force Majeure',
      titleEN: 'Pending Refund Claims',
      value: '1',
      subtitle: '1 Kasus Kesehatan Terlampir',
      icon: CreditCard,
      color: 'text-red-400 bg-red-500/10 border-red-500/30',
      link: '/dashboard/admin/refund',
      badge: '1 Review'
    }
  ]

  const recentLogs = [
    { id: 'LOG-901', action: 'EXPORT_FLIGHT_MANIFEST_CSV (Saudia Direct Flight SV815)', actor: 'Ustadz Farid (Head Admin HQ)', time: '10 menit yang lalu' },
    { id: 'LOG-902', action: 'VERIFY_DOCUMENT_PASSPORT (Success - H. Ahmad Zubair)', actor: 'Admin Verifikasi Kemenag', time: '1 jam yang lalu' },
    { id: 'LOG-903', action: 'DISPATCH_LUGGAGE_VIP_COURIER (Koper Fiber & Kit Manasik -> Oberoi Group)', actor: 'Staff Gudang Logistik HQ', time: '3 jam yang lalu' }
  ]

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E]">
            <ShieldCheck className="w-4 h-4" />
            <span>EXECUTIVE COMMAND CENTER • SYSTEM LIVE</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">
            {t('Selamat Datang di Portal Pengelolaan HQ', 'Welcome to Executive Operations Command')}
          </h1>
          <p className="text-sm text-zinc-300">
            {t(
              'Pantau seluruh roster jamaah, verifikasi berkas Kemenag, dan logistik keberangkatan dalam satu layar terintegrasi.',
              'Monitor pilgrim rosters, Ministry document verification, and departure logistics in a single unified command view.'
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link to="/dashboard/admin/manifest">
            <Button variant="gold" size="md">
              👥 {t('Buka Manifest Roster', 'Open Manifest Roster')}
            </Button>
          </Link>
          <Link to="/dashboard/admin/pengumuman">
            <Button variant="secondary" size="md" className="!bg-white/10 !text-white !border-white/20">
              <Megaphone className="w-4 h-4 mr-1.5 text-[#D4A24E]" />
              {t('Broadcast Pesan', 'Broadcast Message')}
            </Button>
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Link
            key={i}
            to={stat.link}
            className="group p-6 rounded-3xl bg-[#161324] border border-white/15 hover:border-[#D4A24E]/50 transition-all duration-300 shadow-xl flex flex-col justify-between space-y-4 relative overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-2xl border ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              {stat.badge && (
                <Badge variant="warning" className="!text-[10px] !font-bold">
                  {stat.badge}
                </Badge>
              )}
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono text-zinc-400 uppercase tracking-wider">{t(stat.title, stat.titleEN)}</p>
              <p className="text-3xl font-heading font-bold text-white group-hover:text-[#D4A24E] transition-colors">{stat.value}</p>
              <p className="text-xs text-zinc-400">{stat.subtitle}</p>
            </div>

            <div className="flex items-center gap-1 text-xs font-bold text-[#D4A24E] pt-2 border-t border-white/10">
              <span>{t('Kelola Modul', 'Manage Module')}</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Activity & Audit Trail */}
      <div className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" />
            <h2 className="text-lg font-heading font-bold text-white">{t('Aktivitas Sistem Terkini', 'Recent System Activity')}</h2>
          </div>
          <Link to="/dashboard/admin/audit-log" className="text-xs text-[#D4A24E] hover:underline font-mono font-bold">
            {t('Lihat Semua Audit Log →', 'View All Audit Trail →')}
          </Link>
        </div>

        <div className="space-y-3 font-mono text-xs">
          {recentLogs.map((log) => (
            <div key={log.id} className="p-4 rounded-2xl bg-[#14121F] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-bold text-[#D4A24E] mr-2">[{log.id}]</span>
                <span className="text-white font-bold">{log.action}</span>
                <p className="text-zinc-400 font-body text-xs mt-1">Otoritas: {log.actor}</p>
              </div>
              <span className="text-zinc-500 text-xs shrink-0">{log.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AdminOverview
