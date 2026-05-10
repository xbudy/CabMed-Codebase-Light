import { Link, useLocation } from 'react-router';
import { clsx } from 'clsx';
import {
  LayoutDashboard,
  Users,
  Calendar,
  Stethoscope,
  FolderOpen,
  FileText,
  CreditCard,
  UserCog,
  Settings
} from 'lucide-react';
import { useAuth, usePermissions } from '../../contexts/AuthContext';

function getUserInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
}

const navItems: NavItem[] = [
  { label: 'Tableau de bord', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Patients', path: '/patients', icon: <Users size={20} /> },
  { label: 'Rendez-vous', path: '/rendez-vous', icon: <Calendar size={20} /> },
  { label: 'Consultations', path: '/consultation', icon: <Stethoscope size={20} /> },
  { label: 'Dossiers médicaux', path: '/dossier-medical', icon: <FolderOpen size={20} /> },
  { label: 'Ordonnances', path: '/ordonnances', icon: <FileText size={20} /> },
  { label: 'Paiements', path: '/paiements', icon: <CreditCard size={20} /> },
  { label: 'Personnel', path: '/personnel', icon: <UserCog size={20} /> },
  { label: 'Administration', path: '/admin', icon: <Settings size={20} /> }
];

export function Sidebar() {
  const location = useLocation();
  const { user } = useAuth();
  const { canAccessPatients, canAccessRendezVous, canAccessDossierMedical, canAccessAdministration, canAccessPersonnel } = usePermissions();

  const displayName = user?.prenom || user?.username || 'Utilisateur';
  const displayRole = user?.role || 'Utilisateur';
  const initials = getUserInitials(displayName);

  // Filtrer les items de navigation selon les permissions
  const filteredNavItems = navItems.filter(item => {
    switch (item.path) {
      case '/patients':
        return canAccessPatients();
      case '/rendez-vous':
        return canAccessRendezVous();
      case '/consultation':
        return canAccessRendezVous();
      case '/dossier-medical':
        return canAccessDossierMedical();
      case '/ordonnances':
        return canAccessDossierMedical();
      case '/paiements':
        return canAccessAdministration();
      case '/personnel':
        return user?.role === 'ADMINISTRATEUR';
      case '/admin':
        return canAccessAdministration();
      default:
        return true; // Dashboard toujours visible
    }
  });

  return (
    <aside className="w-[240px] h-screen bg-white border-r border-[--border] flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="p-6 border-b border-[--border]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[#1A4F8A] to-[#2E9B8F] rounded-lg flex items-center justify-center">
            <Stethoscope size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-[--cabmed-text-primary]">CabMed</h1>
            <p className="text-xs text-[--cabmed-text-secondary]">Gestion médicale</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 overflow-y-auto">
        <ul className="space-y-1">
          {filteredNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={clsx(
                    'flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all duration-200',
                    isActive
                      ? 'bg-[--cabmed-primary] text-white font-medium'
                      : 'text-[--cabmed-text-secondary] hover:bg-[--cabmed-background] hover:text-[--cabmed-text-primary]'
                  )}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-[--border]">
        <div className="flex items-center gap-3 p-2 rounded-md hover:bg-[--cabmed-background] cursor-pointer transition-colors">
          <div className="w-10 h-10 bg-gradient-to-br from-[#1A4F8A] to-[#2E9B8F] rounded-full flex items-center justify-center text-white font-medium">
            {initials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[--cabmed-text-primary] truncate">{displayName}</p>
            <p className="text-xs text-[--cabmed-text-secondary] truncate">{displayRole}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
