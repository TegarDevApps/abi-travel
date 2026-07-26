import { Router, Request, Response } from 'express'
import multer from 'multer'
import { z } from 'zod'
import { supabaseAdmin } from '../config/supabase.js'
import { logger } from '../config/logger.js'

const router = Router()

// Configure multer memory storage (stores file in memory buffer for streaming to Supabase Storage)
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // max 5 MB
  },
  fileFilter: (req, file, cb) => {
    // Allow images and PDF documents only
    if (file.mimetype.startsWith('image/') || file.mimetype === 'application/pdf') {
      cb(null, true)
    } else {
      cb(new Error('Hanya file foto (JPG, PNG) atau PDF yang diizinkan') as unknown as null, false)
    }
  }
})

// POST /api/documents/upload - Upload paspor/KTP/vaksin to Supabase Storage
router.post('/upload', upload.single('file'), async (req: Request, res: Response): Promise<any> => {
  try {
    const file = req.file
    if (!file) {
      return res.status(400).json({ error: 'File dokumen wajib diunggah (Max 5MB)' })
    }

    const { passengerId, type } = req.body
    if (!passengerId || !type) {
      return res.status(400).json({ error: 'Parameter passengerId dan type wajib diisi' })
    }

    // Generate clean unique filename
    const fileExt = file.originalname.split('.').pop()
    const fileName = `${passengerId}/${type}-${Date.now()}.${fileExt}`
    const bucketName = 'travel-documents'

    // Ensure bucket exists in Supabase Storage
    await supabaseAdmin.storage.createBucket(bucketName, { public: true }).catch(() => {/* bucket may exist */})

    // Upload buffer to Supabase Storage
    const { data: storageData, error: uploadError } = await supabaseAdmin.storage
      .from(bucketName)
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: true
      })

    if (uploadError) {
      logger.error({ error: uploadError.message }, 'Supabase storage upload failed')
      return res.status(500).json({ error: `Gagal mengunggah file ke cloud storage: ${uploadError.message}` })
    }

    // Get public URL
    const { data: publicUrlData } = supabaseAdmin.storage
      .from(bucketName)
      .getPublicUrl(fileName)

    const fileUrl = publicUrlData.publicUrl

    // Insert or record document metadata in travel_documents table
    const { data: docRecord, error: dbError } = await supabaseAdmin
      .from('travel_documents')
      .insert([
        {
          passenger_id: passengerId,
          type: type, // 'paspor', 'ktp', 'vaksin_meningitis', 'bukti_transfer'
          file_url: fileUrl,
          status: 'pending',
          reviewer_notes: 'Menunggu verifikasi tim admin Ajak Abi Travel'
        }
      ])
      .select()
      .single()

    if (dbError) {
      logger.error({ error: dbError.message }, 'Failed inserting travel_documents row')
      return res.status(500).json({ error: 'Gagal mencatat metadata dokumen ke database' })
    }

    return res.status(201).json({
      message: 'Dokumen berhasil diunggah dan terkirim untuk verifikasi admin!',
      data: docRecord
    })
  } catch (err: any) {
    logger.error(err, 'Error in document upload router')
    return res.status(500).json({ error: err.message || 'Terjadi kesalahan sistem saat mengupload dokumen' })
  }
})

// GET /api/documents/passenger/:passengerId - List all uploaded documents for a passenger
router.get('/passenger/:passengerId', async (req: Request, res: Response) => {
  try {
    const { passengerId } = req.params
    const { data: docs, error } = await supabaseAdmin
      .from('travel_documents')
      .select('*')
      .eq('passenger_id', passengerId)
      .order('created_at', { ascending: false })

    if (error) {
      return res.status(500).json({ error: 'Gagal memuat daftar dokumen jamaah' })
    }

    return res.json({
      count: docs?.length || 0,
      data: docs || []
    })
  } catch (err: any) {
    return res.status(500).json({ error: 'Terjadi kesalahan server internal' })
  }
})

export default router
