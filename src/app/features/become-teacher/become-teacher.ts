import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Store } from '@ngxs/store';
import { Location } from '@angular/common';
import { AuthState } from '../../store/auth/auth.state';
import { BecomeTeacher } from '../../store/auth/auth.actions';

@Component({
  imports: [RouterLink],
  selector: 'app-become-teacher',
  styleUrl: './become-teacher.scss',
  templateUrl: './become-teacher.html',
})
export class BecomeTeacherComponent {
  private store = inject(Store);
  private router = inject(Router);
  private location = inject(Location);
  isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  isTeacher = this.store.selectSignal(AuthState.isTeacher);

  isUpgrading = false;
  errorMessage = '';

  goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      this.router.navigate(['/']);
    }
  }

  onConfirmUpgrade(): void {
    if (!this.isAuthenticated()) {
      this.router.navigate(['/register']);
      return;
    }

    if (this.isTeacher()) {
      this.router.navigate(['/teacher-dashboard']);
      return;
    }

    this.isUpgrading = true;
    this.errorMessage = '';

    this.store.dispatch(new BecomeTeacher()).subscribe({
      next: () => {
        this.isUpgrading = false;
        this.router.navigate(['/teacher-dashboard']);
      },
      error: (err) => {
        this.isUpgrading = false;
        this.errorMessage = err.error?.message || 'Could not upgrade account. Please try again.';
      }
    });
  }
}
