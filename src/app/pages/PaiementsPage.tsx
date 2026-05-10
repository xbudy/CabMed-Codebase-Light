import { useState } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { StatusBadge } from '../components/cabmed/StatusBadge';
import { Search, Plus, Filter, CreditCard, Edit, Eye, Calendar, User, DollarSign, Receipt } from 'lucide-react';

interface Paiement {
  id: string;
  reference: string; // Référence unique automatique
  consultationId: string; // Association obligatoire
  patient: string;
  montant: number;
  montantPaye: number; // Montant déjà payé
  montantRestant: number; // Montant restant à payer
  dateCreation: string;
  datePaiement?: string;
  methode: 'CARTE_BANCAIRE' | 'ESPECES' | 'CHEQUE' | 'VIREMENT';
  statut: 'EN_ATTENTE' | 'PARTIELLEMENT_PAYE' | 'PAYE' | 'REMBOURSE';
  typePaiement: 'TOTAL' | 'PARTIEL' | 'ACOMPTE';
  description: string;
  factureId?: string;
}

const MOCK_PAIEMENTS: Paiement[] = [
  {
    id: 'PAY-001',
    reference: 'PAY-2026-0507-001',
    consultationId: 'CONS-001',
    patient: 'M. Dupont Ahmed',
    montant: 300.00,
    montantPaye: 300.00,
    montantRestant: 0.00,
    dateCreation: '07/05/2026',
    datePaiement: '07/05/2026',
    methode: 'CARTE_BANCAIRE',
    statut: 'PAYE',
    typePaiement: 'TOTAL',
    description: 'Consultation générale',
    factureId: 'FAC-001'
  },
  {
    id: 'PAY-002',
    reference: 'PAY-2026-0506-002',
    consultationId: 'CONS-002',
    patient: 'Mme. Benali Fatima',
    montant: 250.00,
    montantPaye: 250.00,
    montantRestant: 0.00,
    dateCreation: '06/05/2026',
    datePaiement: '06/05/2026',
    methode: 'ESPECES',
    statut: 'PAYE',
    typePaiement: 'TOTAL',
    description: 'Suivi cardiologique',
    factureId: 'FAC-002'
  },
  {
    id: 'PAY-003',
    reference: 'PAY-2026-0505-003',
    consultationId: 'CONS-003',
    patient: 'M. Amrani Karim',
    montant: 400.00,
    montantPaye: 150.00,
    montantRestant: 250.00,
    dateCreation: '05/05/2026',
    methode: 'CHEQUE',
    statut: 'PARTIELLEMENT_PAYE',
    typePaiement: 'ACOMPTE',
    description: 'Consultation urgente + actes'
  },
  {
    id: 'PAY-004',
    reference: 'PAY-2026-0504-004',
    consultationId: 'CONS-004',
    patient: 'M. Cohen Michel',
    montant: 600.00,
    montantPaye: 0.00,
    montantRestant: 600.00,
    dateCreation: '04/05/2026',
    methode: 'VIREMENT',
    statut: 'EN_ATTENTE',
    typePaiement: 'TOTAL',
    description: 'Bilan annuel complet'
  },
  {
    id: 'PAY-005',
    reference: 'PAY-2026-0503-005',
    consultationId: 'CONS-005',
    patient: 'Mme. Martin Laura',
    montant: 300.00,
    montantPaye: 300.00,
    montantRestant: 0.00,
    dateCreation: '03/05/2026',
    datePaiement: '03/05/2026',
    methode: 'CARTE_BANCAIRE',
    statut: 'REMBOURSE',
    typePaiement: 'TOTAL',
    description: 'Consultation générale',
    factureId: 'FAC-005'
  }
];

