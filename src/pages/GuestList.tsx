import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Heart, ArrowLeft, ShoppingCart, CreditCard, QrCode, ExternalLink, Gift, Users, User, MessageSquare } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import PixQRCode from "@/components/PixQRCode";
import { publicService } from "@/services/weddingService";
import { User as WeddingCouple, Gift as SupabaseGift } from "@/lib/supabase";

interface Gift {
  id: string;
  name: string;
  description?: string;
  price: number;
  image_url?: string;
  category: string;
  reserved: boolean;
  purchase_link?: string;
  store?: string;
}

interface ListData {
  couple_name: string;
  wedding_date: string;
  description?: string;
  pix_key: string;
  pix_key_type: string;
}

interface GuestInfo {
  name: string;
  message?: string;
}

const GuestList = () => {
  const navigate = useNavigate();
  const { listId } = useParams(); // Para futuras implementações com IDs únicos
  const [listData, setListData] = useState<ListData | null>(null);
  const [gifts, setGifts] = useState<Gift[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPixModal, setShowPixModal] = useState(false);
  const [showGuestForm, setShowGuestForm] = useState(false);
  const [selectedGift, setSelectedGift] = useState<Gift | null>(null);
  const [guestInfo, setGuestInfo] = useState<GuestInfo>({
    name: '',
    message: ''
  });

  // Carregar dados da lista do banco de dados
  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Determinar o nome do casal baseado no listId
        let coupleName = 'Teste & Exemplo'; // padrão
        
        if (listId === 'exemplo') {
          coupleName = 'Teste & Exemplo';
        } else if (listId) {
          // Converter o listId de volta para o nome do casal
          coupleName = listId.replace(/-/g, ' ');
        }
        
        // Carregar dados reais do banco
        const { couple, gifts } = await publicService.getPublicList(coupleName);
        
        setListData(couple);
        setGifts(gifts);
        
      } catch (error) {
        console.error('Erro ao carregar dados:', error);
        // Fallback para dados de exemplo se der erro
        const exampleListData: ListData = {
          couple_name: "Maria & João",
          wedding_date: "2024-12-15",
          description: "Nossa lista de presentes para celebrar nossa união. Cada presente é um pedaço do nosso sonho!",
          pix_key: "maria.joao@email.com",
          pix_key_type: "email"
        };
        
        const exampleGifts: Gift[] = [
          {
            id: "1",
            name: "Jogo de Panelas Tramontina",
            description: "Jogo completo de panelas antiaderente, 5 peças",
            price: 299.90,
            image_url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
            category: "Cozinha",
            reserved: false,
            purchase_link: "https://www.magazineluiza.com.br/jogo-panelas-tramontina/",
            store: "Magazine Luiza"
          },
          {
            id: "2",
            name: "Roupão de Banho",
            description: "Roupão de algodão macio, tamanho único",
            price: 89.90,
            image_url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
            category: "Quarto",
            reserved: false,
            store: "Americanas"
          },
          {
            id: "3",
            name: "Vaso Decorativo",
            description: "Vaso de cerâmica para plantas, 30cm",
            price: 45.00,
            image_url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
            category: "Decoração",
            reserved: false
          }
        ];
        
        setListData(exampleListData);
        setGifts(exampleGifts);
      } finally {
        setLoading(false);
      }
    };
    
    loadData();
  }, [listId]);
        // Carregar dados reais do localStorage
        const savedListData = localStorage.getItem('weddingListData');
        const savedGifts = localStorage.getItem('weddingGifts');
        
        if (savedListData) {
          setListData(JSON.parse(savedListData));
        }
        
        if (savedGifts) {
          const parsedGifts = JSON.parse(savedGifts);
          setGifts(parsedGifts);
        }
      }
      
      setLoading(false);
    }, 1000);
  }, [listId]);

  const handleReserveGift = (gift: Gift) => {
    setSelectedGift(gift);
    setShowGuestForm(true);
  };

  const handleGuestFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!guestInfo.name.trim()) {
      alert('Por favor, preencha seu nome.');
      return;
    }

    // Fechar formulário e abrir modal do Pix
    setShowGuestForm(false);
    setShowPixModal(true);
  };

  const handleConfirmReservation = () => {
    if (selectedGift && guestInfo.name) {
      // Em produção, aqui seria feita uma chamada para o banco
      // Para demonstração, vamos salvar no localStorage
      const reservation = {
        giftId: selectedGift.id,
        giftName: selectedGift.name,
        guestName: guestInfo.name,
        guestMessage: guestInfo.message,
        reservationDate: new Date().toISOString(),
        amount: selectedGift.price
      };

      // Salvar reserva no localStorage (em produção seria no banco)
      const existingReservations = JSON.parse(localStorage.getItem('giftReservations') || '[]');
      existingReservations.push(reservation);
      localStorage.setItem('giftReservations', JSON.stringify(existingReservations));

      // Marcar presente como reservado
      const updatedGifts = gifts.map(gift => 
        gift.id === selectedGift.id ? { ...gift, reserved: true } : gift
      );
      setGifts(updatedGifts);
      localStorage.setItem('weddingGifts', JSON.stringify(updatedGifts));

      alert(`Obrigado, ${guestInfo.name}! 🎁\n\nO presente "${selectedGift.name}" foi reservado com sucesso!\n\nVocê pode fazer a doação via Pix ou comprar diretamente na loja.`);
      
      // Limpar formulário e fechar modais
      setShowPixModal(false);
      setSelectedGift(null);
      setGuestInfo({ name: '', message: '' });
    }
  };

  const handleOpenPurchaseLink = (link: string) => {
    window.open(link, '_blank');
  };

  const categories = [
    "Cozinha", "Quarto", "Sala", "Banheiro", "Decoração", 
    "Eletrônicos", "Roupas", "Acessórios", "Outros"
  ];

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Cozinha": return "🍳";
      case "Quarto": return "🛏️";
      case "Sala": return "🛋️";
      case "Banheiro": return "🚿";
      case "Decoração": return "🖼️";
      case "Eletrônicos": return "📱";
      case "Roupas": return "👕";
      case "Acessórios": return "💍";
      default: return "🎁";
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-wedding-cream to-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground">Carregando lista de presentes...</p>
        </div>
      </div>
    );
  }

  if (!listData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-wedding-cream to-background flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
          <h2 className="font-playfair text-2xl font-bold mb-2">Lista não encontrada</h2>
          <p className="text-muted-foreground mb-6">
            Verifique se o link está correto
          </p>
          <Button onClick={() => navigate('/')}>
            Voltar ao início
          </Button>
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
              <span className="font-playfair text-xl font-bold">{listData.coupleName}</span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-sm">
                <Users className="w-3 h-3 mr-1" />
                Convidado
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-background to-wedding-rose/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              Lista de Presentes
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {listData.description}
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Gift className="w-4 h-4 mr-2" />
                {gifts.filter(g => !g.reserved).length} Presentes Disponíveis
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                <QrCode className="w-4 h-4 mr-2" />
                Pix Disponível
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                {new Date(listData.weddingDate).toLocaleDateString('pt-BR')}
              </Badge>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                variant="outline"
                className="px-8 py-6 text-lg font-semibold border-2 hover:bg-primary/5 romantic-transition"
                onClick={() => setShowPixModal(true)}
              >
                <QrCode className="w-5 h-5 mr-2" />
                Fazer Doação via Pix
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Formulário de Cadastro do Convidado */}
      {showGuestForm && selectedGift && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md wedding-card">
            <CardHeader>
              <CardTitle className="font-playfair text-2xl flex items-center gap-2">
                <User className="w-6 h-6" />
                Seus Dados
              </CardTitle>
              <CardDescription>
                Para reservar "{selectedGift.name}", precisamos de algumas informações
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleGuestFormSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Nome Completo *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Seu nome completo"
                    value={guestInfo.name}
                    onChange={(e) => setGuestInfo({...guestInfo, name: e.target.value})}
                    required
                    className="romantic-transition"
                  />
                </div>



                <div className="space-y-2">
                  <Label htmlFor="message" className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Mensagem (opcional)
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Deixe uma mensagem especial para os noivos..."
                    value={guestInfo.message}
                    onChange={(e) => setGuestInfo({...guestInfo, message: e.target.value})}
                    rows={3}
                    className="romantic-transition"
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button type="submit" className="flex-1 primary-gradient">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Continuar
                  </Button>
                  <Button 
                    type="button"
                    variant="outline" 
                    onClick={() => {
                      setShowGuestForm(false);
                      setSelectedGift(null);
                      setGuestInfo({ name: '', message: '' });
                    }}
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

      {/* Pix Modal */}
      {showPixModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md wedding-card">
            <CardHeader>
              <CardTitle className="font-playfair text-2xl">
                {selectedGift ? `Reservar: ${selectedGift.name}` : "Doação via Pix"}
              </CardTitle>
              <CardDescription>
                {selectedGift 
                  ? `Valor sugerido: R$ ${selectedGift.price.toFixed(2).replace('.', ',')}`
                  : "Escaneie o QR Code ou copie a chave Pix"
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedGift && guestInfo.name && (
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <User className="w-4 h-4" />
                    Reservado por: {guestInfo.name}
                  </h4>
                  {guestInfo.message && (
                    <p className="text-sm text-muted-foreground italic">
                      "{guestInfo.message}"
                    </p>
                  )}
                </div>
              )}

              <PixQRCode 
                pixKey={listData.pixKey}
                pixKeyType={listData.pixKeyType}
                coupleName={listData.coupleName}
                amount={selectedGift?.price}
              />
              
              {selectedGift && (
                <div className="p-4 bg-muted/30 rounded-lg">
                  <h4 className="font-semibold mb-2">Opções de Presente:</h4>
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      • <strong>Via Pix:</strong> Faça a doação e o presente será reservado
                    </p>
                    {selectedGift.purchaseLink && (
                      <p className="text-sm text-muted-foreground">
                        • <strong>Comprar direto:</strong> Clique no link da loja
                      </p>
                    )}
                  </div>
                </div>
              )}
              
              <div className="flex gap-2 pt-4">
                {selectedGift && (
                  <Button onClick={handleConfirmReservation} className="flex-1">
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    Confirmar Reserva
                  </Button>
                )}
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setShowPixModal(false);
                    setSelectedGift(null);
                    setGuestInfo({ name: '', message: '' });
                  }}
                  className="flex-1"
                >
                  Fechar
                </Button>
              </div>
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
              <h3 className="font-playfair text-2xl font-bold mb-2">Nenhum presente disponível</h3>
              <p className="text-muted-foreground mb-6">
                Esta lista ainda não possui presentes cadastrados
              </p>
              <Button 
                onClick={() => setShowPixModal(true)}
                className="primary-gradient hover:scale-105"
              >
                <QrCode className="w-4 h-4 mr-2" />
                Fazer Doação via Pix
              </Button>
            </div>
          ) : (
            <>
              {/* Filtros por categoria */}
              <div className="mb-8">
                <h3 className="font-playfair text-2xl font-bold mb-4 text-center">Presentes Disponíveis</h3>
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {categories.map((category) => {
                    const categoryGifts = gifts.filter(gift => gift.category === category && !gift.reserved);
                    if (categoryGifts.length === 0) return null;
                    
                    return (
                      <Badge 
                        key={category} 
                        variant="outline" 
                        className="text-sm px-3 py-1 cursor-pointer hover:bg-primary/10"
                      >
                        {getCategoryIcon(category)} {category} ({categoryGifts.length})
                      </Badge>
                    );
                  })}
                </div>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {gifts.map((gift) => (
                  <Card key={gift.id} className={`wedding-card hover:scale-105 romantic-transition overflow-hidden ${gift.reserved ? 'opacity-60' : ''}`}>
                    <div className="aspect-video bg-muted relative">
                      <img 
                        src={gift.image} 
                        alt={gift.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-4 left-4">
                        <Badge variant="secondary" className="text-sm">
                          {getCategoryIcon(gift.category)} {gift.category}
                        </Badge>
                      </div>
                      {gift.reserved && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="destructive" className="text-lg px-4 py-2">
                            <Heart className="w-4 h-4 mr-2" />
                            Reservado
                          </Badge>
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <div>
                        <CardTitle className="font-playfair text-xl mb-2">{gift.name}</CardTitle>
                        <CardDescription className="text-base mb-3">
                          {gift.description}
                        </CardDescription>
                      </div>
                      
                      {/* Informações de compra */}
                      {gift.purchaseLink && (
                        <div className="mb-3 p-3 bg-muted/30 rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="secondary" className="text-xs">
                              {gift.store}
                            </Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleOpenPurchaseLink(gift.purchaseLink!)}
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
                          onClick={() => handleReserveGift(gift)}
                          disabled={gift.reserved}
                          className={`${gift.reserved ? 'opacity-50 cursor-not-allowed' : 'primary-gradient hover:scale-105'}`}
                        >
                          <ShoppingCart className="w-4 h-4 mr-2" />
                          {gift.reserved ? 'Reservado' : 'Reservar'}
                        </Button>
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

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

export default GuestList; 