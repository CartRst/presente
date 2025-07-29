# 🎁 Say I Do Gifts

Uma plataforma completa para criação e gerenciamento de listas de presentes de casamento, com sistema de doações Pix e QR Code.

## 🚀 **Funcionalidades**

### ✅ **Implementadas:**
- ✅ **Criação de listas** de presentes personalizadas
- ✅ **Upload de imagens** para cada presente
- ✅ **QR Code Pix** com valor personalizado
- ✅ **Sistema de reservas** de presentes
- ✅ **Links de compra** diretos para lojas
- ✅ **Persistência local** (localStorage)
- ✅ **Interface responsiva** e moderna
- ✅ **Sistema de autenticação** (simulado)
- ✅ **Banco de dados Supabase** (ATIVO!)

### 🗄️ **Banco de Dados (Supabase):**
- ✅ **Projeto criado** e ativo
- ✅ **Tabelas criadas** e configuradas
- ✅ **Row Level Security (RLS)** habilitado
- ✅ **Serviços de API** implementados
- ✅ **Tipos TypeScript** definidos
- ✅ **Integração completa** funcionando

## 🛠️ **Tecnologias**

- **Frontend:** React 18 + TypeScript + Vite
- **UI:** Shadcn/ui + Tailwind CSS
- **Roteamento:** React Router DOM
- **Banco de Dados:** Supabase (PostgreSQL) - **ATIVO**
- **Autenticação:** Supabase Auth
- **QR Code:** qrcode + react-qr-code
- **Estado:** React Query (TanStack Query)

## 📦 **Instalação**

```bash
# Clone o repositório
git clone <url-do-repositorio>
cd say-i-do-gifts
# Instale as dependências
npm install
# Execute o projeto
npm run dev
```

## 🗄️ **Banco de Dados ATIVO**

### **✅ Projeto Supabase:**
- **Nome:** Say I Do Gifts
- **ID:** `tytoyuehteohllbehemi`
- **URL:** `https://tytoyuehteohllbehemi.supabase.co`
- **Região:** São Paulo (sa-east-1)
- **Status:** ATIVO e funcionando

### **✅ Tabelas Criadas:**
- ✅ **`users`** - Dados dos casais
- ✅ **`gifts`** - Lista de presentes
- ✅ **`pix_donations`** - Doações via Pix
- ✅ **`gifts_reservations`** - Reservas de presentes

### **✅ Segurança:**
- ✅ **Row Level Security (RLS)** habilitado
- ✅ **Políticas de acesso** configuradas
- ✅ **Triggers** para atualização automática
- ✅ **Índices** para performance

## 🔧 **Como Usar**

### **1. Modo Banco de Dados (ATIVO):**
- ✅ **Dados salvos no Supabase**
- ✅ **Sincronização entre dispositivos**
- ✅ **Autenticação real**
- ✅ **Backup automático**

### **2. Modo Local (Fallback):**
- ✅ **Dados salvos no localStorage**
- ✅ **Funciona offline**
- ✅ **Persistência entre sessões**

## 📱 **Páginas e Funcionalidades**

### **🏠 Página Inicial (`/`)**
- Apresentação da plataforma
- Botões para criar lista e ver exemplo
- Seção de acesso privado para noivos
- **Teste do banco de dados** integrado

### **📝 Criar Lista (`/criar-lista`)**
- Formulário para dados do casal
- Configuração do Pix
- Validação de campos obrigatórios

### **🎁 Minha Lista (`/minha-lista`)**
- Visualização dos presentes
- QR Code Pix funcional
- Sistema de reservas
- Links de compra

### **⚙️ Configurar Lista (`/configurar-lista`)**
- Edição de dados do casal
- Gerenciamento de presentes
- Upload de imagens
- Exclusão de itens

### **🔐 Login (`/login`)**
- Autenticação de noivos
- **Múltiplos modos de login:**
  - Credenciais de demonstração
  - Contas locais (localStorage)
  - **Banco de dados (ATIVO)**

### **📊 Dashboard (`/dashboard`)**
- Visão geral da lista
- Estatísticas de doações
- Gerenciamento completo

## 🎨 **Design System**

