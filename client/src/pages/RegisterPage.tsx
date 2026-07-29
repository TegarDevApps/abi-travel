import React, { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { UserPlus, Mail, Lock, Eye, EyeOff, User, Award, ShieldCheck } from 'lucide-react'
import { useAuth } from '../providers/AuthProvider'
import { useLanguage } from '../lib/language'
import { Button } from '../components/ui'

export const RegisterPage: React.FC = () => {
  const { t } = useLanguage()
  const { register } = useAuth()
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setIsSubmitting(true)

    const result = await register(email, password, fullName, 'jamaah')

    if (result.error) {
      setError(result.error)
      setIsSubmitting(false)
    } else {
      // Redirect to login with success message
      const redirect = searchParams.get('redirect')
      navigate(`/login${redirect ? `?redirect=${redirect}` : ''}`, { replace: true })
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="fixed top-1/3 right-1/4 w-[450px] h-[450px] bg-[#D4A24E]/12 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" />

      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-2xl bg-[#D4A24E]/15 border border-[#D4A24E]/30 flex items-center justify-center shadow-[0_0_30px_rgba(212,162,78,0.2)]">
            <UserPlus className="w-8 h-8 text-[#D4A24E]" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-heading font-bold text-white">
              {t('Daftar Akun Jamaah', 'Create Pilgrim Account')}
            </h1>
            <p className="text-sm text-zinc-400 mt-2">
              {t('Buat akun untuk mengakses portal jamaah, booking paket umrah, dan fitur eksklusif lainnya.', 'Create an account to access the pilgrim portal, book Umrah packages, and more.')}
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-5">
          
          {error && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-sm text-red-300 font-medium">
              ⚠️ {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Nama Lengkap', 'Full Name')}</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500 pointer-events-none" />
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="H. Ahmad Zubair"
                required
                className="w-full h-11 bg-[#1A1629] text-white text-sm rounded-xl pl-10 pr-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none placeholder:text-zinc-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Alamat Email', 'Email Address')}</label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-zinc-500 pointer-events-none" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="anda@email.com"
                required
                className="w-full h-11 bg-[#1A1629] text-white text-sm rounded-xl pl-10 pr-4 border border-white/15 focus:border-[#D4A24E] focus:outline-none placeholder:text-zinc-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Kata Sandi (Min. 6 Karakter)', 'Password (Min. 6 Characters)')}</label>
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

          <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-emerald-300 font-medium">
            ✓ {t('Akun Anda otomatis terdaftar sebagai Jamaah. Role admin/agent diatur oleh Administrator HQ.', 'Your account defaults to Jamaah role. Admin/Agent roles are assigned by HQ admin.')}
          </div>

          <Button
            type="submit"
            variant="gold"
            size="lg"
            fullWidth
            disabled={isSubmitting}
            className="!font-bold shadow-[0_0_25px_rgba(212,162,78,0.3)]"
          >
            {isSubmitting ? t('Mendaftar...', 'Registering...') : t('Buat Akun & Daftar', 'Create Account')}
          </Button>

          <div className="text-center text-sm text-zinc-400">
            {t('Sudah punya akun?', 'Already have an account?')}{' '}
            <Link to="/login" className="text-[#D4A24E] font-bold hover:underline">
              {t('Masuk Sekarang', 'Sign In')}
            </Link>
          </div>
        </form>

        <div className="flex items-center justify-center gap-4 text-[10px] text-zinc-500 font-mono">
          <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-[#D4A24E]" /> Supabase Auth</span>
          <span className="flex items-center gap-1"><Award className="w-3 h-3 text-emerald-400" /> UU PDP Protected</span>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
