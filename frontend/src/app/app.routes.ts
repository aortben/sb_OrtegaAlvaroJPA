import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

/**
 * Definición de rutas de la aplicación.
 * Las rutas protegidas usan canActivate con authGuard para que solo los usuarios logueados puedan acceder.
 * Cada ruta usa lazy loading (loadComponent) para cargar los componentes bajo demanda.
 */
export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent) },
  { path: 'dashboard', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent), canActivate: [authGuard] },
  { path: 'clientes', loadComponent: () => import('./features/clientes/clientes.component').then(m => m.ClientesComponent), canActivate: [authGuard] },
  { path: 'clientes/new', loadComponent: () => import('./features/clientes/form/cliente-form.component').then(m => m.ClienteFormComponent), canActivate: [authGuard] },
  { path: 'clientes/edit/:id', loadComponent: () => import('./features/clientes/form/cliente-form.component').then(m => m.ClienteFormComponent), canActivate: [authGuard] },
  { path: 'mascotas', loadComponent: () => import('./features/mascotas/mascotas.component').then(m => m.MascotasComponent), canActivate: [authGuard] },
  { path: 'mascotas/new', loadComponent: () => import('./features/mascotas/form/mascota-form.component').then(m => m.MascotaFormComponent), canActivate: [authGuard] },
  { path: 'mascotas/edit/:id', loadComponent: () => import('./features/mascotas/form/mascota-form.component').then(m => m.MascotaFormComponent), canActivate: [authGuard] },
  { path: 'veterinarios', loadComponent: () => import('./features/veterinarios/veterinarios.component').then(m => m.VeterinariosComponent), canActivate: [authGuard] },
  { path: 'veterinarios/new', loadComponent: () => import('./features/veterinarios/form/veterinario-form.component').then(m => m.VeterinarioFormComponent), canActivate: [authGuard] },
  { path: 'veterinarios/edit/:id', loadComponent: () => import('./features/veterinarios/form/veterinario-form.component').then(m => m.VeterinarioFormComponent), canActivate: [authGuard] },
  { path: 'citas', loadComponent: () => import('./features/citas/citas.component').then(m => m.CitasComponent), canActivate: [authGuard] },
  { path: 'citas/new', loadComponent: () => import('./features/citas/form/cita-form.component').then(m => m.CitaFormComponent), canActivate: [authGuard] },
  { path: 'citas/edit/:id', loadComponent: () => import('./features/citas/form/cita-form.component').then(m => m.CitaFormComponent), canActivate: [authGuard] },
  { path: 'tratamientos', loadComponent: () => import('./features/tratamientos/tratamientos.component').then(m => m.TratamientosComponent), canActivate: [authGuard] },
  { path: 'tratamientos/new', loadComponent: () => import('./features/tratamientos/form/tratamiento-form.component').then(m => m.TratamientoFormComponent), canActivate: [authGuard] },
  { path: 'tratamientos/edit/:id', loadComponent: () => import('./features/tratamientos/form/tratamiento-form.component').then(m => m.TratamientoFormComponent), canActivate: [authGuard] },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/login' }
];