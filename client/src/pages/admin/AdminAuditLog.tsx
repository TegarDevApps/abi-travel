import React, { useState } from 'react'
import { Activity, ShieldCheck, Filter, Search, Lock } from 'lucide-react'
import { Button, Badge, EmptyState } from '../../components/ui'
import { useLanguage } from '../../lib/language'

interface AuditLog {
  id: string
  action: string
  module: 'AUTH' | 'MANIFEST' | 'FINANCE' | 'VERIFICATION' | 'INVENTORY'
  actor: string
  ipAddress: string
  timestamp: string
  details: string
}

export const AdminAuditLog: React.FC = () => {
  const { t } = useLanguage()

  const [searchQuery, setSearchQuery] = useState('')
  const [moduleFilter, setModuleFilter] = useState('ALL')

  const [logs] = useState<AuditLog[]>([
    {
      id: 'AUD-9010',
      action: 'EXPORT_FLIGHT_MANIFEST_CSV',
      module: 'MANIFEST',
      actor: 'Ustadz Farid (Head Admin HQ)',
      ipAddress: '103.142.99.12',
      timestamp: '26 Juli 2026, 17:10:04 WIB',
      details: 'Export CSV untuk manifest Saudia Direct SV815 (40 Jamaah Ramadhan VIP)'
    },
    {
      id: 'AUD-9009',
      action: 'APPROVE_REFUND_REQUEST',
      module: 'FINANCE',
      actor: 'Ustadz Farid (Head Admin HQ)',
      ipAddress: '103.142.99.12',
      timestamp: '26 Juli 2026, 16:30:22 WIB',
      details: 'Menyetujui refund 100% force majeure untuk Hj. Fatimah Zahra (Rp 42.500.000)'
    },
    {
      id: 'AUD-9008',
      action: 'VERIFY_PASSPORT_SUCCESS',
      module: 'VERIFICATION',
      actor: 'Staff Imigrasi HQ',
      ipAddress: '103.142.99.18',
      timestamp: '26 Juli 2026, 15:45:10 WIB',
      details: 'Verifikasi kesesuaian data NIK dan masa berlaku Paspor H. Ahmad Zubair'
    },
    {
      id: 'AUD-9007',
      action: 'UPDATE_LUGGAGE_STATUS_SHIPPED',
      module: 'INVENTORY',
      actor: 'Staff Gudang Logistik',
      ipAddress: '103.142.99.20',
      timestamp: '26 Juli 2026, 14:20:00 WIB',
      details: 'Dispatch koper fiber 24-inch untuk H. Zulkifli Rasyid M.Sc via kurir'
    },
    {
      id: 'AUD-9006',
      action: 'ROLE_GUARD_403_INTERCEPTED',
      module: 'AUTH',
      actor: 'Jamaah ID (abizubair@gmail.com)',
      ipAddress: '114.125.88.31',
      timestamp: '26 Juli 2026, 12:05:12 WIB',
      details: 'Percobaan akses rute /dashboard/admin oleh akun dengan role "jamaah" — Ditolak Sistem'
    }
  ])

  const filteredLogs = logs.filter((log) => {
    const matchesSearch = log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.actor.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          log.details.toLowerCase().includes(searchQuery.toLowerCase())
    if (moduleFilter === 'ALL') return matchesSearch
    return matchesSearch && log.module === moduleFilter
  })

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-xs font-bold font-mono text-[#D4A24E] uppercase">{t('Keamanan & Transparansi Tata Kelola', 'Governance Security & Audit Trail')}</span>
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-white">{t('Audit Log & Catatan Keamanan Sistem', 'System Audit Trail & Security Event Logs')}</h1>
        </div>

        <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3.5 py-2 rounded-xl border border-emerald-500/30">
          <Lock className="w-4 h-4" /> SECURE AUDIT VAULT • READ-ONLY
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-4 rounded-2xl bg-[#161324] border border-white/15 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-400 pointer-events-none" />
          <input 
            type="text" 
            placeholder={t("Cari event audit, nama operator, atau IP Address...", "Search event action, actor name, or IP Address...")}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 bg-[#1A1629] text-white text-xs rounded-xl pl-10 pr-3 border border-white/15 focus:border-[#D4A24E] focus:outline-none"
          />
        </div>

        <select
          value={moduleFilter}
          onChange={(e) => setModuleFilter(e.target.value)}
          className="h-11 bg-[#1A1629] text-white text-xs rounded-xl px-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none cursor-pointer font-bold font-mono"
        >
          <option value="ALL">Semua Modul Keamanan (ALL)</option>
          <option value="AUTH">Modul Otoritas (AUTH)</option>
          <option value="MANIFEST">Modul Manifest & Penerbangan</option>
          <option value="FINANCE">Modul Keuangan & Refund</option>
          <option value="VERIFICATION">Modul Verifikasi Berkas</option>
          <option value="INVENTORY">Modul Logistik & Inventaris</option>
        </select>
      </div>

      {/* Audit Log Table */}
      <div className="overflow-x-auto rounded-3xl bg-[#161324] border border-white/15 shadow-2xl">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#1C182B] text-zinc-300 font-bold font-mono border-b border-white/15 text-xs uppercase">
              <th className="p-4">Timestamp & ID Reference</th>
              <th className="p-4">Event Action / Modul</th>
              <th className="p-4">Otoritas Operator (Actor)</th>
              <th className="p-4">IP Address</th>
              <th className="p-4">Catatan Perubahan</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 font-body">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-white/5 transition-colors font-mono">
                <td className="p-4">
                  <span className="text-[#D4A24E] font-bold block">{log.id}</span>
                  <span className="text-zinc-400 text-xs">{log.timestamp}</span>
                </td>
                <td className="p-4">
                  <p className="font-bold text-white">{log.action}</p>
                  <Badge variant="neutral" className="mt-1 !text-[10px] !bg-white/10 !text-zinc-300">
                    {log.module}
                  </Badge>
                </td>
                <td className="p-4 text-zinc-200 font-bold">{log.actor}</td>
                <td className="p-4 text-zinc-400">{log.ipAddress}</td>
                <td className="p-4 text-zinc-300 font-body max-w-xs">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="p-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-400 font-mono">
          <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Log ini bersifat tamper-proof (tidak dapat dihapus atau diubah).</span>
          <span>Menampilkan {filteredLogs.length} dari {logs.length} Log</span>
        </div>
      </div>
    </div>
  )
}

export default AdminAuditLog
