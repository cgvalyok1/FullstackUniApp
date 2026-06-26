import apiClient, { ADMIN_AUTH } from './client';
import { Institution, InstitutionFormData } from './types';

interface InstitutionsResponse {
  success: boolean;
  institutions: Institution[];
}

interface InstitutionResponse {
  success: boolean;
  institution: Institution;
}

export async function fetchInstitutions(): Promise<Institution[]> {
  const { data } = await apiClient.get<InstitutionsResponse>('/institutions/');
  return data.institutions;
}

export async function fetchInstitution(id: number): Promise<Institution> {
  const { data } = await apiClient.get<InstitutionResponse>(`/institutions/${id}`);
  return data.institution;
}



// Приводит данные формы к виду, который ожидает backend:
// пустая строка enrollment -> null, country_id всегда число.
function normalizePayload(payload: InstitutionFormData) {
  return {
    name: payload.name.trim(),
    founded: payload.founded.trim() === '' ? null : payload.founded.trim(),
    enrollment: payload.enrollment === '' ? null : Number(payload.enrollment),
    country_id: Number(payload.country_id),
    studytype_ids: payload.studytype_ids,
  };
}

export async function createInstitution(payload: InstitutionFormData): Promise<Institution> {
  const { data } = await apiClient.post<InstitutionResponse>('/institutions/', normalizePayload(payload), {
    auth: ADMIN_AUTH,
  });
  return data.institution;
}

export async function updateInstitution(id: number, payload: Partial<InstitutionFormData>): Promise<Institution> {
  const body = normalizePayload({ ...payload } as InstitutionFormData);
  const { data } = await apiClient.put<InstitutionResponse>(`/institutions/${id}`, body, {
    auth: ADMIN_AUTH,
  });
  return data.institution;
}

export async function deleteInstitution(id: number): Promise<void> {
  await apiClient.delete(`/institutions/${id}`, { auth: ADMIN_AUTH });
}
