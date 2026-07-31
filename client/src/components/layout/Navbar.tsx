import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Award, Globe, MessageCircle, Compass, Menu, X, LogIn, UserPlus } from 'lucide-react'
import { Button, Badge } from '../ui'
import { useLanguage } from '../../lib/language'
import { useAuth } from '../../providers/AuthProvider'

export const Navbar: React.FC = () => {
  const { t, language, setLanguage } = useLanguage()
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  const dashboardPath = user ? `/dashboard/${user.role}` : '/login'

  const navLinks = [
    { href: '/', label: t('Beranda', 'Home') },
    { href: '/paket', label: t('Katalog Paket', 'Packages') },
    { href: '/tentang', label: t('Tentang Kami', 'About Us') },
    { href: '/faq', label: t('FAQ', 'FAQ') },
  ]

  return (
    <header className="sticky top-0 z-50 bg-[#0D0B14]/85 backdrop-blur-xl border-b border-white/10 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-20 flex items-center justify-between">
        
        {/* Left: Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <img src="/abi-white-padded.png" alt="Ajak Abi Travel" className="h-8 w-auto object-contain brightness-125" />
          <div className="hidden sm:block">
            <p className="text-sm font-heading font-bold text-white leading-tight whitespace-nowrap">Ajak Abi Travel</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <Badge variant="gold" size="sm" className="!text-[9px] !py-0.5 !px-1.5 !rounded-md font-mono flex items-center flex-row gap-1 whitespace-nowrap">
                <Award className="w-2.5 h-2.5 shrink-0" />
                <span>PPIU U.448/2024</span>
              </Badge>
            </div>
          </div>
        </Link>

        {/* Center: Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = link.href === '/' 
              ? location.pathname === '/' 
              : location.pathname.startsWith(link.href)
            
            return (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3.5 py-2 rounded-xl text-sm transition-all font-medium ${
                  isActive 
                    ? 'text-white bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.05)]' 
                    : 'text-zinc-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Language Toggle */}
          <button
            onClick={() => setLanguage(language === 'ID' ? 'EN' : 'ID')}
            className="p-2 rounded-xl hover:bg-white/10 text-zinc-400 cursor-pointer flex items-center gap-1 shrink-0"
          >
            <Globe className="w-4 h-4 shrink-0" />
            <span className="text-[10px] font-mono font-bold hidden sm:inline">{language}</span>
          </button>

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <Link to={dashboardPath} className="shrink-0">
              <Button variant="gold" size="sm" className="!font-bold whitespace-nowrap">
                👑 {t('Dashboard', 'Dashboard')}
              </Button>
            </Link>
          ) : (
            <div className="hidden sm:flex items-center gap-2 shrink-0">
              <Link to="/login">
                <Button variant="secondary" size="sm" className="!bg-white/5 !text-zinc-300 hover:!text-white !border-white/15 flex flex-row items-center gap-1.5 whitespace-nowrap">
                  <LogIn className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Masuk', 'Sign In')}</span>
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="gold" size="sm" className="!font-bold flex flex-row items-center gap-1.5 whitespace-nowrap">
                  <UserPlus className="w-3.5 h-3.5 shrink-0" />
                  <span>{t('Daftar', 'Register')}</span>
                </Button>
              </Link>
            </div>
          )}

          {/* WhatsApp */}
          <a
            href="https://wa.me/6282221863509?text=Halo%20Ajak%20Abi%20Travel"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex shrink-0"
          >
            <Button variant="secondary" size="sm" className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !border-emerald-500 !text-xs flex flex-row items-center gap-1.5 whitespace-nowrap">
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </Button>
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 rounded-xl hover:bg-white/10 text-zinc-400 cursor-pointer"
          >
            {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileOpen && (
        <div className="lg:hidden bg-[#0F0D18] border-t border-white/10 px-4 py-4 space-y-2 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm text-zinc-300 hover:text-white hover:bg-white/5 font-medium"
            >
              {link.label}
            </Link>
          ))}

          <div className="pt-3 border-t border-white/10 space-y-2">
            {isAuthenticated ? (
              <Link to={dashboardPath} onClick={() => setIsMobileOpen(false)}>
                <Button variant="gold" size="md" fullWidth>
                  👑 {t('Buka Dashboard', 'Open Dashboard')}
                </Button>
              </Link>
            ) : (
              <>
                <Link to="/login" onClick={() => setIsMobileOpen(false)}>
                  <Button variant="secondary" size="md" fullWidth className="!bg-white/5 !text-white !border-white/15">
                    {t('Masuk', 'Sign In')}
                  </Button>
                </Link>
                <Link to="/register" onClick={() => setIsMobileOpen(false)}>
                  <Button variant="gold" size="md" fullWidth className="mt-2">
                    {t('Daftar Akun', 'Create Account')}
                  </Button>
                </Link>
              </>
            )}

            <a
              href="https://wa.me/6282221863509?text=Halo%20Ajak%20Abi%20Travel"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="md" fullWidth className="!bg-emerald-600 hover:!bg-emerald-500 !text-white !border-emerald-500 mt-2">
                <MessageCircle className="w-4 h-4 mr-1.5" /> {t('WhatsApp Advisory', 'WhatsApp Advisory')}
              </Button>
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
