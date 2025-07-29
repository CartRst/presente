import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Gift, ArrowLeft, ShoppingCart, CreditCard, QrCode } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const Example = () => {
  const navigate = useNavigate();
  const [reservedGifts, setReservedGifts] = useState<number[]>([2]);

  const exampleGifts = [
    {
      id: 1,
      name: "Jogo de Panelas Tramontina",
      description: "Conjunto completo com 5 peças em aço inox",
      price: 299.90,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
      category: "Cozinha",
      pixCode: "exemplo@email.com"
    },
    {
      id: 2,
      name: "Mixer Philips Walita",
      description: "Mixer 2 em 1 com processador e batedor",
      price: 189.90,
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop",
      category: "Cozinha",
      pixCode: "exemplo@email.com"
    },
    {
      id: 3,
      name: "Jogo de Cama 300 Fios",
      description: "Conjunto queen com fronha e lençol",
      price: 159.90,
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400&h=300&fit=crop",
      category: "Quarto",
      pixCode: "exemplo@email.com"
    },
    {
      id: 4,
      name: "Air Fryer Mondial",
      description: "Fritadeira elétrica 4L digital",
      price: 399.90,
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop",
      category: "Cozinha",
      pixCode: "exemplo@email.com"
    }
  ];

  const handleReserveGift = (giftId: number) => {
    if (reservedGifts.includes(giftId)) {
      setReservedGifts(prev => prev.filter(id => id !== giftId));
      alert("Presente removido da reserva!");
    } else {
      setReservedGifts(prev => [...prev, giftId]);
      alert("Presente reservado com sucesso! 🎁");
    }
  };

  const handlePixContribution = () => {
    alert("QR Code do Pix seria exibido aqui! 💳");
  };

  const isReserved = (giftId: number) => reservedGifts.includes(giftId);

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
              <span className="font-playfair text-xl font-bold">Exemplo de Lista</span>
            </div>
            <div className="w-20"></div>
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
              Exemplo de lista de presentes para casamento
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              <Badge variant="secondary" className="text-lg px-4 py-2">
                <Gift className="w-4 h-4 mr-2" />
                {exampleGifts.length} Presentes
              </Badge>
              <Badge variant="outline" className="text-lg px-4 py-2">
                <QrCode className="w-4 h-4 mr-2" />
                Pix Disponível
              </Badge>
            </div>
            <Button 
              size="lg" 
              className="px-8 py-6 text-lg font-semibold primary-gradient hover:scale-105 romantic-transition glow-effect"
              onClick={handlePixContribution}
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Contribuir via Pix
            </Button>
          </div>
        </div>
      </section>

      {/* Gifts Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {exampleGifts.map((gift) => (
              <Card key={gift.id} className="wedding-card hover:scale-105 romantic-transition overflow-hidden">
                <div className="aspect-video bg-muted relative">
                  <img 
                    src={gift.image} 
                    alt={gift.name}
                    className="w-full h-full object-cover"
                  />
                  {isReserved(gift.id) && (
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
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary">
                      R$ {gift.price.toFixed(2).replace('.', ',')}
                    </span>
                    <Button 
                      size="sm" 
                      onClick={() => handleReserveGift(gift.id)}
                      className={isReserved(gift.id) ? "bg-green-500 hover:bg-green-600" : "primary-gradient hover:scale-105"}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      {isReserved(gift.id) ? "Reservado" : "Reservar"}
                    </Button>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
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

export default Example; 