
export enum Category {
  DATA = 'Data & Infrastructure',
  CULTURE = 'Culture & Skills',
  STRATEGY = 'Strategic Alignment',
  GOVERNANCE = 'Governance & Ethics'
}

export interface Question {
  id: number;
  text: string;
  category: Category;
  description: string;
}

export interface Answer {
  questionId: number;
  score: number; // 0 (Strongly Disagree) to 3 (Strongly Agree)
}

export type View = 'hero' | 'quiz' | 'result';
