import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { StatusBadge } from '../components/cabmed/StatusBadge';
import { Search, Plus, Filter, MoreHorizontal } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getPatients } from '../services/api';
import type { Patient } from '../types';

const AVATAR_COLORS = ["#1A4F8A","#2E9B8F","#F39C12","#27AE60","#E74C3C","#3498DB","#9B59B6","#1ABC9C"];

function Avatar({ initials, index }: { initials: string; index: number }) {
  return (
    <div 
      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
      style={{ backgroundColor: AVATAR_COLORS[index % AVATAR_COLORS.length] }}
    >
      {initials}
    </div>
  );
}

export default function PatientsPage() {
  const { token, isAuthenticated, isLoading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const pageSize = 10;

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated || !token) {
      setPatients([]);
      return;
    }

    const controller = new AbortController();
    const loadPatients = async () => {
      setIsLoading(true);
      setError("");

      try {
        const data = await getPatients(token, page, pageSize, search, controller.signal);
        setPatients(data.content);
        setTotalPages(data.totalPages);
        setTotalElements(data.totalElements);
      } catch (err) {
        if ((err as any).name !== 'AbortError') {
          setError((err as Error).message || 'Impossible de charger les patients');
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadPatients();
    return () => controller.abort();
  }, [authLoading, isAuthenticated, token, page, search]);

  const filtered = patients;

  const getInitials = (patient: Patient) => {
    return `${patient.prenom?.[0] ?? ''}${patient.nom?.[0] ?? ''}`.toUpperCase();
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Patients" />

        <main className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
                Patients
              </h1>
              <p className="text-[--cabmed-text-secondary]">
                Gestion des patients du cabinet
              </p>
            </div>
            <Button
              variant="primary"
              onClick={() => {
                try {
                  console.log('Navigate to enregistrement-patient (SPA)');
                  navigate('/enregistrement-patient');
                  // fallback in case SPA navigation fails
                  setTimeout(() => {
                    if (window.location.pathname !== '/enregistrement-patient') {
                      console.log('SPA navigation failed, performing full redirect');
                      window.location.href = '/enregistrement-patient';
                    }
                  }, 200);
                } catch (err) {
                  console.error('Navigation error:', err);
                  window.location.href = '/enregistrement-patient';
                }
              }}
            >
              <Plus size={18} />
              Nouveau patient
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  placeholder="Rechercher un patient..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(0);
                  }}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[--cabmed-text-secondary]" size={18} />
              </div>
              <Button variant="ghost">
                <Filter size={18} />
                Filtres
              </Button>
            </div>
          </Card>

          {/* Patients List */}
          <Card title="Liste des patients" subtitle={`${totalElements} patient(s) trouvé(s)`}>
            {error ? (
              <div className="mb-4 px-4 py-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                {error}
              </div>
            ) : null}
            {isLoading ? (
              <div className="mb-4 px-4 py-6 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-sm">
                Chargement des patients...
              </div>
            ) : null}
            {!isLoading && !error && filtered.length === 0 ? (
              <div className="mb-4 px-4 py-6 rounded-lg bg-slate-50 border border-slate-200 text-slate-700 text-sm">
                Aucun patient trouvé.
              </div>
            ) : null}
            {!isLoading && !error && filtered.length > 0 && (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[--border]">
                      <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Patient</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Date de naissance</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Téléphone</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Email</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Statut</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((patient, index) => (
                      <tr key={patient.id} className="border-b border-[--border] hover:bg-[--cabmed-background]">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <Avatar initials={getInitials(patient)} index={index} />
                            <div>
                              <div className="font-medium text-[--cabmed-text-primary]">
                                {patient.prenom} {patient.nom}
                              </div>
                              <div className="text-sm text-[--cabmed-text-secondary]">
                                {patient.id}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                          {patient.dateNaissance}
                        </td>
                        <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                          {patient.telephone}
                        </td>
                        <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                          {patient.email}
                        </td>
                        <td className="py-3 px-4">
                          <StatusBadge status={patient.actif ? "ACTIF" : "INACTIF"} />
                        </td>
                        <td className="py-3 px-4">
                          <Button variant="ghost" size="sm">
                            <MoreHorizontal size={16} />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {!isLoading && !error && filtered.length > 0 && (
              <div className="mt-4 flex items-center justify-between px-4 py-3 text-sm text-[--cabmed-text-secondary]">
                <span>
                  Page {page + 1} sur {Math.max(totalPages, 1)}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    disabled={page <= 0}
                    onClick={() => setPage((current) => Math.max(0, current - 1))}
                  >
                    Précédent
                  </Button>
                  <Button
                    variant="ghost"
                    disabled={page >= totalPages - 1}
                    onClick={() => setPage((current) => Math.min(totalPages - 1, current + 1))}
                  >
                    Suivant
                  </Button>
                </div>
              </div>
            )}
          </Card>
        </main>
      </div>
    </div>
  );
}