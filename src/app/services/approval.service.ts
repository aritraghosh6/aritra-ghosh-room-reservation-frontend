import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import type { Booking } from '../models/types';

export type Decision = 'APPROVED' | 'REJECTED';

@Injectable({ providedIn: 'root' })
export class ApprovalService {
  private readonly http = inject(HttpClient);

  decide(bookingId: number, status: Decision, comments?: string | null) {
    return this.http.post<Booking>(`${API_BASE_URL}/approvals/${bookingId}`, { status, comments });
  }
}
