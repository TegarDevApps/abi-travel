import { Router, Request, Response } from 'express'
import { z } from 'zod'
import { supabaseAdmin } from '../config/supabase.js'
import { logger } from '../config/logger.js'

const router = Router()

// Schema for booking and passenger data
const passengerSchema = z.object({
  fullName: z.string().min(3),
  nik: z.string().length(16, 'NIK KTP wajib tepat 16 digit'),
  passportNo: z.string().min(6).optional(),
  passportExpiry: z.string().optional(),
  birthDate: z.string(),
  gender: z.enum(['male', 'female']),
  phone: z.string().min(10),
  mahramRelation: z.string().optional()
})

const createBookingSchema = z.object({
  packageId: z.string().uuid(),
  userId: z.string().uuid().or(z.string().min(1)),
  passengers: z.array(passengerSchema).min(1, 'Minimal 1 jamaah wajib didaftarkan'),
  notes: z.string().optional()
})

// POST /api/bookings - Create new booking with passenger registration & Quota Verification
router.post('/', async (req: Request, res: Response) => {
  try {
    const validated = createBookingSchema.parse(req.body)

    // 1. Verify package availability and remaining quota
    const { data: pkg, error: pkgError } = await supabaseAdmin
      .from('travel_packages')
      .select('id, title, price, quota, quota_filled, status')
      .eq('id', validated.packageId)
      .single()

    if (pkgError || !pkg) {
      return res.status(404).json({ error: 'Paket yang Anda pilih tidak tersedia' })
    }

    const availableSeats = pkg.quota - pkg.quota_filled
    const requestedSeats = validated.passengers.length

    if (availableSeats < requestedSeats) {
      return res.status(400).json({ 
        error: `Mohon maaf, kuota tidak mencukupi. Sisa seat tersedia hanya ${availableSeats} jamaah.` 
      })
    }

    const totalPrice = Number(pkg.price) * requestedSeats

    // 2. Insert booking record
    const { data: booking, error: bookError } = await supabaseAdmin
      .from('travel_bookings')
      .insert([
        {
          package_id: pkg.id,
          user_id: validated.userId,
          status: 'pending',
          total_price: totalPrice,
          notes: validated.notes || `Pemesanan untuk ${requestedSeats} jamaah`
        }
      ])
      .select()
      .single()

    if (bookError || !booking) {
      logger.error({ error: bookError?.message }, 'Failed creating travel_bookings row')
      return res.status(500).json({ error: 'Gagal mencatat data pemesanan di database' })
    }

    // 3. Insert passengers linked to this booking
    const passengerPayloads = validated.passengers.map(p => ({
      booking_id: booking.id,
      full_name: p.fullName,
      nik: p.nik,
      passport_no: p.passportNo || null,
      passport_expiry: p.passportExpiry || null,
      birth_date: p.birthDate,
      gender: p.gender,
      phone: p.phone,
      mahram_relation: p.mahramRelation || 'Mandiri / Kepala Keluarga'
    }))

    const { error: passError } = await supabaseAdmin
      .from('travel_passengers')
      .insert(passengerPayloads)

    if (passError) {
      logger.error({ error: passError.message }, 'Failed inserting travel_passengers')
      return res.status(500).json({ error: 'Gagal mendaftarkan detail jamaah' })
    }

    // 4. Create default Road to Haramain Tracker stages
    const trackerStages = [
      { booking_id: booking.id, stage_name: 'Verifikasi Paspor & Dokumen', stage_order: 1, is_completed: false, notes: 'Menunggu upload paspor jamaah' },
      { booking_id: booking.id, stage_name: 'Suntik Vaksin Meningitis & Buku Hijau', stage_order: 2, is_completed: false, notes: 'Dijadwalkan di faskes Kemenkes' },
      { booking_id: booking.id, stage_name: 'Penerbitan e-Visa Arab Saudi', stage_order: 3, is_completed: false, notes: 'Akan diproses setelah dokumen lengkap' },
      { booking_id: booking.id, stage_name: 'Bimbingan Manasik Umrah HQ', stage_order: 4, is_completed: false, notes: 'Jadwal pertemuan tatap muka H-14' },
      { booking_id: booking.id, stage_name: 'Distribusi Koper, Batik, & Perlengkapan', stage_order: 5, is_completed: false, notes: 'Dikirimkan ke alamat tempat kediaman' },
      { booking_id: booking.id, stage_name: 'Keberangkatan via Soekarno-Hatta (Lounge VIP)', stage_order: 6, is_completed: false, notes: 'Siap menunaikan ibadah umrah makbul' }
    ]

    await supabaseAdmin.from('travel_tracker_stages').insert(trackerStages)

    // 5. Update filled quota on travel_packages
    await supabaseAdmin
      .from('travel_packages')
      .update({ quota_filled: pkg.quota_filled + requestedSeats })
      .eq('id', pkg.id)

    return res.status(201).json({
      message: 'Pemesanan Berhasil Dicatat! Silakan lanjutkan ke pembayaran.',
      booking: {
        id: booking.id,
        packageTitle: pkg.title,
        requestedSeats,
        totalPrice,
        status: 'pending'
      }
    })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0].message })
    }
    logger.error(err, 'Unexpected error creating booking')
    return res.status(500).json({ error: 'Terjadi kesalahan sistem internal' })
  }
})

// GET /api/bookings/user/:userId - Get all bookings for a user
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params
    const { data: bookings, error } = await supabaseAdmin
      .from('travel_bookings')
      .select('*, travel_packages(title, departure_date, hotel_makkah, airline, images), travel_passengers(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })

    if (error) {
      return res.status(500).json({ error: 'Gagal memuat riwayat booking Anda' })
    }

    return res.json({
      count: bookings?.length || 0,
      data: bookings || []
    })
  } catch (err: any) {
    return res.status(500).json({ error: 'Terjadi kesalahan server' })
  }
})

// GET /api/bookings/:id/tracker - Get Road to Haramain Tracker progress for a booking
router.get('/:id/tracker', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { data: tracker, error } = await supabaseAdmin
      .from('travel_tracker_stages')
      .select('*')
      .eq('booking_id', id)
      .order('stage_order', { ascending: true })

    if (error) {
      return res.status(500).json({ error: 'Gagal memuat tahapan Road to Haramain Tracker' })
    }

    return res.json({
      bookingId: id,
      stages: tracker || []
    })
  } catch (err: any) {
    return res.status(500).json({ error: 'Terjadi kesalahan server' })
  }
})

export default router
