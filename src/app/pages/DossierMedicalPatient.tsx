import { useState } from 'react';
import { Sidebar } from '../components/cabmed/Sidebar';
import { DashboardHeader } from '../components/cabmed/DashboardHeader';
import { Card, Button, Input } from '../components/cabmed';
import { FileText, Download, Calendar, User, Clock, AlertCircle } from 'lucide-react';

interface MedicalRecord {
  id: string;
  date: string;
  doctor: string;
  type: string;
  summary: string;
  diagnostic?: string;
  observations?: string;
  treatment?: string;
  prescription?: string;
  expanded?: boolean;
}

const MOCK_RECORDS: MedicalRecord[] = [
  {
    id: "1",
    date: "07 Mai 2026",
    doctor: "Dr. Martin",
    type: "Consultation",
    summary: "Douleurs abdominales persistantes",
    diagnostic: "Présence probable d'une inflammation gastrique légère avec douleurs localisées au niveau abdominal.",
    observations: "Patient présentant des douleurs abdominales depuis 3 jours accompagnées de nausées légères. Aucun signe de fièvre.",
    treatment: "Prescription d'antiacides et demande d'analyses biologiques complémentaires.",
    prescription: "ORD-045",
    expanded: false
  },
  {
    id: "2",
    date: "18 Avril 2026",
    doctor: "Dr. Laurent",
    type: "Contrôle",
    summary: "Contrôle post traitement antibiotique",
    expanded: false
  },
  {
    id: "3",
    date: "02 Avril 2026",
    doctor: "Dr. Moreau",
    type: "Urgence",
    summary: "Suspicion infection digestive",
    expanded: false
  }
];

export default function DossierMedicalPatient() {
  const [records, setRecords] = useState(MOCK_RECORDS);
  const [activeTab, setActiveTab] = useState("dossier");

  const toggleRecord = (id: string) => {
    setRecords(prev => prev.map(record => 
      record.id === id ? { ...record, expanded: !record.expanded } : record
    ));
  };

  const tabs = [
    { id: "informations", label: "Informations", icon: User },
    { id: "rendez-vous", label: "Rendez-vous", icon: Calendar },
    { id: "consultations", label: "Consultations", icon: Clock },
    { id: "dossier", label: "Dossier médical", icon: FileText },
    { id: "paiements", label: "Paiements", icon: Download }
  ];

  return (
    <div className="flex min-h-screen bg-[--cabmed-background]">
      <Sidebar />

      <div className="flex-1 ml-[240px]">
        <DashboardHeader breadcrumb="Dossier médical" />

        <main className="p-8">
          {/* Patient Header */}
          <Card className="mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-6">
                <div className="w-20 h-20 rounded-full bg-[--cabmed-primary] flex items-center justify-center text-white text-2xl font-bold">
                  AD
                </div>
                <div>
                  <h1 className="text-3xl font-semibold text-[--cabmed-text-primary] mb-2">
                    Dupont Ahmed
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-[--cabmed-text-secondary]">
                    <span className="px-3 py-1 bg-gray-100 rounded-full">42 ans</span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">Homme</span>
                    <span>ID: PAT-2024-0042</span>
                  </div>
                </div>
              </div>
              <Button variant="primary">
                <Download size={18} />
                Exporter le dossier PDF
              </Button>
            </div>
          </Card>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 border-b border-[--border]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                    isActive
                      ? "text-[--cabmed-primary] border-[--cabmed-primary]"
                      : "text-[--cabmed-text-secondary] border-transparent hover:text-[--cabmed-text-primary]"
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Medical Records Timeline */}
          <div className="space-y-4">
            {records.map((record, index) => (
              <div key={record.id} className="relative pl-8">
                {/* Timeline line */}
                {index < records.length - 1 && (
                  <div className="absolute left-3 top-8 w-0.5 h-full bg-[--border]" />
                )}
                
                {/* Timeline dot */}
                <div className="absolute left-0 top-2 w-6 h-6 rounded-full bg-[--cabmed-primary] border-4 border-[--cabmed-background]" />
                
                {/* Record card */}
                <Card className="ml-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-3">
                        <span className="text-sm text-[--cabmed-text-secondary]">
                          {record.date} · {record.doctor}
                        </span>
                        <span className="px-2 py-1 bg-[--cabmed-primary-light] text-[--cabmed-primary] text-xs rounded-full">
                          {record.type}
                        </span>
                      </div>
                      
                      <h3 className="text-lg font-semibold text-[--cabmed-text-primary] mb-2">
                        {record.summary}
                      </h3>
                      
                      {record.expanded && (
                        <div className="mt-4 space-y-4 border-t border-[--border] pt-4">
                          {record.diagnostic && (
                            <div>
                              <h4 className="text-sm font-semibold text-[--cabmed-text-secondary] mb-2">Diagnostic</h4>
                              <p className="text-[--cabmed-text-primary]">{record.diagnostic}</p>
                            </div>
                          )}
                          
                          {record.observations && (
                            <div>
                              <h4 className="text-sm font-semibold text-[--cabmed-text-secondary] mb-2">Observations</h4>
                              <p className="text-[--cabmed-text-primary]">{record.observations}</p>
                            </div>
                          )}
                          
                          {record.treatment && (
                            <div>
                              <h4 className="text-sm font-semibold text-[--cabmed-text-secondary] mb-2">Traitement</h4>
                              <p className="text-[--cabmed-text-primary]">{record.treatment}</p>
                            </div>
                          )}
                          
                          {record.prescription && (
                            <div>
                              <Button variant="ghost" size="sm">
                                <FileText size={16} />
                                Ordonnance #{record.prescription}
                              </Button>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleRecord(record.id)}
                      className="ml-4"
                    >
                      {record.expanded ? "−" : "+"}
                    </Button>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Empty state for other tabs */}
          {activeTab !== "dossier" && (
            <Card className="text-center py-12">
              <AlertCircle size={48} className="mx-auto text-[--cabmed-text-secondary] mb-4" />
              <h3 className="text-lg font-semibold text-[--cabmed-text-primary] mb-2">
                Contenu en développement
              </h3>
              <p className="text-[--cabmed-text-secondary]">
                Cette section est actuellement en cours de développement.
              </p>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
}