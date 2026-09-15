export type UserRole = 'patient' | 'caregiver' | 'healthcareWorker' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  language: 'en' | 'hi';
  district?: string;
  state?: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface PatientRecord {
  id: string;
  userId: string;
  name: string;
  age: number;
  gender: string;
  location: string;
  state: string; // NER State, e.g. Assam, Meghalaya, Manipur, etc.
  language: 'en' | 'hi';
  emergencyContact: {
    name: string;
    phone: string;
    relation: string;
  };
  caregiverIds: string[];
  assignedWorkerIds: string[];
  cognitiveBaseline: {
    memoryScore: number;
    attentionScore: number;
    patternScore: number;
    routineScore: number;
    overallScore: number;
  };
  currentStatus: 'active' | 'low_activity' | 'attention_recommended';
  lastActive: string;
}

export interface GameSession {
  id: string;
  patientId: string;
  gameType: 'memory_match' | 'object_memory' | 'pattern_recognition' | 'attention_game' | 'routine_recall';
  difficulty: 'easy' | 'medium' | 'hard';
  score: number;
  accuracy: number;
  responseTime: number;
  attempts: number;
  hintsUsed: number;
  completed: boolean;
  timestamp: string;
  syncedFromOffline?: boolean;
}

export interface Reminder {
  id: string;
  patientId: string;
  title: string;
  type: 'medicine' | 'hydration' | 'activity' | 'appointment' | 'custom';
  time: string; // e.g. "08:30"
  date?: string;
  repeat: 'daily' | 'weekly' | 'none';
  status: 'pending' | 'completed' | 'missed';
  notes?: string;
  completedAt?: string;
}

export interface CaregiverAlert {
  id: string;
  caregiverId: string;
  patientId: string;
  patientName: string;
  type: 'missed_reminder' | 'activity_change' | 'attention_recommended';
  title: string;
  message: string;
  severity: 'low' | 'medium' | 'high';
  read: boolean;
  createdAt: string;
}
