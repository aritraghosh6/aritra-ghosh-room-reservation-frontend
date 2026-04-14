import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import type { MaintenanceRow } from '../models/types';

@Injectable({ providedIn: 'root' })
export class MaintenanceService {
  private readonly http = inject(HttpClient);

  list() {
    return this.http.get<MaintenanceRow[]>(`${API_BASE_URL}/maintenance`);
  }

  create(body: { roomId: number; startTime: string; endTime: string; reason?: string | null }) {
    return this.http.post<MaintenanceRow>(`${API_BASE_URL}/maintenance`, body);
  }

  delete(id: number) {
    return this.http.delete<void>(`${API_BASE_URL}/maintenance/${id}`);
  }
}
