import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <h2>Connexion</h2>
    <form [formGroup]="form" (ngSubmit)="submit()">
      <label>Email</label>
      <input type="email" formControlName="email" />

      <label>Mot de passe</label>
      <input type="password" formControlName="password" />

      <button type="submit" [disabled]="form.invalid || loading()">Se connecter</button>
      @if (error()) {
        <p>{{ error() }}</p>
      }
    </form>
    <p><a routerLink="/register">Créer un compte</a></p>
  `,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  error = signal('');

  form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  submit() {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set('');

    this.auth.login(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.auth.token.set(res.token);
        this.auth.me().subscribe({
          next: (user) => {
            this.auth.user.set(user);
            this.loading.set(false);
            this.router.navigate(['/tickets']);
          },
          error: () => {
            this.auth.logout();
            this.loading.set(false);
            this.error.set('Profil impossible à charger');
          },
        });
      },
      error: () => {
        this.loading.set(false);
        this.error.set('Login refusé');
      },
    });
  }
}