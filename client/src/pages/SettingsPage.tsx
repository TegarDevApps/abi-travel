import React, { useState } from 'react'
import { 
  Settings as SettingsIcon, 
  User, 
  ShieldCheck, 
  Bell, 
  Globe, 
  Lock, 
  Smartphone, 
  Mail, 
  Save, 
  CheckCircle2, 
  KeyRound, 
  Award,
  Sparkles
} from 'lucide-react'
import { Card, Badge, Button, Input, useToast } from '../components/ui'
import { useLanguage } from '../lib/language'
import { useAuth } from '../providers/AuthProvider'

export const SettingsPage: React.FC = () => {
  const { t, language, setLanguage } = useLanguage()
  const { user } = useAuth()
  const toast = useToast()

  const [fullName, setFullName] = useState(user?.full_name || 'H. Ahmad Zubair')
  const [phone, setPhone] = useState('081234567890')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [is2FAEnabled, setIs2FAEnabled] = useState(true)

  // Notifications toggle state
  const [notifWa, setNotifWa] = useState(true)
  const [notifPayment, setNotifPayment] = useState(true)
  const [notifDoa, setNotifDoa] = useState(true)

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success(
      t('Profil Berhasil Diperbarui!', 'Profile Successfully Updated!'),
      t('Perubahan informasi data diri Anda telah disimpan dengan aman di sistem Ajak Abi.', 'Your personal information changes have been saved securely in Ajak Abi system.')
    )
  }

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPassword || newPassword.length < 6) {
      toast.error(t('Kata Sandi Terlalu Pendek', 'Password Too Short'), t('Minimal kata sandi baru adalah 6 karakter.', 'Minimum new password length is 6 characters.'))
      return
    }
    toast.success(
      t('Kata Sandi Diubah!', 'Password Changed!'),
      t('Keamanan akun Anda terlah ditingkatkan. Silakan gunakan password baru pada sesi berikutnya.', 'Your account security has been upgraded. Please use your new password next session.')
    )
    setCurrentPassword('')
    setNewPassword('')
  }

  const userRole = user?.role || 'jamaah'
  const roleTitle = userRole === 'admin' ? 'Admin HQ Management' : userRole === 'agent' ? 'Mitra Agent & Partner' : 'Jamaah VIP & Umroh Member'
  const roleColor = userRole === 'admin' ? 'text-amber-300 bg-amber-500/15 border-amber-500/30' : userRole === 'agent' ? 'text-emerald-400 bg-emerald-500/15 border-emerald-500/30' : 'text-[#D4A24E] bg-[#D4A24E]/15 border-[#D4A24E]/30'

  return (
    <div className="p-4 sm:p-8 max-w-6xl mx-auto space-y-8 animate-fade-in font-body">
      
      {/* Header */}
      <div className="flex items-center justify-between border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2.5 mb-2">
            <span className="p-2 rounded-xl bg-[#5B4FE8]/20 text-[#A89FF5] border border-[#5B4FE8]/40">
              <SettingsIcon className="w-6 h-6" />
            </span>
            <Badge variant="primary" size="sm">AKUN & PREFERENSI SISTEM</Badge>
          </div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-white tracking-tight">
            {t('Pengaturan Akun & Keamanan', 'Account Settings & Security')}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            {t('Kelola profil pribadi, keamanan kata sandi, preferensi notifikasi WhatsApp, serta pilihan bahasa.', 'Manage personal profile, password security, WhatsApp notification preferences, and language.')}
          </p>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <span className={`px-3 py-1 rounded-full border text-xs font-bold font-mono uppercase flex items-center gap-1.5 ${roleColor}`}>
            <Award className="w-4 h-4" /> {roleTitle}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Profile & Account Details (2 cols wide on LG) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Card 1: Account Profile */}
          <Card className="p-6 sm:p-8 border-white/10 space-y-6 bg-[#141221]">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <User className="w-5 h-5 text-[#D4A24E]" />
              <h3 className="text-lg font-heading font-bold text-white">{t('Informasi Data Diri', 'Personal Information')}</h3>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-6">
              <div className="flex flex-col sm:flex-row items-center gap-6 p-4 rounded-2xl bg-[#1C182D] border border-white/10">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#5B4FE8] to-[#D4A24E] flex items-center justify-center text-2xl font-bold font-heading text-white shadow-xl shrink-0">
                  {fullName.charAt(0).toUpperCase()}
                </div>
                <div className="space-y-1 text-center sm:text-left">
                  <p className="text-sm font-bold text-white">{fullName}</p>
                  <p className="text-xs text-zinc-400">{user?.email || 'user@ajakabitravel.com'}</p>
                  <span className="inline-block text-[10px] font-mono text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20 mt-1">
                    ✔ Terverifikasi PPIU Kemenag U.448/2024
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Nama Lengkap ( Sesuai KTP / Paspor )', 'Full Name ( Matches ID / Passport )')}</label>
                  <Input 
                    value={fullName} 
                    onChange={(e) => setFullName(e.target.value)} 
                    placeholder="Nama Lengkap Anda" 
                    required 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Nomor WhatsApp / HP', 'WhatsApp / Mobile Number')}</label>
                  <Input 
                    value={phone} 
                    onChange={(e) => setPhone(e.target.value)} 
                    placeholder="08123456789" 
                    required 
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Alamat Email ( Terkunci Untuk Keamanan )', 'Email Address ( Locked for Security )')}</label>
                <div className="relative">
                  <Input 
                    value={user?.email || 'jamaah@ajakabitravel.com'} 
                    disabled 
                    className="bg-white/[0.03] text-zinc-500 border-white/5 pr-24 font-mono text-xs cursor-not-allowed" 
                  />
                  <span className="absolute right-3.5 top-2.5 text-[10px] font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-2 py-1 rounded border border-[#D4A24E]/30">
                    LOCKED
                  </span>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <Button type="submit" variant="primary" className="px-6 font-bold flex items-center gap-2">
                  <Save className="w-4 h-4" />
                  <span>{t('Simpan Perubahan Profil', 'Save Profile Changes')}</span>
                </Button>
              </div>
            </form>
          </Card>

          {/* Card 2: Security & Passwords */}
          <Card className="p-6 sm:p-8 border-white/10 space-y-6 bg-[#141221]">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <KeyRound className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-heading font-bold text-white">{t('Keamanan Kata Sandi & 2-FA', 'Password Security & 2-FA')}</h3>
            </div>

            <form onSubmit={handleUpdatePassword} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Kata Sandi Saat Ini', 'Current Password')}</label>
                  <Input 
                    type="password"
                    value={currentPassword} 
                    onChange={(e) => setCurrentPassword(e.target.value)} 
                    placeholder="••••••••" 
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider mb-2">{t('Kata Sandi Baru (Min. 6 Karakter)', 'New Password (Min. 6 Chars)')}</label>
                  <Input 
                    type="password"
                    value={newPassword} 
                    onChange={(e) => setNewPassword(e.target.value)} 
                    placeholder="••••••••" 
                    minLength={6}
                  />
                </div>
              </div>

              {/* 2FA Toggle */}
              <div className="p-4 rounded-2xl bg-[#1A162C] border border-[#5B4FE8]/40 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-7 h-7 text-[#5B4FE8] shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-white">{t('Verifikasi 2-Langkah via WhatsApp OTP', '2-Step Verification via WhatsApp OTP')}</p>
                    <p className="text-xs text-zinc-400">{t('Meningkatkan keamanan saat login atau penarikan dana/refund.', 'Improves security upon login or payout/refund requests.')}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIs2FAEnabled(!is2FAEnabled)
                    toast.info(t('Pengaturan 2-FA Diubah', '2-FA Setting Changed'), is2FAEnabled ? '2FA dinonaktifkan' : '2FA aktif')
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${is2FAEnabled ? 'bg-emerald-500 text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]' : 'bg-white/10 text-zinc-400 hover:text-white'}`}
                >
                  {is2FAEnabled ? '✔ ON (ACTIVE)' : 'OFF'}
                </button>
              </div>

              <div className="flex justify-end pt-2">
                <Button type="submit" variant="secondary" className="px-6 font-bold border border-amber-500/40 text-amber-300 hover:bg-amber-500/10">
                  <span>{t('Perbarui Kata Sandi Saya', 'Update My Password')}</span>
                </Button>
              </div>
            </form>
          </Card>

        </div>

        {/* Right Column: Preferences & License */}
        <div className="space-y-8">
          
          {/* Card 3: Language & Localization */}
          <Card className="p-6 border-white/10 space-y-6 bg-[#141221]">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <Globe className="w-5 h-5 text-[#5B4FE8]" />
              <h3 className="text-lg font-heading font-bold text-white">{t('Bahasa & Tampilan', 'Language & Theme')}</h3>
            </div>

            <div className="space-y-4">
              <label className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">{t('Pilih Bahasa Antarmuka (Language)', 'Select Interface Language')}</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setLanguage('ID')
                    toast.success('Bahasa Diubah', 'Antarmuka kini beralih ke Bahasa Indonesia 🇮🇩')
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${language === 'ID' ? 'bg-[#D4A24E]/15 border-[#D4A24E] text-white shadow-md' : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20'}`}
                >
                  <span className="text-lg">🇮🇩</span>
                  <p className="text-xs font-bold">{t('Indonesia', 'Indonesian')}</p>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage('EN')
                    toast.success('Language Changed', 'Interface changed to English 🇬🇧')
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1 ${language === 'EN' ? 'bg-[#D4A24E]/15 border-[#D4A24E] text-white shadow-md' : 'bg-white/5 border-white/10 text-zinc-400 hover:border-white/20'}`}
                >
                  <span className="text-lg">🇬🇧</span>
                  <p className="text-xs font-bold">{t('Inggris', 'English')}</p>
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-white/10 space-y-3">
              <span className="block text-xs font-bold text-zinc-300 uppercase tracking-wider">{t('Tema Visual (UI Theme)', 'UI Theme')}</span>
              <div className="p-3 rounded-xl bg-[#0B0912] border border-[#D4A24E]/30 flex items-center justify-between text-xs font-bold text-[#D4A24E]">
                <span className="flex items-center gap-2">🌙 Luxury Dark Navy + Gold</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D4A24E]/20 text-white">DEFAULT</span>
              </div>
            </div>
          </Card>

          {/* Card 4: Notification Preferences */}
          <Card className="p-6 border-white/10 space-y-6 bg-[#141221]">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <Bell className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-heading font-bold text-white">{t('Preferensi Notifikasi', 'Notification Preferences')}</h3>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <div>
                  <p className="font-bold text-zinc-200">{t('WhatsApp Blast & Update Status', 'WhatsApp Blast & Status Updates')}</p>
                  <p className="text-[11px] text-zinc-500">{t('Notifikasi otomatis saat bayar & visa cair', 'Auto notification on payments & visa issuance')}</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifWa} 
                  onChange={(e) => setNotifWa(e.target.checked)}
                  className="w-5 h-5 accent-[#D4A24E] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-2 border-b border-white/5">
                <div>
                  <p className="font-bold text-zinc-200">{t('Reminder Tagihan & Cicilan', 'Installment & Payment Reminders')}</p>
                  <p className="text-[11px] text-zinc-500">{t('Pengingat jadwal tabungan H-3', 'H-3 savings payment reminder')}</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifPayment} 
                  onChange={(e) => setNotifPayment(e.target.checked)}
                  className="w-5 h-5 accent-[#D4A24E] rounded cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div>
                  <p className="font-bold text-zinc-200">{t('Pesan Doa & Bimbingan Muthawif', 'Muthawif Prayers & Guidance Messages')}</p>
                  <p className="text-[11px] text-zinc-500">{t('Kajian & jadwal manasik rombongan', 'Study sessions & manasik group schedule')}</p>
                </div>
                <input 
                  type="checkbox" 
                  checked={notifDoa} 
                  onChange={(e) => setNotifDoa(e.target.checked)}
                  className="w-5 h-5 accent-[#D4A24E] rounded cursor-pointer"
                />
              </div>
            </div>
          </Card>

          {/* License Info */}
          <div className="p-5 rounded-3xl bg-gradient-to-br from-[#1F1932] to-[#120E1F] border border-[#D4A24E]/40 text-center space-y-2 shadow-xl">
            <Sparkles className="w-6 h-6 text-[#D4A24E] mx-auto animate-pulse" />
            <p className="text-xs font-bold text-white uppercase tracking-wider">Ajak Abi Travel & Tour</p>
            <p className="text-[10px] text-zinc-400 font-mono">
              Terakreditasi Resmi Kemenag RI<br/>No. SK PPIU U.448/2024 • Siap Melayani Sepenuh Hati
            </p>
          </div>

        </div>
      </div>

    </div>
  )
}
export default SettingsPage
