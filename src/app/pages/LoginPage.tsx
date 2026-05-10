import { useState, FormEvent } from 'react';
import { Button, Input, PasswordInput, Card } from '../components/cabmed';
import { Lock, Stethoscope, AlertCircle, Eye, EyeOff, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login, logout } = useAuth();

  // Fonction pour effacer la session et forcer l'affichage de la page de connexion
  const clearSession = () => {
    localStorage.removeItem('cabmed_user');
    localStorage.removeItem('cabmed_session');
    logout();
    window.location.reload();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const result = await login(username, password);
      if (!result.success) {
        setError(result.error || 'Erreur de connexion');
      }
    } catch (err) {
      setError('Une erreur est survenue lors de la connexion');
    } finally {
      setIsLoading(false);
    }
  };

  // Comptes de démonstration
  const demoAccounts = [
    { username: 'mohsine', password: 'password123' },
    { username: 'dr.moreau', password: 'password123', role: 'Cardiologue' },
    { username: 'secretariat', password: 'secret123', role: 'Secrétaire' },
    { username: 'admin', password: 'admin123', role: 'Administrateur' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#1A4F8A] to-[#2E9B8F] p-4">
      <div className="w-full max-w-[520px]">

        {/* Bouton pour effacer la session */}
        <div className="flex justify-end mb-4">
          <button
            onClick={clearSession}
            className="text-white/80 hover:text-white text-sm flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-2 rounded-lg transition-colors"
            title="Effacer la session et réinitialiser"
          >
            <Trash2 size={16} />
            Effacer la session
          </button>
        </div>

        {/* Logo and App Title */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center mb-3 shadow-lg">
            <Stethoscope size={32} className="text-white" />
          </div>
          <h1 className="text-white text-3xl font-semibold tracking-tight">CabMed</h1>
          <p className="text-white/80 text-sm mt-1">Gestion de cabinet médical</p>
        </div>

        {/* Login Card */}
        <Card className="mb-6">
          <h2 className="text-[--cabmed-text-primary] text-2xl font-semibold mb-6">Connexion</h2>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
              <AlertCircle size={16} className="text-red-600 flex-shrink-0" />
              <span className="text-red-700 text-sm">{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="Nom d'utilisateur"
              type="text"
              placeholder="Entrez votre nom d'utilisateur"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />

            <div className="relative">
              <PasswordInput
                label="Mot de passe"
                placeholder="Entrez votre mot de passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-9 text-[--cabmed-text-secondary] hover:text-[--cabmed-text-primary]"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <Button
              type="submit"
              variant="primary"
              className="w-full mt-6 bg-blue-600 text-white hover:bg-blue-700"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Connexion en cours...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Lock size={18} />
                  Se connecter
                </div>
              )}
            </Button>
          </form>
        </Card>

        {/* Demo Accounts */}
        {/* <Card title="Comptes de démonstration" className="text-sm">
          <div className="space-y-2">
            {demoAccounts.map((account, index) => (
              <div 
                key={index}
                className="flex justify-between items-center p-2 bg-gray-50 rounded border border-gray-200"
              >
                <div>
                  <span className="font-medium text-[--cabmed-text-primary]">{account.username}</span>
                  <span className="text-[--cabmed-text-secondary] ml-2">({account.role})</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUsername(account.username);
                    setPassword(account.password);
                  }}
                  className="text-[--cabmed-primary] hover:text-[--cabmed-primary-dark] text-xs font-medium"
                >
                  Utiliser
                </button>
              </div>
            ))}
          </div>
          <p className="text-[--cabmed-text-secondary] text-xs mt-3 italic">
            Cliquez sur "Utiliser" pour remplir automatiquement les identifiants
          </p>
        </Card> */}
      </div>
    </div>
  );
}
