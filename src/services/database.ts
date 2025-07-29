import { supabase } from '@/integrations/supabase/client';
import type { 
  User, 
  UserWithPassword,
  Gift, 
  PixDonation, 
  GiftReservation,
  CreateUserData,
  CreateGiftData,
  CreatePixDonationData
} from '@/integrations/supabase/types';

// ===== SERVIÇOS DE USUÁRIO =====

export const userService = {
  // Criar novo usuário
  async createUser(userData: CreateUserData): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([{
          email: userData.email,
          password_hash: userData.password, // Em produção, deve ser hash
          couple_name: userData.couple_name,
          wedding_date: userData.wedding_date,
          description: userData.description,
          pix_key: userData.pix_key,
          pix_key_type: userData.pix_key_type
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao criar usuário:', error);
      return null;
    }
  },

  // Buscar usuário por email (com senha para autenticação)
  async getUserByEmail(email: string): Promise<UserWithPassword | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      return null;
    }
  },

  // Atualizar usuário
  async updateUser(userId: string, updates: Partial<User>): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', userId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      return null;
    }
  },

  // Buscar usuário por ID
  async getUserById(userId: string): Promise<User | null> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao buscar usuário:', error);
      return null;
    }
  }
};

// ===== SERVIÇOS DE PRESENTES =====

export const giftService = {
  // Criar novo presente
  async createGift(userId: string, giftData: CreateGiftData): Promise<Gift | null> {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .insert([{
          user_id: userId,
          name: giftData.name,
          description: giftData.description,
          price: giftData.price,
          image_url: giftData.image_url,
          category: giftData.category,
          purchase_link: giftData.purchase_link,
          store: giftData.store
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao criar presente:', error);
      return null;
    }
  },

  // Buscar presentes de um usuário
  async getGiftsByUserId(userId: string): Promise<Gift[]> {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Erro ao buscar presentes:', error);
      return [];
    }
  },

  // Atualizar presente
  async updateGift(giftId: string, updates: Partial<Gift>): Promise<Gift | null> {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .update(updates)
        .eq('id', giftId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao atualizar presente:', error);
      return null;
    }
  },

  // Deletar presente
  async deleteGift(giftId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('gifts')
        .delete()
        .eq('id', giftId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Erro ao deletar presente:', error);
      return false;
    }
  },

  // Reservar/desreservar presente
  async toggleGiftReservation(giftId: string, reserved: boolean): Promise<Gift | null> {
    try {
      const { data, error } = await supabase
        .from('gifts')
        .update({ reserved })
        .eq('id', giftId)
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao alterar reserva:', error);
      return null;
    }
  }
};

// ===== SERVIÇOS DE DOAÇÕES PIX =====

export const pixDonationService = {
  // Criar nova doação
  async createDonation(donationData: CreatePixDonationData): Promise<PixDonation | null> {
    try {
      const { data, error } = await supabase
        .from('pix_donations')
        .insert([{
          user_id: donationData.user_id,
          donor_name: donationData.donor_name,
          amount: donationData.amount,
          message: donationData.message
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao criar doação:', error);
      return null;
    }
  },

  // Buscar doações de um usuário
  async getDonationsByUserId(userId: string): Promise<PixDonation[]> {
    try {
      const { data, error } = await supabase
        .from('pix_donations')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Erro ao buscar doações:', error);
      return [];
    }
  },

  // Calcular total de doações
  async getTotalDonations(userId: string): Promise<number> {
    try {
      const { data, error } = await supabase
        .from('pix_donations')
        .select('amount')
        .eq('user_id', userId);

      if (error) throw error;
      return data?.reduce((sum, donation) => sum + donation.amount, 0) || 0;
    } catch (error) {
      console.error('Erro ao calcular total de doações:', error);
      return 0;
    }
  }
};

// ===== SERVIÇOS DE RESERVAS =====

export const reservationService = {
  // Criar reserva
  async createReservation(giftId: string, userId: string, reservedBy: string): Promise<GiftReservation | null> {
    try {
      const { data, error } = await supabase
        .from('gift_reservations')
        .insert([{
          gift_id: giftId,
          user_id: userId,
          reserved_by: reservedBy
        }])
        .select()
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Erro ao criar reserva:', error);
      return null;
    }
  },

  // Buscar reservas de um usuário
  async getReservationsByUserId(userId: string): Promise<GiftReservation[]> {
    try {
      const { data, error } = await supabase
        .from('gift_reservations')
        .select('*')
        .eq('user_id', userId)
        .order('reserved_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Erro ao buscar reservas:', error);
      return [];
    }
  },

  // Remover reserva
  async deleteReservation(reservationId: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('gift_reservations')
        .delete()
        .eq('id', reservationId);

      if (error) throw error;
      return true;
    } catch (error) {
      console.error('Erro ao deletar reserva:', error);
      return false;
    }
  }
};

// ===== SERVIÇOS DE AUTENTICAÇÃO =====

export const authService = {
  // Login com email e senha
  async login(email: string, password: string): Promise<User | null> {
    try {
      // Em produção, você deve usar o sistema de auth do Supabase
      // Por enquanto, vamos simular verificando no banco
      const user = await userService.getUserByEmail(email);
      if (user && user.password_hash === password) {
        return user;
      }
      return null;
    } catch (error) {
      console.error('Erro no login:', error);
      return null;
    }
  },

  // Verificar se usuário está logado
  async getCurrentUser(): Promise<User | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        return await userService.getUserById(user.id);
      }
      return null;
    } catch (error) {
      console.error('Erro ao buscar usuário atual:', error);
      return null;
    }
  },

  // Logout
  async logout(): Promise<void> {
    try {
      await supabase.auth.signOut();
    } catch (error) {
      console.error('Erro no logout:', error);
    }
  }
};

// ===== SERVIÇOS DE SINCRONIZAÇÃO =====

export const syncService = {
  // Sincronizar dados do localStorage com o banco
  async syncFromLocalStorage(userId: string): Promise<void> {
    try {
      // Sincronizar dados da lista
      const listData = localStorage.getItem('weddingListData');
      if (listData) {
        const parsedData = JSON.parse(listData);
        await userService.updateUser(userId, parsedData);
      }

      // Sincronizar presentes
      const giftsData = localStorage.getItem('weddingGifts');
      if (giftsData) {
        const parsedGifts = JSON.parse(giftsData);
        for (const gift of parsedGifts) {
          await giftService.createGift(userId, {
            name: gift.name,
            description: gift.description,
            price: gift.price,
            image_url: gift.image,
            category: gift.category,
            purchase_link: gift.purchase_link,
            store: gift.store
          });
        }
      }

      // Limpar localStorage após sincronização
      localStorage.removeItem('weddingListData');
      localStorage.removeItem('weddingGifts');
    } catch (error) {
      console.error('Erro na sincronização:', error);
    }
  },

  // Sincronizar dados do banco para localStorage (fallback)
  async syncToLocalStorage(userId: string): Promise<void> {
    try {
      const user = await userService.getUserById(userId);
      if (user) {
        localStorage.setItem('weddingListData', JSON.stringify(user));
      }

      const gifts = await giftService.getGiftsByUserId(userId);
      if (gifts.length > 0) {
        localStorage.setItem('weddingGifts', JSON.stringify(gifts));
      }
    } catch (error) {
      console.error('Erro na sincronização para localStorage:', error);
    }
  }
}; 