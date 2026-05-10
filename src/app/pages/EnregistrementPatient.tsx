import { useState } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input, Select } from '../components/cabmed';
import { User, Calendar, Mail, Phone, MapPin, FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { createPatient } from '../services/api';
import { useNavigate } from 'react-router';

interface PatientFormData {
  nom: string;
  prenom: string;
  dateNaissance: string;
  email: string;
  telephone: string;
  sexe: string;
  adresse: string;
  mutuelle: string;
  medecinTraitant: string;
  antecedents: string;
  allergies: string;
  notes: string;
}

export default function EnregistrementPatient() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [formData, setFormData] = useState<PatientFormData>({
    nom: '',
    prenom: '',
    dateNaissance: '',
    email: '',
    telephone: '',
    sexe: '',
    adresse: '',
    mutuelle: '',
    medecinTraitant: '',
    antecedents: '',
    allergies: '',
    notes: ''
  });

  const [errors, setErrors] = useState<Partial<PatientFormData>>({});

  const handleInputChange = (field: keyof PatientFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Partial<PatientFormData> = {};
    
    if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!formData.prenom.trim()) newErrors.prenom = 'Le prénom est requis';
    if (!formData.dateNaissance) newErrors.dateNaissance = 'La date de naissance est requise';
    if (!formData.sexe) newErrors.sexe = 'Le sexe est requis';
    if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
    if (!formData.telephone.trim()) newErrors.telephone = 'Le téléphone est requis';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    
    if (validateForm()) {
      if (!token) {
        setSubmitError("Vous n'êtes pas authentifié.");
        return;
      }
      
      try {
        setIsSubmitting(true);
        const payload = {
          nom: formData.nom,
          prenom: formData.prenom,
          dateNaissance: formData.dateNaissance,
          sexe: formData.sexe,
          telephone: formData.telephone,
          email: formData.email,
          adresse: formData.adresse,
        };
        
        await createPatient(token, payload);
        alert('Patient enregistré avec succès!');
        navigate('/patients');
      } catch (error) {
        console.error('Erreur lors de la création du patient:', error);
        setSubmitError(error instanceof Error ? error.message : 'Une erreur est survenue lors de l\'enregistrement.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Enregistrement patient" />

        <main className="p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
              Enregistrement d'un nouveau patient
            </h1>
            <p className="text-[--cabmed-text-secondary]">
              Remplissez les informations du patient pour l'ajouter au système
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            {submitError && (
              <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-lg border border-red-200">
                {submitError}
              </div>
            )}
            <div className="grid grid-cols-3 gap-6">
              {/* Informations personnelles */}
              <Card className="col-span-2" title="Informations personnelles">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Input
                      label="Nom *"
                      placeholder="Nom du patient"
                      value={formData.nom}
                      onChange={(e) => handleInputChange('nom', e.target.value)}
                      error={errors.nom}
                    />
                  </div>
                  <div>
                    <Input
                      label="Prénom *"
                      placeholder="Prénom du patient"
                      value={formData.prenom}
                      onChange={(e) => handleInputChange('prenom', e.target.value)}
                      error={errors.prenom}
                    />
                  </div>
                  <div>
                    <Input
                      label="Date de naissance *"
                      type="date"
                      value={formData.dateNaissance}
                      onChange={(e) => handleInputChange('dateNaissance', e.target.value)}
                      error={errors.dateNaissance}
                    />
                  </div>
                  <div>
                    <Select
                      label="Sexe *"
                      value={formData.sexe}
                      onChange={(e) => handleInputChange('sexe', e.target.value)}
                      options={[
                        { value: '', label: 'Sélectionner le sexe' },
                        { value: 'MASCULIN', label: 'Masculin' },
                        { value: 'FEMININ', label: 'Féminin' }
                      ]}
                      className={errors.sexe ? 'border-red-500' : ''}
                    />
                    {errors.sexe && <p className="text-red-500 text-xs mt-1">{errors.sexe}</p>}
                  </div>
                  <div>
                    <Input
                      label="Email *"
                      type="email"
                      placeholder="email@exemple.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      error={errors.email}
                    />
                  </div>
                  <div>
                    <Input
                      label="Téléphone *"
                      placeholder="06 12 34 56 78"
                      value={formData.telephone}
                      onChange={(e) => handleInputChange('telephone', e.target.value)}
                      error={errors.telephone}
                    />
                  </div>
                  <div>
                    <Input
                      label="Adresse"
                      placeholder="123 rue de la Santé, 75000 Paris"
                      value={formData.adresse}
                      onChange={(e) => handleInputChange('adresse', e.target.value)}
                    />
                  </div>
                </div>
              </Card>

              {/* Informations médicales */}
              <Card title="Informations médicales">
                <div className="space-y-4">
                  <Input
                    label="Mutuelle"
                    placeholder="Nom de la mutuelle"
                    value={formData.mutuelle}
                    onChange={(e) => handleInputChange('mutuelle', e.target.value)}
                  />
                  <Input
                    label="Médecin traitant"
                    placeholder="Dr. Nom"
                    value={formData.medecinTraitant}
                    onChange={(e) => handleInputChange('medecinTraitant', e.target.value)}
                  />
                </div>
              </Card>

              {/* Antécédents médicaux */}
              <Card className="col-span-3" title="Antécédents médicaux">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Antécédents
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Antécédents médicaux du patient..."
                      value={formData.antecedents}
                      onChange={(e) => handleInputChange('antecedents', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Allergies
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Allergies connues..."
                      value={formData.allergies}
                      onChange={(e) => handleInputChange('allergies', e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                      Notes additionnelles
                    </label>
                    <textarea
                      className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent resize-none"
                      rows={4}
                      placeholder="Notes supplémentaires..."
                      value={formData.notes}
                      onChange={(e) => handleInputChange('notes', e.target.value)}
                    />
                  </div>
                </div>
              </Card>
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-4 mt-8">
              <Button variant="ghost" type="button" onClick={() => navigate('/patients')} disabled={isSubmitting}>
                Annuler
              </Button>
              <Button variant="primary" type="submit" disabled={isSubmitting}>
                <FileText size={18} />
                {isSubmitting ? 'Enregistrement...' : 'Enregistrer le patient'}
              </Button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
}