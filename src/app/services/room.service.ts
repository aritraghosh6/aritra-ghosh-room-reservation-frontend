import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_BASE_URL } from '../core/api.config';
import type { Room } from '../models/types';

@Injectable({ providedIn: 'root' })
export class RoomService {
  private readonly http = inject(HttpClient);

  listActive() {
    return this.http.get<Room[]>(`${API_BASE_URL}/rooms`);
  }

  get(id: number) {
    return this.http.get<Room>(`${API_BASE_URL}/rooms/${id}`);
  }

  listAllAdmin() {
    return this.http.get<Room[]>(`${API_BASE_URL}/rooms/admin/all`);
  }

  create(body: {
    name: string;
    location?: string | null;
    capacity: number;
    active: boolean;
    requiresApproval: boolean;
  }) {
    return this.http.post<Room>(`${API_BASE_URL}/rooms`, body);
  }

  update(
    id: number,
    body: {
      name: string;
      location?: string | null;
      capacity: number;
      active: boolean;
      requiresApproval: boolean;
    },
  ) {
    return this.http.put<Room>(`${API_BASE_URL}/rooms/${id}`, body);
  }
}
