import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Store } from '@ngxs/store';
import { Register } from '../../../store/auth/auth.actions';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-register',
  styleUrl: './register.scss',
  templateUrl: './register.html',
})
export class RegisterComponent {
  private store = inject(Store);
  private router = inject(Router);

  errorMessage = signal('');
  isLoading = signal(false);

  registerForm = new FormGroup({
    firstName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lastName: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] })
  });

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');

    const credentials = this.registerForm.getRawValue();

    this.store.dispatch(new Register(credentials)).subscribe({
      next: () => {
        this.isLoading.set(false);
        this.router.navigate(['/verify-email'], {
          queryParams: { email: credentials.email }
        });
      },
      error: (err) => {
        this.isLoading.set(false);
        const msg =
          err?.error?.message ||
          err?.error?.description ||
          (typeof err?.error === 'string' ? err.error : '') ||
          'Registration failed. This email may already be registered.';
        this.errorMessage.set(msg);
      }
    });
  }
}
