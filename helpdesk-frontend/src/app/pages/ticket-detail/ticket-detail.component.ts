import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketService } from '../../services/ticket.service';
import { AuthService } from '../../services/auth.service';
import { Status, Ticket } from '../../models/helpdesk';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    @if (ticket(); as t) {
      <h2>{{ t.title }}</h2>
      <p>{{ t.description }}</p>
      <p>Statut : {{ t.status }} | Priorité : {{ t.priority }}</p>
      <p>Catégorie : {{ t.category?.name || '-' }}</p>
      <p>Demandeur : {{ t.createdBy?.name || '-' }}</p>
      <p>Assigné à : {{ t.assignedTo?.name || 'Non assigné' }}</p>

      @if (auth.user()?.role === 'TECHNICIAN' || auth.user()?.role === 'ADMIN') {
        <div>
          <button type="button" (click)="setStatus('IN_PROGRESS')">IN_PROGRESS</button>
          <button type="button" (click)="setStatus('RESOLVED')">RESOLVED</button>
          <button type="button" (click)="setStatus('CLOSED')">CLOSED</button>
        </div>
      }

      <h3>Ajouter un commentaire</h3>
      <input type="text" [formControl]="commentControl" placeholder="Votre message..." />
      <button type="button" (click)="sendComment()" [disabled]="commentControl.invalid">Envoyer</button>
    }
    @if (message()) {
      <p>{{ message() }}</p>
    }
  `,
})
export class TicketDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private ticketService = inject(TicketService);
  auth = inject(AuthService);

  ticket = signal<Ticket | null>(null);
  message = signal('');
  commentControl = new FormControl('', { nonNullable: true, validators: [Validators.required] });

  private id = this.route.snapshot.paramMap.get('id') || '';

  ngOnInit() {
    this.loadTicket();
  }

  loadTicket() {
    if (!this.id) return;
    this.ticketService.get(this.id).subscribe({
      next: (t) => this.ticket.set(t),
      error: () => this.message.set('Ticket introuvable ou accès interdit'),
    });
  }

  setStatus(status: Status) {
    this.ticketService.changeStatus(this.id, status).subscribe({
      next: () => {
        this.message.set('Statut mis à jour');
        this.loadTicket();
      },
      error: () => this.message.set('Changement de statut refusé'),
    });
  }

  sendComment() {
    if (this.commentControl.invalid) return;
    this.ticketService.addComment(this.id, this.commentControl.value).subscribe({
      next: () => {
        this.commentControl.reset('');
        this.message.set('Commentaire ajouté');
      },
      error: () => this.message.set('Commentaire refusé'),
    });
  }
}