export type BackendRole =
  | 'ROLE_ADMIN'
  | 'ROLE_MEDECIN'
  | 'ROLE_SECRETAIRE'
  | 'ROLE_INFIRMIER'
  | string;

export type UserRole = 'ADMINISTRATEUR' | 'MEDECIN' | 'SECRETAIRE' | 'INFIRMIER' | 'UTILISATEUR';

export interface Permission {
  id: string;
  name: string;
  description: string;
}

export interface Role {
  id: string;
  name: string;
  permissions: Permission[];
}

export interface UserMeResponse {
  id: string;
  username: string;
  email: string;
  enabled: boolean;
  roles: Role[];
}

export interface User {
  id?: string;
  username: string;
  roles: BackendRole[];
  role: UserRole;
  nom?: string;
  prenom?: string;
  email?: string;
  specialite?: string;
  actif?: boolean;
}

export interface AuthLoginRequest {
  username: string;
  password: string;
}

export interface AuthLoginResponse {
  token: string;
}

export interface Patient {
  id: string;
  nom: string;
  prenom: string;
  dateNaissance: string;
  sexe: 'MASCULIN' | 'FEMININ' | string;
  telephone: string;
  email: string;
  actif: boolean;
  dateModification?: string;
  adresse?: string;
}

export interface PatientCreatePayload {
  nom: string;
  prenom: string;
  dateNaissance: string;
  sexe: 'MASCULIN' | 'FEMININ' | string;
  telephone: string;
  email: string;
  adresse: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}

export interface PatientHistoryEntry {
  id: string;
  action: string;
  oldData: string;
  newData: string;
  createdAt: string;
  createdBy: {
    username: string;
  };
}

export interface AuthSession {
  token: string;
  timestamp: number;
}

export interface Personnel {
  id: string;
  nom: string;
  prenom: string;
  role: 'MEDECIN' | 'ASSISTANT' | 'SECRETAIRE';
  specialite?: string;
  telephone: string;
  email: string;
  actif: boolean;
  dateEmbauche: string;
}

export interface PersonnelCreatePayload {
  username?: string;
  password?: string;
  nom?: string;
  prenom?: string;
  role: 'MEDECIN' | 'ASSISTANT' | 'SECRETAIRE' | string;
  specialite?: string;
  telephone?: string;
  email: string;
  actif?: boolean;
}
