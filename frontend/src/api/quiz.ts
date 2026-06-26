import apiClient from './client';
import { Question } from './types';

export async function fetchQuizQuestions(): Promise<Question[]> {
  const { data } = await apiClient.get<{ success: boolean; questions: Question[] }>('/quiz/');
  return data.questions;
}
