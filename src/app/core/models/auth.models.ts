export type UserRole = 'Student' | 'Teacher';

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  userId: number;
  firstName: string;
  email: string;
  role: UserRole;
  token: string;
}

export interface VerifyEmailRequest {
  email: string;
  code: string;
}