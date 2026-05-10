import { useState } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { StatusBadge } from '../components/cabmed/StatusBadge';
import { Search, Plus, Filter, Calendar, Clock, Edit, Trash2, User, Stethoscope } from 'lucide-react';

type Statut = "PLANIFIÉ" | "CONFIRMÉ" | "ANNULÉ" | "TERMINÉ";

interface RDV {
  id: string;
  patient: string;
  medecin: string;
  medecinInitiales: string;
  medecinCouleur: string;
  date: string;
  heureDebut: string;
  heureFin: string;
  dureeMinutes: number;
  motif: string;
  statut: Statut;
  jour: number;
  slotDebut: number;
  slotDuree: number;
}

// ── Données de démonstration ──────────────────────────────────────────────────
const SAMPLE_RDV: RDV[] = [
  {
    id: "RDV-001",
    patient: "M. Dupont Ahmed",
    medecin: "Dr. Martin",
    medecinInitiales: "DM",
    medecinCouleur: "#2E9B8F",
    date: "Lundi 07/05/2026",
    heureDebut: "09:00",
    heureFin: "09:30",
    dureeMinutes: 30,
    motif: "Consultation générale",
    statut: "PLANIFIÉ",
    jour: 0,
    slotDebut: 2,
    slotDuree: 1,
  },
  {
    id: "RDV-002",
    patient: "Mme. Benali Fatima",
    medecin: "Dr. Martin",
    medecinInitiales: "DM",
    medecinCouleur: "#2E9B8F",
    date: "Lundi 07/05/2026",
    heureDebut: "10:00",
    heureFin: "11:00",
    dureeMinutes: 60,
    motif: "Suivi tension artérielle",
    statut: "CONFIRMÉ",
    jour: 0,
    slotDebut: 4,
    slotDuree: 2,
  },
  {
    id: "RDV-003",
    patient: "M. Amrani Karim",
    medecin: "Dr. Martin",
    medecinInitiales: "DM",
    medecinCouleur: "#2E9B8F",
    date: "Lundi 07/05/2026",
    heureDebut: "11:00",
    heureFin: "11:30",
    dureeMinutes: 30,
    motif: "Renouvellement ordonnance",
    statut: "ANNULÉ",
    jour: 0,
    slotDebut: 6,
    slotDuree: 1,
  },
  {
    id: "RDV-004",
    patient: "M. Cohen Michel",
    medecin: "Dr. Lemaire",
    medecinInitiales: "CL",
    medecinCouleur: "#8B5CF6",
    date: "Lundi 07/05/2026",
    heureDebut: "14:00",
    heureFin: "14:30",
    dureeMinutes: 30,
    motif: "Bilan annuel",
    statut: "TERMINÉ",
    jour: 0,
    slotDebut: 12,
    slotDuree: 1,
  },
  {
    id: "RDV-005",
    patient: "Mme. Martin Laura",
    medecin: "Dr. Lemaire",
    medecinInitiales: "CL",
    medecinCouleur: "#8B5CF6",
    date: "Mardi 08/05/2026",
    heureDebut: "09:30",
    heureFin: "10:00",
    dureeMinutes: 30,
    motif: "Consultation pédiatrique",
    statut: "CONFIRMÉ",
    jour: 1,
    slotDebut: 3,
    slotDuree: 1,
  },
];

