import React, { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Menu, Search, Bell, Globe, ChevronRight } from 'lucide-react'
import { useAuth } from '../../providers/AuthProvider'
import { useLanguage } from '../../lib/language'
import { getRouteMeta, getRoutesByRole } from '../../lib/route-meta'
import { Sidebar } from './Sidebar'
import { Badge } from '../ui'

export const DashboardLayout: React.FC = () => {
  const { user } = useAuth()
  const { t, language, setLanguage } = useLanguage()
  const location = useLocation()
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)

  const role = user?.role || 'jamaah'

  // Determine active dashboard menu from URL so Admin can browse /admin, /agent, and /jamaah with matching full menus
  const activeDashboardRole = location.pathname.startsWith('/dashboard/admin')
    ? 'admin'
    : location.pathname.startsWith('/dashboard/agent')
    ? 'agent'
    : location.pathname.startsWith('/dashboard/jamaah') || location.pathname.startsWith('/booking/')
    ? 'jamaah'
    : role

  const routes = getRoutesByRole(activeDashboardRole as any)
  const currentRoute = getRouteMeta(location.pathname)

  // Close sidebar on route change (mobile)
  useEffect(() => {
    setIsSidebarOpen(false)
  }, [location.pathname])

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClick = () => setIsProfileOpen(false)
    if (isProfileOpen) {
      document.addEventListener('click', handleClick)
      return () => document.removeEventListener('click', handleClick)
    }
  }, [isProfileOpen])

  // Build breadcrumb segments
  const breadcrumbs = (() => {
    const roleLabel = activeDashboardRole === 'admin' ? 'Admin HQ' : activeDashboardRole === 'agent' ? 'Agent Portal' : 'Dashboard Jamaah'
    const segments = [{ label: roleLabel, path: `/dashboard/${activeDashboardRole}` }]
    if (currentRoute && currentRoute.path !== `/dashboard/${activeDashboardRole}`) {
      segments.push({ label: t(currentRoute.title, currentRoute.titleEN), path: currentRoute.path })
    }
    return segments
  })()

  // Simulated badge counts — in production these come from React Query / API
  const badgeCounts: Record<string, number> = {
    manifest_pending: 2,
    docs_pending: 2,
    refunds_pending: 1,
    unread_notifications: 3
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body">
      
      {/* Sidebar */}
      <Sidebar
        routes={routes}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        badgeCounts={badgeCounts}
        activeRole={activeDashboardRole as any}
      />

      {/* Main Content Area (offset by sidebar width) */}
      <div className="lg:ml-[260px] min-h-screen flex flex-col transition-all duration-300">
        
        {/* ─── TOPBAR ─── */}
        <header className="sticky top-0 z-30 bg-[#0F0D18]/90 backdrop-blur-xl border-b border-white/10 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          
          {/* Left: Hamburger + Breadcrumb */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-zinc-400 cursor-pointer shrink-0"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>

            <nav className="flex items-center gap-1.5 text-sm min-w-0">
              {breadcrumbs.map((crumb, i) => (
                <React.Fragment key={crumb.path}>
                  {i > 0 && <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />}
                  <span className={`truncate ${i === breadcrumbs.length - 1 ? 'text-white font-bold' : 'text-zinc-500 font-medium'}`}>
                    {crumb.label}
                  </span>
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Right: Search + Notifications + Lang + Avatar */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Quick Search */}
            <div className="hidden sm:flex items-center relative">
              <Search className="w-4 h-4 absolute left-3 text-zinc-500 pointer-events-none" />
              <input
                type="text"
                placeholder={t('Cari jamaah, booking...', 'Search pilgrims, bookings...')}
                className="h-9 w-48 lg:w-56 bg-white/5 text-white text-xs rounded-xl pl-9 pr-3 border border-white/10 focus:border-[#D4A24E]/60 focus:outline-none placeholder:text-zinc-600"
              />
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'ID' ? 'EN' : 'ID')}
              className="p-2 rounded-xl hover:bg-white/10 text-zinc-400 cursor-pointer flex items-center gap-1"
            >
              <Globe className="w-4 h-4" />
              <span className="text-[10px] font-mono font-bold">{language}</span>
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-xl hover:bg-white/10 text-zinc-400 cursor-pointer">
              <Bell className="w-4.5 h-4.5" />
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-red-500 text-white font-mono font-bold text-[9px] flex items-center justify-center animate-pulse">
                3
              </span>
            </button>

            {/* Profile Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={(e) => { e.stopPropagation(); setIsProfileOpen(!isProfileOpen) }}
                className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-white/10 cursor-pointer"
              >
                <div className="w-8 h-8 rounded-lg bg-[#5B4FE8]/20 border border-[#5B4FE8]/40 flex items-center justify-center font-bold text-xs text-[#A89FF5]">
                  {user?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-xs font-bold text-white truncate max-w-[120px]">{user?.full_name || 'User'}</p>
                  <p className="text-[10px] text-zinc-500 font-mono">{user?.email || ''}</p>
                </div>
              </button>

              {/* Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-[#1C182B] border border-white/15 rounded-2xl shadow-2xl p-2 z-50">
                  <div className="px-3 py-2 border-b border-white/10 mb-1">
                    <p className="text-sm font-bold text-white">{user?.full_name}</p>
                    <Badge variant="gold" size="sm" className="!text-[10px] mt-1">
                      {role === 'admin' ? '🛡️ Admin HQ' : role === 'agent' ? '🤝 Agent' : '👑 Jamaah VIP'}
                    </Badge>
                  </div>
                  <a href={`/dashboard/${role}`} className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-300 hover:bg-white/5 hover:text-white">
                    Dashboard
                  </a>
                  <a href="/" className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-zinc-300 hover:bg-white/5 hover:text-white">
                    Halaman Utama
                  </a>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* ─── PAGE CONTENT (via React Router Outlet) ─── */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>
    </div>
  )
}
