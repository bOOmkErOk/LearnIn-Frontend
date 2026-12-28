import { Component, inject, signal } from '@angular/core';
import { BecomeTeacher, Logout } from '../../../store/auth/auth.actions';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Store } from '@ngxs/store';
import { AuthState } from '../../../store/auth/auth.state';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.scss',
  templateUrl: './navbar.html',
})
export class Navbar {

  private store = inject(Store);
  private router = inject(Router);

  isAuthenticated = this.store.selectSignal(AuthState.isAuthenticated);
  isTeacher = this.store.selectSignal(AuthState.isTeacher);
  currentUser = this.store.selectSignal(AuthState.currentUser);
  menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }
  isUpgrading = false;

  onBecomeTeacher(): void {
    this.isUpgrading = true;
    this.store.dispatch(new BecomeTeacher()).subscribe({
      next: () => {
        this.isUpgrading = false;
        this.router.navigate(['/teacher-dashboard']);
      },
      error: () => {
        this.isUpgrading = false;
      }
    });
  }

  onLogout(): void {
    this.store.dispatch(new Logout());
    this.router.navigate(['/login']);
  }
}
