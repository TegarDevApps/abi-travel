import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { ToastProvider } from './components/ui'
import { LanguageProvider } from './lib/language'
import { AuthProvider } from './providers/AuthProvider'

// Layouts & Guard
import { PublicLayout } from './components/layout/PublicLayout'
import { DashboardLayout } from './components/layout/DashboardLayout'
import { ProtectedRoute } from './components/layout/ProtectedRoute'

// Public Pages
import LandingPage from './pages/LandingPage'
import CatalogPage from './pages/CatalogPage'
import AboutPage from './pages/AboutPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import StaticInfoPage from './pages/StaticInfoPage'
import UIComponentsReview from './pages/UIComponentsReview'

// Jamaah Sub-Pages
import JamaahOverview from './pages/jamaah/JamaahOverview'
import JamaahBooking from './pages/jamaah/JamaahBooking'
import JamaahBookingTracker from './pages/jamaah/JamaahBookingTracker'
import JamaahDokumen from './pages/jamaah/JamaahDokumen'
import JamaahTabungan from './pages/jamaah/JamaahTabungan'
import JamaahPatungan from './pages/jamaah/JamaahPatungan'
import JamaahRoommate from './pages/jamaah/JamaahRoommate'
import JamaahNotifikasi from './pages/jamaah/JamaahNotifikasi'

// Admin Sub-Pages
import AdminOverview from './pages/admin/AdminOverview'
import AdminManifest from './pages/admin/AdminManifest'
import AdminVerifikasi from './pages/admin/AdminVerifikasi'
import AdminInventaris from './pages/admin/AdminInventaris'
import AdminRefund from './pages/admin/AdminRefund'
import AdminPengumuman from './pages/admin/AdminPengumuman'
import AdminAuditLog from './pages/admin/AdminAuditLog'

// Agent Sub-Pages
import AgentOverview from './pages/agent/AgentOverview'
import AgentReferral from './pages/agent/AgentReferral'
import AgentKomisi from './pages/agent/AgentKomisi'

// Shared Protected Pages
import SettingsPage from './pages/SettingsPage'

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ToastProvider>
        <AuthProvider>
          <Router>
            <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body selection:bg-[#5B4FE8] selection:text-white">
              <Routes>
                {/* ─── PUBLIC ROUTES (with PublicLayout: Fixed Navbar + Marketing Footer) ─── */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<LandingPage />} />
                  <Route path="/paket" element={<CatalogPage />} />
                  <Route path="/paket/:slug" element={<CatalogPage />} />
                  <Route path="/tentang" element={<AboutPage />} />
                  <Route path="/faq" element={<StaticInfoPage />} />
                  <Route path="/kebijakan-refund" element={<StaticInfoPage />} />
                  <Route path="/terms" element={<StaticInfoPage />} />
                  <Route path="/privacy" element={<StaticInfoPage />} />
                  <Route path="/login" element={<LoginPage />} />
                  <Route path="/register" element={<RegisterPage />} />
                  <Route path="/playground" element={<UIComponentsReview />} />
                </Route>

                {/* ─── PROTECTED JAMAAH ROUTES (Fixed Left Sidebar + Topbar) ─── */}
                <Route element={<ProtectedRoute allowedRoles={['jamaah', 'admin']} />}>
                  <Route element={<DashboardLayout />}>
                    <Route path="/dashboard/jamaah" element={<JamaahOverview />} />
                    <Route path="/dashboard/jamaah/booking" element={<JamaahBookingTracker />} />
                    <Route path="/dashboard/jamaah/booking/:packageId" element={<JamaahBooking />} />
                    <Route path="/booking/checkout/:packageId" element={<JamaahBooking />} />
                    <Route path="/dashboard/jamaah/dokumen" element={<JamaahDokumen />} />
                    <Route path="/dashboard/jamaah/tabungan" element={<JamaahTabungan />} />
                    <Route path="/dashboard/jamaah/patungan" element={<JamaahPatungan />} />
                    <Route path="/dashboard/jamaah/roommate" element={<JamaahRoommate />} />
                    <Route path="/dashboard/jamaah/notifikasi" element={<JamaahNotifikasi />} />
                    <Route path="/dashboard/jamaah/pengaturan" element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* ─── PROTECTED ADMIN ROUTES (Fixed Left Sidebar + Topbar) ─── */}
                <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                  <Route element={<DashboardLayout />}>
                    <Route path="/dashboard/admin" element={<AdminOverview />} />
                    <Route path="/dashboard/admin/manifest" element={<AdminManifest />} />
                    <Route path="/dashboard/admin/verifikasi" element={<AdminVerifikasi />} />
                    <Route path="/dashboard/admin/inventaris" element={<AdminInventaris />} />
                    <Route path="/dashboard/admin/refund" element={<AdminRefund />} />
                    <Route path="/dashboard/admin/pengumuman" element={<AdminPengumuman />} />
                    <Route path="/dashboard/admin/audit-log" element={<AdminAuditLog />} />
                    <Route path="/dashboard/admin/pengaturan" element={<SettingsPage />} />
                  </Route>
                </Route>

                {/* ─── PROTECTED AGENT ROUTES (Fixed Left Sidebar + Topbar) ─── */}
                <Route element={<ProtectedRoute allowedRoles={['agent', 'admin']} />}>
                  <Route element={<DashboardLayout />}>
                    <Route path="/dashboard/agent" element={<AgentOverview />} />
                    <Route path="/dashboard/agent/referral" element={<AgentReferral />} />
                    <Route path="/dashboard/agent/komisi" element={<AgentKomisi />} />
                    <Route path="/dashboard/agent/pengaturan" element={<SettingsPage />} />
                    <Route path="/portal/agent" element={<Navigate to="/dashboard/agent" replace />} />
                  </Route>
                </Route>

                {/* Fallback Catch-all Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </div>
          </Router>
        </AuthProvider>
      </ToastProvider>
    </LanguageProvider>
  )
}

export default App
