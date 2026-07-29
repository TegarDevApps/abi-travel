import React from 'react'
import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../../providers/AuthProvider'
import type { UserRole } from '../../types'
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react'
import { Button } from '../ui'

interface ProtectedRouteProps {
  allowedRoles?: UserRole[]
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, isLoading, user } = useAuth()
  const location = useLocation()

  // Still loading auth state — show skeleton
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0D0B14] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-4 border-[#D4A24E] border-t-transparent animate-spin" />
          <p className="text-zinc-400 font-mono text-sm">Memverifikasi sesi autentikasi...</p>
        </div>
      </div>
    )
  }

  // Not logged in → redirect to /login with return URL
  if (!isAuthenticated) {
    return <Navigate to={`/login?redirect=${encodeURIComponent(location.pathname)}`} replace />
  }

  // Logged in but wrong role → show 403
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <UnauthorizedPage userRole={user.role} requiredRoles={allowedRoles} />
  }

  return <Outlet />
}

// ─── INLINE 403 UNAUTHORIZED PAGE ───
const UnauthorizedPage: React.FC<{ userRole: UserRole; requiredRoles: UserRole[] }> = ({ userRole, requiredRoles }) => {
  const roleLabels: Record<UserRole, string> = {
    jamaah: 'Jamaah',
    admin: 'Admin HQ',
    agent: 'Agent & Mitra'
  }

  const roleDashboard: Record<UserRole, string> = {
    jamaah: '/dashboard/jamaah',
    admin: '/dashboard/admin',
    agent: '/dashboard/agent'
  }

  return (
    <div className="min-h-screen bg-[#0D0B14] flex items-center justify-center px-6 selection:bg-[#D4A24E] selection:text-white">
      {/* Background Glow */}
      <div className="fixed top-1/3 left-1/3 w-[500px] h-[500px] bg-red-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-lg w-full text-center space-y-8">
        {/* Icon */}
        <div className="mx-auto w-24 h-24 rounded-3xl bg-red-500/10 border-2 border-red-500/30 flex items-center justify-center shadow-[0_0_40px_rgba(239,68,68,0.2)]">
          <ShieldAlert className="w-12 h-12 text-red-400" />
        </div>

        {/* Title */}
        <div className="space-y-3">
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-white">
            403 — Akses Ditolak
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-body max-w-md mx-auto">
            Halaman ini memerlukan otoritas <b className="text-[#D4A24E]">{requiredRoles.map(r => roleLabels[r]).join(' / ')}</b>. 
            Akun Anda saat ini terdaftar sebagai <b className="text-red-400">{roleLabels[userRole]}</b>.
          </p>
        </div>

        {/* Security Notice */}
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-xs text-red-300 font-medium inline-flex items-center gap-2.5">
          <Lock className="w-4 h-4 shrink-0" />
          <span>Percobaan akses ini telah dicatat oleh sistem audit keamanan Ajak Abi Travel.</span>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a href={roleDashboard[userRole]}>
            <Button variant="gold" size="lg" icon={<ArrowLeft className="w-5 h-5" />}>
              Kembali ke Dashboard {roleLabels[userRole]}
            </Button>
          </a>
          <a href="/">
            <Button variant="secondary" size="lg" className="!bg-white/10 !text-white !border-white/20">
              Halaman Utama
            </Button>
          </a>
        </div>
      </div>
    </div>
  )
}
