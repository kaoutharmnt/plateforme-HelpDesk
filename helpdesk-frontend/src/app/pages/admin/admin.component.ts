import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { TicketService } from '../../services/ticket.service';
import { Category, Role, Ticket, User } from '../../models/helpdesk';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Administration</h2>

    <h3>Catégories</h3>
    <form [formGroup]="categoryForm" (ngSubmit)="addCategory()">
      <input type="text" formControlName="name" placeholder="Nom catégorie" />
      <button type="submit" [disabled]="categoryForm.invalid">Ajouter</button>
    </form>
    <ul>
      @for (c of categories(); track c._id) {
        <li>{{ c.name }}</li>
      }
    </ul>

    <h3>Utilisateurs</h3>
    <ul>
      @for (u of users(); track u._id) {
        <li>
          {{ u.name }} ({{ u.email }}) — {{ u.role }}
          <button type="button" (click)="changeRole(u._id, 'TECHNICIAN')">TECHNICIAN</button>
          <button type="button" (click)="changeRole(u._id, 'USER')">USER</button>
        </li>
      }
    </ul>

    <h3>Affecter un ticket</h3>
    <ul>
      @for (t of tickets(); track t._id) {
        <li>
          {{ t.title }} ({{ t.status }})
          <select #tech>
            <option value="">Choisir technicien</option>
            @for (u of users(); track u._id) {
              @if (u.role === 'TECHNICIAN' || u.role === 'ADMIN') {
                <option [value]="u._id">{{ u.name }}</option>
              }
            }
          </select>
          <button type="button" (click)="assignTicket(t._id, tech.value)" [disabled]="!tech.value">Affecter</button>
        </li>
      }
    </ul>
  `,
})
export class AdminComponent implements OnInit {
  private admin = inject(AdminService);
  private ticketService = inject(TicketService);

  users = signal<User[]>([]);
  categories = signal<Category[]>([]);
  tickets = signal<Ticket[]>([]);

  categoryForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.admin.users().subscribe((u) => this.users.set(u));
    this.admin.categories().subscribe((c) => this.categories.set(c));
    this.ticketService.list().subscribe((t) => this.tickets.set(t));
  }

  addCategory() {
    if (this.categoryForm.invalid) return;
    this.admin.createCategory(this.categoryForm.getRawValue()).subscribe({
      next: () => {
        this.categoryForm.reset();
        this.refresh();
      },
    });
  }

  changeRole(userId: string, role: Role) {
    this.admin.updateRole(userId, role).subscribe({
      next: () => this.refresh(),
    });
  }

  assignTicket(ticketId: string, technicianId: string) {
    this.ticketService.assign(ticketId, technicianId).subscribe({
      next: () => this.refresh(),
    });
  }
}