
export enum Page {
  LANDING = 'landing',
  ANALYZER = 'analyzer',
  DASHBOARD = 'dashboard',
  HOW_IT_WORKS = 'how-it-works',
  PRIVACY = 'privacy'
}

export interface AnalysisResult {
  score: number;
  confidence: number;
  flags: string[];
  explanation: string;
}

export interface RestaurantStats {
  name: string;
  reviewTrend: { date: string; reviews: number }[];
  footfallTrend: { date: string; count: number }[];
  correlationScore: number;
}
