import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import type { UserRole } from '../types'

interface AuthUser {
  id: string
  email: string
  full_name: string
  role: UserRole
  avatar_url?: string
  phone?: string
}

interface AuthContextType {
  user: AuthUser | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ error?: string }>
  register: (email: string, password: string, fullName: string, role?: UserRole) => Promise<{ error?: string }>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Fetch user profile (role, full_name) from travel_users table
  const fetchProfile = async (authUserId: string, email: string, userMetadata?: Record<string, any>): Promise<AuthUser | null> => {
    try {
      const { data, error } = await supabase
        .from('travel_users')
        .select('id, email, full_name, role, avatar_url, phone')
        .eq('id', authUserId)
        .single()

      if (error || !data) {
        // If no profile row exists yet or RLS blocks it, use Supabase user_metadata fallback
        console.warn('Profile from table not available, using user_metadata fallback:', error?.message)
        return {
          id: authUserId,
          email,
          full_name: userMetadata?.full_name || email.split('@')[0],
          role: (userMetadata?.role as UserRole) || 'jamaah',
          avatar_url: undefined,
          phone: undefined
        }
      }

      return {
        id: data.id,
        email: data.email || email,
        full_name: data.full_name || userMetadata?.full_name || email.split('@')[0],
        role: (data.role || userMetadata?.role || 'jamaah') as UserRole,
        avatar_url: data.avatar_url,
        phone: data.phone
      }
    } catch {
      // Fallback for when Supabase is not configured (dev/demo mode)
      return {
        id: authUserId,
        email,
        full_name: userMetadata?.full_name || email.split('@')[0],
        role: (userMetadata?.role as UserRole) || 'jamaah',
        avatar_url: undefined,
        phone: undefined
      }
    }
  }

  // Check existing session on mount
  useEffect(() => {
    const initSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession()
        if (session?.user) {
          const profile = await fetchProfile(session.user.id, session.user.email || '', session.user.user_metadata)
          setUser(profile)
        }
      } catch (err) {
        console.warn('Auth session check failed (Supabase may not be configured):', err)
      } finally {
        setIsLoading(false)
      }
    }

    initSession()

    // Listen for auth state changes (login/logout/token refresh)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const profile = await fetchProfile(session.user.id, session.user.email || '', session.user.user_metadata)
        setUser(profile)
      } else if (event === 'SIGNED_OUT') {
        setUser(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [])

  const login = async (email: string, password: string): Promise<{ error?: string }> => {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) return { error: error.message }
      if (data.user) {
        const profile = await fetchProfile(data.user.id, data.user.email || '', data.user.user_metadata)
        setUser(profile)
      }
      return {}
    } catch (err: any) {
      return { error: err?.message || 'Login gagal. Periksa koneksi internet Anda.' }
    }
  }

  const register = async (email: string, password: string, fullName: string, role: UserRole = 'jamaah'): Promise<{ error?: string }> => {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role }
        }
      })
      if (error) return { error: error.message }

      // Insert into travel_users table if signup succeeded
      if (data.user) {
        await supabase.from('travel_users').upsert({
          id: data.user.id,
          email,
          full_name: fullName,
          role
        }, { onConflict: 'id' })
      }

      return {}
    } catch (err: any) {
      return { error: err?.message || 'Registrasi gagal. Coba lagi nanti.' }
    }
  }

  const logout = async () => {
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      isLoading,
      login,
      register,
      logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}
