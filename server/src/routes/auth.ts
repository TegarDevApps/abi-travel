import { Router, Request, Response } from 'express'
import { z } from 'zod'
import { supabaseAdmin, supabaseClient } from '../config/supabase.js'
import { logger } from '../config/logger.js'

const router = Router()

// Schema for user registration
const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8, 'Password minimal 8 karakter'),
  fullName: z.string().min(3, 'Nama lengkap wajib diisi'),
  phone: z.string().min(10, 'Nomor telepon wajib valid'),
  role: z.enum(['jamaah', 'admin', 'agent']).default('jamaah'),
})

// Schema for user login
const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response) => {
  try {
    const validated = registerSchema.parse(req.body)

    // 1. Sign up user via Supabase Auth Admin
    const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
      email: validated.email,
      password: validated.password,
      email_confirm: true, // Auto confirm for seamless experience
      user_metadata: { full_name: validated.fullName, role: validated.role }
    })

    if (authError) {
      logger.error({ error: authError.message }, 'Supabase auth user creation failed')
      return res.status(400).json({ error: authError.message })
    }

    // 2. Insert profile into travel_users table
    const { error: profileError } = await supabaseAdmin
      .from('travel_users')
      .insert([
        {
          id: authData.user.id,
          email: validated.email,
          phone: validated.phone,
          full_name: validated.fullName,
          role: validated.role
        }
      ])

    if (profileError) {
      logger.error({ error: profileError.message }, 'Failed inserting travel_users profile')
      return res.status(500).json({ error: 'Gagal membuat profil user di database' })
    }

    return res.status(201).json({
      message: 'Registrasi Berhasil! Selamat datang di Ajak Abi Travel.',
      user: {
        id: authData.user.id,
        email: validated.email,
        fullName: validated.fullName,
        role: validated.role
      }
    })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0].message })
    }
    logger.error(err, 'Unexpected error during registration')
    return res.status(500).json({ error: 'Terjadi kesalahan internal server' })
  }
})

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = loginSchema.parse(req.body)

    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      return res.status(401).json({ error: 'Email atau password tidak sesuai' })
    }

    // Fetch custom profile role and details from travel_users
    const { data: profile } = await supabaseAdmin
      .from('travel_users')
      .select('id, full_name, email, phone, role, avatar_url')
      .eq('id', data.user.id)
      .single()

    return res.json({
      message: 'Login Berhasil',
      token: data.session.access_token,
      user: profile || {
        id: data.user.id,
        email: data.user.email,
        role: data.user.user_metadata?.role || 'jamaah',
        fullName: data.user.user_metadata?.full_name || 'Jamaah'
      }
    })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0].message })
    }
    return res.status(500).json({ error: 'Terjadi kesalahan saat otentikasi login' })
  }
})

// GET /api/auth/profile/:id
router.get('/profile/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { data: profile, error } = await supabaseAdmin
      .from('travel_users')
      .select('*')
      .eq('id', id)
      .single()

    if (error || !profile) {
      return res.status(404).json({ error: 'Profil user tidak ditemukan' })
    }

    return res.json(profile)
  } catch (err: any) {
    return res.status(500).json({ error: 'Gagal memuat profil' })
  }
})

export default router
