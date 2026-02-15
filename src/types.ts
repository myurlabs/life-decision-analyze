export interface UserProfile {
  name: string;
  age: string;
  education: string;
  skills: string;
  financialSituation: string;
  monthlyIncome: string;
  savings: string;
  location: string;
  familySupport: string;
  values: string[];
  constraints: string;
}

export interface DecisionOption {
  name: string;
  riskScore: number;
  pros: string[];
  cons: string[];
  projections: {
    year1: string;
    year3: string;
    year5: string;
    year10: string;
  };
  scenarios: {
    best: string;
    average: string;
    worst: string;
  };
}

export interface DecisionAnalysis {
  id: string;
  timestamp: Date;
  question: string;
  category: 'career' | 'finance' | 'education' | 'relocation' | 'relationship' | 'health' | 'business' | 'other';
  summary: string;
  inputs: string[];
  options: DecisionOption[];
  recommendedOption: number;
  actionPlan: string[];
  alternatives: string[];
  assumptions: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: Date;
  analysis?: DecisionAnalysis;
}

export type AppView = 'chat' | 'profile' | 'history' | 'new-decision';

export interface DecisionFormData {
  question: string;
  category: DecisionAnalysis['category'];
  context: string;
  options: string[];
  timeline: string;
  budget: string;
  priorities: string[];
}
