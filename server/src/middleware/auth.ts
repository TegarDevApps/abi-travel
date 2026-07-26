import { Request, Response, NextFunction } from 'express'
import { supabaseClient } from '../config/supabase.js'
import { supabaseAdmin } from '../config/supabase.js'
import { logger } from '../config/logger.js'

export interface AuthRequest extends Request {
  user?: {
    id: string
    email: string
    role: 'jamaah' | 'admin' | 'agent'
  }
}

export const requireAuth = async (req: AuthRequest, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization
    if (!authHeader?.startsWith('Bearer ')) {
      res.status(401).json({ error: 'Missing or invalid authorization header' })
      return
    }

    const token = authHeader.split(' ')[1]
    const { data: { user }, error } = await supabaseClient.auth.getUser(token)

    if (error || !user) {
      res.status(401).json({ error: 'Invalid or expired token' })
      return
    }

    // Fetch user role from travel_users
    const { data: profile } = await supabaseAdmin
      .from('travel_users')
      .select('role')
      .eq('id', user.id)
      .single()

    req.user = {
      id: user.id,
      email: user.email!,
      role: profile?.role || 'jamaah',
    }

    next()
  } catch (err) {
    logger.error(err, 'Auth middleware error')
    res.status(500).json({ error: 'Internal server error' })
  }
}

export const requireRole = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: 'Insufficient permissions' })
      return
    }
    next()
  }
}
