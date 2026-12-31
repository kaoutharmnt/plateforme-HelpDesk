import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <h2>Inscription</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Nom</label>
      <input type="text" formControlName="name" />

      <label>Email</label>
      <input type="email" formControlName="email" />

      <label>Mot de passe</label>
      <input type="password" formControlName="password" />

      <button type="submit" [disabled]="form.invalid || loading()">S'inscrire</button>
      @if (error()) {
        <p>{{ error() }}</p>
      }
    </form>
    <p><a routerLink="/login">Déjà un compte ? Connexion</a></p>
  `,
})
export class RegisterComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal('');

  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(4)] }),
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');

    this.auth.register(this.form.getRawValue()).subscribe({
      next: () => {
        this.loading.set(false);
        this.router.navigate(['/login']);
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Inscription impossible');
      },
    });
  }
}