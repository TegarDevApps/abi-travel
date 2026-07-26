import React from 'react'
import { useLocation, Link, useNavigate } from 'react-router-dom'
import { ShieldCheck, Lock, Award, ArrowLeft, FileText, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react'
import { Button, Badge, Card } from '../components/ui'
import { useLanguage } from '../lib/language'

export const StaticInfoPage: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { t, language } = useLanguage()

  const isPrivacy = location.pathname.includes('privacy')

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
            <span>{t('DOKUMEN RESMI HUKUM & KEPATUHAN SYARIAH', 'OFFICIAL LEGAL & SHARIA COMPLIANCE ARCHIVE')}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-heading font-bold text-white tracking-tight">
            {isPrivacy 
              ? t('Kebijakan Privasi & Keamanan Data (SSL/Midtrans)', 'Privacy Policy & Data Encryption Security') 
              : t('Syarat & Ketentuan Keberangkatan (T&C Kemenag RI)', 'Terms & Conditions of Pilgrimage (Ministry Guidelines)')}
          </h1>
          
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {t(
              'Diatur dan dipantau di bawah otorisasi Kementerian Agama Republik Indonesia (Kemenag RI) berdasarkan Akreditasi PPIU No. U.448/2024 serta regulasi perbankan Bank Indonesia untuk pembayaran escrow virtual account.',
              'Regulated under the authorization of the Indonesian Ministry of Religious Affairs (Lic No. U.448/2024) and central bank encryption guidelines for escrow settlement.'
            )}
          </p>
        </div>
      </div>

      {/* Document Contents */}
      <div className="max-w-4xl mx-auto px-6 sm:px-10 mt-10 space-y-10">
        
        {/* Navigation Switcher */}
        <div className="flex gap-4 p-2 rounded-2xl bg-[#171426] border border-white/15 w-fit">
          <Link to="/terms">
            <Button size="sm" variant={!isPrivacy ? 'gold' : 'secondary'} className={isPrivacy ? '!bg-transparent !text-zinc-400 hover:!text-white' : 'font-bold'}>
              📑 {t('Syarat & Ketentuan (T&C)', 'Terms & Conditions')}
            </Button>
          </Link>
          <Link to="/privacy">
            <Button size="sm" variant={isPrivacy ? 'gold' : 'secondary'} className={!isPrivacy ? '!bg-transparent !text-zinc-400 hover:!text-white' : 'font-bold'}>
              🔒 {t('Kebijakan Privasi (Privacy)', 'Privacy & Security')}
            </Button>
          </Link>
        </div>

        {!isPrivacy ? (
          /* ─── TERMS & CONDITIONS (T&C) ─── */
          <div className="p-8 sm:p-12 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8 text-zinc-200 leading-relaxed font-body">
            
            <div className="space-y-3">
              <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#D4A24E]/20 text-[#D4A24E] text-sm font-mono flex items-center justify-center font-bold">1</span>
                <span>{t('Kepastian Berangkat & Alokasi Slot Kamar Hotel', 'Departure Guarantee & Room Slot Allocation')}</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                {t(
                  'PT Ajak Abi Travel Eksekutif berkomitmen pada prinsip "Pasti Berangkat 100%". Seluruh slot kursi penerbangan Direct (Saudia Airlines / Garuda Indonesia) serta reservasi kamar hotel di Makkah (Raffles Makkah Palace / Fairmont / Anjum) dan Madinah (Oberoi / Pullman Zamzam) dibayarkan lunas kepada maskapai dan konsorsium hotel sebelum dipasarkan di platform aplikasi kami.',
                  'Ajak Abi Travel adheres rigidly to a "100% Departure Guarantee". All non-stop flight quotas (Saudia/Garuda) and 5-Star hotel room allotments in Makkah and Madinah are settled and pre-paid upfront before being cataloged in this application.'
                )}
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10">
              <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-[#5B4FE8]/20 text-[#5B4FE8] text-sm font-mono flex items-center justify-center font-bold">2</span>
                <span>{t('Pembayaran, Tabungan Syariah, & Virtual Account', 'Payments, Sharia Vaults, & Virtual Accounts')}</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                {t(
                  'Semua pemesanan diproses secara non-tunai (cashless) melalui rekening Virtual Account resmi atas nama korporasi via gateway Midtrans berlisensi Bank Indonesia (BSI, BCA Syariah, Mandiri Syariah, BNI). Tabungan dan patungan keluarga bersandar pada akad Wadiah tanpa potongan biaya administrasi maupun riba/bunga sedikit pun.',
                  'All reservations are settled cashless via authenticated corporate Virtual Accounts over Midtrans payment gateway. Family saving vaults abide by Sharia Wadiah rules without administrative cuts or usury.'
                )}
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10">
              <h2 className="text-2xl font-heading font-bold text-white flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 text-sm font-mono flex items-center justify-center font-bold">3</span>
                <span>{t('Kebijakan Pembatalan & Force Majeure Kemenag', 'Cancellation & Ministry Force Majeure Policy')}</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                {t(
                  'Pembatalan sepihak atas keinginan jamaah akan mengikuti jadwal potongan retensi maskapai dan hotel yang berlaku. Dalam situasi darurat medis yang dikonfirmasi oleh surat keterangan tim dokter RSUD, atau penutupan wilayah yang dinyatakan sebagai Force Majeure oleh Kemenag RI dan Pemerintah Arab Saudi, sistem Ajak Abi akan meluncurkan mediasi refund secara transparan melalui portal Admin HQ kami.',
                  'Unilateral cancellations follow standard airline/hotel retention schedules. In medical emergencies confirmed by certified hospital physicians, or governmental Force Majeure closures, Ajak Abi initiates transparent refund workflows through our HQ portal.'
                )}
              </p>
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-300 font-medium mt-4">
                <AlertTriangle className="w-5 h-5 shrink-0 text-amber-400 mt-0.5" />
                <span>{t('Calon jamaah wajib merawat keaslian dokumen Paspor, KTP, dan sertifikat vaksin Meningitis. Penolakan Visa dari Konsuler akibat dokumen palsu berada di luar kendali manajemen Ajak Abi Travel.', 'Pilgrims must guarantee the authenticity of passports and vaccine certificates. Visa rejections resulting from counterfeit civic records remain outside management liability.')}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs text-zinc-500 font-mono">
              Terakhir diperbarui: 26 Juli 2026 • Dokumen Hukum No. LEGAL-ABI-2026-REV9
            </div>

          </div>
        ) : (
          /* ─── PRIVACY & DATA SECURITY ─── */
          <div className="p-8 sm:p-12 rounded-3xl bg-[#161324] border border-white/15 shadow-2xl space-y-8 text-zinc-200 leading-relaxed font-body">
            
            <div className="p-6 rounded-2xl bg-[#1A1629] border border-emerald-500/30 flex flex-col sm:flex-row items-center gap-6 shadow-xl">
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 shrink-0">
                <ShieldCheck className="w-12 h-12 text-emerald-400" />
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-heading font-bold text-white">{t('Keamanan TLS 1.3 & Enkripsi Supabase Storage', 'TLS 1.3 Encryption & Supabase Storage Vaults')}</h3>
                <p className="text-xs sm:text-sm text-zinc-300">
                  {t(
                    'Setiap file Paspor dan KTP yang diunggah ke Pusat Dokumen dilindungi enkripsi AES-256 dan hanya dapat dibagikan kepada sistem keimigrasian Kerajinan Arab Saudi melalui saluran aman Nusantara Nusuk.',
                    'All Passports and IDs uploaded into our Document Center are sealed under AES-256 encryption, strictly routed only to Saudi border control servers via Nusuk networks.'
                  )}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
                <Lock className="w-5 h-5 text-[#D4A24E]" />
                <span>{t('Perlindungan Data Pembayaran (PCI-DSS & Midtrans)', 'Payment Gateway Security (PCI-DSS & Midtrans)')}</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                {t(
                  'Ajak Abi Travel tidak pernah menyimpan nomor kartu kredit atau PIN mbanking jamaah di server lokal kami. Seluruh lalu lintas keuangan ditangani 100% oleh sistem Midtrans berlisensi PCI-DSS Level 1 dan pengawasan langsung Bank Indonesia serta Otoritas Jasa Keuangan (OJK).',
                  'Ajak Abi Travel never stores credit card digits or banking PINs on local database clusters. All fiscal traffic is handled 100% by PCI-DSS Level 1 certified Midtrans gateways under Bank Indonesia oversight.'
                )}
              </p>
            </div>

            <div className="space-y-3 pt-6 border-t border-white/10">
              <h2 className="text-xl font-heading font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#5B4FE8]" />
                <span>{t('Hak Jamaah Atas Penghapusan Data (GDPR & PDP RI)', 'Pilgrim Rights & Data Erasure (Undang-Undang PDP)')}</span>
              </h2>
              <p className="text-sm sm:text-base text-zinc-300">
                {t(
                  'Sejalan dengan Undang-Undang Perlindungan Data Pribadi (UU PDP) Republik Indonesia, setiap jamaah memiliki hak mutlak untuk memohon penghapusan rekam jejak digital, file foto KTP/Paspor, dan nomor kontak sesudah kepulangan ibadah umrah terealisasi ke Tanah Air dengan menghubungi DPO (Data Protection Officer) kami di HQ.',
                  'In strict alignment with Indonesia’s Personal Data Protection Act (UU PDP), every pilgrim retains the unimpeded right to request the permanent purge of digital scans, passport snapshots, and personal contact logs following successful completion of pilgrimage.'
                )}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-400 font-mono">
              <span>📧 Konsultasi DPO: dpo@ajakabi.id</span>
              <span>🔒 SSL Sepanjang Waktu • Zero Third-Party Tracker</span>
            </div>

          </div>
        )}

        <div className="text-center pt-4">
          <Link to="/">
            <Button variant="gold" size="lg" icon={<ArrowLeft className="w-5 h-5" />}>
              {t('Kembali ke Katalog Paket Umrah & Haji', 'Return to Umrah & Hajj Package Catalog')}
            </Button>
          </Link>
        </div>

      </div>

    </div>
  )
}

export default StaticInfoPage
