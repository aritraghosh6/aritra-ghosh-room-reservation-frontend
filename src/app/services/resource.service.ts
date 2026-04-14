import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import type { InventoryResource } from '../models/types';

@Injectable({ providedIn: 'root' })
export class ResourceService {
  private readonly http = inject(HttpClient);

  listActive() {
    return this.http.get<InventoryResource[]>(`${API_BASE_URL}/resources`);
  }

  listAllAdmin() {
    return this.http.get<InventoryResource[]>(`${API_BASE_URL}/resources/admin/all`);
  }

  create(body: { name: string; type?: string | null; quantity: number; active: boolean }) {
    return this.http.post<InventoryResource>(`${API_BASE_URL}/resources`, body);
  }

  update(id: number, body: { name: string; type?: string | null; quantity: number; active: boolean }) {
    return this.http.put<InventoryResource>(`${API_BASE_URL}/resources/${id}`, body);
  }
}
