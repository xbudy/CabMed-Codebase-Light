import { useState, useEffect } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { StatusBadge } from '../components/cabmed/StatusBadge';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2, User, Mail, Phone, Stethoscope } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { createPersonnel, updatePersonnel, deletePersonnel, getPersonnel } from '../services/api';
import type { Personnel, PersonnelCreatePayload } from '../types';

function mapBackendUserToPersonnel(u: any): Personnel {
  const roleName = u.roles && u.roles.length > 0 ? u.roles[0].name : 'UTILISATEUR';
  return {
    id: u.id,
    nom: '', // Backend doesn't provide nom
    prenom: u.username || 'Utilisateur', // Use username as fallback
    role: roleName,
    specialite: '',
    telephone: '',
    email: u.email || '',
    actif: u.enabled ?? true,
    dateEmbauche: ''
  };
}



function Avatar({ nom, prenom, role }: { nom: string; prenom: string; role: string }) {
  const colors = {
    MEDECIN: 'bg-blue-500',
    ASSISTANT: 'bg-green-500',
    SECRETAIRE: 'bg-purple-500'
  };

  const icons = {
    MEDECIN: <Stethoscope size={20} className="text-white" />,
    ASSISTANT: <User size={20} className="text-white" />,
    SECRETAIRE: <User size={20} className="text-white" />
  };

  return (
    <div className={`w-12 h-12 rounded-full ${colors[role as keyof typeof colors]} flex items-center justify-center text-white font-bold flex-shrink-0`}>
      {icons[role as keyof typeof icons]}
    </div>
  );
}

