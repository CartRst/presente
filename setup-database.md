# 🗄️ Configuração do Banco de Dados Supabase

## 📋 **Passo a Passo para Ativar o Banco**

### **1. Acesse o Dashboard do Supabase:**
- Vá para: https://app.supabase.com
- Faça login na sua conta
- Selecione o projeto: `ymbvylycafyfjvwdzvtk`

### **2. Execute o SQL no Editor:**
- No menu lateral, clique em **"SQL Editor"**
- Clique em **"New query"**
- Cole o seguinte SQL:

```sql
-- Criar tabela de usuários (casais)
CREATE TABLE IF NOT EXISTS users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  couple_name VARCHAR(255) NOT NULL,
  wedding_date DATE NOT NULL,
  description TEXT,
  pix_key VARCHAR(255) NOT NULL,
  pix_key_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar tabela de presentes
CREATE TABLE IF NOT EXISTS gifts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT,
  category VARCHAR(100) NOT NULL,
  reserved BOOLEAN DEFAULT FALSE,
  purchase_link TEXT,
  store VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar tabela de doações Pix
CREATE TABLE IF NOT EXISTS pix_donations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  donor_name VARCHAR(255),
  amount DECIMAL(10,2) NOT NULL,
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar tabela de reservas de presentes
CREATE TABLE IF NOT EXISTS gift_reservations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  gift_id UUID REFERENCES gifts(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  reserved_by VARCHAR(255) NOT NULL,
  reserved_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(gift_id, user_id)
);

-- Criar índices para melhor performance
CREATE INDEX IF NOT EXISTS idx_gifts_user_id ON gifts(user_id);
CREATE INDEX IF NOT EXISTS idx_pix_donations_user_id ON pix_donations(user_id);
CREATE INDEX IF NOT EXISTS idx_gift_reservations_gift_id ON gift_reservations(gift_id);

-- Habilitar Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE gifts ENABLE ROW LEVEL SECURITY;
ALTER TABLE pix_donations ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift_reservations ENABLE ROW LEVEL SECURITY;

-- Políticas de segurança para usuários
CREATE POLICY "Users can view own profile" ON users
  FOR SELECT USING (auth.uid() = id);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile" ON users
  FOR INSERT WITH CHECK (auth.uid() = id);

-- Políticas de segurança para presentes
CREATE POLICY "Users can view own gifts" ON gifts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own gifts" ON gifts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own gifts" ON gifts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own gifts" ON gifts
  FOR DELETE USING (auth.uid() = user_id);

-- Políticas de segurança para doações Pix
CREATE POLICY "Users can view own donations" ON pix_donations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Anyone can insert donations" ON pix_donations
  FOR INSERT WITH CHECK (true);

-- Políticas de segurança para reservas
CREATE POLICY "Users can view own gift reservations" ON gift_reservations
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Anyone can insert reservations" ON gift_reservations
  FOR INSERT WITH CHECK (true);

CREATE POLICY "Users can update own reservations" ON gift_reservations
  FOR UPDATE USING (auth.uid() = user_id);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers para atualizar updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_gifts_updated_at BEFORE UPDATE ON gifts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
```

### **3. Execute o SQL:**
- Clique em **"Run"** para executar o script
- Aguarde a confirmação de sucesso

### **4. Verifique as Tabelas:**
- Vá para **"Table Editor"** no menu lateral
- Você deve ver as 4 tabelas criadas:
  - `users`
  - `gifts`
  - `pix_donations`
  - `gift_reservations`

### **5. Teste a Conexão:**
- O projeto já está configurado para usar o banco
- Os serviços estão prontos em `src/services/database.ts`

## ✅ **Próximo Passo:**
Após executar o SQL, o banco estará ativo e pronto para uso! 