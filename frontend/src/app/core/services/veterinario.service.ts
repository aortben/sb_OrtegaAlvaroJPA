import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { AuthService } from './auth';
import { environment } from './environment';
import { Veterinario } from '../models/veterinario.model';

/**
 * Servicio para gestionar los veterinarios.
 * Se comunica con la API REST del backend (endpoint /api/veterinarios).
 */
@Injectable({ providedIn: 'root' })
export class VeterinarioService {
  private apiUrl = `${environment.apiUrl}/veterinarios`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  /** Obtiene la lista de veterinarios paginada y con opción de búsqueda. */
  getAll(page: number = 0, size: number = 10, sort: string = 'id', search: string = ''): Observable<any> {
    const token = this.authService.getToken();
    if (!token) return throwError(() => new Error('Unauthorized'));

    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', sort);

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get(this.apiUrl, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${token}` }),
      params
    });
  }

  /** Obtiene un veterinario por su ID. */
  getById(id: number): Observable<Veterinario> {
    return this.http.get<Veterinario>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /** Crea un nuevo veterinario enviando un POST. */
  create(veterinario: Veterinario): Observable<Veterinario> {
    return this.http.post<Veterinario>(this.apiUrl, veterinario, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
    });
  }

  /** Actualiza un veterinario existente enviando un PUT. */
  update(id: number, veterinario: Veterinario): Observable<Veterinario> {
    return this.http.put<Veterinario>(`${this.apiUrl}/${id}`, veterinario, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
    });
  }

  /** Elimina un veterinario por su ID. */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /** Obtiene la lista de especialidades disponibles. */
  getEspecialidades(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/especialidades`, { headers: this.getHeaders() });
  }

  /** Genera las cabeceras HTTP con el token JWT. */
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }
}