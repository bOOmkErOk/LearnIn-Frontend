import { inject, Injectable } from '@angular/core';
import { Apollo, gql } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import { UpdateProfileRequest, UserProfile } from '../models/user.models';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../enviroments/enviroment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apollo = inject(Apollo);
  private http = inject(HttpClient);
  private usersUrl = `${environment.apiUrl}/users`;
  private authUrl = `${environment.apiUrl}/auth`;


  getMyProfile(): Observable<UserProfile | null> {
    return this.apollo
      .query<{ myProfile: UserProfile | null }>({
        query: gql`
          query GetMyProfile {
            myProfile {
              id
              firstName
              lastName
              email
              avatarUrl
            }
          }
        `,
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data?.myProfile ?? null));
  }

  getTeachers(): Observable<UserProfile[]> {
    return this.apollo
      .query<{ teachers: { nodes: UserProfile[] } }>({
        query: gql`
          query GetTeachers {
            teachers {
              nodes {
                id
                firstName
                lastName
                email
              }
            }
          }
        `,
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data?.teachers?.nodes ?? []));
  }

  updateProfile(request: UpdateProfileRequest): Observable<number> {
    return this.http.put<number>(`${this.usersUrl}/profile`, request);
  }

  uploadAvatar(file: File): Observable<{ url: string }> {
    const formData = new FormData();
    formData.append('avatar', file);

    return this.http.post<{ url: string }>(`${this.usersUrl}/upload-avatar`, formData);
  }
  
}