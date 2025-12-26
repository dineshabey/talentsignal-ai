
export enum FileType {
  RESUME = 'RESUME',
  JOB_DESCRIPTION = 'JOB_DESCRIPTION'
}

export interface AnalysisResult {
  matchScore: number;
  summary: string;
  
  // 1. Recruiter Summary Cards
  subScores: {
    skillFit: number;
    experienceFit: number;
    growthPotential: number;
    culturalFit: number;
  };

  // 2. CV <-> JD Consistency
  consistencyMatrix: {
    category: string; // e.g., "Tech Stack", "Leadership", "Cloud Ops"
    score: number; // 0-100
    observation: string;
  }[];

  // 3. Red Flags
  redFlags: {
    flag: string;
    severity: 'high' | 'medium' | 'low';
    confidence: number; // 0-100
  }[];

  // 4. Personality & Work Style
  personalityTraits: {
    trait: string; // e.g., "Communication", "Innovation"
    score: number; // 1-10
  }[];

  // 5. Recommendation
  recommendation: {
    suggestedRole: string;
    level: string; // e.g., "Senior", "Principal"
    hiringManagerNotes: string;
  };

  // Legacy fields for backward compatibility if needed, though we populate them
  strengths: string[];
  gaps: string[];
}

export interface LinkedInInsight {
  foundUrl: string;
  candidateName: string; 
  
  // Profile Header & Summary
  professionalHeadline: string;
  aboutSection: string; 
  
  // Professional Signal
  talentScore: number; // 0-10
  subScores: {
    credibility: number;
    communication: number;
    cultureFit: number;
    growthMomentum: number;
  };
  
  // Career Trajectory
  careerTrajectory: {
    historyPattern: string; 
    leadershipSignals: string;
    prediction: string;
  };

  // Social Contribution & Impact
  socialContribution: {
    impactScore: number; // 0-100
    summary: string; 
    highlights: string[]; 
    responsibleAiLeadership: string; 
  };

  // Brand & Behavior
  brandAnalysis: {
    archetype: string; 
    postingStyle: string;
    behavioralTraits: { name: string; score: number }[]; 
  };

  // Personality & Work Style
  personality: {
    teamBehavior: string; 
    communicationStyle: string; 
    culturalFitNote: string; 
  };

  // Content & Engagement
  contentAnalysis: {
    engagementLevel: string; 
    influenceScore: number; 
    mainThemes: string[];
  };

  // Skills
  skillIntelligence: {
    verifiedSkills: string[];
    skillDepthScore: number; 
  };

  // Education & Certs
  education: { school: string; degree: string; year: string }[];
  certifications: { name: string; issuer: string; year: string }[];

  // Recommendations
  recommendations: { author: string; role: string; text: string }[];

  // Consistency & Risk
  consistencyCheck: {
    skillsMatch: number; 
    experienceMatch: number; 
    roleChronologyMatch: number; 
    achievementsMatch: number; 
  };
  redFlags: string[];

  // Summary
  recruiterSummary: string;
}

export interface DocumentChunk {
  id: string;
  text: string;
  embedding?: number[];
  score?: number; 
}

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  retrievedChunks?: DocumentChunk[]; 
}

export interface UploadedFile {
  name: string;
  content: string;
  type: FileType;
}