export default function PaiementsPage() {
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [selectedPaiement, setSelectedPaiement] = useState<Paiement | null>(null);
  const [editingPaiement, setEditingPaiement] = useState<Paiement | null>(null);
  const [formData, setFormData] = useState({
    consultationId: '',
    patient: '',
    montant: '',
    date: '',
    methode: 'CARTE_BANCAIRE' as Paiement['methode'],
    statut: 'EN_ATTENTE' as Paiement['statut'],
    description: ''
  });

  const methodesPaiement = [
    { value: 'CARTE_BANCAIRE', label: 'Carte bancaire' },
    { value: 'ESPECES', label: 'Espèces' },
    { value: 'CHEQUE', label: 'Chèque' },
    { value: 'VIREMENT', label: 'Virement bancaire' }
  ];

  const filtered = MOCK_PAIEMENTS.filter(paiement => 
    paiement.patient.toLowerCase().includes(search.toLowerCase()) ||
    paiement.id.toLowerCase().includes(search.toLowerCase()) ||
    paiement.consultationId.toLowerCase().includes(search.toLowerCase())
  );

  const totalEnAttente = MOCK_PAIEMENTS
    .filter(p => p.statut === 'EN_ATTENTE')
    .reduce((sum, p) => sum + p.montant, 0);

  const totalPaye = MOCK_PAIEMENTS
    .filter(p => p.statut === 'PAYE')
    .reduce((sum, p) => sum + p.montant, 0);

  const handleView = (paiement: Paiement) => {
    setSelectedPaiement(paiement);
  };

  const handleEdit = (paiement: Paiement) => {
    setEditingPaiement(paiement);
    setFormData({
      consultationId: paiement.consultationId,
      patient: paiement.patient,
      montant: paiement.montant.toString(),
      date: paiement.dateCreation,
      methode: paiement.methode,
      statut: paiement.statut,
      description: paiement.description
    });
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Paiement soumis:', formData);
    setShowModal(false);
    setEditingPaiement(null);
    setFormData({
      consultationId: '',
      patient: '',
      montant: '',
      date: '',
      methode: 'CARTE_BANCAIRE',
      statut: 'EN_ATTENTE',
      description: ''
    });
  };

  const generateFacture = (paiement: Paiement) => {
    console.log('Génération de la facture pour:', paiement.id);
    alert('Facture générée pour le paiement ' + paiement.id);
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Paiements" />

        <main className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
                Paiements
              </h1>
              <p className="text-[--cabmed-text-secondary]">
                Gestion des paiements et facturation
              </p>
            </div>
            <Button variant="primary" onClick={() => setShowModal(true)}>
              <Plus size={18} />
              Enregistrer un paiement
            </Button>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-full mx-auto mb-3">
                <DollarSign className="text-yellow-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-[--cabmed-warning] mb-1">
                {totalEnAttente.toFixed(2)} MAD
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">En attente</div>
            </Card>
            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-3">
                <DollarSign className="text-green-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-[--cabmed-success] mb-1">
                {totalPaye.toFixed(2)} MAD
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">Payés</div>
            </Card>
            <Card className="text-center">
              <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mx-auto mb-3">
                <Receipt className="text-blue-600" size={24} />
              </div>
              <div className="text-2xl font-bold text-[--cabmed-primary] mb-1">
                {MOCK_PAIEMENTS.length}
              </div>
              <div className="text-sm text-[--cabmed-text-secondary]">Total paiements</div>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  placeholder="Rechercher un paiement..."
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

          {/* Paiements List */}
          <Card title="Historique des paiements" subtitle={`${filtered.length} paiement(s) trouvé(s)`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[--border]">
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Référence</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Consultation</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Patient</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Montant total</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Montant payé</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Restant</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Type paiement</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Statut</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((paiement) => (
                    <tr key={paiement.id} className="border-b border-[--border] hover:bg-[--cabmed-background]">
                      <td className="py-3 px-4 font-medium text-[--cabmed-text-primary]">
                        {paiement.reference}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-secondary]">
                        {paiement.consultationId}
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {paiement.patient}
                      </td>
                      <td className="px-3 py-4 text-sm font-semibold text-[--cabmed-text-primary]">
                        {paiement.montant.toFixed(2)} MAD
                      </td>
                      <td className="px-3 py-4 text-sm font-medium text-[--cabmed-success]">
                        {paiement.montantPaye.toFixed(2)} MAD
                      </td>
                      <td className="px-3 py-4 text-sm font-medium text-[--cabmed-warning]">
                        {paiement.montantRestant.toFixed(2)} MAD
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          {paiement.typePaiement}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={paiement.statut} />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleView(paiement)}>
                            <Eye size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(paiement)}>
                            <Edit size={16} />
                          </Button>
                          {paiement.statut === 'PAYE' && (
                            <Button variant="ghost" size="sm" onClick={() => generateFacture(paiement)}>
                              <Receipt size={16} />
                            </Button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Modal d'enregistrement de paiement */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="w-full max-w-md">
                <h2 className="text-xl font-semibold text-[--cabmed-text-primary] mb-6">
                  {editingPaiement ? 'Modifier un paiement' : 'Enregistrer un paiement'}
                </h2>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input
                    label="ID Consultation *"
                    placeholder="CONS-XXX"
                    value={formData.consultationId}
                    onChange={(e) => setFormData(prev => ({ ...prev, consultationId: e.target.value }))}
                    required
                  />

                  <Input
                    label="Patient *"
                    placeholder="Nom du patient"
                    value={formData.patient}
                    onChange={(e) => setFormData(prev => ({ ...prev, patient: e.target.value }))}
                    required
                  />

                  <Input
                    label="Montant (MAD) *"
                    type="number"
                    step="0.01"
                    placeholder="300.00"
                    value={formData.montant}
                    onChange={(e) => setFormData(prev => ({ ...prev, montant: e.target.value }))}
                    required
                  />

                  <Input
                    label="Date *"
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                    required
                  />

                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Méthode de paiement *
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                      value={formData.methode}
                      onChange={(e) => setFormData(prev => ({ ...prev, methode: e.target.value as Paiement['methode'] }))}
                      required
                    >
                      {methodesPaiement.map(methode => (
                        <option key={methode.value} value={methode.value}>
                          {methode.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Statut *
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                      value={formData.statut}
                      onChange={(e) => setFormData(prev => ({ ...prev, statut: e.target.value as Paiement['statut'] }))}
                      required
                    >
                      <option value="EN_ATTENTE">En attente</option>
                      <option value="PAYE">Payé</option>
                      <option value="REMBOURSE">Remboursé</option>
                    </select>
                  </div>

                  <Input
                    label="Description"
                    placeholder="Type de consultation ou acte..."
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  />

                  <div className="flex gap-3 pt-4">
                    <Button type="button" variant="ghost" onClick={() => setShowModal(false)}>
                      Annuler
                    </Button>
                    <Button type="submit" variant="primary">
                      {editingPaiement ? 'Mettre à jour' : 'Enregistrer'}
                    </Button>
                  </div>
                </form>
              </Card>
            </div>
          )}

          {/* Modal de visualisation */}
          {selectedPaiement && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <Card className="w-full max-w-md">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold text-[--cabmed-text-primary]">
                    Détail du paiement
                  </h2>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedPaiement(null)}>
                    ✕
                  </Button>
                </div>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">ID:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedPaiement.id}</p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Consultation:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedPaiement.consultationId}</p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Patient:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedPaiement.patient}</p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Date:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedPaiement.dateCreation}</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-[--cabmed-text-secondary]">Montant:</span>
                    <p className="text-2xl font-bold text-[--cabmed-primary]">
                      {selectedPaiement.montant.toFixed(2)} MAD
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Méthode:</span>
                      <p className="text-[--cabmed-text-primary]">
                        {methodesPaiement.find(m => m.value === selectedPaiement.methode)?.label}
                      </p>
                    </div>
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Statut:</span>
                      <StatusBadge status={selectedPaiement.statut} />
                    </div>
                  </div>

                  {selectedPaiement.description && (
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Description:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedPaiement.description}</p>
                    </div>
                  )}

                  {selectedPaiement.factureId && (
                    <div>
                      <span className="font-medium text-[--cabmed-text-secondary]">Facture:</span>
                      <p className="text-[--cabmed-text-primary]">{selectedPaiement.factureId}</p>
                    </div>
                  )}

                  <div className="flex gap-3 pt-4">
                    {selectedPaiement.statut === 'PAYE' && (
                      <Button variant="primary" onClick={() => generateFacture(selectedPaiement)}>
                        <Receipt size={18} />
                        Générer facture
                      </Button>
                    )}
                    <Button variant="ghost" onClick={() => setSelectedPaiement(null)}>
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
