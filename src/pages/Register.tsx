import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Heart, ArrowLeft, Mail, Lock, Eye, EyeOff, User, Calendar, AlertCircle } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { userService } from "@/services/database";

const Register = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    coupleName: "",
    email: "",
    password: "",
    confirmPassword: "",
    weddingDate: ""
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
      // Validações
      if (formData.password !== formData.confirmPassword) {
        setError("As senhas não coincidem!");
        setIsLoading(false);
        return;
      }

      if (formData.password.length < 6) {
        setError("A senha deve ter pelo menos 6 caracteres!");
        setIsLoading(false);
        return;
      }

      // Primeiro, tentar criar conta no banco de dados
      const userData = {
        email: formData.email,
        password: formData.password, // Em produção, deve ser hash
        couple_name: formData.coupleName,
        wedding_date: formData.weddingDate,
        description: `Casal: ${formData.coupleName}`,
        pix_key: formData.email, // Usar email como chave Pix padrão
        pix_key_type: "email"
      };

      const newUser = await userService.createUser(userData);
      
      if (newUser) {
        // Conta criada com sucesso no banco
        localStorage.setItem('user', JSON.stringify({
          id: newUser.id,
          email: newUser.email,
          name: newUser.couple_name,
          isAuthenticated: true,
          source: 'database'
        }));
        
        alert("Conta criada com sucesso! 🎉\n\nAgora você pode fazer login e criar sua lista de presentes.");
        navigate('/login');
        return;
      }

      // Se não funcionou com banco, usar modo demonstração
      const demoUserData = {
        coupleName: formData.coupleName,
        email: formData.email,
        weddingDate: formData.weddingDate,
        isAuthenticated: true,
        source: 'demo'
      };
      
      localStorage.setItem('user', JSON.stringify(demoUserData));
      localStorage.setItem('registeredEmail', formData.email);
      localStorage.setItem('registeredPassword', formData.password);
      
      alert("Conta criada com sucesso! 🎉 (Modo Demonstração)\n\nAgora você pode fazer login e criar sua lista de presentes.");
      navigate('/login');

    } catch (error) {
      console.error("Erro no registro:", error);
      setError("Erro ao criar conta. Tente novamente.");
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
            Criar Conta para Noivos
          </p>
        </div>

        {/* Register Card */}
        <Card className="wedding-card">
          <CardHeader className="text-center">
            <CardTitle className="font-playfair text-2xl">Criar Sua Conta</CardTitle>
            <CardDescription>
              Registre-se para gerenciar sua lista de presentes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="coupleName">Nome do Casal</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="coupleName"
                    placeholder="Ex: João & Maria"
                    value={formData.coupleName}
                    onChange={(e) => handleInputChange('coupleName', e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>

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
                <Label htmlFor="weddingDate">Data do Casamento</Label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="weddingDate"
                    type="date"
                    value={formData.weddingDate}
                    onChange={(e) => handleInputChange('weddingDate', e.target.value)}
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
                    placeholder="Mínimo 6 caracteres"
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

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmar Senha</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Digite a senha novamente"
                    value={formData.confirmPassword}
                    onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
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
                {isLoading ? "Criando conta..." : "Criar Conta"}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Já tem uma conta?
              </p>
              <Link to="/login">
                <Button variant="outline" className="w-full">
                  Fazer Login
                </Button>
              </Link>
            </div>

            <div className="mt-6 pt-6 border-t border-border/50">
              <p className="text-xs text-muted-foreground text-center">
                🔒 Sua conta será privada e segura. Apenas vocês terão acesso ao dashboard.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register; 