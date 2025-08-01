import { supabase, User, WeddingCouple, Gift, GiftReservation, PixDonation } from '@/lib/supabase'

// Serviços para Casais - Sem autenticação
export const coupleService = {
  // Criar novo casal
  async createCouple(coupleData: Omit<WeddingCouple, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('wedding_couples')
      .insert([coupleData])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Buscar casal por email
  async getCoupleByEmail(email: string) {
    const { data, error } = await supabase
      .from('wedding_couples')
      .select('*')
      .eq('email', email)
      .single()
    
    if (error) throw error
    return data
  },

  // Buscar casal por ID
  async getCoupleById(id: string) {
    const { data, error } = await supabase
      .from('wedding_couples')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data
  },

  // Atualizar dados do casal
  async updateCouple(id: string, updates: Partial<WeddingCouple>) {
    const { data, error } = await supabase
      .from('wedding_couples')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  }
}

// Manter userService para compatibilidade
export const userService = coupleService;

// Serviços para Presentes
export const giftService = {
  // Buscar presentes de um usuário
  async getGiftsByUserId(userId: string) {
    const { data, error } = await supabase
      .from('gifts')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // Criar novo presente
  async createGift(giftData: Omit<Gift, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('gifts')
      .insert([giftData])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Atualizar presente
  async updateGift(id: string, updates: Partial<Gift>) {
    const { data, error } = await supabase
      .from('gifts')
      .update(updates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Deletar presente
  async deleteGift(id: string) {
    const { error } = await supabase
      .from('gifts')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Marcar presente como reservado
  async reserveGift(giftId: string, userId: string, reservedBy: string) {
    // Primeiro, marcar o presente como reservado
    const { error: giftError } = await supabase
      .from('gifts')
      .update({ reserved: true })
      .eq('id', giftId)
    
    if (giftError) throw giftError

    // Depois, criar a reserva
    const { data, error } = await supabase
      .from('gift_reservations')
      .insert([{
        gift_id: giftId,
        user_id: userId,
        reserved_by: reservedBy
      }])
      .select()
      .single()
    
    if (error) throw error
    return data
  }
}

// Serviços para Reservas
export const reservationService = {
  // Buscar reservas de um usuário
  async getReservationsByUserId(userId: string) {
    const { data, error } = await supabase
      .from('gift_reservations')
      .select(`
        *,
        gifts (
          id,
          name,
          price,
          category
        )
      `)
      .eq('user_id', userId)
      .order('reserved_at', { ascending: false })
    
    if (error) throw error
    return data || []
  },

  // Buscar reservas de um presente específico
  async getReservationsByGiftId(giftId: string) {
    const { data, error } = await supabase
      .from('gift_reservations')
      .select('*')
      .eq('gift_id', giftId)
      .order('reserved_at', { ascending: false })
    
    if (error) throw error
    return data || []
  }
}

// Serviços para Doações Pix
export const donationService = {
  // Criar nova doação
  async createDonation(donationData: Omit<PixDonation, 'id' | 'created_at'>) {
    const { data, error } = await supabase
      .from('pix_donations')
      .insert([donationData])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  // Buscar doações de um usuário
  async getDonationsByUserId(userId: string) {
    const { data, error } = await supabase
      .from('pix_donations')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
    
    if (error) throw error
    return data || []
  }
}

// Serviço para buscar lista pública por nome do casal
export const publicService = {
  async getPublicList(coupleName: string) {
    // Buscar casal pelo nome
    const { data: couple, error: coupleError } = await supabase
      .from('wedding_couples')
      .select('*')
      .ilike('couple_name', `%${coupleName}%`)
      .single()
    
    if (coupleError) throw coupleError

    // Buscar presentes não reservados
    const { data: gifts, error: giftsError } = await supabase
      .from('gifts')
      .select('*')
      .eq('user_id', couple.id)
      .eq('reserved', false)
      .order('created_at', { ascending: false })
    
    if (giftsError) throw giftsError

    return {
      couple,
      gifts: gifts || []
    }
  }
}

// Serviço para gerenciar dados locais
export const localDataService = {
  // Salvar ID do usuário no localStorage
  saveUserId(userId: string) {
    localStorage.setItem('weddingUserId', userId)
  },

  // Obter ID do usuário do localStorage
  getUserId(): string | null {
    return localStorage.getItem('weddingUserId')
  },

  // Salvar dados da lista no localStorage (para compatibilidade)
  saveListData(listData: any) {
    localStorage.setItem('weddingListData', JSON.stringify(listData))
  },

  // Obter dados da lista do localStorage (para compatibilidade)
  getListData(): any {
    const saved = localStorage.getItem('weddingListData')
    return saved ? JSON.parse(saved) : null
  }
} 