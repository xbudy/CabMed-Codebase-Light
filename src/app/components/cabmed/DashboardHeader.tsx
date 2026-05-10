import { Bell } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface DashboardHeaderProps {
  breadcrumb: string;
}

function getUserInitials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .map((part) => part[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

export function DashboardHeader({ breadcrumb }: DashboardHeaderProps) {
  const { user, logout } = useAuth();
  const displayName = user?.prenom || user?.username || 'Utilisateur';
  const displayRole = user?.role || 'Utilisateur';
  const initials = getUserInitials(displayName);

  return (
    <header className="h-16 bg-white border-b border-[--border] px-6 flex items-center justify-between">
      {/* Breadcrumb */}
      <div className="text-sm text-[--cabmed-text-secondary]">
        {breadcrumb}
      </div>

      {/* Right section */}
      <div className="flex items-center gap-4">
        {/* Notification bell */}
        <button className="relative p-2 hover:bg-[--cabmed-background] rounded-md transition-colors">
          <Bell size={20} className="text-[--cabmed-text-secondary]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[--cabmed-error] rounded-full"></span>
        </button>

        {/* User avatar */}
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium text-[--cabmed-text-primary]">{displayName}</p>
            <p className="text-xs text-[--cabmed-text-secondary]">{displayRole}</p>
          </div>
          <div className="w-10 h-10 bg-gradient-to-br from-[#1A4F8A] to-[#2E9B8F] rounded-full flex items-center justify-center text-white font-medium">
            {initials}
          </div>
        </div>

        <button
          onClick={logout}
          className="text-sm text-[--cabmed-text-secondary] hover:text-[--cabmed-primary] hover:bg-[--cabmed-background] px-3 py-2 rounded-md transition-colors"
        >
          Déconnexion
        </button>
      </div>
    </header>
  );
}
