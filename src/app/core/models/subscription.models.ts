export interface Subscription {
  id: number;
  userId: number;
  teacherId: number;
  teacher?: {
    id: number;
    firstName: string;
    lastName: string;
  };
  startDate: string;
  endDate: string;
  pricePaid: number;
  isCurrentlyActive: boolean;
}

export interface CreateSubscriptionRequest {
  teacherId: number;
  durationMonths: number;
  pricePaid: number;
}
