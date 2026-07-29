import { 
  LayoutDashboard, 
  Users, 
  Package, 
  FileCheck, 
  CreditCard, 
  Megaphone, 
  Activity, 
  Briefcase, 
  FileText, 
  PiggyBank, 
  HeartHandshake, 
  UserCheck, 
  Bell, 
  Link2, 
  Wallet, 
  Settings, 
  type LucideIcon 
} from 'lucide-react'

export interface RouteMeta {
  path: string
  title: string
  titleEN: string
  icon: LucideIcon
  badgeKey?: string  // key for dynamic badge count from API query
}

// ─── ADMIN SIDEBAR ROUTES ───
export const adminRoutes: RouteMeta[] = [
  { path: '/dashboard/admin', title: 'Overview', titleEN: 'Overview', icon: LayoutDashboard },
  { path: '/dashboard/admin/manifest', title: 'Manifest & Roster Jamaah', titleEN: 'Manifest & Roster', icon: Users, badgeKey: 'manifest_pending' },
  { path: '/dashboard/admin/inventaris', title: 'Logistik & Inventaris', titleEN: 'Luggage & Inventory', icon: Package },
  { path: '/dashboard/admin/verifikasi', title: 'Verifikasi Paspor & KTP', titleEN: 'Document Verification', icon: FileCheck, badgeKey: 'docs_pending' },
  { path: '/dashboard/admin/refund', title: 'Pembayaran & Refund', titleEN: 'Payments & Refunds', icon: CreditCard, badgeKey: 'refunds_pending' },
  { path: '/dashboard/admin/pengumuman', title: 'Pengumuman / Broadcast', titleEN: 'Broadcast', icon: Megaphone },
  { path: '/dashboard/admin/audit-log', title: 'Audit Log', titleEN: 'Audit Log', icon: Activity }
]

// ─── JAMAAH SIDEBAR ROUTES ───
export const jamaahRoutes: RouteMeta[] = [
  { path: '/dashboard/jamaah', title: 'Ringkasan', titleEN: 'Overview', icon: LayoutDashboard },
  { path: '/dashboard/jamaah/booking', title: 'Booking & Tracker Saya', titleEN: 'My Booking & Tracker', icon: Briefcase },
  { path: '/dashboard/jamaah/dokumen', title: 'Dokumen Saya', titleEN: 'My Documents', icon: FileText },
  { path: '/dashboard/jamaah/tabungan', title: 'Tabungan Umrah', titleEN: 'Umrah Savings', icon: PiggyBank },
  { path: '/dashboard/jamaah/patungan', title: 'Patungan Umrah', titleEN: 'Collective Savings', icon: HeartHandshake },
  { path: '/dashboard/jamaah/roommate', title: 'Cari Roommate', titleEN: 'Roommate Finder', icon: UserCheck },
  { path: '/dashboard/jamaah/notifikasi', title: 'Notifikasi', titleEN: 'Notifications', icon: Bell, badgeKey: 'unread_notifications' }
]

// ─── AGENT SIDEBAR ROUTES ───
export const agentRoutes: RouteMeta[] = [
  { path: '/dashboard/agent', title: 'Overview', titleEN: 'Overview', icon: LayoutDashboard },
  { path: '/dashboard/agent/referral', title: 'Referral & Kode Agen', titleEN: 'Referral & Agent Code', icon: Link2 },
  { path: '/dashboard/agent/komisi', title: 'Komisi & Pencairan', titleEN: 'Commission & Payouts', icon: Wallet }
]

/**
 * Get the route metadata for the current pathname.
 * Matches exact path or the closest parent path.
 */
export function getRouteMeta(pathname: string): RouteMeta | undefined {
  const allRoutes = [...adminRoutes, ...jamaahRoutes, ...agentRoutes]
  
  // Exact match first
  const exact = allRoutes.find(r => r.path === pathname)
  if (exact) return exact

  // For dynamic routes like /dashboard/jamaah/booking/:packageId
  // find the closest parent
  const sorted = allRoutes
    .filter(r => pathname.startsWith(r.path))
    .sort((a, b) => b.path.length - a.path.length)
  
  return sorted[0]
}

/**
 * Get the routes array for a given role
 */
export function getRoutesByRole(role: 'admin' | 'jamaah' | 'agent'): RouteMeta[] {
  switch (role) {
    case 'admin': return adminRoutes
    case 'jamaah': return jamaahRoutes
    case 'agent': return agentRoutes
    default: return []
  }
}
