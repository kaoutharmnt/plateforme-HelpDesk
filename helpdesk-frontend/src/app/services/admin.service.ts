import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API } from '../api';
import { Category, Role, User } from '../models/helpdesk';

@Injectable({ providedIn: 'root' })
export class AdminService {
  private http = inject(HttpClient);

  users() {
    return this.http.get<User[]>(`${API}/users`);
  }

  updateRole(userId: string, role: Role) {
    return this.http.patch<User>(`${API}/users/${userId}/role`, { role });
  }

  categories() {
    return this.http.get<Category[]>(`${API}/categories`);
  }

  createCategory(data: { name: string; description?: string }) {
    return this.http.post<Category>(`${API}/categories`, data);
  }
}