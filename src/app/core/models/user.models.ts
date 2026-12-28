import { UserRole } from './auth.models';

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  avatarUrl?: string | null;
  balance?: number;
  isEmailVerified?: boolean;
  createdAt?: string;
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
}