export type UserRole = "Farmer" | "Agricultural Extension Officer" | "Admin";

export interface UserProfile {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
  cropTypes?: string[];
  location?: {
    lat: number;
    lng: number;
    address: string;
  };
  farmSize?: number;
  organicCertificationStatus?: boolean;
  preferredLanguage?: string;
  createdAt: string;
}

export interface Farm {
  farmId: string;
  name: string;
  ownerId: string;
  location: {
    lat: number;
    lng: number;
  };
  members: string[];
  createdAt: string;
}

export interface Field {
  fieldId: string;
  farmId: string;
  name: string;
  currentCrop?: string;
  pestPressureIndex?: number;
}

export interface PestScan {
  scanId: string;
  userId: string;
  farmId?: string;
  fieldId?: string;
  imageUrl: string;
  pestName: string;
  confidenceScore: number;
  severityLevel: number;
  lifeStage?: string;
  description?: string;
  status: "Completed" | "Review Required";
  gps?: {
    lat: number;
    lng: number;
  };
  timestamp: string;
  recommendations?: string[];
}

export interface Treatment {
  treatmentId: string;
  scanId: string;
  userId: string;
  actionTaken: string;
  substanceUsed?: string;
  dosage?: string;
  date: string;
  efficacyScore?: number;
  followUpImageUrl?: string;
}

export interface Message {
  role: "user" | "assistant";
  content: string;
}

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  type: "article" | "protocol";
  summary: string;
  content: string; // Markdown
  readTime: string;
  rating: number;
  views: string;
  tags: string[];
  lastUpdated: string;
}

export interface KnowledgeCategory {
  id: string;
  name: string;
  description: string;
  icon: string; // Lucide icon name
  count: number;
  theme: string;
}
