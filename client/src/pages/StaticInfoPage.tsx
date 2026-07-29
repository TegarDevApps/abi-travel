import React from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Lock, Award, ArrowLeft, FileText, CheckCircle2, AlertTriangle, HelpCircle, CreditCard } from 'lucide-react'
import { Button, Badge } from '../components/ui'
import { useLanguage } from '../lib/language'

export const StaticInfoPage: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { t } = useLanguage()

  const isPrivacy = location.pathname.includes('privacy')
  const isFaq = location.pathname.includes('faq')
  const isRefundPolicy = location.pathname.includes('kebijakan-refund')

  const titleText = isPrivacy
    ? t('Kebijakan Privasi & Keamanan Data (SSL/Midtrans)', 'Privacy Policy & Data Encryption Security')
    : isFaq
    ? t('Pertanyaan Umum (FAQ) & Panduan Ibadah', 'Frequently Asked Questions (FAQ)')
    : isRefundPolicy
    ? t('Kebijakan Refund 100% & Force Majeure', '100% Refundable & Force Majeure Guarantee')
    : t('Syarat & Ketentuan Keberangkatan (T&C Kemenag RI)', 'Terms & Conditions of Pilgrimage (Ministry Guidelines)')

  const faqs = [
    {
      q: 'Apakah jadwal keberangkatan Ajak Abi Travel pasti bergaransi?',
      a: 'Ya, 100% bergaransi. Ajak Abi Travel memiliki akreditasi resmi PPIU Kemenag RI No. U.448/2024 dan seluruh penerbangan kami menggunakan maskapai Direct Flight tanpa transit (Saudia / Garuda).'
    },
    {
      q: 'Bagaimana jika saya batal berangkat karena alasan kesehatan darurat?',
      a: 'Sesuai klausul Force Majeure kami, jika jamaah jatuh sakit atau mengalami uzur syar\'i sebelum tiket dibooking maskapai, dana yang telah dibayarkan akan dikembalikan (Refund 100%) melalui bank syariah tanpa potongan administrasi.'
    },
    {
      q: 'Apakah bisa membuka rekening tabungan umrah untuk keluarga?',
      a: 'Tentu. Di dalam Dashboard Jamaah, Anda dapat menggunakan modul "Patungan Umrah" atau "Tabungan Umrah" yang tersambung langsung dengan Virtual Account BSI Syariah.'
    },
    {
      q: 'Berapa jarak hotel dari pelataran Masjidil Haram dan Masjid Nabawi?',
      a: 'Seluruh paket VIP/Executive kami menggunakan akomodasi hotel Bintang 5 di pelataran langsung (0-50 meter), seperti Raffles Makkah Palace, Fairmont Clock Tower, dan The Oberoi Madinah.'
    }
  ]

  return (
    <div className="min-h-screen bg-[#0D0B14] text-[#F0EFF5] font-body pb-28 selection:bg-[#5B4FE8] selection:text-white">
      {/* Background Decor */}
      <div className="fixed top-1/4 right-10 w-[500px] h-[500px] bg-[#5B4FE8]/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" />
      <div className="fixed bottom-1/4 left-10 w-[450px] h-[450px] bg-[#D4A24E]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* Hero Header */}
      <div className="bg-[#14121F] border-b border-white/15 px-6 sm:px-10 py-12">
        <div className="max-w-4xl mx-auto space-y-4">
          <button 
            onClick={() => navigate(-1)} 
            className="inline-flex items-center gap-2 text-xs font-mono text-zinc-400 hover:text-[#D4A24E] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> {t('Kembali ke Halaman Sebelumnya', 'Return to Previous Page')}
          </button>
          
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#D4A24E] bg-[#D4A24E]/10 px-3.5 py-1.5 rounded-full border border-[#D4A24E]/30">
            <Award className="w-4 h-4 text-[#D4A24E]" />
            <span>{t('DOKUMEN RESMI HUKUM & PANDUAN SYARIAH', 'OFFICIAL LEGAL & SHARIA COMPLIANCE ARCHIVE')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight">
            {titleText}
          </h1>
          
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t(
              'Diatur dan dipantau di bawah otorisasi Kementerian Agama Republik Indonesia (Kemenag RI) berdasarkan Akreditasi PPIU No. U.448/2024 serta regulasi perbankan Bank Indonesia untuk pembayaran escrow virtual account.',
              'Regulated under the authorization of the Indonesian Ministry of Religious Affairs (Lic No. U.448/2024) and central bank encryption guidelines for escrow settlement.'
            )}
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 sm:px-10 mt-12 space-y-8">
        {/* FAQ CONTENT */}
        {isFaq && (
          <div className="space-y-6">
            {faqs.map((f, i) => (
              <div key={i} className="p-7 rounded-3xl bg-[#161324] border border-white/15 shadow-xl space-y-3">
                <div className="flex items-start gap-3">
                  <HelpCircle className="w-6 h-6 text-[#D4A24E] shrink-0 mt-0.5" />
                  <h3 className="text-lg font-heading font-bold text-white">{f.q}</h3>
                </div>
                <p className="text-sm text-zinc-300 leading-relaxed pl-9">{f.a}</p>
              </div>
            ))}
          </div>
        )}

        {/* REFUND POLICY CONTENT */}
        {isRefundPolicy && (
          <div className="p-8 rounded-3xl bg-[#161324] border border-[#D4A24E]/40 shadow-2xl space-y-6">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <CreditCard className="w-8 h-8 text-[#D4A24E]" />
              <div>
                <h2 className="text-2xl font-heading font-bold text-white">Garansi 100% Refundable — Force Majeure</h2>
                <p className="text-xs text-zinc-400 font-mono">Perlindungan Dana Jamaah Sharia Escrow Account BSI</p>
              </div>
            </div>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Kami menyadari bahwa ibadah ke Tanah Suci adalah panggilan hati yang tidak lepas dari kehendak Allah SWT. Oleh karena itu, Ajak Abi Travel menerapkan perlindungan maksimal kepada seluruh calon jamaah:
            </p>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><b>Pengembalian Dana 100%:</b> Berlaku untuk pembatalan akibat kondisi kesehatan mendadak (menjalani rawat inap) atau penundaan jadwal oleh maskapai.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><b>Tanpa Potongan Biaya Admin:</b> Seluruh dana Down Payment (DP) atau pelunasan di dalam escrow BSI Syariah dikembalikan utuh tanpa denda.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <span><b>Proses Cepat 2x24 Jam:</b> Pencairan refund diproses langsung ke rekening bank asal jamaah setelah verifikasi berkas darurat medis.</span>
              </li>
            </ul>
          </div>
        )}

        {/* TERMS & CONDITIONS CONTENT */}
        {!isPrivacy && !isFaq && !isRefundPolicy && (
          <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-[#D4A24E]" />
              <span>{t('Klausul 1: Kepastian Keberangkatan & Hak Jamaah', 'Clause 1: Departure Certainty & Pilgrim Rights')}</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t(
                'PT Ajak Abi Travel Eksekutif berkomitmen mematuhi 5 Pasti Umrah Kementerian Agama RI: Pasti Travelnya, Pasti Jadwalnya, Pasti Terbangnya, Pasti Hotelnya, dan Pasti Visanya. Seluruh pembayaran jamaah diamankan melalui rekening Escrow Syariah BSI.',
                'Ajak Abi Travel adheres strictly to Indonesia Ministry of Religious Affairs 5-Certainty Mandate. All pilgrim funds are secured in Sharia BSI Escrow accounts.'
              )}
            </p>
          </div>
        )}

        {/* PRIVACY POLICY CONTENT */}
        {isPrivacy && (
          <div className="p-8 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-6">
            <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
              <Lock className="w-5 h-5 text-[#D4A24E]" />
              <span>{t('Perlindungan Data Pembayaran & KTP/Paspor', 'Payment Gateway Security & Document Privacy')}</span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {t(
                'Seluruh salinan dokumen identitas (Paspor, KTP, Surat Mahram) dan transaksi keuangan diamankan dengan enkripsi SSL 256-bit dan tunduk pada UU Pelindungan Data Pribadi (UU PDP No. 27/2022).',
                'All identity documents and financial transactions are protected with 256-bit SSL encryption and comply with Indonesia Personal Data Protection Act.'
              )}
            </p>
          </div>
        )}

        <div className="text-center pt-6">
          <Link to="/">
            <Button variant="gold" size="lg" icon={<ArrowLeft className="w-5 h-5" />}>
              {t('Kembali ke Halaman Utama', 'Return to Home Page')}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StaticInfoPage
