import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://tytoyuehteohllbehemi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InR5dG95dWVodGVvaGxsYmVoZW1pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM3NDcwNTMsImV4cCI6MjA2OTMyMzA1M30.flvgKtd_Jwu2ztRv0SlJ0cK7y8_5v5ZxC3qXwqfXIPk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Tipos TypeScript baseados na estrutura do banco
export interface WeddingCouple {
  id: string
  email: string
  couple_name: string
  wedding_date: string
  description?: string
  pix_key: string
  pix_key_type: string
  created_at: string
  updated_at: string
}

// Manter User para compatibilidade
export interface User extends WeddingCouple {}

export interface Gift {
  id: string
  user_id: string
  name: string
  description?: string
  price: number
  image_url?: string
  category: string
  reserved: boolean
  purchase_link?: string
  store?: string
  created_at: string
  updated_at: string
}

export interface GiftReservation {
  id: string
  gift_id: string
  user_id: string
  reserved_by: string
  reserved_at: string
}

export interface PixDonation {
  id: string
  user_id: string
  donor_name?: string
  amount: number
  message?: string
  created_at: string
} 