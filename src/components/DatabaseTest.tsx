import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Database, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { userService, giftService, pixDonationService } from "@/services/database";

const DatabaseTest = () => {
  const [isTesting, setIsTesting] = useState(false);
  const [results, setResults] = useState<{
    connection: boolean;
    users: boolean;
    gifts: boolean;
    donations: boolean;
    error?: string;
  } | null>(null);

  const testDatabase = async () => {
    setIsTesting(true);
    setResults(null);

    try {
      // Teste 1: Conexão básica
      console.log("🧪 Testando conexão com Supabase...");
      
      // Teste 2: Criar usuário de teste
      console.log("🧪 Testando criação de usuário...");
      const testUser = await userService.createUser({
        email: "teste@exemplo.com",
        password: "senha123",
        couple_name: "Teste & Exemplo",
        wedding_date: "2024-12-31",
        description: "Usuário de teste",
        pix_key: "teste@exemplo.com",
        pix_key_type: "email"
      });

      if (!testUser) {
        throw new Error("Falha ao criar usuário de teste");
      }

      // Teste 3: Criar presente de teste
      console.log("🧪 Testando criação de presente...");
      const testGift = await giftService.createGift(testUser.id, {
        name: "Presente de Teste",
        description: "Um presente para testar o banco",
        price: 100.00,
        category: "Teste",
        image_url: "https://via.placeholder.com/300x200"
      });

      if (!testGift) {
        throw new Error("Falha ao criar presente de teste");
      }

      // Teste 4: Criar doação de teste
      console.log("🧪 Testando criação de doação...");
      const testDonation = await pixDonationService.createDonation({
        user_id: testUser.id,
        donor_name: "Doador Teste",
        amount: 50.00,
        message: "Doação de teste"
      });

      if (!testDonation) {
        throw new Error("Falha ao criar doação de teste");
      }

      // Teste 5: Buscar dados
      console.log("🧪 Testando busca de dados...");
      const gifts = await giftService.getGiftsByUserId(testUser.id);
      const donations = await pixDonationService.getDonationsByUserId(testUser.id);

      setResults({
        connection: true,
        users: true,
        gifts: gifts.length > 0,
        donations: donations.length > 0
      });

      console.log("✅ Todos os testes passaram!");
      alert("🎉 Banco de dados funcionando perfeitamente!");

    } catch (error) {
      console.error("❌ Erro no teste:", error);
      setResults({
        connection: false,
        users: false,
        gifts: false,
        donations: false,
        error: error instanceof Error ? error.message : "Erro desconhecido"
      });
      alert("❌ Erro no teste do banco de dados. Verifique o console para mais detalhes.");
    } finally {
      setIsTesting(false);
    }
  };

  return (
    <Card className="wedding-card">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="w-5 h-5" />
          Teste do Banco de Dados
        </CardTitle>
        <CardDescription>
          Teste a conexão e funcionalidades do banco de dados Supabase
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={testDatabase}
          disabled={isTesting}
          className="w-full"
          size="lg"
        >
          {isTesting ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Testando...
            </>
          ) : (
            <>
              <Database className="w-4 h-4 mr-2" />
              Testar Banco de Dados
            </>
          )}
        </Button>

        {results && (
          <div className="space-y-3">
            <h4 className="font-medium">Resultados dos Testes:</h4>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2">
                {results.connection ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500" />
                )}
                <span className="text-sm">Conexão</span>
                <Badge variant={results.connection ? "default" : "destructive"}>
                  {results.connection ? "OK" : "Falha"}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {results.users ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500" />
                )}
                <span className="text-sm">Usuários</span>
                <Badge variant={results.users ? "default" : "destructive"}>
                  {results.users ? "OK" : "Falha"}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {results.gifts ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500" />
                )}
                <span className="text-sm">Presentes</span>
                <Badge variant={results.gifts ? "default" : "destructive"}>
                  {results.gifts ? "OK" : "Falha"}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                {results.donations ? (
                  <CheckCircle className="w-4 h-4 text-green-500" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-500" />
                )}
                <span className="text-sm">Doações</span>
                <Badge variant={results.donations ? "default" : "destructive"}>
                  {results.donations ? "OK" : "Falha"}
                </Badge>
              </div>
            </div>

            {results.error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-700">
                  <strong>Erro:</strong> {results.error}
                </p>
              </div>
            )}

            {results.connection && results.users && results.gifts && results.donations && (
              <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-700">
                  <strong>✅ Sucesso!</strong> Banco de dados funcionando perfeitamente.
                </p>
              </div>
            )}
          </div>
        )}

        <div className="text-xs text-muted-foreground">
          <p><strong>Nota:</strong> Este teste cria dados de exemplo no banco.</p>
          <p>Verifique o console do navegador para logs detalhados.</p>
        </div>
      </CardContent>
    </Card>
  );
};

export default DatabaseTest; 