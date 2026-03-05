import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { AuthService } from './auth';
import { environment } from './environment';
import { CitaVeterinaria } from '../models/cita.model';

/**
 * Servicio para gestionar las citas veterinarias.
 * Se comunica con la API REST del backend (endpoint /api/citas).
 */
@Injectable({ providedIn: 'root' })
export class CitaService {
  private apiUrl = `${environment.apiUrl}/citas`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  /** Obtiene la lista de citas paginada y con opción de búsqueda. */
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

  /** Obtiene una cita por su ID. */
  getById(id: number): Observable<CitaVeterinaria> {
    return this.http.get<CitaVeterinaria>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /** Crea una nueva cita enviando un POST. */
  create(cita: CitaVeterinaria): Observable<CitaVeterinaria> {
    return this.http.post<CitaVeterinaria>(this.apiUrl, cita, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
    });
  }

  /** Actualiza una cita existente enviando un PUT. */
  update(id: number, cita: CitaVeterinaria): Observable<CitaVeterinaria> {
    return this.http.put<CitaVeterinaria>(`${this.apiUrl}/${id}`, cita, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
    });
  }

  /** Elimina una cita por su ID. */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /** Genera las cabeceras HTTP con el token JWT. */
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}` });
  }
}