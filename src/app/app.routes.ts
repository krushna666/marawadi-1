import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'Marwadi Samaj — Find Your Perfect Life Partner',
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.component').then((m) => m.LoginComponent),
    canActivate: [guestGuard],
    title: 'Login — Marwadi Samaj',
  },
  {
    path: 'register',
    loadComponent: () => import('./pages/register/register.component').then((m) => m.RegisterComponent),
    canActivate: [guestGuard],
    title: 'Register Free — Marwadi Samaj',
  },
  {
    path: 'search',
    loadComponent: () => import('./pages/search/search.component').then((m) => m.SearchComponent),
    title: 'Search Profiles — Marwadi Samaj',
  },
  {
    path: 'profile/:id',
    loadComponent: () =>
      import('./pages/profile-detail/profile-detail.component').then((m) => m.ProfileDetailComponent),
    title: 'Profile — Marwadi Samaj',
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.component').then((m) => m.DashboardComponent),
    canActivate: [authGuard],
    title: 'Dashboard — Marwadi Samaj',
  },
  {
    path: 'edit-profile',
    loadComponent: () =>
      import('./pages/edit-profile/edit-profile.component').then((m) => m.EditProfileComponent),
    canActivate: [authGuard],
    title: 'Edit Profile — Marwadi Samaj',
  },
  {
    path: 'matches',
    loadComponent: () => import('./pages/matches/matches.component').then((m) => m.MatchesComponent),
    canActivate: [authGuard],
    title: 'Matches — Marwadi Samaj',
  },
  {
    path: 'shortlist',
    loadComponent: () => import('./pages/shortlist/shortlist.component').then((m) => m.ShortlistComponent),
    canActivate: [authGuard],
    title: 'Shortlist — Marwadi Samaj',
  },
  {
    path: 'interests',
    loadComponent: () => import('./pages/interests/interests.component').then((m) => m.InterestsComponent),
    canActivate: [authGuard],
    title: 'Interests — Marwadi Samaj',
  },
  {
    path: '**',
    loadComponent: () => import('./pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
