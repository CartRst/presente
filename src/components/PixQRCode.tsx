import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { QrCode, Copy, Download, CreditCard, X } from "lucide-react";
import QRCode from "qrcode";

interface PixQRCodeProps {
  pixKey: string;
  pixKeyType: string;
  coupleName: string;
  amount?: number;
}

const PixQRCode = ({ pixKey, pixKeyType, coupleName, amount }: PixQRCodeProps) => {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [customAmount, setCustomAmount] = useState(amount?.toString() || "");
  const [showQRCode, setShowQRCode] = useState(false);

  const validatePixData = (key: string, keyType: string): boolean => {
    if (!key || key.trim() === '') {
      alert('Chave Pix é obrigatória');
      return false;
    }

    if (!keyType || !['email', 'cpf', 'phone', 'random'].includes(keyType)) {
      alert('Tipo de chave Pix inválido');
      return false;
    }

    // Validações específicas por tipo
    switch (keyType) {
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(key)) {
          alert('Email inválido');
          return false;
        }
        break;
      case 'cpf':
        const cpfRegex = /^\d{11}$/;
        if (!cpfRegex.test(key.replace(/\D/g, ''))) {
          alert('CPF deve ter 11 dígitos');
          return false;
        }
        break;
      case 'phone':
        const phoneRegex = /^\d{10,11}$/;
        if (!phoneRegex.test(key.replace(/\D/g, ''))) {
          alert('Telefone deve ter 10 ou 11 dígitos');
          return false;
        }
        break;
      case 'random':
        if (key.length !== 32) {
          alert('Chave aleatória deve ter 32 caracteres');
          return false;
        }
        break;
    }

    return true;
  };

  const generatePixQRCode = async () => {
    if (!validatePixData(pixKey, pixKeyType)) {
      return;
    }

    setIsGenerating(true);
    
    try {
      // Gerar payload do Pix (formato EMV QR Code)
      const pixPayload = generatePixPayload(pixKey, pixKeyType, customAmount);
      
      console.log('Payload Pix gerado:', pixPayload); // Debug log
      
      // Gerar QR Code
      const qrCodeUrl = await QRCode.toDataURL(pixPayload, {
        width: 300,
        margin: 2,
        color: {
          dark: "#000000",
          light: "#FFFFFF"
        }
      });
      
      setQrCodeDataUrl(qrCodeUrl);
      setShowQRCode(true);
    } catch (error) {
      console.error("Erro ao gerar QR Code:", error);
      alert("Erro ao gerar QR Code. Verifique os dados do Pix e tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const generatePixPayload = (key: string, keyType: string, amount?: string): string => {
    // Formato EMV QR Code para Pix
    const pixKeyTypeMap: { [key: string]: string } = {
      email: "01",
      cpf: "02", 
      phone: "03",
      random: "04"
    };

    // Construir o payload Pix corretamente
    let payload = "000201"; // Payload Format Indicator
    
    // Point of Initiation Method (12 = QR Code dinâmico)
    payload += "010212";
    
    // Global Unique Identifier (br.gov.bcb.pix)
    payload += "26580014br.gov.bcb.pix";
    
    // Merchant Category Code (0000 = sem categoria específica)
    payload += "52040000";
    
    // Transaction Currency (986 = BRL)
    payload += "5303986";
    
    // Transaction Amount (se fornecido)
    if (amount && parseFloat(amount) > 0) {
      const amountStr = parseFloat(amount).toFixed(2).replace('.', '');
      payload += `54${amountStr.length.toString().padStart(2, '0')}${amountStr}`;
    }
    
    // Country Code (BR)
    payload += "5802BR";
    
    // Merchant Name (nome do casal, limitado a 25 caracteres)
    const merchantName = coupleName.substring(0, 25);
    payload += `59${merchantName.length.toString().padStart(2, '0')}${merchantName}`;
    
    // Merchant City (cidade padrão, você pode personalizar)
    const merchantCity = "SAO PAULO"; // Cidade padrão, pode ser configurável
    payload += `60${merchantCity.length.toString().padStart(2, '0')}${merchantCity}`;
    
    // Additional Data Field Template
    payload += "62070503";
    
    // Pix Key Type and Value
    const pixKeyTypeCode = pixKeyTypeMap[keyType] || "01";
    payload += `${pixKeyTypeCode}${key.length.toString().padStart(2, '0')}${key}`;
    
    // CRC16 placeholder
    payload += "6304";
    
    // Calcular CRC16
    const crc = calculateCRC16(payload);
    return payload + crc;
  };

  const calculateCRC16 = (data: string): string => {
    // Implementação do CRC16-CCITT (0xFFFF)
    let crc = 0xFFFF;
    
    for (let i = 0; i < data.length; i += 2) {
      const byte = parseInt(data.substr(i, 2), 16);
      crc ^= byte << 8;
      
      for (let j = 0; j < 8; j++) {
        if (crc & 0x8000) {
          crc = (crc << 1) ^ 0x1021;
        } else {
          crc <<= 1;
        }
        crc &= 0xFFFF; // Manter 16 bits
      }
    }
    
    return (crc & 0xFFFF).toString(16).toUpperCase().padStart(4, '0');
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText(pixKey);
    alert("Chave Pix copiada para a área de transferência! 📋");
  };

  const downloadQRCode = () => {
    if (!qrCodeDataUrl) return;
    
    const link = document.createElement('a');
    link.download = `pix-${coupleName.replace(/\s+/g, '-')}.png`;
    link.href = qrCodeDataUrl;
    link.click();
  };

  const getPixKeyTypeLabel = (type: string) => {
    const types: { [key: string]: string } = {
      email: "Email",
      cpf: "CPF",
      phone: "Telefone",
      random: "Chave Aleatória"
    };
    return types[type] || type;
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button 
          size="lg" 
          className="px-8 py-6 text-lg font-semibold primary-gradient hover:scale-105 romantic-transition glow-effect"
          onClick={generatePixQRCode}
          disabled={isGenerating}
        >
          <CreditCard className="w-5 h-5 mr-2" />
          {isGenerating ? "Gerando QR Code..." : "Contribuir via Pix"}
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-playfair text-2xl">QR Code do Pix</DialogTitle>
          <DialogDescription>
            Escaneie o QR Code ou copie a chave Pix para fazer sua contribuição
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Informações do Pix */}
          <Card className="wedding-card">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Informações do Pix</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Casal:</span>
                <span className="font-medium">{coupleName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Tipo:</span>
                <Badge variant="outline">{getPixKeyTypeLabel(pixKeyType)}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Chave:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm">{pixKey}</span>
                  <Button 
                    size="sm" 
                    variant="ghost" 
                    onClick={copyPixKey}
                    className="h-6 w-6 p-0"
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Valor personalizado */}
          <div className="space-y-2">
            <Label htmlFor="customAmount">Valor da Contribuição (R$)</Label>
            <Input
              id="customAmount"
              type="number"
              step="0.01"
              placeholder="0,00"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Deixe em branco para valor livre
            </p>
          </div>

          {/* QR Code */}
          {showQRCode && qrCodeDataUrl && (
            <Card className="wedding-card">
              <CardHeader className="text-center pb-3">
                <CardTitle className="text-lg">QR Code para Pagamento</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <div className="flex justify-center">
                  <img 
                    src={qrCodeDataUrl} 
                    alt="QR Code Pix" 
                    className="border-2 border-border rounded-lg"
                  />
                </div>
                <div className="flex gap-2 justify-center">
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={downloadQRCode}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Baixar
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={copyPixKey}
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    Copiar Chave
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Instruções */}
          <div className="bg-muted/30 p-4 rounded-lg">
            <h4 className="font-medium mb-2">Como usar:</h4>
            <ol className="text-sm text-muted-foreground space-y-1">
              <li>1. Abra o app do seu banco</li>
              <li>2. Escolha "Pagar com Pix"</li>
              <li>3. Escaneie o QR Code ou cole a chave</li>
              <li>4. Confirme o pagamento</li>
            </ol>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PixQRCode; 