// Crime Location Types
export enum RiskLevel {
  LOW = 'Rendah',
  MEDIUM = 'Sedang',
  HIGH = 'Tinggi'
}

export interface CrimeLocation {
  id: string;
  streetName: string;
  district: string;
  riskLevel: RiskLevel;
  description: string;
  latitude: number;
  longitude: number;
  createdAt: string;
}

// Admin Authentication
export interface AdminCredentials {
  username: string;
  password: string;
}

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}

// Filter State
export interface FilterState {
  district: string | null;
  riskLevels: RiskLevel[];
}
