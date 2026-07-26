import { Router, Request, Response } from 'express'
import { z } from 'zod'
import { supabaseAdmin } from '../config/supabase.js'
import { logger } from '../config/logger.js'

const router = Router()

// GET /api/packages - List all published travel packages with filtering & search
router.get('/', async (req: Request, res: Response) => {
  try {
    const { type, search, maxPrice, sort = 'departure_date' } = req.query

    let query = supabaseAdmin
      .from('travel_packages')
      .select('*')
      .in('status', ['published', 'soldout'])

    // Filter by type (umrah / haji)
    if (type && (type === 'umrah' || type === 'haji')) {
      query = query.eq('type', type)
    }

    // Search by title or airline or hotel
    if (search && typeof search === 'string') {
      query = query.ilike('title', `%${search}%`)
    }

    // Filter by budget max price
    if (maxPrice && !isNaN(Number(maxPrice))) {
      query = query.lte('price', Number(maxPrice))
    }

    // Sorting
    if (sort === 'price_asc') {
      query = query.order('price', { ascending: true })
    } else if (sort === 'price_desc') {
      query = query.order('price', { ascending: false })
    } else {
      query = query.order('departure_date', { ascending: true })
    }

    const { data: packages, error } = await query

    if (error) {
      logger.error({ error: error.message }, 'Failed fetching packages')
      return res.status(500).json({ error: 'Gagal memuat daftar paket travel' })
    }

    return res.json({
      count: packages?.length || 0,
      data: packages || []
    })
  } catch (err: any) {
    logger.error(err, 'Error in GET /api/packages')
    return res.status(500).json({ error: 'Terjadi kesalahan sistem' })
  }
})

// GET /api/packages/:id - Get full details of a specific package including itineraries and reviews
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    const { data: pkg, error } = await supabaseAdmin
      .from('travel_packages')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !pkg) {
      return res.status(404).json({ error: 'Paket travel tidak ditemukan atau sudah ditutup' })
    }

    // Fetch related reviews if any
    const { data: reviews } = await supabaseAdmin
      .from('travel_reviews')
      .select('id, rating, comment, created_at, user_id')
      .eq('package_id', id)
      .eq('status', 'approved')
      .limit(5)

    return res.json({
      ...pkg,
      reviews: reviews || []
    })
  } catch (err: any) {
    return res.status(500).json({ error: 'Gagal memuat detail paket' })
  }
})

// POST /api/packages - Create a new travel package (Admin Only Prototype)
router.post('/', async (req: Request, res: Response) => {
  try {
    const createSchema = z.object({
      title: z.string().min(5),
      type: z.enum(['umrah', 'haji']),
      description: z.string().min(10),
      price: z.number().positive(),
      departure_date: z.string(),
      return_date: z.string(),
      quota: z.number().int().positive().default(30),
      airline: z.string(),
      hotel_makkah: z.string(),
      hotel_madinah: z.string(),
      hotel_rating: z.number().int().min(1).max(5).default(5),
      itinerary: z.array(z.any()).default([]),
      highlights: z.array(z.string()).default([]),
      images: z.array(z.string()).default([]),
      status: z.enum(['draft', 'published']).default('published')
    })

    const validated = createSchema.parse(req.body)

    const { data: newPackage, error } = await supabaseAdmin
      .from('travel_packages')
      .insert([validated])
      .select()
      .single()

    if (error) {
      return res.status(500).json({ error: error.message })
    }

    return res.status(201).json({
      message: 'Paket berhasil ditambahkan',
      data: newPackage
    })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0].message })
    }
    return res.status(500).json({ error: 'Gagal menyimpan paket baru' })
  }
})

export default router
