import React from 'react'
import { Link } from 'react-router-dom'
import { Award, ShieldCheck, MapPin, Users, Plane, Building2, HeartHandshake, CheckCircle2 } from 'lucide-react'
import { useLanguage } from '../lib/language'
import { Button, Badge } from '../components/ui'

export const AboutPage: React.FC = () => {
  const { t } = useLanguage()

  const stats = [
    { value: '2,500+', label: t('Jamaah Berangkat', 'Pilgrims Departed'), icon: Users },
    { value: '99.8%', label: t('Tingkat Kepuasan', 'Satisfaction Rate'), icon: CheckCircle2 },
    { value: '15+', label: t('Tahun Pengalaman', 'Years Experience'), icon: Award },
    { value: '5★', label: t('Hotel Eksklusif', 'Exclusive Hotels'), icon: Building2 }
  ]

  return (
    <div className="pb-20">
      {/* Hero */}
      <div className="bg-[#14121F] border-b border-white/15 px-6 sm:px-10 py-16 sm:py-24">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-3.5 py-1.5 rounded-full border border-[#D4A24E]/30">
            <Award className="w-4 h-4" /> PPIU KEMENAG RI NO. U.448/2024
          </div>
          <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white tracking-tight">
            {t('Tentang Ajak Abi Travel', 'About Ajak Abi Travel')}
          </h1>
          <p className="text-lg text-zinc-300 max-w-3xl mx-auto leading-relaxed">
            {t(
              'PT Ajak Abi Travel Eksekutif adalah biro penyelenggara ibadah Umrah dan Haji Khusus berakreditasi Kementerian Agama Republik Indonesia. Kami berkomitmen menyediakan layanan perjalanan suci yang nyaman, aman, dan syar\'i dengan standar akomodasi hotel Bintang 5 pelataran Masjidil Haram.',
              'Ajak Abi Travel is an accredited Umrah & Special Hajj operator under the Indonesian Ministry of Religious Affairs. We are committed to providing comfortable, safe, and Sharia-compliant sacred journeys with 5-Star hotel accommodations overlooking the Masjidil Haram plaza.'
            )}
          </p>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 -mt-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="p-6 rounded-3xl bg-[#161324] border border-white/15 shadow-xl text-center space-y-2">
              <stat.icon className="w-7 h-7 text-[#D4A24E] mx-auto" />
              <p className="text-2xl sm:text-3xl font-heading font-bold text-white">{stat.value}</p>
              <p className="text-xs text-zinc-400 font-semibold">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Mission */}
      <div className="max-w-5xl mx-auto px-6 sm:px-10 mt-16 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
              <Plane className="w-6 h-6 text-[#5B4FE8]" />
              {t('Visi Kami', 'Our Vision')}
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t(
                'Menjadi biro perjalanan ibadah terdepan di Indonesia yang memadukan kekhusyukan spiritual dengan kenyamanan material bintang lima, didukung teknologi digital mutakhir yang transparan dan amanah.',
                'To become Indonesia\'s leading sacred travel bureau, harmonizing spiritual devotion with 5-star material comfort, powered by transparent and trustworthy cutting-edge digital technology.'
              )}
            </p>
          </div>
          <div className="space-y-4">
            <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-[#D4A24E]" />
              {t('Misi Kami', 'Our Mission')}
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              {t(
                'Memberikan layanan ibadah umrah dan haji khusus yang holistik — mulai dari bimbingan manasik, pengurusan visa & dokumen, penerbangan direct tanpa transit, hingga pendampingan ustadz selama di Tanah Suci — agar setiap jamaah pulang dengan status umrah makbul dan mabrur.',
                'Delivering holistic Umrah and Hajj services — from ritual guidance, visa processing, direct non-stop flights, to scholarly companionship in the Holy Land — ensuring every pilgrim returns with accepted and blessed worship.'
              )}
            </p>
          </div>
        </div>

        {/* HQ Location */}
        <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl flex flex-col md:flex-row items-center gap-8">
          <div className="p-4 rounded-2xl bg-[#D4A24E]/10 border border-[#D4A24E]/25 shrink-0">
            <MapPin className="w-10 h-10 text-[#D4A24E]" />
          </div>
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-heading font-bold text-white">{t('Kantor Pusat (Headquarters)', 'Headquarters')}</h3>
            <p className="text-sm text-zinc-300">Menara Eksekutif Sudirman Raya No. 88, Jakarta Selatan, Indonesia 12190</p>
            <p className="text-xs text-zinc-400 font-mono">📞 +62 822-2186-3509 • ✉️ advisory@ajakabi.id</p>
          </div>
          <div className="md:ml-auto shrink-0">
            <a href="https://wa.me/6282221863509" target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="md">Chat Advisory</Button>
            </a>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center pt-8">
          <Link to="/paket">
            <Button variant="gold" size="lg" className="shadow-[0_0_25px_rgba(212,162,78,0.3)]">
              {t('Lihat Katalog Paket Keberangkatan →', 'Browse Departure Catalog →')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default AboutPage
