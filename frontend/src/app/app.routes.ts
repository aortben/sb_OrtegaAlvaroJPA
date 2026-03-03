import { Routes } from '@angular/router';
import { ClientesComponent } from './features/clientes/clientes'; // Asegúrate de que la ruta sea correcta
import { ClienteFormComponent } from './features/clientes/form/cliente-form.component';
// Importa aquí tus componentes de Login, Home, etc.
import { LoginComponent } from './features/auth/login/login.component';
import { authGuard } from './core/guards/auth.guard';
import { MascotasComponent } from './features/mascotas/mascotas.component';
import { MascotaFormComponent } from './features/mascotas/form/mascota-form.component';
import { VeterinariosComponent } from './features/veterinarios/veterinarios.component';
import { VeterinarioFormComponent } from './features/veterinarios/form/veterinario-form.component';
import { CitasComponent } from './features/citas/citas.component';
import { CitaFormComponent } from './features/citas/form/cita-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  
  // Rutas de Clientes
  { path: 'clientes', component: ClientesComponent, canActivate: [authGuard] },
  { path: 'clientes/new', component: ClienteFormComponent, canActivate: [authGuard] },
  { path: 'clientes/edit/:id', component: ClienteFormComponent, canActivate: [authGuard] },

  // Aquí añadirías las rutas futuras para Mascotas, Veterinarios y Citas
  { path: 'mascotas', component: MascotasComponent, canActivate: [authGuard] },
  { path: 'mascotas/new', component: MascotaFormComponent, canActivate: [authGuard] },
  { path: 'mascotas/edit/:id', component: MascotaFormComponent, canActivate: [authGuard] },
  
  { path: 'veterinarios', component: VeterinariosComponent, canActivate: [authGuard] },
  { path: 'veterinarios/new', component: VeterinarioFormComponent, canActivate: [authGuard] },
  { path: 'veterinarios/edit/:id', component: VeterinarioFormComponent, canActivate: [authGuard] },

  { path: 'citas', component: CitasComponent, canActivate: [authGuard] },
  { path: 'citas/new', component: CitaFormComponent, canActivate: [authGuard] },

  { path: '**', redirectTo: '/login' }
];