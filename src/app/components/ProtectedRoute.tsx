import { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import { useAuth, usePermissions } from '../contexts/AuthContext';
import { AlertCircle, Lock } from 'lucide-react';
import { Button, Card } from './cabmed';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: string;
  requiredPermission?: () => boolean;
  fallbackPath?: string;
}

export function ProtectedRoute({ 
  children, 
  requiredRole, 
  requiredPermission,
  fallbackPath = '/' 
}: ProtectedRouteProps) {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();
  const { hasRole } = usePermissions();

  // Chargement en cours
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[--cabmed-background]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[--cabmed-primary] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[--cabmed-text-secondary]">Chargement...</p>
        </div>
      </div>
    );
  }

  // Non authentifié
  if (!isAuthenticated) {
    return <Navigate to="/" state={{ from: location }} replace />;
  }

  // Vérification du rôle requis
  if (requiredRole && !hasRole(requiredRole as any)) {
    return <AccessDeniedContent user={user} fallbackPath={fallbackPath} />;
  }

  // Vérification de la permission personnalisée
  if (requiredPermission && !requiredPermission()) {
    return <AccessDeniedContent user={user} fallbackPath={fallbackPath} />;
  }

  return <>{children}</>;
}

function AccessDeniedContent({ user, fallbackPath }: { user: any; fallbackPath: string }) {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-[--cabmed-background] p-4">
      <Card className="max-w-md w-full text-center">
        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="text-red-600" size={32} />
        </div>
        
        <h1 className="text-2xl font-semibold text-[--cabmed-text-primary] mb-2">
          Accès refusé
        </h1>
        
        <p className="text-[--cabmed-text-secondary] mb-6">
          Vous n'avez pas les permissions nécessaires pour accéder à cette page.
        </p>

        {user && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <p className="text-sm text-[--cabmed-text-secondary] mb-2">
              <span className="font-medium">Utilisateur actuel :</span>
            </p>
            <p className="text-sm text-[--cabmed-text-primary]">
              {user.prenom || user.username} {user.nom || ''} ({user.role})
            </p>
          </div>
        )}

        <div className="flex gap-3 justify-center">
          <Button 
            variant="ghost" 
            onClick={() => window.history.back()}
          >
            Retour
          </Button>
          <Button 
            variant="primary"
            onClick={() => window.location.href = fallbackPath}
          >
            Accueil
          </Button>
          <Button 
            variant="outline"
            onClick={logout}
          >
            Déconnexion
          </Button>
        </div>
      </Card>
    </div>
  );
}

// Composant pour vérifier si l'utilisateur est authentifié (rediriger vers le dashboard si déjà connecté)
export function PublicRoute({ children }: { children: ReactNode }) {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[--cabmed-background]">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[--cabmed-primary] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-[--cabmed-text-secondary]">Chargement...</p>
        </div>
      </div>
    );
  }

  if (isAuthenticated) {
    const from = location.state?.from?.pathname || '/dashboard';
    return <Navigate to={from} replace />;
  }

  return <>{children}</>;
}
