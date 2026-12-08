import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { teacherGuard } from './core/guards/teacher.guard';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home').then(m => m.Home) },
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent) },
  { path: 'teachers', loadComponent: () => import('./features/teachers/teacher-catalog/teacher-catalog').then(m => m.TeacherCatalog) },
  { path: 'teachers/:id', loadComponent: () => import('./features/teachers/teacher-profile/teacher-profile').then(m => m.TeacherProfile) },
  { path: 'courses/:id', loadComponent: () => import('./features/courses/course-details/course-details').then(m => m.CourseDetails) },
  {
    path: 'courses/:id/watch',
    canActivate: [authGuard],
    loadComponent: () => import('./features/courses/course-player/course-player').then(m => m.CoursePlayer)
  },
  {
    path: 'my-courses',
    canActivate: [authGuard],
    loadComponent: () => import('./features/student-dashboard/student-dashboard').then(m => m.StudentDashboard)
  },
  {
    path: 'teacher-dashboard',
    canActivate: [authGuard, teacherGuard],
    loadComponent: () => import('./features/teacher-dashboard/teacher-dashboard').then(m => m.TeacherDashboard)
  },
    {
    path: 'verify-email',
    loadComponent: () =>
      import('./features/auth/verify-email/verify-email').then((m) => m.VerifyEmailComponent)
  },

  { path: '**', redirectTo: '' }
];