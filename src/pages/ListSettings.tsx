import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Heart, ArrowLeft, Plus, Edit, Trash2, ExternalLink, Settings, Save, X, ShoppingCart } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import ImageUpload from "@/components/ImageUpload";

interface Gift {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  reserved: boolean;
  purchaseLink?: string;
  store?: string;
}

const ListSettings = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Dados da lista com persistência
  const [listData, setListData] = useState(() => {
    const saved = localStorage.getItem('weddingListData');
    console.log('Dados carregados do localStorage (ListSettings):', saved); // Debug log
    const parsedData = saved ? JSON.parse(saved) : (location.state?.listData || {
      coupleName: "",
      weddingDate: "",
      description: "",
      pixKey: "",
      pixKeyType: "email"
    });
    console.log('Dados finais da lista (ListSettings):', parsedData); // Debug log
    return parsedData;
  });

  const [gifts, setGifts] = useState<Gift[]>(() => {
    const saved = localStorage.getItem('weddingGifts');
    return saved ? JSON.parse(saved) : (location.state?.gifts || []);
  });

  const [editingGift, setEditingGift] = useState<Gift | null>(null);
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

  // Salvar dados no localStorage sempre que mudarem
  useEffect(() => {
    console.log('Salvando listData no localStorage (ListSettings):', listData); // Debug log
    localStorage.setItem('weddingListData', JSON.stringify(listData));
  }, [listData]);

  useEffect(() => {
    localStorage.setItem('weddingGifts', JSON.stringify(gifts));
  }, [gifts]);

  const categories = [
    "Cozinha", "Quarto", "Sala", "Banheiro", "Decoração", 
    "Eletrônicos", "Roupas", "Acessórios", "Outros"
  ];

  const stores = [
    "Amazon", "Magazine Luiza", "Mercado Livre", "Americanas", "Casas Bahia", 
    "Extra", "Ponto", "Carrefour", "Walmart", "Outro"
  ];

  const handleAddGift = (e: React.FormEvent) => {
    e.preventDefault();
    if (newGift.name && newGift.price) {
      const gift: Gift = {
        id: Date.now(),
        name: newGift.name,
        description: newGift.description,
        price: parseFloat(newGift.price),
        image: newGift.image || "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
        category: newGift.category,
        reserved: false,
        purchaseLink: newGift.purchaseLink || undefined,
        store: newGift.store || undefined
      };
      setGifts(prev => [...prev, gift]);
      setNewGift({ name: "", description: "", price: "", category: "Cozinha", purchaseLink: "", store: "", image: "" });
      setShowAddGift(false);
      alert("Presente adicionado com sucesso! 🎁");
    }
  };

  const handleEditGift = (gift: Gift) => {
    setEditingGift(gift);
    setNewGift({
      name: gift.name,
      description: gift.description,
      price: gift.price.toString(),
      category: gift.category,
      purchaseLink: gift.purchaseLink || "",
      store: gift.store || "",
      image: gift.image
    });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingGift && newGift.name && newGift.price) {
      setGifts(prev => prev.map(gift => 
        gift.id === editingGift.id 
          ? {
              ...gift,
              name: newGift.name,
              description: newGift.description,
              price: parseFloat(newGift.price),
              category: newGift.category,
              purchaseLink: newGift.purchaseLink || undefined,
              store: newGift.store || undefined,
              image: newGift.image || gift.image
            }
          : gift
      ));
      setEditingGift(null);
      setNewGift({ name: "", description: "", price: "", category: "Cozinha", purchaseLink: "", store: "", image: "" });
      alert("Presente atualizado com sucesso! ✨");
    }
  };

  const handleDeleteGift = (giftId: number) => {
    setGifts(prev => prev.filter(gift => gift.id !== giftId));
    alert("Presente removido da lista! 🗑️");
  };

  const handleUpdateListData = (field: string, value: string) => {
    console.log(`Atualizando ${field}:`, value); // Debug log
    setListData(prev => {
      const newData = {
        ...prev,
        [field]: value
      };
      console.log('Novos dados da lista:', newData); // Debug log
      return newData;
    });
  };

  const handleSaveListSettings = () => {
    alert("Configurações da lista salvas com sucesso! 💾");
    navigate('/minha-lista');
  };

  const openPurchaseLink = (link: string) => {
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-wedding-cream to-background">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/minha-lista')}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </Button>
            <div className="flex items-center gap-2">
              <Settings className="w-6 h-6 text-primary" />
              <span className="font-playfair text-xl font-bold">Configurar Lista</span>
            </div>
            <Button 
              onClick={handleSaveListSettings}
              className="primary-gradient hover:scale-105"
            >
              <Save className="w-4 h-4 mr-2" />
              Salvar
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Configurações da Lista */}
          <div className="space-y-6">
            <Card className="wedding-card">
              <CardHeader>
                <CardTitle className="font-playfair text-2xl">Informações da Lista</CardTitle>
                <CardDescription>
                  Configure os dados básicos da sua lista de presentes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="coupleName">Nome do Casal</Label>
                  <Input
                    id="coupleName"
                    value={listData.coupleName}
                    onChange={(e) => handleUpdateListData('coupleName', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="weddingDate">Data do Casamento</Label>
                  <Input
                    id="weddingDate"
                    type="date"
                    value={listData.weddingDate}
                    onChange={(e) => handleUpdateListData('weddingDate', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Descrição da Lista</Label>
                  <Textarea
                    id="description"
                    value={listData.description}
                    onChange={(e) => handleUpdateListData('description', e.target.value)}
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label>Tipo de Chave Pix</Label>
                    <Select 
                      value={listData.pixKeyType} 
                      onValueChange={(value) => handleUpdateListData('pixKeyType', value)}
                    >
                      <SelectTrigger className="mt-1">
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
                    <Label htmlFor="pixKey">Chave Pix</Label>
                    <Input
                      id="pixKey"
                      value={listData.pixKey}
                      onChange={(e) => handleUpdateListData('pixKey', e.target.value)}
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Adicionar Novo Presente */}
            <Card className="wedding-card">
              <CardHeader>
                <CardTitle className="font-playfair text-2xl">Adicionar Presente</CardTitle>
                <CardDescription>
                  Adicione novos presentes à sua lista
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  onClick={() => setShowAddGift(true)}
                  className="w-full primary-gradient hover:scale-105"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Novo Presente
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Lista de Presentes */}
          <div className="space-y-6">
            <Card className="wedding-card">
              <CardHeader>
                <CardTitle className="font-playfair text-2xl">Gerenciar Presentes</CardTitle>
                <CardDescription>
                  Edite, exclua ou adicione links de compra aos seus presentes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {gifts.map((gift) => (
                    <div key={gift.id} className="border border-border/50 rounded-lg p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="font-playfair text-lg font-semibold">{gift.name}</h3>
                          <p className="text-muted-foreground text-sm">{gift.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Badge variant="outline">{gift.category}</Badge>
                            <span className="font-bold text-primary">
                              R$ {gift.price.toFixed(2).replace('.', ',')}
                            </span>
                            {gift.reserved && (
                              <Badge className="bg-green-500 text-white">Reservado</Badge>
                            )}
                          </div>
                          {gift.purchaseLink && (
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="secondary" className="text-xs">
                                {gift.store}
                              </Badge>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => openPurchaseLink(gift.purchaseLink!)}
                                className="h-6 px-2 text-xs"
                              >
                                <ExternalLink className="w-3 h-3 mr-1" />
                                Ver na loja
                              </Button>
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleEditGift(gift)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <AlertDialog>
                            <AlertDialogTrigger asChild>
                              <Button size="sm" variant="ghost" className="text-destructive hover:text-destructive">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                              <AlertDialogHeader>
                                <AlertDialogTitle>Excluir presente</AlertDialogTitle>
                                <AlertDialogDescription>
                                  Tem certeza que deseja excluir "{gift.name}" da lista? Esta ação não pode ser desfeita.
                                </AlertDialogDescription>
                              </AlertDialogHeader>
                              <AlertDialogFooter>
                                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                                <AlertDialogAction 
                                  onClick={() => handleDeleteGift(gift.id)}
                                  className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                >
                                  Excluir
                                </AlertDialogAction>
                              </AlertDialogFooter>
                            </AlertDialogContent>
                          </AlertDialog>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {gifts.length === 0 && (
                    <div className="text-center py-8">
                      <ShoppingCart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Nenhum presente na lista ainda</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Modal Adicionar Presente */}
      <Dialog open={showAddGift} onOpenChange={setShowAddGift}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-playfair text-2xl">Adicionar Presente</DialogTitle>
            <DialogDescription>
              Adicione um novo presente à sua lista com link de compra e imagem
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddGift} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="giftName">Nome do Presente *</Label>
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
                    <Label htmlFor="giftPrice">Preço (R$) *</Label>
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
                    <Select 
                      value={newGift.category} 
                      onValueChange={(value) => setNewGift(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="giftStore">Loja (Opcional)</Label>
                  <Select 
                    value={newGift.store} 
                    onValueChange={(value) => setNewGift(prev => ({ ...prev, store: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma loja" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map(store => (
                        <SelectItem key={store} value={store}>{store}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
              
              <div className="space-y-4">
                <ImageUpload
                  currentImage={newGift.image}
                  onImageChange={(imageUrl) => setNewGift(prev => ({ ...prev, image: imageUrl }))}
                  title="Foto do Presente"
                  description="Adicione uma imagem do presente"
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
        </DialogContent>
      </Dialog>

      {/* Modal Editar Presente */}
      <Dialog open={!!editingGift} onOpenChange={() => setEditingGift(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-playfair text-2xl">Editar Presente</DialogTitle>
            <DialogDescription>
              Edite as informações do presente
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveEdit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="editGiftName">Nome do Presente *</Label>
                  <Input
                    id="editGiftName"
                    value={newGift.name}
                    onChange={(e) => setNewGift(prev => ({ ...prev, name: e.target.value }))}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="editGiftDescription">Descrição</Label>
                  <Textarea
                    id="editGiftDescription"
                    value={newGift.description}
                    onChange={(e) => setNewGift(prev => ({ ...prev, description: e.target.value }))}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="editGiftPrice">Preço (R$) *</Label>
                    <Input
                      id="editGiftPrice"
                      type="number"
                      step="0.01"
                      value={newGift.price}
                      onChange={(e) => setNewGift(prev => ({ ...prev, price: e.target.value }))}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="editGiftCategory">Categoria</Label>
                    <Select 
                      value={newGift.category} 
                      onValueChange={(value) => setNewGift(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map(category => (
                          <SelectItem key={category} value={category}>{category}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div>
                  <Label htmlFor="editGiftStore">Loja (Opcional)</Label>
                  <Select 
                    value={newGift.store} 
                    onValueChange={(value) => setNewGift(prev => ({ ...prev, store: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma loja" />
                    </SelectTrigger>
                    <SelectContent>
                      {stores.map(store => (
                        <SelectItem key={store} value={store}>{store}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="editGiftLink">Link de Compra (Opcional)</Label>
                  <Input
                    id="editGiftLink"
                    type="url"
                    value={newGift.purchaseLink}
                    onChange={(e) => setNewGift(prev => ({ ...prev, purchaseLink: e.target.value }))}
                    placeholder="https://www.loja.com.br/produto"
                  />
                </div>
              </div>
              
              <div className="space-y-4">
                <ImageUpload
                  currentImage={newGift.image}
                  onImageChange={(imageUrl) => setNewGift(prev => ({ ...prev, image: imageUrl }))}
                  title="Foto do Presente"
                  description="Modifique a imagem do presente"
                />
              </div>
            </div>
            
            <div className="flex gap-2 pt-4">
              <Button type="submit" className="flex-1">
                <Save className="w-4 h-4 mr-2" />
                Salvar
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                onClick={() => setEditingGift(null)}
                className="flex-1"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ListSettings; 