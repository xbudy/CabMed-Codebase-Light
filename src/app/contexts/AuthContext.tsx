import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { loginApi, getCurrentUser } from '../services/api';
import type { AuthLoginResponse, AuthSession, User, UserMeResponse } from '../types';

function normalizeRole(roles: string[]) {
  if (roles.includes('ADMIN')) return 'ADMINISTRATEUR' as const;
  if (roles.includes('MEDECIN')) return 'MEDECIN' as const;
  if (roles.includes('SECRETAIRE')) return 'SECRETAIRE' as const;
  if (roles.includes('INFIRMIER')) return 'INFIRMIER' as const;
  return 'UTILISATEUR' as const;
}

function capitalize(value: string) {
  return value ? value.charAt(0).toUpperCase() + value.slice(1).toLowerCase() : '';
}

function parseNameFromUsername(username: string) {
  const parts = username.split(/[._-]/).filter(Boolean);
  if (parts.length === 0) {
    return { prenom: username, nom: '' };
  }
  if (parts.length === 1) {
    return { prenom: capitalize(parts[0]), nom: '' };
  }
  return {
    prenom: capitalize(parts.slice(0, -1).join(' ')),
    nom: capitalize(parts[parts.length - 1]),
  };
}

function mapUserMeResponseToUser(userMe: UserMeResponse): User {
  const roleNames = userMe.roles.map(role => role.name);
  const role = normalizeRole(roleNames);
  const { prenom, nom } = parseNameFromUsername(userMe.username);

  return {
    id: userMe.id,
    username: userMe.username,
    email: userMe.email,
    roles: roleNames,
    role,
    nom,
    prenom,
    actif: userMe.enabled,
  };
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface AuthContextType extends AuthState {
  login: (username: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true
  });

  // Vérifier si une session existe au chargement
  useEffect(() => {
    const savedUser = localStorage.getItem('cabmed_user');
    const savedSession = localStorage.getItem('cabmed_session');

    if (savedUser && savedSession) {
      try {
        const user: User = JSON.parse(savedUser);
        const session: AuthSession = JSON.parse(savedSession);

        const sessionAge = Date.now() - session.timestamp;
        if (session.token && sessionAge < 24 * 60 * 60 * 1000) {
          setAuthState({
            user,
            token: session.token,
            isAuthenticated: true,
            isLoading: false,
          });
          return;
        }
      } catch (error) {
        console.error('Erreur lors de la restauration de la session:', error);
      }
    }

    localStorage.removeItem('cabmed_user');
    localStorage.removeItem('cabmed_session');
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
    });
  }, []);

  const login = async (username: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!username.trim() || !password.trim()) {
        return { success: false, error: 'Veuillez remplir tous les champs' };
      }

      const response = await loginApi({ username, password });
      if (!response?.token) {
        return { success: false, error: 'Réponse invalide du serveur' };
      }

      // Fetch user info from /me endpoint
      const userMe = await getCurrentUser(response.token);
      if (!userMe) {
        return { success: false, error: 'Impossible de récupérer les informations utilisateur' };
      }

      const user = mapUserMeResponseToUser(userMe);
      const session: AuthSession = {
        token: response.token,
        timestamp: Date.now(),
      };

      localStorage.setItem('cabmed_user', JSON.stringify(user));
      localStorage.setItem('cabmed_session', JSON.stringify(session));

      setAuthState({
        user,
        token: response.token,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true };
    } catch (error) {
      console.error('Erreur lors de la connexion:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Une erreur est survenue lors de la connexion',
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('cabmed_user');
    localStorage.removeItem('cabmed_session');
    setAuthState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false
    });
  };

  const updateUser = (userData: Partial<User>) => {
    if (authState.user) {
      const updatedUser = { ...authState.user, ...userData };
      localStorage.setItem('cabmed_user', JSON.stringify(updatedUser));
      setAuthState(prev => ({
        ...prev,
        user: updatedUser
      }));
    }
  };

  const value: AuthContextType = {
    ...authState,
    login,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth doit être utilisé dans un AuthProvider');
  }
  return context;
}

// Hook pour vérifier les permissions
export function usePermissions() {
  const { user } = useAuth();

  const hasRole = (role: User['role']) => {
    return user?.role === role;
  };

  const hasAnyRole = (roles: User['role'][]) => {
    return user ? roles.includes(user.role) : false;
  };

  const canAccessPatients = () => {
    return hasAnyRole(['MEDECIN', 'ADMINISTRATEUR', 'SECRETAIRE']);
  };

  const canAccessRendezVous = () => {
    return hasAnyRole(['MEDECIN', 'ADMINISTRATEUR', 'SECRETAIRE']);
  };

  const canAccessDossierMedical = () => {
    return hasAnyRole(['MEDECIN', 'ADMINISTRATEUR', 'SECRETAIRE']);
  };

  const canAccessPersonnel = () => {
    return hasAnyRole(['ADMINISTRATEUR', 'MEDECIN']);
  };

  const canAccessAdministration = () => {
    return hasAnyRole(['ADMINISTRATEUR', 'SECRETAIRE']);
  };

  return {
    hasRole,
    hasAnyRole,
    canAccessPatients,
    canAccessRendezVous,
    canAccessDossierMedical,
    canAccessPersonnel,
    canAccessAdministration
  };
}
