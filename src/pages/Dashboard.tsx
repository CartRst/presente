import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Heart, LogOut, Gift, CreditCard, Users, TrendingUp, Settings, Share2, Eye, Trash2, Edit, Calendar, Star, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";

interface Gift {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  reserved: boolean;
  purchasedBy?: string;
  purchaseDate?: string;
  purchaseLink?: string;
  store?: string;
}

interface PixDonation {
  id: number;
  donorName: string;
  amount: number;
  date: string;
  message?: string;
}

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [pixDonations, setPixDonations] = useState<PixDonation[]>([]);
  const [listData, setListData] = useState<any>(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
      return;
    }

    // Carregar dados reais da lista
    const savedListData = localStorage.getItem('weddingListData');
    if (savedListData) {
      setListData(JSON.parse(savedListData));
    }

    // Carregar presentes reais
    const savedGifts = localStorage.getItem('weddingGifts');
    if (savedGifts) {
      setGifts(JSON.parse(savedGifts));
    }

    // Carregar doações Pix reais (se existirem)
    const savedPixDonations = localStorage.getItem('pixDonations');
    if (savedPixDonations) {
      setPixDonations(JSON.parse(savedPixDonations));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  const handleDeleteGift = (giftId: number) => {
    if (confirm("Tem certeza que deseja excluir este presente?")) {
      const updatedGifts = gifts.filter(gift => gift.id !== giftId);
      setGifts(updatedGifts);
      localStorage.setItem('weddingGifts', JSON.stringify(updatedGifts));
      alert("Presente removido com sucesso!");
    }
  };

  const handleShareList = () => {
    const url = window.location.origin + '/minha-lista';
    navigator.clipboard.writeText(url);
    alert("Link da lista copiado para a área de transferência! 📋");
  };

  const handleConfigureList = () => {
    navigate('/configurar-lista');
  };

  // Estatísticas baseadas em dados reais
  const totalGifts = gifts.length;
  const purchasedGifts = gifts.filter(g => g.purchasedBy).length;
  const reservedGifts = gifts.filter(g => g.reserved).length;
  const totalPixAmount = pixDonations.reduce((sum, donation) => sum + donation.amount, 0);
  const totalGiftsValue = gifts.reduce((sum, gift) => sum + gift.price, 0);
  const purchasedGiftsValue = gifts
    .filter(g => g.purchasedBy)
    .reduce((sum, gift) => sum + gift.price, 0);

  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-pink-200/50 sticky top-0 z-50 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center shadow-lg">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-playfair text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-600 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-sm text-muted-foreground flex items-center gap-1">
                  <Star className="w-3 h-3 text-yellow-500" />
                  {listData?.coupleName || user.coupleName || "Seus Noivos"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleShareList}
                className="flex items-center gap-2 hover:bg-pink-50 text-pink-700"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleConfigureList}
                className="flex items-center gap-2 hover:bg-pink-50 text-pink-700"
              >
                <Settings className="w-4 h-4" />
                Configurar
              </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2 hover:bg-red-50 text-red-600"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg mb-4">
            <Sparkles className="w-4 h-4" />
            Bem-vindos ao seu Dashboard
          </div>
          <h2 className="font-playfair text-3xl font-bold text-gray-800 mb-2">
            Gerencie sua Lista de Presentes
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Acompanhe os presentes, doações e mantenha tudo organizado para o seu grande dia
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Total de Presentes</CardTitle>
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center">
                <Gift className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-800 mb-1">{totalGifts}</div>
              <p className="text-xs text-gray-600">
                {purchasedGifts} comprados • {reservedGifts} reservados
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Valor Total</CardTitle>
              <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                <TrendingUp className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-800 mb-1">R$ {totalGiftsValue.toFixed(2).replace('.', ',')}</div>
              <p className="text-xs text-gray-600">
                R$ {purchasedGiftsValue.toFixed(2).replace('.', ',')} já recebidos
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Doações Pix</CardTitle>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                <CreditCard className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-800 mb-1">R$ {totalPixAmount.toFixed(2).replace('.', ',')}</div>
              <p className="text-xs text-gray-600">
                {pixDonations.length} doações recebidas
              </p>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-700">Participantes</CardTitle>
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Users className="h-4 w-4 text-white" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-gray-800 mb-1">
                {new Set([...gifts.map(g => g.purchasedBy).filter(Boolean), ...pixDonations.map(d => d.donorName)]).size}
              </div>
              <p className="text-xs text-gray-600">
                Pessoas que contribuíram
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500 data-[state=active]:text-white">
              Visão Geral
            </TabsTrigger>
            <TabsTrigger value="gifts" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500 data-[state=active]:text-white">
              Presentes
            </TabsTrigger>
            <TabsTrigger value="donations" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-pink-500 data-[state=active]:to-rose-500 data-[state=active]:text-white">
              Doações Pix
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Presentes Recentes */}
              <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg">
                <CardHeader className="border-b border-pink-100">
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <Gift className="w-5 h-5 text-pink-500" />
                    Presentes Recentes
                  </CardTitle>
                  <CardDescription>Últimos presentes comprados</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  {gifts.filter(g => g.purchasedBy).length > 0 ? (
                    <div className="space-y-4">
                      {gifts
                        .filter(g => g.purchasedBy)
                        .slice(0, 3)
                        .map((gift) => (
                          <div key={gift.id} className="flex items-center gap-4 p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl border border-pink-100 hover:shadow-md transition-all duration-300">
                            <img 
                              src={gift.image} 
                              alt={gift.name}
                              className="w-14 h-14 object-cover rounded-lg shadow-sm"
                            />
                            <div className="flex-1">
                              <p className="font-semibold text-gray-800 text-sm">{gift.name}</p>
                              <p className="text-xs text-gray-600 flex items-center gap-1">
                                <Calendar className="w-3 h-3" />
                                Comprado por {gift.purchasedBy} • {gift.purchaseDate}
                              </p>
                            </div>
                            <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-3 py-1 shadow-sm">
                              R$ {gift.price.toFixed(2).replace('.', ',')}
                            </Badge>
                          </div>
                        ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <Gift className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">Nenhum presente comprado ainda</p>
                      <p className="text-sm text-gray-400">Os presentes comprados aparecerão aqui</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Doações Recentes */}
              <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg">
                <CardHeader className="border-b border-pink-100">
                  <CardTitle className="flex items-center gap-2 text-gray-800">
                    <CreditCard className="w-5 h-5 text-blue-500" />
                    Doações Recentes
                  </CardTitle>
                  <CardDescription>Últimas contribuições via Pix</CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  {pixDonations.length > 0 ? (
                    <div className="space-y-4">
                      {pixDonations.slice(0, 3).map((donation) => (
                        <div key={donation.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 hover:shadow-md transition-all duration-300">
                          <div>
                            <p className="font-semibold text-gray-800 text-sm">{donation.donorName}</p>
                            <p className="text-xs text-gray-600 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {donation.date} {donation.message && `• ${donation.message}`}
                            </p>
                          </div>
                          <Badge className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white px-3 py-1 shadow-sm">
                            R$ {donation.amount.toFixed(2).replace('.', ',')}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500">Nenhuma doação recebida ainda</p>
                      <p className="text-sm text-gray-400">As doações via Pix aparecerão aqui</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="gifts" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg">
              <CardHeader className="border-b border-pink-100">
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <Gift className="w-5 h-5 text-pink-500" />
                  Gerenciar Presentes
                </CardTitle>
                <CardDescription>Visualize e gerencie todos os presentes da lista</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {gifts.length > 0 ? (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {gifts.map((gift) => (
                      <Card key={gift.id} className="overflow-hidden bg-white/60 backdrop-blur-sm border-pink-200/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                        <div className="aspect-video bg-muted relative overflow-hidden">
                          <img 
                            src={gift.image} 
                            alt={gift.name}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                          />
                          {gift.purchasedBy && (
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg">Comprado</Badge>
                            </div>
                          )}
                          {gift.reserved && !gift.purchasedBy && (
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg">Reservado</Badge>
                            </div>
                          )}
                        </div>
                        <CardHeader className="pb-3">
                          <CardTitle className="text-lg text-gray-800">{gift.name}</CardTitle>
                          <CardDescription className="text-gray-600">{gift.description}</CardDescription>
                          <div className="flex items-center justify-between">
                            <Badge variant="outline" className="border-pink-200 text-pink-700 bg-pink-50">
                              {gift.category}
                            </Badge>
                            <span className="font-bold text-lg text-gray-800">
                              R$ {gift.price.toFixed(2).replace('.', ',')}
                            </span>
                          </div>
                          {gift.purchasedBy && (
                            <div className="mt-3 p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
                              <p className="text-sm text-gray-700"><strong>Comprado por:</strong> {gift.purchasedBy}</p>
                              <p className="text-sm text-gray-700"><strong>Data:</strong> {gift.purchaseDate}</p>
                              {gift.store && <p className="text-sm text-gray-700"><strong>Loja:</strong> {gift.store}</p>}
                            </div>
                          )}
                        </CardHeader>
                        <CardContent className="pt-0">
                          <div className="flex gap-2">
                            <Button size="sm" variant="outline" className="flex-1 border-pink-200 text-pink-700 hover:bg-pink-50">
                              <Eye className="w-4 h-4 mr-1" />
                              Ver
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1 border-pink-200 text-pink-700 hover:bg-pink-50">
                              <Edit className="w-4 h-4 mr-1" />
                              Editar
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline" 
                              className="border-red-200 text-red-600 hover:bg-red-50"
                              onClick={() => handleDeleteGift(gift.id)}
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Gift className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Nenhum presente na lista</h3>
                    <p className="text-gray-500 mb-4">Adicione presentes à sua lista para começar</p>
                    <Button 
                      onClick={handleConfigureList}
                      className="bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600"
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Configurar Lista
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="donations" className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm border-pink-200/50 shadow-lg">
              <CardHeader className="border-b border-pink-100">
                <CardTitle className="flex items-center gap-2 text-gray-800">
                  <CreditCard className="w-5 h-5 text-blue-500" />
                  Doações via Pix
                </CardTitle>
                <CardDescription>Histórico completo de contribuições</CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                {pixDonations.length > 0 ? (
                  <div className="space-y-4">
                    {pixDonations.map((donation) => (
                      <div key={donation.id} className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 hover:shadow-lg transition-all duration-300">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                            <CreditCard className="w-7 h-7 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800 text-lg">{donation.donorName}</p>
                            <p className="text-sm text-gray-600 flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {new Date(donation.date).toLocaleDateString('pt-BR')}
                            </p>
                            {donation.message && (
                              <p className="text-sm text-gray-600 italic mt-1">
                                "{donation.message}"
                              </p>
                            )}
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            R$ {donation.amount.toFixed(2).replace('.', ',')}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <CreditCard className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Nenhuma doação recebida</h3>
                    <p className="text-gray-500 mb-4">As doações via Pix aparecerão aqui quando forem recebidas</p>
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                      <p className="text-sm text-blue-700">
                        <strong>💡 Dica:</strong> Compartilhe o link da sua lista para receber doações!
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard; 