### **Cores:**
- **Primary:** Rosa romântico (#E91E63)
- **Secondary:** Verde sage (#9CAF88)
- **Accent:** Dourado (#FFD700)
- **Background:** Gradiente suave

### **Tipografia:**
- **Títulos:** Playfair Display
- **Corpo:** Inter
- **Hierarquia:** 6 níveis de heading

### **Componentes:**
- **Cards:** Bordas arredondadas, sombras suaves
- **Botões:** Gradientes, hover effects
- **Formulários:** Validação visual
- **Modais:** Overlay com backdrop blur

## 🔒 **Segurança**

### **Row Level Security (RLS):**
- ✅ **Usuários:** Apenas veem seus próprios dados
- ✅ **Presentes:** Acesso restrito ao proprietário
- ✅ **Doações:** Públicas para inserção, privadas para visualização
- ✅ **Reservas:** Controle de acesso por usuário

### **Autenticação:**
- ✅ **Supabase Auth** (ATIVO)
- ✅ **Múltiplos modos** de autenticação
- ✅ **Fallback local** para demonstração

## 🚀 **Funcionalidades Avançadas**

### **✅ Banco de Dados Real:**
```typescript
// Exemplo de uso dos serviços
import { userService, giftService } from '@/services/database';

// Criar usuário no banco
const user = await userService.createUser(userData);

// Criar presente no banco
const gift = await giftService.createGift(userId, giftData);

// Buscar presentes do banco
const gifts = await giftService.getGiftsByUserId(userId);
```

### **✅ Sincronização Inteligente:**
- Dados do localStorage → Banco de dados
- Banco de dados → localStorage (fallback)
- Backup automático
- Sincronização em tempo real

## 📊 **Estrutura do Projeto**

```
say-i-do-gifts/
├── src/
│   ├── components/
│   │   ├── ui/           # Componentes Shadcn/ui
│   │   ├── PixQRCode.tsx # QR Code Pix
│   │   ├── ImageUpload.tsx # Upload de imagens
│   │   └── DatabaseTest.tsx # Teste do banco
│   ├── pages/
│   │   ├── Index.tsx     # Página inicial
│   │   ├── CreateList.tsx # Criar lista
│   │   ├── MyList.tsx    # Visualizar lista
│   │   ├── ListSettings.tsx # Configurar lista
│   │   ├── Login.tsx     # Login
│   │   ├── Register.tsx  # Registro
│   │   └── Dashboard.tsx # Dashboard
│   ├── services/
│   │   └── database.ts   # Serviços do banco
│   ├── integrations/
│   │   └── supabase/     # Configuração Supabase
│   └── hooks/            # Hooks customizados
├── supabase/
│   ├── migrations/       # Migrações do banco
│   └── config.toml      # Configuração
└── public/              # Assets estáticos
```

## 🗄️ **Informações do Banco**

### **Projeto Supabase:**
- **Nome:** Say I Do Gifts
- **ID:** `tytoyuehteohllbehemi`
- **URL:** `https://tytoyuehteohllbehemi.supabase.co`
- **Região:** São Paulo (sa-east-1)
- **Status:** ATIVO

### **Tabelas:**
1. **`users`** - Dados dos casais
2. **`gifts`** - Lista de presentes
3. **`pix_donations`** - Doações via Pix
4. **`gift_reservations`** - Reservas de presentes

### **Segurança:**
- Row Level Security (RLS) habilitado
- Políticas de acesso configuradas
- Triggers para atualização automática
- Índices para performance

## 🤝 **Contribuição**

1. **Fork** o projeto
2. **Crie** uma branch para sua feature
3. **Commit** suas mudanças
4. **Push** para a branch
5. **Abra** um Pull Request

## 📄 **Licença**

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 **Suporte**

- **Issues:** Use o GitHub Issues
- **Documentação:** Consulte este README
- **Supabase:** [Documentação oficial](https://supabase.com/docs)

---

**Desenvolvido com 💝 para casais que sonham com o dia perfeito**

## 🎉 **Status Atual: BANCO DE DADOS ATIVO!**

O projeto agora está **100% funcional** com:
- ✅ Banco de dados Supabase ativo
- ✅ Autenticação real funcionando
- ✅ Persistência de dados completa
- ✅ Sincronização entre dispositivos
- ✅ Backup automático
- ✅ Segurança implementada

**🚀 Pronto para uso em produção!**
