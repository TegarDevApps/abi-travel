import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastProvider } from './components/ui'
import { LanguageProvider } from './lib/language'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import LandingPage from './pages/LandingPage'
import BookingCheckout from './pages/BookingCheckout'
import JamaahDashboard from './pages/JamaahDashboard'
import AdminDashboard from './pages/AdminDashboard'
import AgentPortal from './pages/AgentPortal'
import StaticInfoPage from './pages/StaticInfoPage'
import UIComponentsReview from './pages/UIComponentsReview'

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <ToastProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-[#0D0B14] text-[#F0EFF5] font-body">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                {/* Official Ajak Abi Travel Landing Page & Catalog (Milestone 4) */}
                <Route path="/" element={<LandingPage />} />
                
                {/* Booking & Seat Reservation Checkout Flow (Milestone 5) */}
                <Route path="/booking/checkout/:packageId" element={<BookingCheckout />} />
                
                {/* Executive Jamaah Portal & Road to Haramain Tracker (Milestone 5) */}
                <Route path="/dashboard/jamaah" element={<JamaahDashboard />} />

                {/* Executive Admin Command Center & Flight Manifest (Milestone 6) */}
                <Route path="/dashboard/admin" element={<AdminDashboard />} />

                {/* Partner Agent & Advisory Affiliate Portal (Milestone 7) */}
                <Route path="/portal/agent" element={<AgentPortal />} />

                {/* Official Kemenag Terms & Conditions + Privacy Legal Documents (Milestone 8) */}
                <Route path="/terms" element={<StaticInfoPage />} />
                <Route path="/privacy" element={<StaticInfoPage />} />

                {/* Developer / Milestone 1 Primitive Testing Playground */}
                <Route path="/playground" element={<UIComponentsReview />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </ToastProvider>
    </LanguageProvider>
  )
}

export default App
