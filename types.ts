
export enum AuthenticityLevel {
  VERIFIED = 'VERIFIED',
  SUSPICIOUS = 'SUSPICIOUS',
  MISLEADING = 'MISLEADING',
  UNVERIFIED = 'UNVERIFIED'
}

export interface VerificationResult {
  level: AuthenticityLevel;
  confidence: number;
  reasoning: string;
  sourceUrls: string[];
  summary: string;
  aiGeneratedProb: number;
}

export interface ContentItem {
  id: string;
  type: 'text' | 'image' | 'link';
  content: string;
  author: string;
  timestamp: string;
  avatar: string;
  verification?: VerificationResult;
  isAnalyzing?: boolean;
}

export interface DashboardStats {
  scannedCount: number;
  threatsNeutralized: number;
  averageConfidence: number;
  dailyTrend: { day: string; count: number }[];
}
