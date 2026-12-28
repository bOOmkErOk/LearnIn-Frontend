import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroment';
import { LoginRequest, LoginResponse, RegisterRequest, VerifyEmailRequest } from '../models/auth.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private http = inject(HttpClient);
  private authUrl = `${environment.apiUrl}/auth`;
  private usersUrl = `${environment.apiUrl}/users`;

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authUrl}/login`, request);
  }

  register(request: RegisterRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.authUrl}/register`, request);
  }

  becomeTeacher(): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.usersUrl}/become-teacher`, {});
  }

  verifyEmail(request: VerifyEmailRequest): Observable<number> {
    return this.http.put<number>(`${this.authUrl}/verify-email`, request);
  }

  resendVerification(email: string): Observable<void> {
    return this.http.post<void>(`${this.authUrl}/resend-verification`, { email });
  }
  forgotPassword(email: string): Observable<void> {
    return this.http.post<void>(`${this.authUrl}/forgot-password`, { email });
  }

  resetPassword(payload: { email: string; code: string; newPassword: string }): Observable<void> {
    return this.http.post<void>(`${this.authUrl}/reset-password`, payload);
  }

}