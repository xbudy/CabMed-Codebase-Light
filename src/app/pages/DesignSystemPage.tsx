import { useState } from 'react';
import {
  Button,
  Input,
  Select,
  StatusBadge,
  RoleBadge,
  Card,
  DataTableRow,
  DataTableCell,
  Modal
} from '../components/cabmed';
import { Calendar, UserCircle, Settings, FileText } from 'lucide-react';

export default function DesignSystemPage() {
  const [modalOpen, setModalOpen] = useState(false);

  const statusOptions = [
    { value: 'planifie', label: 'Planifié' },
    { value: 'confirme', label: 'Confirmé' },
    { value: 'termine', label: 'Terminé' }
  ];

  const patients = [
    { id: 1, nom: 'Martin Dubois', date: '08/05/2026 09:00', status: 'CONFIRMÉ' as const, medecin: 'Dr. Laurent' },
    { id: 2, nom: 'Sophie Bernard', date: '08/05/2026 10:30', status: 'PLANIFIÉ' as const, medecin: 'Dr. Moreau' },
    { id: 3, nom: 'Jean Petit', date: '07/05/2026 14:00', status: 'TERMINÉ' as const, medecin: 'Dr. Laurent' },
    { id: 4, nom: 'Marie Lefèvre', date: '06/05/2026 11:00', status: 'ANNULÉ' as const, medecin: 'Dr. Moreau' }
  ];

  return (
    <div className="min-h-screen bg-[--cabmed-background] p-8 pt-[73px]">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl text-[--cabmed-text-primary]">CabMed Design System</h1>
            <p className="text-[--cabmed-text-secondary] mt-1">Système de design pour la gestion de cabinet médical</p>
          </div>
          <div className="flex items-center gap-3">
            <RoleBadge role="MÉDECIN" />
            <Button variant="ghost" size="sm">
              <Settings size={18} />
            </Button>
          </div>
        </div>

        {/* Buttons Section */}
        <Card title="Boutons" subtitle="Trois variantes : primary, secondary et ghost">
          <div className="flex flex-wrap gap-4">
            <Button variant="primary">
              <Calendar size={18} />
              Nouveau rendez-vous
            </Button>
            <Button variant="secondary">
              <UserCircle size={18} />
              Ajouter patient
            </Button>
            <Button variant="ghost">
              <FileText size={18} />
              Voir dossiers
            </Button>
            <Button variant="primary" size="sm">Petit</Button>
            <Button variant="primary" size="lg">Grand</Button>
            <Button variant="primary" disabled>Désactivé</Button>
          </div>
        </Card>

        {/* Form Inputs Section */}
        <Card title="Formulaires" subtitle="Champs de texte et sélecteurs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Nom du patient"
              placeholder="Entrez le nom complet"
            />
            <Input
              label="Téléphone"
              placeholder="+33 6 12 34 56 78"
              type="tel"
            />
            <Select
              label="Statut du rendez-vous"
              options={statusOptions}
            />
            <Input
              label="Email avec erreur"
              placeholder="email@exemple.fr"
              error="Format d'email invalide"
            />
          </div>
        </Card>

        {/* Badges Section */}
        <Card title="Badges" subtitle="Badges de statut et de rôle">
          <div className="space-y-4">
            <div>
              <h4 className="text-sm mb-3 text-[--cabmed-text-secondary]">Statuts de rendez-vous</h4>
              <div className="flex flex-wrap gap-2">
                <StatusBadge status="PLANIFIÉ" />
                <StatusBadge status="CONFIRMÉ" />
                <StatusBadge status="ANNULÉ" />
                <StatusBadge status="TERMINÉ" />
                <StatusBadge status="INACTIF" />
              </div>
            </div>
            <div>
              <h4 className="text-sm mb-3 text-[--cabmed-text-secondary]">Rôles utilisateurs</h4>
              <div className="flex flex-wrap gap-2">
                <RoleBadge role="ADMIN" />
                <RoleBadge role="MÉDECIN" />
                <RoleBadge role="ASSISTANT" />
              </div>
            </div>
          </div>
        </Card>

        {/* Data Table Section */}
        <Card title="Liste des rendez-vous" subtitle="Tableau de données avec survol">
          <div className="bg-[--cabmed-background] rounded-md overflow-hidden">
            <DataTableRow hover={false} className="bg-white font-medium">
              <DataTableCell>Patient</DataTableCell>
              <DataTableCell>Date & Heure</DataTableCell>
              <DataTableCell>Médecin</DataTableCell>
              <DataTableCell>Statut</DataTableCell>
            </DataTableRow>

            {patients.map((patient) => (
              <DataTableRow key={patient.id}>
                <DataTableCell className="font-medium">{patient.nom}</DataTableCell>
                <DataTableCell>{patient.date}</DataTableCell>
                <DataTableCell>{patient.medecin}</DataTableCell>
                <DataTableCell>
                  <StatusBadge status={patient.status} />
                </DataTableCell>
              </DataTableRow>
            ))}
          </div>
        </Card>

        {/* Modal Section */}
        <Card title="Modal" subtitle="Fenêtre modale avec overlay">
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            Ouvrir le modal
          </Button>
        </Card>

        {/* Color Palette */}
        <Card title="Palette de couleurs" subtitle="Tokens de couleur CabMed">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-primary] mb-2"></div>
              <p className="text-xs font-medium">Primary</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#1A4F8A</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-secondary] mb-2"></div>
              <p className="text-xs font-medium">Secondary</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#2E9B8F</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-accent] mb-2"></div>
              <p className="text-xs font-medium">Accent</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#F5A623</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-success] mb-2"></div>
              <p className="text-xs font-medium">Success</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#27AE60</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-warning] mb-2"></div>
              <p className="text-xs font-medium">Warning</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#F39C12</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-error] mb-2"></div>
              <p className="text-xs font-medium">Error</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#E74C3C</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-background] border border-[--border] mb-2"></div>
              <p className="text-xs font-medium">Background</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#F4F6F9</p>
            </div>
            <div>
              <div className="h-20 rounded-md bg-[--cabmed-surface] border border-[--border] mb-2"></div>
              <p className="text-xs font-medium">Surface</p>
              <p className="text-xs text-[--cabmed-text-secondary]">#FFFFFF</p>
            </div>
          </div>
        </Card>

      </div>

      {/* Modal Component */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Confirmer le rendez-vous"
        footer={
          <>
            <Button variant="ghost" onClick={() => setModalOpen(false)}>
              Annuler
            </Button>
            <Button variant="primary" onClick={() => setModalOpen(false)}>
              Confirmer
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-[--cabmed-text-primary]">
            Voulez-vous vraiment confirmer ce rendez-vous pour le patient Martin Dubois ?
          </p>
          <div className="bg-[--cabmed-background] p-4 rounded-md space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-[--cabmed-text-secondary]">Date :</span>
              <span className="font-medium">08/05/2026 à 09:00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[--cabmed-text-secondary]">Médecin :</span>
              <span className="font-medium">Dr. Laurent</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-[--cabmed-text-secondary]">Type :</span>
              <span className="font-medium">Consultation générale</span>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
