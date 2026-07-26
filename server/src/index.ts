import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import { env } from './config/env.js'
import { logger } from './config/logger.js'
import { errorHandler } from './middleware/errorHandler.js'
import healthRouter from './routes/health.js'
import authRouter from './routes/auth.js'
import packagesRouter from './routes/packages.js'
import bookingsRouter from './routes/bookings.js'
import paymentsRouter from './routes/payments.js'
import documentsRouter from './routes/documents.js'

const app = express()

// ─── Security Middleware ───
app.use(helmet())
app.use(cors({
  origin: env.CORS_ORIGIN,
  credentials: true,
}))

// ─── Rate Limiting ───
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // max 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please try again later.' },
})
app.use('/api', limiter)

// ─── Body Parsing ───
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// ─── Request Logging ───
app.use((req, res, next) => {
  logger.info({ method: req.method, url: req.url }, 'Incoming request')
  next()
})

// ─── Routes ───
app.use('/api/health', healthRouter)
app.use('/api/auth', authRouter)
app.use('/api/packages', packagesRouter)
app.use('/api/bookings', bookingsRouter)
app.use('/api/payments', paymentsRouter)
app.use('/api/documents', documentsRouter)

// ─── 404 Handler ───
app.use((req, res) => {
  res.status(404).json({ error: `Route ${req.method} ${req.url} not found` })
})

// ─── Error Handler ───
app.use(errorHandler)

// ─── Start Server ───
app.listen(env.PORT, () => {
  logger.info(`🚀 Ajak Abi Travel API running on http://localhost:${env.PORT}`)
  logger.info(`   Environment: ${env.NODE_ENV}`)
})

export default app
