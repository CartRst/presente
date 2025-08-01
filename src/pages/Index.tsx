import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, ArrowRight, Sparkles, Users, Shield, Zap, Calendar, Gift, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  const handleCreateList = () => {
    navigate('/criar-lista');
  };

  const handleViewExample = () => {
    navigate('/exemplo');
  };

  const handleViewPublicList = () => {
    navigate('/lista/exemplo');
  };

  const handleLogin = () => {
    navigate('/login');
  };

  const handleRegister = () => {
    navigate('/register');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-sm border-b border-pink-200/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-pink-500" />
            <span className="font-playfair text-xl font-bold text-gray-800">Say I Do Gifts</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              onClick={handleLogin}
              className="text-gray-700 hover:text-pink-500 hover:bg-pink-50"
            >
              Entrar
            </Button>
            <Button
              onClick={handleRegister}
              className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white hover:scale-105 transition-all duration-300"
            >
              Criar Conta
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 text-center bg-gradient-to-br from-pink-400 via-rose-400 to-orange-400">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-rose-500/20"></div>
        <div className="relative z-10 container mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="w-8 h-8 text-yellow-300 animate-pulse" />
            <span className="text-yellow-100 font-semibold text-lg">Plataforma Oficial de Listas de Casamento</span>
            <Star className="w-8 h-8 text-yellow-300 animate-pulse" />
          </div>
          <h1 className="font-playfair text-5xl md:text-7xl font-bold text-white mb-6 drop-shadow-lg">
            Say I Do Gifts
          </h1>
          <p className="text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto">
            Crie sua lista de presentes de casamento de forma elegante e moderna. 
            Compartilhe com seus convidados e receba contribuições via Pix.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={handleCreateList}
              size="lg"
              className="bg-white text-pink-600 hover:bg-pink-50 hover:scale-105 transition-all duration-300 text-lg px-8 py-6 font-semibold shadow-lg"
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Criar Minha Lista
            </Button>
            <Button
              onClick={handleViewPublicList}
              variant="outline"
              size="lg"
              className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white hover:bg-white/20 hover:scale-105 transition-all duration-300 text-lg px-8 py-6 shadow-lg"
            >
              <ArrowRight className="w-5 h-5 mr-2" />
              Ver Lista Pública
            </Button>
          </div>
        </div>
      </section>

      {/* Casal Romântico Section */}
      <section className="py-16 md:py-24 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-4 py-2 rounded-full mb-6">
              <Calendar className="w-5 h-5 text-pink-600" />
              <span className="text-pink-700 font-semibold">Tema Personalizado</span>
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Transforme seu sonho em realidade
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Cada presente é uma história de amor, cada doação é um abraço de carinho. 
              Deixe seus convidados fazerem parte da magia do seu dia especial.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button
                onClick={handleCreateList}
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white hover:scale-105 transition-all duration-300 text-lg px-8 py-6 shadow-lg"
              >
                <Heart className="w-5 h-5 mr-2" />
                Começar Agora
              </Button>
            </div>
          </div>
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                alt="Casal de noivos romântico" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
              <Heart className="w-12 h-12 text-white" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-4 py-2 rounded-full mb-6">
            <Gift className="w-5 h-5 text-pink-600" />
            <span className="text-pink-700 font-semibold">Funcionalidades Exclusivas</span>
          </div>
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Por que escolher o Say I Do Gifts?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Uma plataforma completa e moderna para tornar seu casamento ainda mais especial
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-pink-200/50 hover:scale-105 transition-all duration-300 shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-3">
              Fácil de Usar
            </h3>
            <p className="text-gray-600">
              Interface intuitiva e moderna. Crie sua lista em minutos com nosso design elegante e responsivo.
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-pink-200/50 hover:scale-105 transition-all duration-300 shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-3">
              Compartilhamento Simples
            </h3>
            <p className="text-gray-600">
              Compartilhe sua lista com um link único. Seus convidados podem reservar presentes facilmente.
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-white/70 backdrop-blur-sm border border-pink-200/50 hover:scale-105 transition-all duration-300 shadow-lg">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-3">
              Seguro e Confiável
            </h3>
            <p className="text-gray-600">
              Seus dados estão seguros com criptografia avançada e backup automático.
            </p>
          </div>
        </div>
      </section>

      {/* Acesso Privado Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-pink-50 to-rose-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-100 to-rose-100 px-4 py-2 rounded-full mb-6">
              <Heart className="w-5 h-5 text-pink-600" />
              <span className="text-pink-700 font-semibold">Acesso Exclusivo</span>
            </div>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Acesso Privado para Noivos
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Gerencie sua lista de presentes, acompanhe doações e tenha controle total sobre seus presentes
            </p>
            
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-pink-200/50 shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-3">
                  Dashboard Completo
                </h3>
                <p className="text-gray-600 mb-4">
                  Visualize todos os presentes, doações e reservas em um só lugar
                </p>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Acompanhe quem comprou o quê
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Veja doações via Pix
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Gerencie reservas de presentes
                  </li>
                </ul>
              </div>

              <div className="p-8 rounded-2xl bg-white/80 backdrop-blur-sm border border-pink-200/50 shadow-lg">
                <div className="w-12 h-12 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-playfair text-2xl font-bold text-gray-800 mb-3">
                  Controle Total
                </h3>
                <p className="text-gray-600 mb-4">
                  Tenha acesso exclusivo para gerenciar sua lista como quiser
                </p>
                <ul className="text-left text-gray-600 space-y-2">
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Adicione ou remova presentes
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Configure links de compra
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-pink-500 rounded-full"></div>
                    Personalize QR Code Pix
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={handleLogin}
                size="lg"
                className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white hover:scale-105 transition-all duration-300 text-lg px-8 py-6 shadow-lg"
              >
                <Heart className="w-5 h-5 mr-2" />
                Acessar Dashboard
              </Button>
              <Button
                onClick={handleRegister}
                variant="outline"
                size="lg"
                className="border-2 border-pink-500 text-pink-600 hover:bg-pink-50 hover:scale-105 transition-all duration-300 text-lg px-8 py-6 shadow-lg"
              >
                Criar Conta
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-pink-600 to-rose-600 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-pink-200" />
            <span className="font-playfair text-2xl font-bold">Say I Do Gifts</span>
          </div>
          <p className="text-pink-100 mb-4">
            Transformando sonhos em realidade, um presente de cada vez
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-pink-200">
            <span>© 2024 Say I Do Gifts</span>
            <span>•</span>
            <span>Feito com 💝 para casais</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
