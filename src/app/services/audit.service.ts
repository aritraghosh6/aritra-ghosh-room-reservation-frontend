import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import type { AuditRow } from '../models/types';

@Injectable({ providedIn: 'root' })
export class AuditService {
  private readonly http = inject(HttpClient);

  recent() {
    return this.http.get<AuditRow[]>(`${API_BASE_URL}/audit`);
  }
}