export default function PersonnelPage() {
  const { token, user } = useAuth();
  const [personnelList, setPersonnelList] = useState<Personnel[]>([]);
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPersonnel, setEditingPersonnel] = useState<Personnel | null>(null);
  const [formData, setFormData] = useState<Partial<PersonnelCreatePayload>>({
    username: '',
    password: '',
    nom: '',
    prenom: '',
    role: 'MEDECIN',
    specialite: '',
    telephone: '',
    email: '',
    actif: true
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (token) {
      getPersonnel(token, 0, 100)
        .then((res: any) => {
          const data = Array.isArray(res) ? res : (res.content || []);
          setPersonnelList(data.map(mapBackendUserToPersonnel));
        })
        .catch(console.error);
    }
  }, [token]);

  const filtered = personnelList.filter(p =>
    (p.nom || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.prenom || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.role || '').toLowerCase().includes(search.toLowerCase()) ||
    (p.specialite && p.specialite.toLowerCase().includes(search.toLowerCase()))
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    try {
      if (!token) {
        throw new Error('Authentification requise');
      }

      if (editingPersonnel) {
        await updatePersonnel(token, editingPersonnel.id, formData);
      } else {
        const payload: any = {
          username: formData.username,
          password: formData.password,
          email: formData.email,
          role: formData.role,
        };
        await createPersonnel(token, payload);
      }

      setShowAddModal(false);
      setEditingPersonnel(null);
      setFormData({
        username: '',
        password: '',
        nom: '',
        prenom: '',
        role: 'MEDECIN',
        specialite: '',
        telephone: '',
        email: '',
        actif: true
      });

      // Refresh list
      if (token) {
        getPersonnel(token, 0, 100)
          .then((res: any) => {
            const data = Array.isArray(res) ? res : (res.content || []);
            setPersonnelList(data.map(mapBackendUserToPersonnel));
          })
          .catch(console.error);
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Une erreur est survenue');
      console.error('Erreur lors de la soumission:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (personnel: Personnel) => {
    setEditingPersonnel(personnel);
    setFormData({
      nom: personnel.nom,
      prenom: personnel.prenom,
      role: personnel.role,
      specialite: personnel.specialite,
      telephone: personnel.telephone,
      email: personnel.email,
      actif: personnel.actif
    });
    setShowAddModal(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce membre du personnel ?')) {
      try {
        if (!token) {
          throw new Error('Authentification requise');
        }
        await deletePersonnel(token, id);

        // Refresh list
        if (token) {
          getPersonnel(token, 0, 100)
            .then((res: any) => {
              const data = Array.isArray(res) ? res : (res.content || []);
              setPersonnelList(data.map(mapBackendUserToPersonnel));
            })
            .catch(console.error);
        }
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert(error instanceof Error ? error.message : 'Une erreur est survenue lors de la suppression');
      }
    }
  };

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Personnel" />

        <main className="p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
                Personnel du cabinet
              </h1>
              <p className="text-[--cabmed-text-secondary]">
                Gestion des médecins et assistants médicaux
              </p>
            </div>
            <Button variant="primary" onClick={() => setShowAddModal(true)}>
              <Plus size={18} />
              Ajouter un membre
            </Button>
          </div>

          {/* Search and Filters */}
          <Card className="mb-6">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Input
                  placeholder="Rechercher un membre du personnel..."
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

          {/* Personnel List */}
          <Card title="Liste du personnel" subtitle={`${filtered.length} membre(s) trouvé(s)`}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[--border]">
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Membre</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Rôle</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Spécialité</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Contact</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Date d'embauche</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Statut</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-[--cabmed-text-secondary]">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((personnel) => (
                    <tr key={personnel.id} className="border-b border-[--border] hover:bg-[--cabmed-background]">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <Avatar nom={personnel.nom} prenom={personnel.prenom} role={personnel.role} />
                          <div>
                            <div className="font-medium text-[--cabmed-text-primary]">
                              {personnel.prenom} {personnel.nom}
                            </div>
                            <div className="text-sm text-[--cabmed-text-secondary]">
                              {personnel.id}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">
                          {personnel.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {personnel.specialite || '-'}
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm">
                          <div className="flex items-center gap-1 text-[--cabmed-text-primary]">
                            <Phone size={14} />
                            {personnel.telephone}
                          </div>
                          <div className="flex items-center gap-1 text-[--cabmed-text-secondary]">
                            <Mail size={14} />
                            {personnel.email}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-[--cabmed-text-primary]">
                        {personnel.dateEmbauche}
                      </td>
                      <td className="py-3 px-4">
                        <StatusBadge status={personnel.actif ? "ACTIF" : "INACTIF"} />
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="sm" onClick={() => handleEdit(personnel)}>
                            <Edit size={16} />
                          </Button>
                          <Button variant="ghost" size="sm" onClick={() => handleDelete(personnel.id)}>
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
        </main>
      </div>

      {/* Modal d'ajout/modification */}
      {showAddModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowAddModal(false);
              setEditingPersonnel(null);
            }
          }}
        >
          <Card className="w-full max-w-md">
            <h2 className="text-xl font-semibold text-[--cabmed-text-primary] mb-6">
              {editingPersonnel ? 'Modifier un membre' : 'Ajouter un membre'}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              {submitError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-700">{submitError}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Nom d'utilisateur *"
                  placeholder="Nom d'utilisateur"
                  value={formData.username || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, username: e.target.value }))}
                  required={!editingPersonnel}
                />
                {!editingPersonnel && (
                  <Input
                    label="Mot de passe *"
                    type="password"
                    placeholder="Mot de passe"
                    value={formData.password || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                    required={!editingPersonnel}
                  />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Prénom"
                  placeholder="Prénom"
                  value={formData.prenom || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, prenom: e.target.value }))}
                />
                <Input
                  label="Nom"
                  placeholder="Nom"
                  value={formData.nom || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, nom: e.target.value }))}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[--cabmed-text-primary] mb-2">
                  Rôle *
                </label>
                <select
                  className="w-full px-3 py-2 border border-[--border] rounded-lg focus:outline-none focus:ring-2 focus:ring-[--cabmed-primary] focus:border-transparent"
                  value={formData.role}
                  onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value as Personnel['role'] }))}
                  required
                >
                  <option value="MEDECIN">Médecin</option>
                  <option value="ASSISTANT">Assistant médical</option>
                  <option value="SECRETAIRE">Secrétaire</option>
                </select>
              </div>

              {formData.role === 'MEDECIN' && (
                <Input
                  label="Spécialité"
                  placeholder="Ex: Médecine générale, Cardiologie..."
                  value={formData.specialite || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, specialite: e.target.value }))}
                />
              )}

              <Input
                label="Téléphone"
                placeholder="06 12 34 56 78"
                value={formData.telephone || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, telephone: e.target.value }))}
              />

              <Input
                label="Email *"
                type="email"
                placeholder="email@exemple.com"
                value={formData.email || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                required
              />

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="actif"
                  checked={formData.actif || false}
                  onChange={(e) => setFormData(prev => ({ ...prev, actif: e.target.checked }))}
                  className="w-4 h-4 text-[--cabmed-primary] border-[--border] rounded focus:ring-[--cabmed-primary]"
                />
                <label htmlFor="actif" className="text-sm text-[--cabmed-text-primary]">
                  Membre actif
                </label>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="ghost"
                  disabled={isSubmitting}
                  onClick={() => {
                    setShowAddModal(false);
                    setEditingPersonnel(null);
                    setFormData({
                      username: '',
                      password: '',
                      nom: '',
                      prenom: '',
                      role: 'MEDECIN',
                      specialite: '',
                      telephone: '',
                      email: '',
                      actif: true
                    });
                  }}
                >
                  Annuler
                </Button>
                <Button type="submit" variant="primary" disabled={isSubmitting}>
                  {isSubmitting ? 'Traitement...' : (editingPersonnel ? 'Mettre à jour' : 'Ajouter')}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
