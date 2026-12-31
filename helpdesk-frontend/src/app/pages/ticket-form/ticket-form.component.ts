import { Component, OnInit, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
import { Category, Priority } from '../../models/helpdesk';

@Component({
  selector: 'app-ticket-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <h2>Nouveau ticket</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Titre</label>
      <input type="text" formControlName="title" />

      <label>Description</label>
      <textarea formControlName="description"></textarea>

      <label>Priorité</label>
      <select formControlName="priority">
        <option value="LOW">LOW</option>
        <option value="MEDIUM">MEDIUM</option>
        <option value="HIGH">HIGH</option>
      </select>

      <label>Catégorie</label>
      <select formControlName="category">
        <option value="">Choisir</option>
        @for (category of categories(); track category._id) {
          <option [value]="category._id">{{ category.name }}</option>
        }
      </select>

      <button type="submit" [disabled]="form.invalid">Enregistrer</button>
      @if (error()) {
        <p>{{ error() }}</p>
      }
    </form>
  `,
})
export class TicketFormComponent implements OnInit {
  private ticketService = inject(TicketService);
  private router = inject(Router);

  categories = signal<Category[]>([]);
  error = signal('');

  form = new FormGroup({
    title: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    description: new FormControl('', { nonNullable: true }),
    priority: new FormControl<Priority>('MEDIUM', { nonNullable: true }),
    category: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  ngOnInit() {
    this.ticketService.categories().subscribe({
      next: (cats) => this.categories.set(cats),
      error: () => this.error.set('Impossible de charger les catégories'),
    });
  }

  submit() {
    if (this.form.invalid) return;
    this.ticketService.create(this.form.getRawValue()).subscribe({
      next: () => this.router.navigate(['/tickets']),
      error: () => this.error.set('Enregistrement impossible'),
    });
  }
}