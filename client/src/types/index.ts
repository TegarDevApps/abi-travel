// Shared TypeScript types for Ajak Abi Travel

export type UserRole = 'jamaah' | 'admin' | 'agent'

export interface User {
  id: string
  email: string
  phone?: string
  full_name: string
  role: UserRole
  avatar_url?: string
  created_at: string
}

export interface Package {
  id: string
  title: string
  type: 'umrah' | 'haji'
  description: string
  price: number
  departure_date: string
  return_date: string
  quota: number
  quota_filled: number
  airline: string
  hotel_makkah: string
  hotel_madinah: string
  hotel_rating: number
  itinerary: ItineraryDay[]
  highlights: string[]
  images: string[]
  status: 'draft' | 'published' | 'soldout' | 'departed' | 'completed'
  created_at: string
}

export interface ItineraryDay {
  day: number
  title: string
  description: string
  activities: string[]
}

export type BookingStatus = 'pending' | 'confirmed' | 'paid' | 'cancelled' | 'completed'
export type PaymentStatus = 'pending' | 'partial' | 'paid' | 'verified' | 'refunded'
export type DocumentStatus = 'pending' | 'approved' | 'rejected'
export type DocumentType = 'ktp' | 'passport' | 'photo' | 'vaccine_cert' | 'other'

export interface Booking {
  id: string
  package_id: string
  user_id: string
  status: BookingStatus
  total_price: number
  notes?: string
  created_at: string
  package?: Package
}

export interface Passenger {
  id: string
  booking_id: string
  full_name: string
  nik: string
  passport_no?: string
  passport_expiry?: string
  birth_date: string
  gender: 'male' | 'female'
  phone: string
  mahram_relation?: string
}

export interface Payment {
  id: string
  booking_id: string
  amount: number
  method: string
  gateway_ref?: string
  status: PaymentStatus
  proof_url?: string
  verified_by?: string
  paid_at?: string
  created_at: string
}

export interface TrackerStage {
  id: string
  booking_id: string
  stage_name: string
  stage_order: number
  is_completed: boolean
  completed_at?: string
  notes?: string
}

export interface Notification {
  id: string
  user_id: string
  type: 'email' | 'wa' | 'push'
  title: string
  body: string
  is_read: boolean
  sent_at: string
}

export interface Review {
  id: string
  package_id: string
  user_id: string
  rating: number
  comment: string
  photo_urls: string[]
  status: 'pending' | 'approved' | 'rejected'
  created_at: string
  user?: Pick<User, 'full_name' | 'avatar_url'>
}
