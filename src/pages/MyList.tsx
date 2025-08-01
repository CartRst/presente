import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Heart, ArrowLeft, Plus, ShoppingCart, CreditCard, QrCode, Settings, Share2, ExternalLink, Users, MessageSquare } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import PixQRCode from "@/components/PixQRCode";
import { coupleService, giftService, reservationService, localDataService } from "@/services/weddingService";
import { User, Gift, GiftReservation } from "@/lib/supabase";



const MyList = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAddGift, setShowAddGift] = useState(false);
  const [newGift, setNewGift] = useState({
    name: "",
    description: "",
    price: "",
    category: "Cozinha",
    purchaseLink: "",
    store: "",
    image: ""
  });

  // Dados da lista com persistência
  const [listData, setListData] = useState<User | null>(null);

  const [gifts, setGifts] = useState<Gift[]>([]);
  const [reservations, setReservations] = useState<GiftReservation[]>([]);
  const [loading, setLoading] = useState(true);

  // Carregar dados do banco quando o componente montar
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Verificar se já existe um usuário salvo
        const savedUserId = localDataService.getUserId();
        
        if (savedUserId) {
          // Carregar dados existentes
          const couple = await coupleService.getCoupleById(savedUserId);
          setListData(couple);
          
          // Carregar presentes
          const coupleGifts = await giftService.getGiftsByUserId(savedUserId);
          setGifts(coupleGifts);
          
          // Carregar reservas
          const coupleReservations = await reservationService.getReservationsByUserId(savedUserId);
          setReservations(coupleReservations);
                 } else {
           // Usar casal existente de exemplo
           const existingCouple = await coupleService.getCoupleById('d231aa20-8a98-4ffc-b3f6-59ed9dac1395');
           
           // Salvar ID do casal
           localDataService.saveUserId(existingCouple.id);
           setListData(existingCouple);
           
           // Carregar presentes existentes
           const coupleGifts = await giftService.getGiftsByUserId(existingCouple.id);
           setGifts(coupleGifts);
           
           // Carregar reservas existentes
           const coupleReservations = await reservationService.getReservationsByUserId(existingCouple.id);
           setReservations(coupleReservations);
         }
        
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        alert('Erro ao carregar dados. Tente novamente.');
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, []);

  const categories = [
    "Cozinha", "Quarto", "Sala", "Banheiro", "Decoração", 
    "Eletrônicos", "Roupas", "Acessórios", "Outros"
  ];

  const stores = [
    "Amazon", "Magazine Luiza", "Mercado Livre", "Americanas", "Casas Bahia", 
    "Extra", "Ponto", "Carrefour", "Walmart", "Outro"
  ];

  const handleAddGift = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Tentando adicionar presente:', { newGift, listData });
    
    if (newGift.name && newGift.price && listData?.id) {
      try {
        const giftData = {
          user_id: listData.id,
          name: newGift.name,
          description: newGift.description,
          price: parseFloat(newGift.price),
          image_url: newGift.image || "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
          category: newGift.category,
          reserved: false,
          purchase_link: newGift.purchaseLink || undefined,
          store: newGift.store || undefined
        };
        
        console.log('Dados do presente a serem enviados:', giftData);
        
        const newGiftData = await giftService.createGift(giftData);
        console.log('Presente criado com sucesso:', newGiftData);
        
        setGifts(prev => [...prev, newGiftData]);
        setNewGift({ name: "", description: "", price: "", category: "Cozinha", purchaseLink: "", store: "", image: "" });
        setShowAddGift(false);
        alert("Presente adicionado com sucesso! 🎁");
      } catch (error) {
        console.error('Erro ao adicionar presente:', error);
        alert(`Erro ao adicionar presente: ${error.message}`);
      }
    } else {
      console.log('Dados inválidos:', { newGift, listData });
      alert("Por favor, preencha todos os campos obrigatórios.");
    }
  };

  const handleReserveGift = async (giftId: string) => {
    try {
      const gift = gifts.find(g => g.id === giftId);
      if (gift && listData.id) {
        await giftService.updateGift(giftId, { reserved: !gift.reserved });
        setGifts(prev => prev.map(g => 
          g.id === giftId ? { ...g, reserved: !g.reserved } : g
        ));
      }
    } catch (error) {
      console.error('Erro ao reservar presente:', error);
      alert("Erro ao reservar presente. Tente novamente.");
    }
  };

  const handleShareList = () => {
    // Gerar link público para convidados
    const publicUrl = `${window.location.origin}/lista/${listData?.couple_name?.toLowerCase().replace(/\s+/g, '-')}`;
    navigator.clipboard.writeText(publicUrl);
    alert("Link público da lista copiado para a área de transferência! 📋\n\nCompartilhe este link com seus convidados para que eles possam ver e reservar presentes.");
  };

  const handleOpenPurchaseLink = (link: string) => {
    window.open(link, '_blank');
  };

  const handleConfigureList = () => {
    navigate('/configurar-lista', { 
      state: { 
        listData,
        gifts 
      } 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-wedding-cream to-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Carregando sua lista de presentes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-wedding-cream to-background">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
                         <div className="flex items-center gap-2">
               <Heart className="w-6 h-6 text-primary" />
               <span className="font-playfair text-xl font-bold">{listData?.couple_name}</span>
             </div>
             <div className="flex items-center gap-2">
               <Button 
                 variant="ghost" 
                 size="sm"
                 onClick={handleShareList}
                 className="flex items-center gap-2"
               >
                 <Share2 className="w-4 h-4" />
                 Compartilhar
               </Button>
               <Button 
                 variant="ghost" 
                 size="sm"
                 onClick={() => navigate(`/lista/${listData?.couple_name?.toLowerCase().replace(/\s+/g, '-')}`)}
                 className="flex items-center gap-2"
               >
                 <Users className="w-4 h-4" />
                 Ver como Convidado
               </Button>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={handleConfigureList}
                className="flex items-center gap-2"
              >
                <Settings className="w-4 h-4" />
                Configurar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-background to-wedding-rose/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              Nossa Lista de Presentes
            </h1>
                         <p className="text-xl text-muted-foreground mb-8">
               {listData?.description}
             </p>
             <div className="flex flex-wrap justify-center gap-4 mb-8">
               <Badge variant="secondary" className="text-lg px-4 py-2">
                 <Heart className="w-4 h-4 mr-2" />
                 {gifts.length} Presentes
               </Badge>
               <Badge variant="outline" className="text-lg px-4 py-2">
                 <QrCode className="w-4 h-4 mr-2" />
                 Pix Disponível
               </Badge>
               <Badge variant="outline" className="text-lg px-4 py-2">
                 {listData?.wedding_date ? new Date(listData.wedding_date).toLocaleDateString('pt-BR') : ''}
               </Badge>
             </div>
             <div className="flex flex-col sm:flex-row gap-4 justify-center">
               <PixQRCode 
                 pixKey={listData?.pix_key || ''}
                 pixKeyType={listData?.pix_key_type || 'email'}
                 coupleName={listData?.couple_name || ''}
               />
              <Button 
                size="lg" 
                variant="outline"
                className="px-8 py-6 text-lg font-semibold border-2 hover:bg-primary/5 romantic-transition"
                onClick={() => setShowAddGift(true)}
              >
                <Plus className="w-5 h-5 mr-2" />
                Adicionar Presente
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Add Gift Modal */}
      {showAddGift && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md wedding-card">
            <CardHeader>
              <CardTitle className="font-playfair text-2xl">Adicionar Presente</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddGift} className="space-y-4">
                <div>
                  <Label htmlFor="giftName">Nome do Presente</Label>
                  <Input
                    id="giftName"
                    value={newGift.name}
                    onChange={(e) => setNewGift(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Ex: Jogo de Panelas"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="giftDescription">Descrição</Label>
                  <Textarea
                    id="giftDescription"
                    value={newGift.description}
                    onChange={(e) => setNewGift(prev => ({ ...prev, description: e.target.value }))}
                    placeholder="Descreva o presente..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="giftPrice">Preço (R$)</Label>
                    <Input
                      id="giftPrice"
                      type="number"
                      step="0.01"
                      value={newGift.price}
                      onChange={(e) => setNewGift(prev => ({ ...prev, price: e.target.value }))}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="giftCategory">Categoria</Label>
                    <select
                      id="giftCategory"
                      value={newGift.category}
                      onChange={(e) => setNewGift(prev => ({ ...prev, category: e.target.value }))}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    >
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="giftStore">Loja (Opcional)</Label>
                    <select
                      id="giftStore"
                      value={newGift.store}
                      onChange={(e) => setNewGift(prev => ({ ...prev, store: e.target.value }))}
                      className="w-full px-3 py-2 border border-input rounded-md bg-background"
                    >
                      <option value="">Selecione uma loja</option>
                      {stores.map(store => (
                        <option key={store} value={store}>{store}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="giftLink">Link de Compra (Opcional)</Label>
                    <Input
                      id="giftLink"
                      type="url"
                      value={newGift.purchaseLink}
                      onChange={(e) => setNewGift(prev => ({ ...prev, purchaseLink: e.target.value }))}
                      placeholder="https://www.loja.com.br/produto"
                    />
                  </div>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1">
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar
                  </Button>
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowAddGift(false)}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Gifts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          {gifts.length === 0 ? (
            <div className="text-center py-16">
              <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-playfair text-2xl font-bold mb-2">Nenhum presente ainda</h3>
              <p className="text-muted-foreground mb-6">
                Adicione seus primeiros presentes à lista
              </p>
              <Button 
                onClick={() => setShowAddGift(true)}
                className="primary-gradient hover:scale-105"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Primeiro Presente
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {gifts.map((gift) => (
                <Card key={gift.id} className="wedding-card hover:scale-105 romantic-transition overflow-hidden">
                  <div className="aspect-video bg-muted relative">
                    <img 
                      src={gift.image_url || "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop"} 
                      alt={gift.name}
                      className="w-full h-full object-cover"
                    />
                    {gift.reserved && (
                      <div className="absolute top-4 right-4">
                        <Badge className="bg-green-500 text-white">
                          Reservado
                        </Badge>
                      </div>
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="font-playfair text-xl mb-2">{gift.name}</CardTitle>
                        <CardDescription className="text-base mb-3">
                          {gift.description}
                        </CardDescription>
                      </div>
                      <Badge variant="outline" className="text-sm">
                        {gift.category}
                      </Badge>
                    </div>
                    
                    {/* Informações de compra */}
                    {gift.purchase_link && (
                      <div className="mb-3 p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <Badge variant="secondary" className="text-xs">
                            {gift.store}
                          </Badge>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleOpenPurchaseLink(gift.purchase_link!)}
                            className="h-6 px-2 text-xs"
                          >
                            <ExternalLink className="w-3 h-3 mr-1" />
                            Ver na loja
                          </Button>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Clique em "Ver na loja" para ir direto ao produto
                        </p>
                      </div>
                    )}
                    
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary">
                        R$ {gift.price.toFixed(2).replace('.', ',')}
                      </span>
                      <Button 
                        size="sm" 
                        onClick={() => handleReserveGift(gift.id)}
                        className={gift.reserved ? "bg-green-500 hover:bg-green-600" : "primary-gradient hover:scale-105"}
                      >
                        <ShoppingCart className="w-4 h-4 mr-2" />
                        {gift.reserved ? "Reservado" : "Reservar"}
                      </Button>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Reservas dos Convidados */}
      {reservations.length > 0 && (
        <section className="py-16 bg-muted/20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="font-playfair text-3xl font-bold mb-4">Reservas dos Convidados</h2>
              <p className="text-muted-foreground">
                Veja quem já reservou presentes da sua lista
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reservations.map((reservation: any, index: number) => (
                <Card key={index} className="wedding-card">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <CardTitle className="font-playfair text-lg">
                        {reservation.giftName}
                      </CardTitle>
                      <Badge variant="secondary" className="text-sm">
                        R$ {reservation.amount.toFixed(2).replace('.', ',')}
                      </Badge>
                    </div>
                    <CardDescription className="text-sm">
                      Reservado em {new Date(reservation.reservationDate).toLocaleDateString('pt-BR')}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-primary/5 rounded-lg">
                      <div className="flex items-center gap-2 mb-1">
                        <Users className="w-4 h-4 text-primary" />
                        <span className="font-semibold text-sm">Convidado:</span>
                      </div>
                                             <p className="text-sm font-medium">{reservation.guestName}</p>
                    </div>
                    
                    {reservation.guestMessage && (
                      <div className="p-3 bg-muted/30 rounded-lg">
                        <div className="flex items-center gap-2 mb-1">
                          <MessageSquare className="w-4 h-4 text-primary" />
                          <span className="font-semibold text-sm">Mensagem:</span>
                        </div>
                        <p className="text-sm italic">"{reservation.guestMessage}"</p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="bg-muted/30 py-12 border-t border-border/50">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-6 h-6 text-primary" />
            <span className="font-playfair text-2xl font-bold">Say I Do Gifts</span>
          </div>
          <p className="text-muted-foreground">
            Feito com 💝 para casais que sonham com o dia perfeito
          </p>
        </div>
      </footer>
    </div>
  );
};

export default MyList; 