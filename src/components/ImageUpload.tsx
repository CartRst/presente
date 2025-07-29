import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Camera, Upload, X, Edit, Image as ImageIcon } from "lucide-react";

interface ImageUploadProps {
  currentImage?: string;
  onImageChange: (imageUrl: string) => void;
  title?: string;
  description?: string;
}

const ImageUpload = ({ currentImage, onImageChange, title = "Imagem do Presente", description = "Adicione uma foto do presente" }: ImageUploadProps) => {
  const [selectedImage, setSelectedImage] = useState<string>(currentImage || "");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      handleImageUpload(file);
    }
  };

  const handleImageUpload = (file: File) => {
    setIsUploading(true);
    
    // Validar tipo de arquivo
    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione apenas arquivos de imagem.');
      setIsUploading(false);
      return;
    }

    // Validar tamanho (máximo 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('A imagem deve ter no máximo 5MB.');
      setIsUploading(false);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setSelectedImage(result);
      onImageChange(result);
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setSelectedImage("");
    onImageChange("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCameraCapture = () => {
    // Simular captura de câmera (em produção, você usaria a API de câmera)
    alert("Funcionalidade de câmera será implementada em produção");
  };

  const handleUrlInput = (url: string) => {
    if (url.trim()) {
      setSelectedImage(url);
      onImageChange(url);
    }
  };

  return (
    <div className="space-y-4">
      <Label>{title}</Label>
      
      {/* Preview da imagem atual */}
      {selectedImage && (
        <Card className="wedding-card">
          <CardContent className="p-4">
            <div className="relative">
              <img 
                src={selectedImage} 
                alt="Preview" 
                className="w-full h-48 object-cover rounded-lg"
              />
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-2 right-2 h-8 w-8 p-0"
                onClick={handleRemoveImage}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Opções de upload */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Upload de arquivo */}
        <Dialog>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              className="h-24 flex flex-col gap-2"
              disabled={isUploading}
            >
              <Upload className="w-6 h-6" />
              <span className="text-sm">Upload de Arquivo</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload de Imagem</DialogTitle>
              <DialogDescription>
                Selecione uma imagem do seu computador
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="file-upload">Selecionar arquivo</Label>
                <Input
                  id="file-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  ref={fileInputRef}
                  disabled={isUploading}
                />
                <p className="text-xs text-muted-foreground">
                  Formatos aceitos: JPG, PNG, GIF. Máximo 5MB.
                </p>
              </div>
              {isUploading && (
                <div className="text-center text-sm text-muted-foreground">
                  Fazendo upload...
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Captura de câmera */}
        <Button 
          variant="outline" 
          className="h-24 flex flex-col gap-2"
          onClick={handleCameraCapture}
        >
          <Camera className="w-6 h-6" />
          <span className="text-sm">Tirar Foto</span>
        </Button>

        {/* URL da imagem */}
        <Dialog>
          <DialogTrigger asChild>
            <Button 
              variant="outline" 
              className="h-24 flex flex-col gap-2"
            >
              <ImageIcon className="w-6 h-6" />
              <span className="text-sm">URL da Imagem</span>
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>URL da Imagem</DialogTitle>
              <DialogDescription>
                Cole o link de uma imagem da internet
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="image-url">URL da imagem</Label>
                <Input
                  id="image-url"
                  type="url"
                  placeholder="https://exemplo.com/imagem.jpg"
                  onChange={(e) => handleUrlInput(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Cole o link direto de uma imagem
                </p>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Sugestões de imagens */}
      <div className="space-y-2">
        <Label className="text-sm text-muted-foreground">Sugestões de imagens:</Label>
        <div className="grid grid-cols-4 gap-2">
          {[
            "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=200&h=200&fit=crop",
            "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=200&h=200&fit=crop"
          ].map((imageUrl, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-16 p-0 overflow-hidden"
              onClick={() => handleUrlInput(imageUrl)}
            >
              <img 
                src={imageUrl} 
                alt={`Sugestão ${index + 1}`}
                className="w-full h-full object-cover"
              />
            </Button>
          ))}
        </div>
      </div>

      {/* Dicas */}
      <div className="bg-muted/30 p-3 rounded-lg">
        <p className="text-xs text-muted-foreground">
          💡 <strong>Dica:</strong> Use imagens de boa qualidade (mínimo 400x300px) para melhor apresentação do presente.
        </p>
      </div>
    </div>
  );
};

export default ImageUpload; 