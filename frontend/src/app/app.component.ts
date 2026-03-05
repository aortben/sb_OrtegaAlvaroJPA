import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AuthService } from './core/services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
/**
 * Componente raíz de la aplicación.
 * Gestiona el layout principal: si el usuario está logueado muestra la toolbar y el footer,
 * si no lo está solo muestra el contenido (pantalla de login).
 */
export class AppComponent {
  title = 'Clínica Veterinaria';

  authService = inject(AuthService);
  private router = inject(Router);



  logout(): void {
    this.authService.logout();
  }
}