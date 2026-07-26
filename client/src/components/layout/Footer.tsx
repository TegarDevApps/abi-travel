import React from 'react'
import { Link } from 'react-router-dom'
import { Award, ShieldCheck, MapPin, Phone, Mail, Instagram, MessageCircle } from 'lucide-react'
import { useLanguage } from '../../lib/language'

export const Footer: React.FC = () => {
  const { t } = useLanguage()

  return (
    <footer className="bg-[#0A0810] text-zinc-300 border-t border-white/15 font-body">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Brand Column (Span 4) */}
          <div className="md:col-span-4 space-y-5">
            <Link to="/">
              <img src="/abi-white-padded.png" alt="Ajak Abi Travel Logo" className="h-10 w-auto object-contain brightness-125" />
            </Link>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-body">
              {t(
                'Platform travel Umrah & Haji Khusus eksekutif Indonesia. Menjamin ketenteraman ibadah melalui kepastian akomodasi hotel Bintang 5 pelataran Masjidil Haram dan penerbangan langsung tanpa transit.',
                'Indonesia’s premier executive Umrah & Hajj platform. Ensuring serene worship through guaranteed 5-Star accommodations facing Haramain plazas and non-stop direct flights.'
              )}
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs font-mono text-[#D4A24E]">
              <span className="p-1.5 rounded-lg bg-[#D4A24E]/10 border border-[#D4A24E]/30 font-bold">👑 PPIU No. U.448 / 2024</span>
              <span className="text-emerald-400 font-bold">✓ Midtrans SSL Sharia</span>
            </div>
          </div>

          {/* Nav Links Column 1: Portals & Dashboards (Span 3) */}
          <div className="md:col-span-3 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono text-[#D4A24E]">
              {t('Akses Ekosistem Portal', 'Ecosystem Portals')}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <Link to="/" className="hover:text-white transition-colors block py-0.5">
                  ✈️ {t('Katalog Paket Keberangkatan', 'Departure Package Catalog')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard/jamaah" className="text-[#D4A24E] font-bold hover:underline block py-0.5">
                  👑 {t('Portal Dashboard Jamaah', 'Executive Jamaah Portal')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard/admin" className="text-amber-300 font-semibold hover:underline block py-0.5">
                  🛡️ {t('Command Center Admin HQ', 'Admin Command Center HQ')}
                </Link>
              </li>
              <li>
                <Link to="/portal/agent" className="text-emerald-400 font-semibold hover:underline block py-0.5">
                  🤝 {t('Portal Mitra & Agent Advisory', 'Partner & Agent Advisory')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Nav Links Column 2: Legal & Static Pages (Milestone 8) (Span 2) */}
          <div className="md:col-span-2 space-y-3.5">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono text-[#5B4FE8]">
              {t('Legal & Regulasi', 'Legal & Compliance')}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm font-medium">
              <li>
                <Link to="/terms" className="hover:text-[#D4A24E] transition-colors block py-0.5">
                  📑 {t('Syarat & Ketentuan (T&C)', 'Terms & Conditions')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-[#D4A24E] transition-colors block py-0.5">
                  🔒 {t('Kebijakan Privasi (Privacy)', 'Privacy Policy')}
                </Link>
              </li>
              <li>
                <a href="#faq-section" className="hover:text-white transition-colors block py-0.5">
                  💬 {t('Tanya Jawab (FAQ)', 'Frequently Asked Questions')}
                </a>
              </li>
            </ul>
          </div>

          {/* Advisory & Contact HQ (Span 3) */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono text-amber-400">
              {t('Kantor Pusat Advisory HQ', 'Advisory Headquarters')}
            </h4>
            <div className="space-y-2.5 text-xs text-zinc-400 font-body">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4A24E] shrink-0 mt-0.5" />
                <span>Ajak Abi Headquarters, Menara Eksekutif Sudirman Raya No. 88, Jakarta Selatan, Indonesia</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4A24E] shrink-0" />
                <span className="font-mono text-zinc-200 font-bold">+62 822-2186-3509</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4A24E] shrink-0" />
                <span className="font-mono">advisory@ajakabi.id</span>
              </p>
            </div>
            
            <div className="pt-2">
              <a 
                href="https://wa.me/6282221863509?text=Halo%20Ajak%20Abi%20Travel,%20saya%20ingin%20berkonsultasi%20mengenai%20jadwal%20Umrah" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)]"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t('Chat WhatsApp Advisory', 'WhatsApp Advisory Chat')}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500 font-mono">
          <p>© 2026 PT Ajak Abi Travel Eksekutif. All Rights Reserved. Designed for Supreme Serene Pilgrimage.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-[#D4A24E]" /> Supabase SSL Protected</span>
            <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5 text-emerald-400" /> Midtrans Snap Sandbox Validated</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
