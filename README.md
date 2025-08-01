# 💝 Say I Do Gifts

Sistema completo de lista de presentes para casamentos, desenvolvido com React, TypeScript e Supabase.

## ✨ Funcionalidades

- **🎁 Gestão de Presentes**: Adicione, edite e gerencie sua lista de presentes
- **👥 Página Pública**: Compartilhe com convidados sem mostrar informações sensíveis
- **💳 Integração Pix**: QR Code automático para doações
- **📱 Responsivo**: Interface otimizada para mobile e desktop
- **🗄️ Persistência**: Dados salvos automaticamente no Supabase
- **🔒 Privacidade**: Convidados não veem reservas de outros

## 🚀 Tecnologias

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Shadcn/ui + Tailwind CSS
- **Backend**: Supabase (PostgreSQL)
- **Roteamento**: React Router DOM
- **Ícones**: Lucide React

## 📦 Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/SEU_USUARIO/say-i-do-gifts.git
cd say-i-do-gifts
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Configure o Supabase:**
   - Crie um projeto no [Supabase](https://supabase.com)
   - Configure as tabelas conforme `supabase/migrations/`
   - Atualize as credenciais em `src/lib/supabase.ts`

4. **Execute o projeto:**
```bash
npm run dev
```

## 🗄️ Estrutura do Banco

### Tabelas Principais:
- **`wedding_couples`**: Dados dos casais
- **`gifts`**: Lista de presentes
- **`gift_reservations`**: Reservas dos convidados
- **`pix_donations`**: Doações via Pix

## 📱 Como Usar

### Para o Casal:
1. Acesse a página principal
2. Clique em "Minha Lista"
3. Adicione presentes com preços e categorias
4. Configure dados do Pix
5. Compartilhe o link público

### Para Convidados:
1. Acesse o link compartilhado
2. Escolha um presente
3. Registre seu nome
4. Faça a reserva ou doação Pix

## 🔧 Configuração

### Variáveis de Ambiente:
```env
VITE_SUPABASE_URL=sua_url_do_supabase
VITE_SUPABASE_ANON_KEY=sua_chave_anonima
```

### Estrutura de Pastas:
```
src/
├── components/     # Componentes reutilizáveis
├── pages/         # Páginas da aplicação
├── services/      # Serviços de API
├── lib/           # Configurações e utilitários
└── hooks/         # Hooks customizados
```

## 🎨 Personalização

O sistema usa Tailwind CSS para estilização. Você pode personalizar:
- Cores no arquivo `tailwind.config.ts`
- Componentes em `src/components/ui/`
- Estilos globais em `src/index.css`

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, abra uma [issue](https://github.com/SEU_USUARIO/say-i-do-gifts/issues) no GitHub.

---

**Feito com 💝 para casais que sonham com o dia perfeito**
