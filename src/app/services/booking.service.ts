import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import type { Booking } from '../models/types';

export interface CreateBookingBody {
  roomId: number;
  startTime: string;
  endTime: string;
  meetingTitle?: string | null;
  description?: string | null;
  resources?: { resourceId: number; quantity: number }[];
}

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly http = inject(HttpClient);

  create(body: CreateBookingBody) {
    return this.http.post<Booking>(`${API_BASE_URL}/bookings`, body);
  }

  mine() {
    return this.http.get<Booking[]>(`${API_BASE_URL}/bookings/mine`);
  }

  get(id: number) {
    return this.http.get<Booking>(`${API_BASE_URL}/bookings/${id}`);
  }

  cancel(id: number) {
    return this.http.post<void>(`${API_BASE_URL}/bookings/${id}/cancel`, {});
  }

  pending() {
    return this.http.get<Booking[]>(`${API_BASE_URL}/bookings/pending`);
  }

  adminAll() {
    return this.http.get<Booking[]>(`${API_BASE_URL}/bookings/admin/all`);
  }
}
