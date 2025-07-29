export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          password_hash: string
          couple_name: string
          wedding_date: string
          description: string | null
          pix_key: string
          pix_key_type: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          email: string
          password_hash: string
          couple_name: string
          wedding_date: string
          description?: string | null
          pix_key: string
          pix_key_type: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          password_hash?: string
          couple_name?: string
          wedding_date?: string
          description?: string | null
          pix_key?: string
          pix_key_type?: string
          created_at?: string
          updated_at?: string
        }
      }
      gifts: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          price: number
          image_url: string | null
          category: string
          reserved: boolean
          purchase_link: string | null
          store: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          description?: string | null
          price: number
          image_url?: string | null
          category: string
          reserved?: boolean
          purchase_link?: string | null
          store?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          description?: string | null
          price?: number
          image_url?: string | null
          category?: string
          reserved?: boolean
          purchase_link?: string | null
          store?: string | null
          created_at?: string
          updated_at?: string
        }
      }
      pix_donations: {
        Row: {
          id: string
          user_id: string
          donor_name: string | null
          amount: number
          message: string | null
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          donor_name?: string | null
          amount: number
          message?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          donor_name?: string | null
          amount?: number
          message?: string | null
          created_at?: string
        }
      }
      gift_reservations: {
        Row: {
          id: string
          gift_id: string
          user_id: string
          reserved_by: string
          reserved_at: string
        }
        Insert: {
          id?: string
          gift_id: string
          user_id: string
          reserved_by: string
          reserved_at?: string
        }
        Update: {
          id?: string
          gift_id?: string
          user_id?: string
          reserved_by?: string
          reserved_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// Tipos auxiliares para uso na aplicação
export interface User {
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

// Tipo interno para operações de banco (inclui password_hash)
export interface UserWithPassword extends User {
  password_hash: string
}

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

export interface PixDonation {
  id: string
  user_id: string
  donor_name?: string
  amount: number
  message?: string
  created_at: string
}

export interface GiftReservation {
  id: string
  gift_id: string
  user_id: string
  reserved_by: string
  reserved_at: string
}

// Tipos para formulários
export interface CreateUserData {
  email: string
  password: string
  couple_name: string
  wedding_date: string
  description?: string
  pix_key: string
  pix_key_type: string
}

export interface CreateGiftData {
  name: string
  description?: string
  price: number
  image_url?: string
  category: string
  purchase_link?: string
  store?: string
}

export interface CreatePixDonationData {
  user_id: string
  donor_name?: string
  amount: number
  message?: string
}
