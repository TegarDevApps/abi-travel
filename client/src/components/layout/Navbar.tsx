import React from 'react'
import { Link } from 'react-router-dom'
import { Award, Globe, MessageCircle, Compass, Layers, PhoneCall } from 'lucide-react'
import { Button, Badge } from '../ui'
import { useLanguage } from '../../lib/language'

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage()

  const whatsappNumber = "6282221863509"
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    language === 'ID' 
      ? "Halo Ustadz / Tim Ajak Abi Travel, saya ingin konsultasi eksklusif mengenai jadwal Paket Umrah VIP."
      : "Hello Ajak Abi Travel Team, I would like to inquire about the VIP Umrah travel packages."
  )}`

  return (
    <header className="sticky top-0 z-50 bg-[#0D0B14]/85 backdrop-blur-xl border-b border-white/10 px-6 sm:px-10 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo & Accreditation */}
        <Link to="/" className="flex items-center gap-4 group">
          <img 
            src="/abi-purple.png" 
            alt="Ajak Abi Travel Logo" 
            className="h-10 sm:h-11 w-auto object-contain brightness-150 group-hover:scale-105 transition-transform duration-300" 
          />
          <div className="hidden sm:flex flex-col border-l border-white/15 pl-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#D4A24E] flex items-center gap-1.5 font-body">
              <Award className="w-3.5 h-3.5 text-[#D4A24E]" /> {t('Kemenag PPIU No. U.448/2024', 'Official Ministry Lic. U.448/2024')}
            </span>
            <span className="text-[11px] text-zinc-400 font-medium">
              {t('Executive Umrah & Haji Platform', 'Executive Umrah & Hajj Platform')}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium font-body text-zinc-300">
          <a href="#katalog-section" className="hover:text-[#D4A24E] transition-colors flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-[#5B4FE8]" /> {t('Katalog Paket', 'Package Catalog')}
          </a>
          <a href="#keunggulan-section" className="hover:text-[#D4A24E] transition-colors">
            {t('Keunggulan VIP', 'VIP Privileges')}
          </a>
          <a href="#tracker-preview" className="hover:text-[#D4A24E] transition-colors flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-[#D4A24E]" /> {t('Road to Haramain', 'Road to Haramain')}
            <Badge variant="gold" size="sm" className="!px-1.5 !py-0 !text-[10px]">Live</Badge>
          </a>
          <Link to="/dashboard/jamaah" className="hover:text-[#D4A24E] transition-colors flex items-center gap-1.5 font-bold text-[#D4A24E] bg-white/5 px-3 py-1 rounded-xl border border-[#D4A24E]/30">
            👑 {t('Portal Jamaah', 'Jamaah Portal')}
          </Link>
          <Link to="/dashboard/admin" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 font-bold text-amber-300 bg-amber-500/10 px-3 py-1 rounded-xl border border-amber-500/30">
            🛡️ {t('Admin HQ', 'Admin HQ')}
          </Link>
          <Link to="/portal/agent" className="hover:text-emerald-400 transition-colors flex items-center gap-1.5 font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/30">
            🤝 {t('Portal Agent', 'Agent Portal')}
          </Link>
          <a href="#faq-section" className="hover:text-[#D4A24E] transition-colors">
            {t('Tanya Jawab (FAQ)', 'FAQ')}
          </a>
        </nav>

        {/* Action Controls & Bilingual Toggle */}
        <div className="flex items-center gap-3">
          {/* Language Switch */}
          <button
            onClick={toggleLanguage}
            className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-bold text-white transition-all cursor-pointer"
            title={t('Ganti ke Bahasa Inggris', 'Switch to Indonesian')}
          >
            <Globe className="w-3.5 h-3.5 text-[#D4A24E]" />
            <span>{language} / {language === 'ID' ? 'EN' : 'ID'}</span>
          </button>

          {/* Direct WhatsApp Concierge Button */}
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            <Button 
              variant="gold" 
              size="sm" 
              icon={<MessageCircle className="w-4 h-4 fill-white text-[#C08A33]" />}
              className="!hidden sm:!inline-flex"
            >
              {t('Chat Ustadz / VIP Advisory', 'VIP Advisory Chat')}
            </Button>
            <Button 
              variant="gold" 
              size="sm" 
              icon={<PhoneCall className="w-4 h-4" />}
              className="sm:!hidden !p-2 !h-9 !w-9 !gap-0"
            >
              <span className="sr-only">Chat WA</span>
            </Button>
          </a>
        </div>

      </div>
    </header>
  )
}
