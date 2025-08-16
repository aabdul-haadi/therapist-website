export interface QuizQuestion {
  id: number;
  question: string;
  options: QuizOption[];
}

export interface QuizOption {
  text: string;
  value: string;
  weight: Record<string, number>;
}

export interface QuizResult {
  type: string;
  title: string;
  description: string;
  services: string[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  icon: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}