function MedecinAvatar({ initials, color }: { initials: string; color: string }) {
  return (
    <div 
      className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs flex-shrink-0"
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

export default function RendezVousPage() {
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("all");
  const [showModal, setShowModal] = useState(false);
  const [editingRDV, setEditingRDV] = useState<RDV | null>(null);
  const [formData, setFormData] = useState({
    patient: '',
    medecin: 'Dr. Martin',
    date: '',
    heureDebut: '',
    dureeMinutes: 30,
    motif: '',
    statut: 'PLANIFIÉ' as Statut
  });

  const medecins = [
    { nom: 'Dr. Martin', specialite: 'Médecine générale' },
    { nom: 'Dr. Lemaire', specialite: 'Cardiologie' },
    { nom: 'Dr. Moreau', specialite: 'Pédiatrie' }
  ];

  const filtered = SAMPLE_RDV.filter(rdv => 
    rdv.patient.toLowerCase().includes(search.toLowerCase()) ||
    rdv.medecin.toLowerCase().includes(search.toLowerCase()) ||
    rdv.motif.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Rendez-vous soumis:', formData);
    setShowModal(false);
    setEditingRDV(null);
    setFormData({
      patient: '',
      medecin: 'Dr. Martin',
      date: '',
      heureDebut: '',
      dureeMinutes: 30,
      motif: '',
      statut: 'PLANIFIÉ'
    });
  };

  const handleEdit = (rdv: RDV) => {
    setEditingRDV(rdv);
    setFormData({
      patient: rdv.patient,
      medecin: rdv.medecin,
      date: rdv.date,
      heureDebut: rdv.heureDebut,
      dureeMinutes: rdv.dureeMinutes,
      motif: rdv.motif,
      statut: rdv.statut
    });
    setShowModal(true);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir annuler ce rendez-vous ?')) {
      console.log('Annulation du rendez-vous:', id);
    }
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Rendez-vous" />

        <main className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
                Rendez-vous
              </h1>
              <p className="text-[--cabmed-text-secondary]">
                Gestion des rendez-vous du cabinet
              </p>
            </div>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              <Plus size={18} />
              Nouveau rendez-vous
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  placeholder="Rechercher un rendez-vous..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[--cabmed-text-secondary]" size={18} />
              </div>
              <Button variant="ghost">
                <Calendar size={18} />
                {selectedDate === "all" ? "Toutes les dates" : "Aujourd'hui"}
              </Button>
              <Button variant="ghost">
                <Filter size={18} />
                Filtres
              </Button>
            </div>
          </Card>

          {/* Rendez-vous List */}
          <Card title="Liste des rendez-vous" subtitle={`${filtered.length} rendez-vous trouvé(s)`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[--border]">
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Heure</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Patient</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Médecin</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Motif</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Durée</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Statut</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((rdv) => (
                    <tr key={rdv.id} className="border-b border-[--border] hover:bg-[--cabmed-background]">
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {rdv.date}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2 text-sm text-[--cabmed-text-primary]">
                          <Clock size={14} className="text-[--cabmed-text-secondary]" />
                          {rdv.heureDebut} - {rdv.heureFin}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm font-medium text-[--cabmed-text-primary]">
                        {rdv.patient}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <MedecinAvatar initials={rdv.medecinInitiales} color={rdv.medecinCouleur} />
                          <span className="text-sm text-[--cabmed-text-primary]">{rdv.medecin}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {rdv.motif}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-secondary]">
                        {rdv.dureeMinutes} min
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={rdv.statut} />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(rdv)}>
                            <Edit size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(rdv.id)}>
                            <Trash2 size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Statistics Cards */}
          <div className="grid grid-cols-4 gap-6 mt-6">
            <Card className="text-center">
              <div className="text-2xl font-bold text-[--cabmed-primary] mb-1">
                {SAMPLE_RDV.filter(r => r.statut === "PLANIFIÉ").length}
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">Planifiés</div>
            </Card>
            <Card className="text-center">
              <div className="text-2xl font-bold text-[--cabmed-success] mb-1">
                {SAMPLE_RDV.filter(r => r.statut === "CONFIRMÉ").length}
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">Confirmés</div>
            </Card>
            <Card className="text-center">
              <div className="text-2xl font-bold text-[--cabmed-warning] mb-1">
                {SAMPLE_RDV.filter(r => r.statut === "ANNULÉ").length}
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">Annulés</div>
            </Card>
            <Card className="text-center">
              <div className="text-2xl font-bold text-[--cabmed-text-secondary] mb-1">
                {SAMPLE_RDV.filter(r => r.statut === "TERMINÉ").length}
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">Terminés</div>
            </Card>
          </div>
        </main>
      </div>

      {/* Modal de création/modification des rendez-vous */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md">
            <h2 className="text-xl font-semibold text-[--cabmed-text-primary] mb-6">
              {editingRDV ? 'Modifier un rendez-vous' : 'Nouveau rendez-vous'}
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Patient *"
                placeholder="Nom du patient"
                value={formData.patient}
                onChange={(e) => setFormData(prev => ({ ...prev, patient: e.target.value }))}
                required
              />

              <div>
                <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                  Médecin *
                </label>
                <select
                  className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                  value={formData.medecin}
                  onChange={(e) => setFormData(prev => ({ ...prev, medecin: e.target.value }))}
                  required
                >
                  {medecins.map(medecin => (
                    <option key={medecin.nom} value={medecin.nom}>
                      {medecin.nom} - {medecin.specialite}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Date *"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                  required
                />
                <Input
                  label="Heure de début *"
                  type="time"
                  value={formData.heureDebut}
                  onChange={(e) => setFormData(prev => ({ ...prev, heureDebut: e.target.value }))}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                  Durée (minutes) *
                </label>
                <select
                  className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                  value={formData.dureeMinutes}
                  onChange={(e) => setFormData(prev => ({ ...prev, dureeMinutes: parseInt(e.target.value) }))}
                  required
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                  <option value={60}>1 heure</option>
                  <option value={90}>1h30</option>
                  <option value={120}>2 heures</option>
                </select>
              </div>

              <Input
                label="Motif du rendez-vous *"
                placeholder="Ex: Consultation générale, Suivi, Urgence..."
                value={formData.motif}
                onChange={(e) => setFormData(prev => ({ ...prev, motif: e.target.value }))}
                required
              />

              <div>
                <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                  Statut *
                </label>
                <select
                  className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                  value={formData.statut}
                  onChange={(e) => setFormData(prev => ({ ...prev, statut: e.target.value as Statut }))}
                  required
                >
                  <option value="PLANIFIÉ">Planifié</option>
                  <option value="CONFIRMÉ">Confirmé</option>
                  <option value="ANNULÉ">Annulé</option>
                  <option value="TERMINÉ">Terminé</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>
                  Annuler
                </Button>
                <Button type="submit" variant="primary">
                  {editingRDV ? 'Mettre à jour' : 'Créer le rendez-vous'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}