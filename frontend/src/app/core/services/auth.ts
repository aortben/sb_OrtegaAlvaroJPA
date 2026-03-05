import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, tap, map } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { environment } from './environment';

export interface AuthResponse {
  token: string;
  email: string;
  rol: 'CLIENTE' | 'VETERINARIO';
}

/**
 * Servicio de autenticación.
 * Gestiona el login, logout, almacenamiento del token JWT y control de roles.
 */
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private token = new BehaviorSubject<string | null>(localStorage.getItem('jwt_token'));
  private userEmail = new BehaviorSubject<string | null>(localStorage.getItem('user_email'));
  private userRol = new BehaviorSubject<string | null>(localStorage.getItem('user_rol'));

  constructor(
    private http: HttpClient,
    private router: Router,
  ) { }

  /** Envía las credenciales al backend y almacena el token JWT si son correctas. */
  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(
      `${environment.apiUrl}/auth/iniciar-sesion`,
      { email, password },
      { headers: new HttpHeaders({ 'Content-Type': 'application/json' }) }
    ).pipe(
      tap(response => {
        this.setToken(response.token);
        this.userEmail.next(response.email);
        this.userRol.next(response.rol);
        localStorage.setItem('user_email', response.email);
        localStorage.setItem('user_rol', response.rol);
      })
    );
  }

  /** Guarda el token en localStorage y actualiza el BehaviorSubject. */
  setToken(token: string): void {
    this.token.next(token);
    localStorage.setItem('jwt_token', token);
  }

  /** Devuelve el token JWT actual (o null si no hay sesión). */
  getToken(): string | null {
    return this.token.value;
  }

  /** Observable que indica si el usuario está logueado (para suscripciones reactivas). */
  isLoggedIn(): Observable<boolean> {
    return this.token.asObservable().pipe(map((token: string | null) => !!token));
  }

  /** Comprobación síncrona de si hay sesión activa (`true`/`false` directo). */
  isLoggedInSync(): boolean {
    return !!this.token.value;
  }

  /** Cierra la sesión: borra token, email y rol del localStorage y redirige al login. */
  logout(): void {
    this.token.next(null);
    this.userEmail.next(null);
    this.userRol.next(null);
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_email');
    localStorage.removeItem('user_rol');
    this.router.navigate(['/login']);
  }

  getUsername(): string | null {
    return this.userEmail.value;
  }

  getRol(): string | null {
    return this.userRol.value;
  }

  /** Comprueba si el usuario actual tiene rol VETERINARIO. */
  isVeterinario(): boolean {
    return this.userRol.value === 'VETERINARIO';
  }

  /** Comprueba si el usuario actual tiene rol CLIENTE. */
  isCliente(): boolean {
    return this.userRol.value === 'CLIENTE';
  }
}