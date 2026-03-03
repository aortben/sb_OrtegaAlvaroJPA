import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { AuthService } from './core/services/auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Clinica Veterinaria';
  
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoggedIn$: Observable<boolean> = this.authService.isLoggedIn();
  isAdmin$: Observable<boolean> = new Observable(subscriber => subscriber.next(this.authService.isAdmin()));
  username$: Observable<string | null> = new Observable(subscriber => subscriber.next(this.authService.getUsername()));

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}