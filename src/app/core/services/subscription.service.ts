import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { environment } from '../../enviroments/enviroment';
import { CreateSubscriptionRequest, Subscription } from '../models/subscription.models';
import { Apollo, gql } from 'apollo-angular';

@Injectable({
  providedIn: 'root'
})

export class SubscriptionService {
  private apollo = inject(Apollo);
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/subscriptions`;

  createSubscription(request: CreateSubscriptionRequest): Observable<number> {
    return this.http.post<number>(`${this.baseUrl}/create`, request);
  }

  createCheckoutSession(teacherId: number, durationMonths = 1): Observable<{ url: string }> {
    return this.http.post<{ url: string }>(
      `${environment.apiUrl}/payments/create-checkout-session`,
      { teacherId, durationMonths }
    );
  }

  getMySubscriptions(): Observable<Subscription[]> {
    return this.apollo
      .query<{ myActiveSubscriptions: Subscription[] }>({
        query: gql`
          query GetMyActiveSubscriptions {
            myActiveSubscriptions {
              id
              userId
              teacherId
              startDate
              endDate
              pricePaid
            }
          }
        `,
        fetchPolicy: 'network-only'
      })
      .pipe(map((result) => result.data?.myActiveSubscriptions ?? []));
  }
}