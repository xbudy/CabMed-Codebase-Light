import { useState } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { StatusBadge } from '../components/cabmed/StatusBadge';
import { Search, Plus, Filter, FileText, Download, Edit, Eye, Calendar, User } from 'lucide-react';

interface Ordonnance {
  id: string;
  reference: string; // Référence unique automatique
  consultationId: string; // Association obligatoire
  patient: string;
  medecin: string;
  dateCreation: string;
  dateValidation?: string;
  dateImpression?: string;
  medicaments: Medicament[];
  statut: 'BROUILLON' | 'VALIDEE' | 'IMPRIMEE';
  observations?: string;
  totalMedicaments: number;
}

interface Medicament {
  id: string;
  nom: string;
  dosage: string;
  frequence: string;
  duree: string;
  instructions?: string;
}

const MOCK_ORDONNANCES: Ordonnance[] = [
  {
    id: 'ORD-001',
    reference: 'ORD-2026-0507-001',
    consultationId: 'CONS-001',
    patient: 'M. Dupont Ahmed',
    medecin: 'Dr. Martin',
    dateCreation: '07/05/2026',
    dateValidation: '07/05/2026',
    statut: 'VALIDEE',
    medicaments: [
      {
        id: 'MED-001',
        nom: 'Amoxicilline 500mg',
        dosage: '500mg',
        frequence: '3 fois par jour',
        duree: '7 jours',
        instructions: 'Prendre pendant les repas'
      },
      {
        id: 'MED-002',
        nom: 'Paracétamol 1000mg',
        dosage: '1000mg',
        frequence: 'Si douleur',
        duree: '5 jours',
        instructions: 'Maximum 4 prises par jour'
      }
    ],
    observations: 'Traitement pour infection respiratoire',
    totalMedicaments: 2
  },
  {
    id: 'ORD-002',
    reference: 'ORD-2026-0506-002',
    consultationId: 'CONS-002',
    patient: 'Mme. Benali Fatima',
    medecin: 'Dr. Moreau',
    dateCreation: '06/05/2026',
    dateValidation: '06/05/2026',
    dateImpression: '06/05/2026',
    statut: 'IMPRIMEE',
    medicaments: [
      {
        id: 'MED-003',
        nom: 'Lisinopril 10mg',
        dosage: '10mg',
        frequence: '1 fois par jour',
        duree: '30 jours',
        instructions: 'Prendre le matin'
      }
    ],
    totalMedicaments: 1
  },
  {
    id: 'ORD-003',
    reference: 'ORD-2026-0505-003',
    consultationId: 'CONS-003',
    patient: 'M. Amrani Karim',
    medecin: 'Dr. Martin',
    dateCreation: '05/05/2026',
    statut: 'BROUILLON',
    medicaments: [
      {
        id: 'MED-004',
        nom: 'Ibuprofène 400mg',
        dosage: '400mg',
        frequence: '2 fois par jour',
        duree: '3 jours',
        instructions: 'Prendre après les repas'
      }
    ],
    totalMedicaments: 1
  }
];

