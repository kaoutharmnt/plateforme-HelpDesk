import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { API } from '../api';
import { Category, Ticket, TicketInput, Status } from '../models/helpdesk';

@Injectable({ providedIn: 'root' })
export class TicketService {
  private http = inject(HttpClient);
  private url = `${API}/tickets`;

  list(status = '', priority = '') {
    let params = new HttpParams();
    if (status) params = params.set('status', status);
    if (priority) params = params.set('priority', priority);
    return this.http.get<Ticket[]>(this.url, { params });
  }

  get(id: string) {
    return this.http.get<Ticket>(`${this.url}/${id}`);
  }

  create(data: TicketInput) {
    return this.http.post<Ticket>(this.url, data);
  }

  update(id: string, data: TicketInput & { status: Status }) {
    return this.http.put<Ticket>(`${this.url}/${id}`, data);
  }

  changeStatus(id: string, status: Status) {
    return this.http.patch<Ticket>(`${this.url}/${id}/status`, { status });
  }

  assign(id: string, assignedTo: string) {
    return this.http.patch<Ticket>(`${this.url}/${id}/assign`, { assignedTo });
  }

  addComment(id: string, message: string) {
    return this.http.post(`${this.url}/${id}/comments`, { message });
  }

  remove(id: string) {
    return this.http.delete(`${this.url}/${id}`);
  }

  categories() {
    return this.http.get<Category[]>(`${API}/categories`);
  }
}