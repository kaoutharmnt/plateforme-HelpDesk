import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TicketService } from '../../services/ticket.service';
import { Ticket } from '../../models/helpdesk';

@Component({
  selector: 'app-tickets',
  standalone: true,
  imports: [RouterLink],
  template: `
    <h2>Tickets</h2>

    <div>
      <input
        #q
        type="text"
        placeholder="Recherche locale par titre..."
        (input)="search.set(q.value)"
      />
      <button type="button" (click)="load()">Tous</button>
      <button type="button" (click)="load('', 'HIGH')">Priorité haute</button>
    </div>

    @if (loading()) {
      <p>Chargement...</p>
    }
    @if (error()) {
      <p>{{ error() }}</p>
    }

    @for (ticket of visibleTickets(); track ticket._id) {
      <article>
        <h3>{{ ticket.title }}</h3>
        <p>Statut : {{ ticket.status }} | Priorité : {{ ticket.priority }}</p>
        <a [routerLink]="['/tickets', ticket._id]">Détails</a>
      </article>
    } @empty {
      <p>Aucun ticket</p>
    }
  `,
})
export class TicketsComponent implements OnInit {
  private ticketService = inject(TicketService);

  tickets = signal<Ticket[]>([]);
  search = signal('');
  loading = signal(false);
  error = signal('');

  visibleTickets = computed(() => {
    const term = this.search().toLowerCase().trim();
    return this.tickets().filter((t) => t.title.toLowerCase().includes(term));
  });

  ngOnInit() {
    this.load();
  }

  load(status = '', priority = '') {
    this.loading.set(true);
    this.error.set('');
    this.ticketService.list(status, priority).subscribe({
      next: (data) => {
        this.tickets.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Chargement impossible');
        this.loading.set(false);
      },
    });
  }
}