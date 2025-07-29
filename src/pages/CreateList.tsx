import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Heart, ArrowLeft, Sparkles, Calendar, CreditCard, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const CreateList = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    coupleName: "",
    weddingDate: "",
    description: "",
    pixKey: "",
    pixKeyType: "email"
  });

  const handleInputChange = (field: string, value: string) => {
    console.log(`Campo ${field} alterado para:`, value); // Debug log
    setFormData(prev => {
      const newData = {
        ...prev,
        [field]: value
      };
      console.log('Novos dados do formulário:', newData); // Debug log
      return newData;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('Dados do formulário antes da validação:', formData); // Debug log
    
    if (!formData.coupleName || !formData.weddingDate || !formData.pixKey) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    // Salvar dados no localStorage
    console.log('Salvando no localStorage:', formData); // Debug log
    localStorage.setItem('weddingListData', JSON.stringify(formData));
    
    // Verificar se foi salvo corretamente
    const saved = localStorage.getItem('weddingListData');
    console.log('Dados salvos no localStorage:', saved); // Debug log
    
    // Salvar lista vazia de presentes
    localStorage.setItem('weddingGifts', JSON.stringify([]));
    
    alert("Lista criada com sucesso! 🎉");
    navigate('/minha-lista');
  };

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
              <span className="font-playfair text-xl font-bold">Criar Lista</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-r from-primary/5 via-background to-wedding-rose/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-6 primary-gradient rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-primary-foreground" />
            </div>
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-foreground mb-6">
              Crie Sua Lista de Presentes
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Configure os dados básicos da sua lista e comece a adicionar os presentes dos seus sonhos
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <Card className="wedding-card">
              <CardHeader className="text-center">
                <CardTitle className="font-playfair text-3xl">Informações da Lista</CardTitle>
                <CardDescription>
                  Preencha os dados básicos para criar sua lista de presentes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nome do Casal */}
                  <div className="space-y-2">
                    <Label htmlFor="coupleName" className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      Nome do Casal *
                    </Label>
                    <Input
                      id="coupleName"
                      value={formData.coupleName}
                      onChange={(e) => handleInputChange('coupleName', e.target.value)}
                      placeholder="Ex: João & Maria"
                      required
                      className="text-lg"
                    />
                  </div>

                  {/* Data do Casamento */}
                  <div className="space-y-2">
                    <Label htmlFor="weddingDate" className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Data do Casamento *
                    </Label>
                    <Input
                      id="weddingDate"
                      type="date"
                      value={formData.weddingDate}
                      onChange={(e) => handleInputChange('weddingDate', e.target.value)}
                      required
                      className="text-lg"
                    />
                  </div>

                  {/* Descrição */}
                  <div className="space-y-2">
                    <Label htmlFor="description">
                      Descrição da Lista
                    </Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Conte um pouco sobre vocês e o que significa essa lista..."
                      className="text-base min-h-[100px]"
                    />
                  </div>

                  {/* Configurações do Pix */}
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-primary" />
                      <h3 className="font-playfair text-xl font-semibold">Configurações do Pix</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Configure suas informações do Pix para receber contribuições dos convidados
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="pixKeyType">Tipo de Chave *</Label>
                        <Select 
                          value={formData.pixKeyType} 
                          onValueChange={(value) => handleInputChange('pixKeyType', value)}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="cpf">CPF</SelectItem>
                            <SelectItem value="phone">Telefone</SelectItem>
                            <SelectItem value="random">Chave Aleatória</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="md:col-span-2">
                        <Label htmlFor="pixKey">Chave Pix *</Label>
                        <Input
                          id="pixKey"
                          value={formData.pixKey}
                          onChange={(e) => handleInputChange('pixKey', e.target.value)}
                          placeholder={
                            formData.pixKeyType === 'email' ? 'seu@email.com' :
                            formData.pixKeyType === 'cpf' ? '000.000.000-00' :
                            formData.pixKeyType === 'phone' ? '(11) 99999-9999' :
                            'Chave aleatória'
                          }
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Botão Submit */}
                  <Button 
                    type="submit" 
                    size="lg"
                    className="w-full primary-gradient hover:scale-105 text-lg font-semibold py-6"
                  >
                    <Sparkles className="w-5 h-5 mr-2" />
                    Criar Minha Lista
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Dicas */}
            <Card className="wedding-card mt-8">
              <CardHeader>
                <CardTitle className="font-playfair text-xl">💡 Dicas para sua lista</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Variedade de preços:</strong> Inclua presentes em diferentes faixas de preço para acomodar todos os orçamentos
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Links de compra:</strong> Adicione links diretos para facilitar a compra dos convidados
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Fotos dos presentes:</strong> Imagens ajudam os convidados a visualizar melhor o que vocês desejam
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                  <p className="text-sm text-muted-foreground">
                    <strong>Pix como opção:</strong> Muitos convidados preferem contribuir com valores em dinheiro
                  </p>
                </div>
              </CardContent>
            </Card>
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

export default CreateList; 