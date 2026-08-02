export type UserRole = 'doctor' | 'patient' | 'admin';

export interface UserDoc {
  uid: string;
  email: string;
  role: UserRole;
  hospitalId?: string;
  displayName: string;
  createdAt: string;
}

export interface Doctor {
  id: string;
  email: string;
  name: string;
  hospitalId: string;
  specialty: string;
  avatarUrl?: string;
  createdAt: string;
}

export interface Patient {
  id: string;
  email?: string;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  phone?: string;
  medicalHistory: string[];
  assignedDoctorId?: string;
  assignedDoctorName?: string;
  currentCondition: string;
  affectedArea: string;
  status: 'stable' | 'monitoring' | 'critical';
  healingPercentage: number;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ImageRecord {
  id: string;
  patientId: string;
  visitId?: string;
  imageUrl: string;
  bodyLocation: string;
  uploadedBy: 'doctor' | 'patient';
  uploadedAt: string;
}

export interface AIPrediction {
  id: string;
  imageId?: string;
  disease: string;
  confidenceScore: number; // e.g. 92.5
  severity: 'Low' | 'Moderate' | 'High' | 'Severe';
  urgencyLevel: 'Routine' | 'Soon' | 'Immediate';
  explainability: string[];
  differentialDiagnoses: { condition: string; probability: number }[];
  isMock: boolean; // Always true in v1 prototype
  createdAt: string;
}

export interface Visit {
  id: string;
  patientId: string;
  doctorId: string;
  visitDate: string;
  dayNumber: number; // e.g., 1, 7, 14, 30
  notes: string;
  healingPercentage: number;
  imageUrl: string;
  bodyLocation: string;
  prediction?: AIPrediction;
  createdAt: string;
}
