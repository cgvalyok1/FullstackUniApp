export interface Continent {
  id: number;
  name: string;
}

export interface Country {
  id: number;
  name: string;
  continent_id: number;
  continent?: Continent;
}

export interface StudyType {
  id: number;
  name: string;
}

export interface Institution {
  id: number;
  name: string;
  founded: string | null;
  enrollment: number | null;
  country_id: number;
  country?: Country;
  studytypes?: StudyType[];
}

export interface InstitutionFormData {
  name: string;
  founded: string;
  enrollment: number | '';
  country_id: number | '';
  studytype_ids: number[];
}


export interface FlatInstitution {
  id: number;
  name: string;
  country: string;
  continent: string;
  founded: string | null;
  enrollment: number | null;
  studytypes: string[];
}

export interface GroupStat {
  id: number;
  name: string;
  avg_enrollment: number;
  max_enrollment: number;
  min_enrollment: number;
}



export type QuestionType = 'single' | 'multiple' | 'sort' | 'match';

export interface QuestionOption {
  id: number;
  question_id: number;
  text: string | null;
  is_correct: boolean;
  left_text: string | null;
  right_text: string | null;
  sort_order: number;
}

export interface Question {
  id: number;
  type: QuestionType;
  title: string;
  position: number;
  options: QuestionOption[];
}
