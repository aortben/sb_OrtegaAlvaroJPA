import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';
import { map, take } from 'rxjs';

/**
 * Guard de protección de rutas.
 * Comprueba si el usuario está logueado antes de permitir el acceso a una página.
 * Si no hay sesión, redirige automáticamente al login.
 */
export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isLoggedIn().pipe(
    take(1),
    map(isLoggedIn => isLoggedIn ? true : router.createUrlTree(['/login']))
  );
};