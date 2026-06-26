import apiClient from './client';
import { FlatInstitution, GroupStat } from './types';

interface AllInstitutionsResponse {
  success: boolean;
  all_institutions: FlatInstitution[];
}

interface StatResponse {
  success: boolean;
  stat: GroupStat[];
}

export async function fetchAllInstitutionsFlat(): Promise<FlatInstitution[]> {
  const { data } = await apiClient.get<AllInstitutionsResponse>('/aggregate/all/');
  return data.all_institutions;
}

export async function fetchContinentStats(): Promise<GroupStat[]> {
  const { data } = await apiClient.get<StatResponse>('/aggregate/continent/');
  return data.stat;
}

export async function fetchCountryStats(): Promise<GroupStat[]> {
  const { data } = await apiClient.get<StatResponse>('/aggregate/country/');
  return data.stat;
}

export async function fetchStudyTypeStats(): Promise<GroupStat[]> {
  const { data } = await apiClient.get<StatResponse>('/aggregate/study-type/');
  return data.stat;
}
