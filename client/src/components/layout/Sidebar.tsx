import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LogOut, Settings, ChevronLeft, ChevronRight, X, Award } from 'lucide-react'
import { useAuth } from '../../providers/AuthProvider'
import { useLanguage } from '../../lib/language'
import type { RouteMeta } from '../../lib/route-meta'
import type { UserRole } from '../../types'
import { Badge } from '../ui'

interface SidebarProps {
  routes: RouteMeta[]
  isOpen: boolean
  onClose: () => void
  badgeCounts?: Record<string, number>
  activeRole?: UserRole
}

const roleLabels: Record<UserRole, { id: string; en: string; color: string }> = {
  admin: { id: 'Admin HQ', en: 'Admin HQ', color: 'text-amber-300 bg-amber-500/15 border-amber-500/30' },
  jamaah: { id: 'Jamaah VIP', en: 'VIP Pilgrim', color: 'text-[#D4A24E] bg-[#D4A24E]/15 border-[#D4A24E]/30' },
  agent: { id: 'Mitra & Agent', en: 'Partner Agent', color: 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30' }
}

export const Sidebar: React.FC<SidebarProps> = ({ routes, isOpen, onClose, badgeCounts = {}, activeRole }) => {
  const { user, logout } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [isCollapsed, setIsCollapsed] = useState(false)

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const role = activeRole || user?.role || 'jamaah'
  const userActualRole = user?.role || 'jamaah'
  const label = roleLabels[userActualRole]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 
          bg-[#0F0D18] border-r border-white/10
          flex flex-col
          transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-[72px]' : 'w-[260px]'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:translate-x-0
        `}
      >
        {/* Logo & Brand */}
        <div className={`p-5 border-b border-white/10 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          {!isCollapsed && (
            <div className="flex items-center gap-2.5">
              <img src="/abi-white-padded.png" alt="Ajak Abi" className="h-8 w-auto object-contain brightness-125" />
              <div className="hidden sm:block">
                <p className="text-xs font-heading font-bold text-white leading-tight">Ajak Abi Travel</p>
                <span className="text-[10px] text-[#D4A24E] font-mono">PPIU U.448/2024</span>
              </div>
            </div>
          )}

          {isCollapsed && (
            <img src="/abi-white-padded.png" alt="Ajak Abi" className="h-7 w-auto object-contain brightness-125" />
          )}

          {/* Close button (mobile) */}
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 cursor-pointer">
            <X className="w-5 h-5" />
          </button>

          {/* Collapse toggle (desktop) */}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 cursor-pointer"
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* User Profile Card */}
        {!isCollapsed && (
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#5B4FE8]/20 border border-[#5B4FE8]/40 flex items-center justify-center font-bold text-sm text-[#A89FF5] shrink-0">
                {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">{user?.full_name || 'User'}</p>
                <span className={`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${label.color}`}>
                  <Award className="w-3 h-3" /> {t(label.id, label.en)}
                </span>
              </div>
            </div>
          </div>
        )}

        {isCollapsed && (
          <div className="p-3 border-b border-white/10 flex justify-center">
            <div className="w-9 h-9 rounded-xl bg-[#5B4FE8]/20 border border-[#5B4FE8]/40 flex items-center justify-center font-bold text-sm text-[#A89FF5]">
              {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </div>
        )}

        {/* Admin Portal Switcher */}
        {!isCollapsed && userActualRole === 'admin' && (
          <div className="px-3 py-2.5 border-b border-white/10 bg-[#141221]">
            <p className="text-[10px] font-mono font-bold text-[#D4A24E] mb-1.5 uppercase tracking-wider flex items-center justify-between">
              <span>⚡ {t('Ganti Portal', 'Switch Portal')}</span>
              <span className="text-zinc-500 text-[9px] lowercase">(admin only)</span>
            </p>
            <div className="grid grid-cols-3 gap-1 bg-[#09070E] p-1 rounded-xl border border-white/10">
              <button
                onClick={() => navigate('/dashboard/admin')}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${role === 'admin' ? 'bg-[#5B4FE8] text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
              >
                Admin HQ
              </button>
              <button
                onClick={() => navigate('/dashboard/agent')}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${role === 'agent' ? 'bg-emerald-600 text-white shadow-md' : 'text-zinc-400 hover:text-white'}`}
              >
                Mitra
              </button>
              <button
                onClick={() => navigate('/dashboard/jamaah')}
                className={`py-1.5 px-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${role === 'jamaah' ? 'bg-[#D4A24E] text-black shadow-md' : 'text-zinc-400 hover:text-white'}`}
              >
                Jamaah
              </button>
            </div>
          </div>
        )}

        {/* Menu Label */}
        {!isCollapsed && (
          <div className="px-5 pt-5 pb-2">
            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
              {t('Menu Utama', 'Main Menu')}
            </span>
          </div>
        )}

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
          {routes.map((route) => {
            const Icon = route.icon
            const badgeCount = route.badgeKey ? badgeCounts[route.badgeKey] : undefined

            return (
              <NavLink
                key={route.path}
                to={route.path}
                end={route.path === `/dashboard/${role}`}
                onClick={onClose}
                className={({ isActive }) => `
                  group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative
                  ${isActive
                    ? 'bg-[#D4A24E]/10 text-[#D4A24E] border-l-[3px] border-[#D4A24E] ml-0 font-bold'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200 border-l-[3px] border-transparent'
                  }
                  ${isCollapsed ? 'justify-center !px-2' : ''}
                `}
              >
                <Icon className={`w-[18px] h-[18px] shrink-0 transition-colors`} />
                
                {!isCollapsed && (
                  <>
                    <span className="truncate">{t(route.title, route.titleEN)}</span>
                    {badgeCount !== undefined && badgeCount > 0 && (
                      <span className="ml-auto w-5 h-5 rounded-full bg-red-500 text-white font-mono font-bold text-[10px] flex items-center justify-center animate-pulse shrink-0">
                        {badgeCount}
                      </span>
                    )}
                  </>
                )}

                {isCollapsed && badgeCount !== undefined && badgeCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white font-mono font-bold text-[9px] flex items-center justify-center animate-pulse">
                    {badgeCount}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        {/* Bottom: Settings & Logout */}
        <div className="p-3 border-t border-white/10 space-y-1">
          <NavLink
            to={`/dashboard/${role}/pengaturan`}
            className={({ isActive }) => `
              flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all
              ${isActive ? 'bg-white/10 text-white' : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-300'}
              ${isCollapsed ? 'justify-center !px-2' : ''}
            `}
          >
            <Settings className="w-[18px] h-[18px]" />
            {!isCollapsed && <span>{t('Pengaturan', 'Settings')}</span>}
          </NavLink>

          <button
            onClick={handleLogout}
            className={`
              w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer
              text-red-400/70 hover:bg-red-500/10 hover:text-red-400
              ${isCollapsed ? 'justify-center !px-2' : ''}
            `}
          >
            <LogOut className="w-[18px] h-[18px]" />
            {!isCollapsed && <span>{t('Keluar', 'Logout')}</span>}
          </button>
        </div>
      </aside>
    </>
  )
}
