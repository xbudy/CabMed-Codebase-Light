import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { StatCard } from '../components/cabmed/StatCard';
import { StatusBadge, Card } from '../components/cabmed';
import { Users, Calendar, CreditCard, UserCog, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function DashboardPage() {
  const { user } = useAuth();
  
  const today = new Date().toLocaleDateString('fr-FR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  // Message de bienvenue selon le rôle
  const getWelcomeMessage = () => {
    if (!user) return "Bonjour 👋";
    const displayFirstName = user.prenom || user.username;
    const displayLastName = user.nom ? ` ${user.nom}` : '';

    switch (user.role) {
      case 'MEDECIN':
        return `Bonjour, Dr. ${displayFirstName}${displayLastName} 👋`;
      case 'SECRETAIRE':
      case 'ADMINISTRATEUR':
      case 'INFIRMIER':
      default:
        return `Bonjour, ${displayFirstName}${displayLastName} 👋`;
    }
  };

  const appointments = [
    { id: 1, time: '08:30', patient: 'Martin Dubois', doctor: 'Dr. Laurent', status: 'CONFIRMÉ' as const },
    { id: 2, time: '09:00', patient: 'Sophie Bernard', doctor: 'Dr. Moreau', status: 'CONFIRMÉ' as const },
    { id: 3, time: '09:30', patient: 'Jean Petit', doctor: 'Dr. Laurent', status: 'PLANIFIÉ' as const },
    { id: 4, time: '10:00', patient: 'Marie Lefèvre', doctor: 'Dr. Moreau', status: 'PLANIFIÉ' as const },
    { id: 5, time: '11:00', patient: 'Pierre Durant', doctor: 'Dr. Laurent', status: 'CONFIRMÉ' as const },
    { id: 6, time: '14:00', patient: 'Claire Rousseau', doctor: 'Dr. Moreau', status: 'PLANIFIÉ' as const },
    { id: 7, time: '15:30', patient: 'Luc Mercier', doctor: 'Dr. Laurent', status: 'CONFIRMÉ' as const },
    { id: 8, time: '16:00', patient: 'Anne Fontaine', doctor: 'Dr. Moreau', status: 'PLANIFIÉ' as const }
  ];

  const activities = [
    { id: 1, type: 'success', text: 'Nouveau patient enregistré: Marie Dupont', time: 'Il y a 5 min' },
    { id: 2, type: 'info', text: 'Rendez-vous confirmé pour demain à 10h', time: 'Il y a 12 min' },
    { id: 3, type: 'warning', text: 'Paiement en attente: Consultation #1234', time: 'Il y a 25 min' },
    { id: 4, type: 'success', text: 'Ordonnance générée pour Jean Martin', time: 'Il y a 1h' },
    { id: 5, type: 'info', text: 'Nouvelle consultation créée', time: 'Il y a 2h' }
  ];

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);
  const currentDay = new Date().getDate();

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Tableau de bord" />

        <main className="p-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
              {getWelcomeMessage()}
            </h1>
            <p className="text-[--cabmed-text-secondary] capitalize">{today}</p>
          </div>

          {/* KPI Stats */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Patients aujourd'hui"
              value="12"
              icon={<Users size={24} />}
              iconColor="#1A4F8A"
              trend={{ value: '+3 vs hier', isPositive: true }}
            />
            <StatCard
              title="Rendez-vous du jour"
              value="8"
              icon={<Calendar size={24} />}
              iconColor="#2E9B8F"
              trend={{ value: '2 restants', isPositive: true }}
            />
            <StatCard
              title="Paiements en attente"
              value="3"
              icon={<CreditCard size={24} />}
              iconColor="#F39C12"
              trend={{ value: '-1 vs hier', isPositive: true }}
            />
            <StatCard
              title="Personnel actif"
              value="6"
              icon={<UserCog size={24} />}
              iconColor="#27AE60"
            />
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-[65%_35%] gap-6">
            {/* Appointments List */}
            <Card title="Rendez-vous d'aujourd'hui" subtitle="Liste chronologique des consultations">
              <div className="space-y-0 -mx-6 -mb-6 mt-4">
                {/* Header */}
                <div className="grid grid-cols-[100px_1fr_1fr_140px] gap-4 px-6 py-3 bg-[--cabmed-background] border-y border-[--border] font-medium text-sm text-[--cabmed-text-secondary]">
                  <div>Heure</div>
                  <div>Patient</div>
                  <div>Médecin</div>
                  <div>Statut</div>
                </div>

                {/* Rows */}
                {appointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="grid grid-cols-[100px_1fr_1fr_140px] gap-4 px-6 py-4 border-b border-[--border] hover:bg-[--cabmed-background] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2 text-sm font-medium text-[--cabmed-text-primary]">
                      <Clock size={16} className="text-[--cabmed-text-secondary]" />
                      {apt.time}
                    </div>
                    <div className="text-sm text-[--cabmed-text-primary] font-medium">{apt.patient}</div>
                    <div className="text-sm text-[--cabmed-text-secondary]">{apt.doctor}</div>
                    <div>
                      <StatusBadge status={apt.status} />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Activity Feed */}
              <Card title="Activité récente" subtitle="Dernières actions">
                <div className="space-y-4">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex gap-3">
                      <div className="mt-0.5">
                        {activity.type === 'success' && (
                          <CheckCircle size={18} className="text-[--cabmed-success]" />
                        )}
                        {activity.type === 'info' && (
                          <Clock size={18} className="text-[--cabmed-primary]" />
                        )}
                        {activity.type === 'warning' && (
                          <AlertCircle size={18} className="text-[--cabmed-warning]" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-[--cabmed-text-primary]">{activity.text}</p>
                        <p className="text-xs text-[--cabmed-text-secondary] mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Mini Calendar */}
              <Card title="Mai 2026" subtitle="Calendrier du mois">
                <div className="grid grid-cols-7 gap-2">
                  {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, i) => (
                    <div
                      key={i}
                      className="text-xs font-medium text-[--cabmed-text-secondary] text-center pb-2"
                    >
                      {day}
                    </div>
                  ))}
                  {daysInMonth.map((day) => (
                    <div
                      key={day}
                      className={`
                        aspect-square flex items-center justify-center text-sm rounded-md cursor-pointer
                        ${
                          day === currentDay
                            ? 'bg-[--cabmed-primary] text-white font-medium'
                            : 'text-[--cabmed-text-primary] hover:bg-[--cabmed-background]'
                        }
                      `}
                    >
                      {day}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
