import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, ArrowLeft, Mail, Lock, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { authService } from "@/services/database";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Limpar erro quando o usuário digita
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      // Primeiro, tentar login com banco de dados
      const user = await authService.login(formData.email, formData.password);
      
      if (user) {
        // Login bem-sucedido com banco de dados
        localStorage.setItem('user', JSON.stringify({
          id: user.id,
          email: user.email,
          name: user.couple_name,
          isAuthenticated: true,
          source: 'database'
        }));
        
        alert("Login realizado com sucesso! 🎉");
        navigate('/dashboard');
        return;
      }

      // Se não funcionou com banco, tentar modo demonstração
      if (formData.email === "noivos@exemplo.com" && formData.password === "123456") {
        localStorage.setItem('user', JSON.stringify({
          email: formData.email,
          name: "Usuário Demo",
          isAuthenticated: true,
          source: 'demo'
        }));
        
        alert("Login realizado com sucesso! 🎉 (Modo Demonstração)");
        navigate('/dashboard');
        return;
      }

      // Verificar se há credenciais registradas no localStorage
      const registeredEmail = localStorage.getItem('registeredEmail');
      const registeredPassword = localStorage.getItem('registeredPassword');
      
      if (registeredEmail && registeredPassword && 
          formData.email === registeredEmail && 
          formData.password === registeredPassword) {
        
        // Login com credenciais registradas
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        localStorage.setItem('user', JSON.stringify({
          ...userData,
          isAuthenticated: true,
          source: 'local'
        }));
        
        alert("Login realizado com sucesso! 🎉 (Conta Local)");
        navigate('/dashboard');
        return;
      }

      // Se chegou aqui, credenciais inválidas
      setError("Email ou senha incorretos. Tente novamente.");

    } catch (error) {
      console.error("Erro no login:", error);
      setError("Erro ao fazer login. Tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-wedding-cream to-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="absolute top-4 left-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="w-8 h-8 text-primary" />
            <span className="font-playfair text-3xl font-bold">Say I Do Gifts</span>
          </div>
          <p className="text-muted-foreground">
            Acesso Privado para Noivos
          </p>
        </div>

        {/* Login Card */}
        <Card className="wedding-card">
          <CardHeader className="text-center">
            <CardTitle className="font-playfair text-2xl">Entrar na Sua Lista</CardTitle>
            <CardDescription>
              Acesse seu dashboard para gerenciar presentes e doações
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="seu@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Sua senha"
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              <Button 
                type="submit" 
                className="w-full primary-gradient hover:scale-105 romantic-transition"
                disabled={isLoading}
              >
                {isLoading ? "Entrando..." : "Entrar"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Não tem uma conta?
              </p>
              <Link to="/register">
                <Button variant="outline" className="w-full">
                  Criar Conta
                </Button>
              </Link>
            </div>

            <div className="mt-6 pt-6 border-t border-border/50">
              <p className="text-xs text-muted-foreground text-center">
                💡 <strong>Dica:</strong> Use o email e senha que você criou ao registrar sua lista
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login; 