export default function OrdonnancesPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedOrdonnance, setSelectedOrdonnance] = useState<Ordonnance | null>(null);
  const [formData, setFormData] = useState({
    patient: '',
    consultationId: '',
    medicaments: [{ nom: '', dosage: '', frequence: '', duree: '', instructions: '' }],
    observations: ''
  });

  const filtered = MOCK_ORDONNANCES.filter(ord => 
    ord.patient.toLowerCase().includes(search.toLowerCase()) ||
    ord.medecin.toLowerCase().includes(search.toLowerCase()) ||
    ord.id.toLowerCase().includes(search.toLowerCase())
  );

  const handleView = (ordonnance: Ordonnance) => {
    setSelectedOrdonnance(ordonnance);
  };

  const handleEdit = (ordonnance: Ordonnance) => {
    setFormData({
      patient: ordonnance.patient,
      consultationId: ordonnance.consultationId,
      medicaments: ordonnance.medicaments.map(med => ({ ...med })),
      observations: ordonnance.observations || ''
    });
    setShowModal(true);
  };

  const handlePrint = (ordonnance: Ordonnance) => {
    console.log('Impression de l\'ordonnance:', ordonnance.id);
    alert('Impression de l\'ordonnance ' + ordonnance.id);
  };

  const addMedicament = () => {
    setFormData(prev => ({
      ...prev,
      medicaments: [...prev.medicaments, { nom: '', dosage: '', frequence: '', duree: '', instructions: '' }]
    }));
  };

  const removeMedicament = (index: number) => {
    setFormData(prev => ({
      ...prev,
      medicaments: prev.medicaments.filter((_, i) => i !== index)
    }));
  };

  const updateMedicament = (index: number, field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      medicaments: prev.medicaments.map((med, i) => 
        i === index ? { ...med, [field]: value } : med
      )
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Ordonnance soumise:', formData);
    setShowModal(false);
    setFormData({
      patient: '',
      consultationId: '',
      medicaments: [{ nom: '', dosage: '', frequence: '', duree: '', instructions: '' }],
      observations: ''
    });
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Ordonnances" />

        <main className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
                Ordonnances
              </h1>
              <p className="text-[--cabmed-text-secondary]">
                Gestion des ordonnances médicales
              </p>
            </div>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              <Plus size={18} />
              Nouvelle ordonnance
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  placeholder="Rechercher une ordonnance..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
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

          {/* Ordonnances List */}
          <Card title="Liste des ordonnances" subtitle={`${filtered.length} ordonnance(s) trouvée(s)`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[--border]">
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Référence</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Consultation</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Patient</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Médecin</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Date création</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Médicaments</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Statut</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((ordonnance) => (
                    <tr key={ordonnance.id} className="border-b border-[--border] hover:bg-[--cabmed-background]">
                      <td className="py-3 px-4 font-medium text-[--cabmed-text-primary]">
                        {ordonnance.reference}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-secondary]">
                        {ordonnance.consultationId}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {ordonnance.patient}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {ordonnance.medecin}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {ordonnance.dateCreation}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {ordonnance.totalMedicaments} médicament(s)
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={ordonnance.statut} />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleView(ordonnance)}>
                            <Eye size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(ordonnance)}>
                            <Edit size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handlePrint(ordonnance)}>
                            <Download size={16} />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Modal de création d'ordonnance */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                <h2 className="text-xl font-semibold text-[--cabmed-text-primary] mb-6">
                  Nouvelle ordonnance
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Patient *"
                      placeholder="Nom du patient"
                      value={formData.patient}
                      onChange={(e) => setFormData(prev => ({ ...prev, patient: e.target.value }))}
                      required
                    />
                    <Input
                      label="ID Consultation *"
                      placeholder="CONS-XXX"
                      value={formData.consultationId}
                      onChange={(e) => setFormData(prev => ({ ...prev, consultationId: e.target.value }))}
                      required
                    />
                  </div>

                  {/* Médicaments */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <label className="text-sm font-medium text-[--cabmed-text-primary]">
                        Médicaments prescrits *
                      </label>
                      <Button type="button" variant="ghost" size="sm" onClick={addMedicament}>
                        <Plus size={16} />
                        Ajouter un médicament
                      </Button>
                    </div>
                    
                    <div className="space-y-4">
                      {formData.medicaments.map((medicament, index) => (
                        <Card key={index} className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-[--cabmed-text-primary]">
                              Médicament {index + 1}
                            </span>
                            {formData.medicaments.length > 1 && (
                              <Button 
                                type="button" 
                                variant="ghost" 
                                size="sm" 
                                onClick={() => removeMedicament(index)}
                              >
                                <Trash2 size={16} />
                              </Button>
                            )}
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <Input
                              label="Nom du médicament *"
                              placeholder="Ex: Amoxicilline 500mg"
                              value={medicament.nom}
                              onChange={(e) => updateMedicament(index, 'nom', e.target.value)}
                              required
                            />
                            <Input
                              label="Dosage *"
                              placeholder="Ex: 500mg"
                              value={medicament.dosage}
                              onChange={(e) => updateMedicament(index, 'dosage', e.target.value)}
                              required
                            />
                            <Input
                              label="Fréquence *"
                              placeholder="Ex: 3 fois par jour"
                              value={medicament.frequence}
                              onChange={(e) => updateMedicament(index, 'frequence', e.target.value)}
                              required
                            />
                            <Input
                              label="Durée *"
                              placeholder="Ex: 7 jours"
                              value={medicament.duree}
                              onChange={(e) => updateMedicament(index, 'duree', e.target.value)}
                              required
                            />
                          </div>
                          
                          <div className="mt-3">
                            <Input
                              label="Instructions spécifiques"
                              placeholder="Ex: Prendre pendant les repas"
                              value={medicament.instructions}
                              onChange={(e) => updateMedicament(index, 'instructions', e.target.value)}
                            />
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Observations
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={3}
                      placeholder="Observations supplémentaires..."
                      value={formData.observations}
                      onChange={(e) => setFormData(prev => ({ ...prev, observations: e.target.value }))}
                    />
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>
                      Annuler
                    </Button>
                    <Button type="submit" variant="primary">
                      Créer l'ordonnance
                    </Button>
                  </div>
                </form>
              </Card>
            </div>
          )}

          {/* Modal de visualisation */}
          {selectedOrdonnance && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="w-full max-w-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-[--cabmed-text-primary]">
                    Ordonnance {selectedOrdonnance.id}
                  </h2>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedOrdonnance(null)}>
                    ✕
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Patient:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedOrdonnance.patient}</p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Médecin:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedOrdonnance.medecin}</p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Date:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedOrdonnance.date}</p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Statut:</span>
                      <StatusBadge status={selectedOrdonnance.statut} />
                    </div>
                  </div>

                  {selectedOrdonnance.observations && (
                    <div>
                      <h3 className="font-medium text-[--cabmed-text-secondary] mb-2">Observations</h3>
                      <p className="text-[--cabmed-text-primary]">{selectedOrdonnance.observations}</p>
                    </div>
                  )}

                  <div>
                    <h3 className="font-medium text-[--cabmed-text-secondary] mb-3">Médicaments prescrits</h3>
                    <div className="space-y-3">
                      {selectedOrdonnance.medicaments.map((medicament) => (
                        <Card key={medicament.id} className="p-3">
                          <div className="font-medium text-[--cabmed-text-primary] mb-2">
                            {medicament.nom}
                          </div>
                          <div className="text-sm text-[--cabmed-text-secondary] space-y-1">
                            <p><span className="font-medium">Dosage:</span> {medicament.dosage}</p>
                            <p><span className="font-medium">Fréquence:</span> {medicament.frequence}</p>
                            <p><span className="font-medium">Durée:</span> {medicament.duree}</p>
                            {medicament.instructions && (
                              <p><span className="font-medium">Instructions:</span> {medicament.instructions}</p>
                            )}
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button variant="primary" onClick={() => handlePrint(selectedOrdonnance)}>
                      <Download size={18} />
                      Imprimer
                    </Button>
                    <Button variant="ghost" onClick={() => setSelectedOrdonnance(null)}>
                      Fermer
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
