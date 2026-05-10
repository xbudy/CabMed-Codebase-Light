import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import { AuthProvider } from './contexts/AuthContext';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import DesignSystemPage from './pages/DesignSystemPage';
import DashboardPage from './pages/DashboardPage';
import PatientsPage from './pages/PatientsPage';
import RendezVousPage from './pages/RendezVousPage';
import EnregistrementPatient from './pages/EnregistrementPatient';
import DossierMedicalPatient from './pages/DossierMedicalPatient';
import FormulaireDeConsultation from './pages/FormulaireDeConsultation';
import PersonnelPage from './pages/PersonnelPage';
import OrdonnancesPage from './pages/OrdonnancesPage';
import PaiementsPage from './pages/PaiementsPage';
import { usePermissions } from './contexts/AuthContext';

function AppRoutes() {
  const { canAccessPatients, canAccessRendezVous, canAccessDossierMedical, canAccessAdministration, canAccessPersonnel } = usePermissions();

  return (
    <Routes>
      {/* Route publique de connexion */}
      <Route 
        path="/" 
        element={
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        } 
      />
      
      {/* Routes protégées */}
      <Route 
        path="/dashboard" 
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/design-system" 
        element={
          <ProtectedRoute>
            <DesignSystemPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/patients" 
        element={
          <ProtectedRoute requiredPermission={canAccessPatients}>
            <PatientsPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/rendez-vous" 
        element={
          <ProtectedRoute requiredPermission={canAccessRendezVous}>
            <RendezVousPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/enregistrement-patient" 
        element={
          <ProtectedRoute requiredPermission={canAccessPatients}>
            <EnregistrementPatient />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/dossier-medical" 
        element={
          <ProtectedRoute requiredPermission={canAccessDossierMedical}>
            <DossierMedicalPatient />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/consultation" 
        element={
          <ProtectedRoute requiredPermission={canAccessDossierMedical}>
            <FormulaireDeConsultation />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/personnel" 
        element={
          <ProtectedRoute requiredPermission={canAccessPersonnel}>
            <PersonnelPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/ordonnances" 
        element={
          <ProtectedRoute requiredPermission={canAccessDossierMedical}>
            <OrdonnancesPage />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/paiements" 
        element={
          <ProtectedRoute requiredPermission={canAccessAdministration}>
            <PaiementsPage />
          </ProtectedRoute>
        } 
      />
      
      {/* Route par défaut */}
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}