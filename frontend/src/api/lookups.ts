import apiClient, { ADMIN_AUTH } from './client';
import { Country, Continent, StudyType } from './types';

export async function fetchCountries(): Promise<Country[]> {
  const { data } = await apiClient.get<{ success: boolean; countries: Country[] }>('/countries/');
  return data.countries;
}

export async function fetchContinents(): Promise<Continent[]> {
  const { data } = await apiClient.get<{ success: boolean; continents: Continent[] }>('/continents/');
  return data.continents;
}

export async function fetchStudyTypes(): Promise<StudyType[]> {
  const { data } = await apiClient.get<{ success: boolean; study_types: StudyType[] }>('/study-types/');
  return data.study_types;
}

export async function createCountry(name: string, continentId: number): Promise<Country> {
  const { data } = await apiClient.post<{ success: boolean; country: Country }>(
    '/countries/',
    { name, continent_id: continentId },
    { auth: ADMIN_AUTH },
  );
  return data.country;
}

export async function createContinent(name: string): Promise<Continent> {
  const { data } = await apiClient.post<{ success: boolean; continent: Continent }>(
    '/continents/',
    { name },
    { auth: ADMIN_AUTH },
  );
  return data.continent;
}
