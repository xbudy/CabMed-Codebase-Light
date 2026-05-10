import { useState } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { FileText, User, Calendar, Clock, AlertCircle, Save, Send } from 'lucide-react';

interface ConsultationFormData {
  patientId: string;
  patientName: string;
  date: string;
  motif: string;
  typeConsultation: 'PRESENTIEL' | 'EN_LIGNE' | 'URGENCE';
  symptomes: string;
  signesCliniques: string;
  diagnostic: string;
  typeDiagnostic: 'INTERNE' | 'EXTERNE';
  origineDiagnostic: 'CABINET' | 'LABORATOIRE' | 'HOPITAL';
  traitement: string;
  observations: string;
  prochainRdv: string;
  ordonnance: boolean;
  medecinId: string;
  medecinNom: string;
}

export default function FormulaireDeConsultation() {
  const [formData, setFormData] = useState<ConsultationFormData>({
    patientId: '',
    patientName: '',
    date: '',
    motif: '',
    typeConsultation: 'PRESENTIEL',
    symptomes: '',
    signesCliniques: '',
    diagnostic: '',
    typeDiagnostic: 'INTERNE',
    origineDiagnostic: 'CABINET',
    traitement: '',
    observations: '',
    prochainRdv: '',
    ordonnance: false,
    medecinId: '1',
    medecinNom: 'Dr. Martin'
  });

  const [errors, setErrors] = useState<Partial<ConsultationFormData>>({});

  const handleInputChange = (field: keyof ConsultationFormData, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<ConsultationFormData> = {};
    
    if (!formData.patientName.trim()) newErrors.patientName = 'Le nom du patient est requis';
    if (!formData.date) newErrors.date = 'La date est requise';
    if (!formData.motif.trim()) newErrors.motif = 'Le motif est requis';
    if (!formData.symptomes.trim()) newErrors.symptomes = 'Les symptômes sont requis';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      console.log('Formulaire soumis:', formData);
      alert('Consultation enregistrée avec succès!');
    }
  };

  const handleSave = () => {
    console.log('Brouillon sauvegardé:', formData);
    alert('Brouillon sauvegardé!');
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Formulaire de consultation" />

        <main className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
              Nouvelle consultation
            </h1>
            <p className="text-[--cabmed-text-secondary]">
              Remplissez les informations de la consultation médicale
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-3 gap-6">
              {/* Informations patient */}
              <Card className="col-span-1" title="Informations patient">
                <div className="space-y-4">
                  <Input
                    label="Nom du patient *"
                    placeholder="Nom du patient"
                    value={formData.patientName}
                    onChange={(e) => handleInputChange('patientName', e.target.value)}
                    error={errors.patientName}
                  />
                  <Input
                    label="Date de consultation *"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    error={errors.date}
                  />
                  <Input
                    label="Motif de consultation *"
                    placeholder="Ex: Douleurs abdominales"
                    value={formData.motif}
                    onChange={(e) => handleInputChange('motif', e.target.value)}
                    error={errors.motif}
                  />
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Type de consultation *
                    </label>
                    <select
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                      value={formData.typeConsultation}
                      onChange={(e) => handleInputChange('typeConsultation', e.target.value)}
                    >
                      <option value="PRESENTIEL">Présentiel</option>
                      <option value="EN_LIGNE">En ligne</option>
                      <option value="URGENCE">Urgence</option>
                    </select>
                  </div>
                </div>
              </Card>

              {/* Symptômes et diagnostic */}
              <Card className="col-span-2" title="Examen médical">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Symptômes décrits par le patient *
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={3}
                      placeholder="Symptômes décrits par le patient (douleur, fatigue, nausées...)"
                      value={formData.symptomes}
                      onChange={(e) => handleInputChange('symptomes', e.target.value)}
                    />
                    {errors.symptomes && (
                      <p className="mt-1 text-sm text-red-600">{errors.symptomes}</p>
                    )}
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Signes cliniques observés
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={3}
                      placeholder="Signes cliniques observés (température, tension, examen physique...)"
                      value={formData.signesCliniques}
                      onChange={(e) => handleInputChange('signesCliniques', e.target.value)}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Diagnostic *
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={3}
                      placeholder="Diagnostic établi..."
                      value={formData.diagnostic}
                      onChange={(e) => handleInputChange('diagnostic', e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                        Type de diagnostic
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                        value={formData.typeDiagnostic}
                        onChange={(e) => handleInputChange('typeDiagnostic', e.target.value)}
                      >
                        <option value="INTERNE">Interne (réalisé au cabinet)</option>
                        <option value="EXTERNE">Externe (nécessite analyse complémentaire)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                        Origine du diagnostic
                      </label>
                      <select
                        className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                        value={formData.origineDiagnostic}
                        onChange={(e) => handleInputChange('origineDiagnostic', e.target.value)}
                      >
                        <option value="CABINET">Cabinet médical</option>
                        <option value="LABORATOIRE">Laboratoire d'analyses</option>
                        <option value="HOPITAL">Hôpital / centre d'imagerie</option>
                      </select>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Traitement */}
              <Card className="col-span-3" title="Traitement et suivi">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Traitement prescrit
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Traitement et médicaments prescrits..."
                      value={formData.traitement}
                      onChange={(e) => handleInputChange('traitement', e.target.value)}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Observations supplémentaires
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Notes et observations..."
                      value={formData.observations}
                      onChange={(e) => handleInputChange('observations', e.target.value)}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                  <Input
                    label="Prochain rendez-vous"
                    type="date"
                    value={formData.prochainRdv}
                    onChange={(e) => handleInputChange('prochainRdv', e.target.value)}
                  />
                  
                  <div className="flex items-center gap-3 pt-6">
                    <input
                      type="checkbox"
                      id="ordonnance"
                      checked={formData.ordonnance}
                      onChange={(e) => handleInputChange('ordonnance', e.target.checked)}
                      className="w-4 h-4 text-[--cabmed-primary] border-[--border] rounded focus:ring-[--cabmed-primary]"
                    />
                    <label htmlFor="ordonnance" className="text-sm text-[--cabmed-text-primary]">
                      Générer une ordonnance
                    </label>
                  </div>
                </div>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mt-8">
              <div className="flex gap-4">
                <Button variant="ghost" type="button" onClick={handleSave}>
                  <Save size={18} />
                  Sauvegarder le brouillon
                </Button>
              </div>
              
              <div className="flex gap-4">
                <Button variant="ghost" type="button">
                  Annuler
                </Button>
                <Button variant="primary" type="submit">
                  <Send size={18} />
                  Enregistrer la consultation
                </Button>
              </div>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}