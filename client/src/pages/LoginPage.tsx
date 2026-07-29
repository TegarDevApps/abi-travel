import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Lock, Mail, Eye, EyeOff, Award, ArrowRight, ShieldCheck } from 'lucide-react'
import { useAuth } from '../providers/AuthProvider'
import { useLanguage } from '../lib/language'
import { Button, Input, Badge } from '../components/ui'

export const LoginPage: React.FC = () => {
  const { t } = useLanguage()
  const { login, isAuthenticated, user } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const redirectUrl = searchParams.get('redirect') || `/dashboard/${user?.role || 'jamaah'}`

  // If already logged in, redirect immediately
  React.useEffect(() => {
    if (isAuthenticated && user) {
      navigate(redirectUrl, { replace: true })
    }
  }, [isAuthenticated, user])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const result = await login(email, password)
    
    if (result.error) {
      setError(result.error)
      setIsSubmitting(false)
    } else {
      // Successful login — navigate to redirect URL
      navigate(redirectUrl, { replace: true })
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      {/* Background Glow */}
      <div className="fixed top-1/4 left-1/3 w-[500px] h-[500px] bg-[#5B4FE8]/15 rounded-full blur-[150px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#D4A24E]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="w-full max-w-md space-y-8">
        {/* Brand Header */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#5B4FE8]/15 border border-[#5B4FE8]/30 flex items-center justify-center shadow-[0_0_30px_rgba(91,79,232,0.2)]">
            <Lock className="w-8 h-8 text-[#5B4FE8]" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              {t('Masuk ke Portal Anda', 'Sign In to Your Portal')}
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              {t('Akses dashboard jamaah, admin, atau mitra agent Ajak Abi Travel.', 'Access your jamaah, admin, or partner agent dashboard.')}
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
          
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-sm text-red-300 font-medium">
              ⚠️ {error}
            </div>
          )}

          {searchParams.get('redirect') && (
            <div className="p-3 rounded-xl bg-[#D4A24E]/10 border border-[#D4A24E]/25 text-xs text-[#D4A24E] font-medium flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t('Silakan login terlebih dahulu untuk melanjutkan ke halaman yang dituju.', 'Please sign in first to continue to your destination.')}</span>
            </div>
          )}

          {/* Quick Demo Login Selector */}
          <div className="p-4 rounded-2xl bg-[#1A162C] border border-[#5B4FE8]/40 space-y-2.5 shadow-lg">
            <p className="text-xs font-mono font-bold text-[#D4A24E] flex items-center justify-center gap-1.5 uppercase tracking-wide">
              <span>⚡ {t('Pilih Akun Uji Coba / Demo', 'Select Demo / Test Account')}</span>
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => { setEmail('admin@ajakabitravel.com'); setPassword('password123'); setError(null); }}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center flex flex-col items-center gap-0.5 cursor-pointer ${email === 'admin@ajakabitravel.com' ? 'bg-[#5B4FE8] text-white border-[#5B4FE8] shadow-[0_0_15px_rgba(91,79,232,0.5)]' : 'bg-[#5B4FE8]/15 hover:bg-[#5B4FE8] text-white border-[#5B4FE8]/30'}`}
              >
                <span className="text-amber-300 font-mono text-[9px] uppercase">Role</span>
                <span>👑 Admin HQ</span>
              </button>
              <button
                type="button"
                onClick={() => { setEmail('agent@ajakabitravel.com'); setPassword('password123'); setError(null); }}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center flex flex-col items-center gap-0.5 cursor-pointer ${email === 'agent@ajakabitravel.com' ? 'bg-emerald-600 text-white border-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.4)]' : 'bg-emerald-500/15 hover:bg-emerald-600 text-emerald-300 hover:text-white border-emerald-500/30'}`}
              >
                <span className="text-emerald-400 font-mono text-[9px] uppercase">Role</span>
                <span>💼 Mitra Agent</span>
              </button>
              <button
                type="button"
                onClick={() => { setEmail('jamaah@ajakabitravel.com'); setPassword('password123'); setError(null); }}
                className={`py-2 px-2 rounded-xl text-xs font-bold border transition-all text-center flex flex-col items-center gap-0.5 cursor-pointer ${email === 'jamaah@ajakabitravel.com' ? 'bg-[#D4A24E] text-black border-[#D4A24E] shadow-[0_0_15px_rgba(212,162,78,0.4)]' : 'bg-[#D4A24E]/15 hover:bg-[#D4A24E] text-[#D4A24E] hover:text-black border-[#D4A24E]/30'}`}
              >
                <span className="font-mono text-[9px] uppercase">Role</span>
                <span>🕋 Jamaah</span>
              </button>
            </div>
            <p className="text-[10px] text-zinc-400 text-center leading-tight">
              {t('Klik role di atas untuk otomatis mengisi email & password, lalu klik tombol Masuk.', 'Click a role above to auto-fill email & password, then click Sign In.')}
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Alamat Email', 'Email Address')}</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ustadz@ajakabi.id"
                  required
                  className="w-full h-11 bg-[#1A1629] text-white text-sm rounded-xl pl-10 pr-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Kata Sandi', 'Password')}</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  minLength={6}
                  className="w-full h-11 bg-[#1A1629] text-white text-sm rounded-xl pl-10 pr-11 border border-white/15 focus:border-[#D4A24E] focus:outline-none placeholder:text-zinc-600"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-zinc-500 hover:text-zinc-300 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                </button>
              </div>
            </div>
          </div>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            fullWidth
            disabled={isSubmitting}
            className="!font-bold shadow-[0_0_25px_rgba(212,162,78,0.3)]"
            icon={<ArrowRight className="w-5 h-5" />}
          >
            {isSubmitting ? t('Memverifikasi...', 'Signing in...') : t('Masuk ke Dashboard', 'Sign In')}
          </Button>

          <div className="text-center text-sm text-zinc-400">
            {t('Belum punya akun?', "Don't have an account?")}{' '}
            <Link to={`/register${searchParams.get('redirect') ? `?redirect=${searchParams.get('redirect')}` : ''}`} className="text-[#D4A24E] font-bold hover:underline">
              {t('Daftar Sekarang', 'Register Now')}
            </Link>
          </div>
        </form>

        {/* Trust Badge */}
        <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-500 font-mono">
          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-[#D4A24E]" /> Supabase Auth SSL</span>
          <span className="flex items-center gap-1"><Award className="w-3 h-3 text-emerald-400" /> PPIU U.448/2024</span>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
