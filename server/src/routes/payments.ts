import { Router, Request, Response } from 'express'
import { z } from 'zod'
import { env } from '../config/env.js'
import { supabaseAdmin } from '../config/supabase.js'
import { logger } from '../config/logger.js'

const router = Router()

// Schema for generating Midtrans Snap Payment Token
const snapRequestSchema = z.object({
  bookingId: z.string().uuid(),
  amount: z.number().positive(),
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(8),
  packageTitle: z.string().min(1)
})

// POST /api/payments/snap - Create Midtrans Snap Transaction Token
router.post('/snap', async (req: Request, res: Response) => {
  try {
    const { bookingId, amount, customerName, customerEmail, customerPhone, packageTitle } = snapRequestSchema.parse(req.body)

    // Generate unique order ID for Midtrans
    const orderId = `ABI-${bookingId.slice(0, 8)}-${Date.now()}`

    // Call Midtrans Snap Sandbox API via native Fetch
    const snapUrl = env.MIDTRANS_IS_PRODUCTION 
      ? 'https://app.midtrans.com/snap/v1/transactions' 
      : 'https://app.sandbox.midtrans.com/snap/v1/transactions'

    const authHeader = `Basic ${Buffer.from(env.MIDTRANS_SERVER_KEY + ':').toString('base64')}`

    const midtransPayload = {
      transaction_details: {
        order_id: orderId,
        gross_amount: amount
      },
      item_details: [
        {
          id: bookingId,
          price: amount,
          quantity: 1,
          name: packageTitle.slice(0, 50) // Midtrans limits length
        }
      ],
      customer_details: {
        first_name: customerName,
        email: customerEmail,
        phone: customerPhone
      },
      credit_card: {
        secure: true
      }
    }

    const response = await fetch(snapUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': authHeader
      },
      body: JSON.stringify(midtransPayload)
    })

    const data = await response.json()

    if (!response.ok || !data.token) {
      logger.error({ midtransResponse: data }, 'Midtrans Snap token creation failed')
      return res.status(502).json({ error: 'Gagal membuat token pembayaran dari Midtrans Gateway', details: data })
    }

    // Record payment intent in travel_payments table
    await supabaseAdmin
      .from('travel_payments')
      .insert([
        {
          booking_id: bookingId,
          amount: amount,
          method: 'Midtrans Virtual Account / Snap',
          gateway_ref: orderId,
          status: 'pending'
        }
      ])

    logger.info({ orderId, token: data.token }, 'Midtrans Snap token successfully generated')

    return res.status(200).json({
      token: data.token,
      redirect_url: data.redirect_url,
      orderId: orderId
    })
  } catch (err: any) {
    if (err instanceof z.ZodError) {
      return res.status(400).json({ error: err.errors[0].message })
    }
    logger.error(err, 'Error in POST /api/payments/snap')
    return res.status(500).json({ error: 'Terjadi kesalahan sistem pembayaran internal' })
  }
})

// POST /api/payments/notification - Webhook listener for Midtrans callbacks
router.post('/notification', async (req: Request, res: Response) => {
  try {
    const notification = req.body
    const { order_id, transaction_status, gross_amount } = notification

    logger.info({ order_id, transaction_status }, 'Received Midtrans Webhook Notification')

    if (!order_id) {
      return res.status(400).json({ error: 'Invalid order_id in notification' })
    }

    // Determine payment status
    let paymentStatus: 'pending' | 'paid' | 'refunded' = 'pending'
    let bookingStatus: 'pending' | 'confirmed' | 'paid' | 'cancelled' = 'pending'

    if (transaction_status === 'capture' || transaction_status === 'settlement') {
      paymentStatus = 'paid'
      bookingStatus = 'paid'
    } else if (transaction_status === 'cancel' || transaction_status === 'deny' || transaction_status === 'expire') {
      paymentStatus = 'pending'
      bookingStatus = 'cancelled'
    } else if (transaction_status === 'refund') {
      paymentStatus = 'refunded'
      bookingStatus = 'cancelled'
    }

    // 1. Update travel_payments table
    const { data: paymentRecord } = await supabaseAdmin
      .from('travel_payments')
      .update({ status: paymentStatus, paid_at: paymentStatus === 'paid' ? new Date().toISOString() : null })
      .eq('gateway_ref', order_id)
      .select('booking_id')
      .single()

    // 2. If payment was paid, update travel_bookings status & progress tracker
    if (paymentRecord && paymentRecord.booking_id && paymentStatus === 'paid') {
      await supabaseAdmin
        .from('travel_bookings')
        .update({ status: 'paid' })
        .eq('id', paymentRecord.booking_id)

      // Automatically complete Step 1 of Road to Haramain Tracker if present
      await supabaseAdmin
        .from('travel_tracker_stages')
        .update({ is_completed: true, completed_at: new Date().toISOString(), notes: 'Pembayaran Dikonfirmasi via Midtrans Gateway' })
        .eq('booking_id', paymentRecord.booking_id)
        .eq('stage_order', 1)

      logger.info({ bookingId: paymentRecord.booking_id }, 'Booking status upgraded to PAID and Tracker advanced')
    }

    return res.status(200).json({ message: 'Notification processed successfully' })
  } catch (err: any) {
    logger.error(err, 'Error processing Midtrans webhook notification')
    return res.status(500).json({ error: 'Webhook processing error' })
  }
})

export default router
