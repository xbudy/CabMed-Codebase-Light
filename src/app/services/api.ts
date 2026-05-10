import type { AuthLoginRequest, AuthLoginResponse, Patient, PatientCreatePayload, PaginatedResponse, PatientHistoryEntry, UserMeResponse, Personnel, PersonnelCreatePayload } from '../types';

const API_BASE_URL = ((import.meta as any).env?.VITE_API_BASE_URL as string | undefined)?.trim() || 'http://localhost:8080/api';
const DEFAULT_HEADERS = {
  'Content-Type': 'application/json',
};

async function fetchJson<T>(input: string, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  const text = await response.text();

  let data: any = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errorMessage = data?.message || response.statusText || 'Erreur API';
    throw new Error(errorMessage);
  }

  return data as T;
}

export async function getCurrentUser(token: string): Promise<UserMeResponse> {
  return fetchJson(`${API_BASE_URL}/me`, {
    method: 'GET',
    headers: authHeaders(token),
  });
}

function authHeaders(token?: string) {
  const headers: Record<string, string> = { ...DEFAULT_HEADERS };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

export async function loginApi(payload: AuthLoginRequest): Promise<AuthLoginResponse> {
  return fetchJson(`${API_BASE_URL}/auth/login`, {
    method: 'POST',
    headers: DEFAULT_HEADERS,
    body: JSON.stringify(payload),
  });
}

export async function getPatients(
  token: string,
  page = 0,
  size = 10,
  search = '',
  signal?: AbortSignal,
): Promise<PaginatedResponse<Patient>> {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  });

  if (search.trim()) {
    params.append('search', search.trim());
  }

  return fetchJson(`${API_BASE_URL}/patients?${params.toString()}`, {
    method: 'GET',
    headers: authHeaders(token),
    signal,
  });
}

export async function createPatient(token: string, patient: PatientCreatePayload): Promise<Patient> {
  return fetchJson(`${API_BASE_URL}/patients`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(patient),
  });
}

export async function updatePatient(token: string, id: string, patient: Partial<Patient>): Promise<Patient> {
  return fetchJson(`${API_BASE_URL}/patients/${id}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(patient),
  });
}

export async function createPersonnel(token: string, personnel: PersonnelCreatePayload): Promise<Personnel> {
  return fetchJson(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(personnel),
  });
}

export async function updatePersonnel(token: string, id: string, personnel: Partial<PersonnelCreatePayload>): Promise<Personnel> {
  return fetchJson(`${API_BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(personnel),
  });
}

export async function getPersonnel(token: string, page = 0, size = 10, search = ''): Promise<PaginatedResponse<Personnel>> {
  const params = new URLSearchParams({
    page: String(page),
    size: String(size),
  });

  if (search.trim()) {
    params.append('search', search.trim());
  }

  return fetchJson(`${API_BASE_URL}/users?${params.toString()}`, {
    method: 'GET',
    headers: authHeaders(token),
  });
}

export async function deletePersonnel(token: string, id: string): Promise<void> {
  return fetchJson(`${API_BASE_URL}/users/${id}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
}
