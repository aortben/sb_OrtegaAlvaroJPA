import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { AuthService } from './auth';
import { environment } from './environment';
import { Mascota } from '../models/mascota.model';

/**
 * Servicio para gestionar las mascotas.
 * Se comunica con la API REST del backend (endpoint /api/mascotas).
 */
@Injectable({ providedIn: 'root' })
export class MascotaService {
  private apiUrl = `${environment.apiUrl}/mascotas`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  /** Obtiene la lista de mascotas paginada y con opción de búsqueda. */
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

  /** Obtiene una mascota por su ID. */
  getById(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /** Crea una nueva mascota enviando un POST con los datos en JSON. */
  create(mascota: Mascota): Observable<Mascota> {
    return this.http.post<Mascota>(this.apiUrl, mascota, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
    });
  }

  /** Actualiza una mascota existente enviando un PUT con los datos modificados. */
  update(id: number, mascota: Mascota): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.apiUrl}/${id}`, mascota, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
    });
  }

  /** Sube una imagen para la mascota usando FormData (multipart). */
  uploadImage(id: number, file: File): Observable<Mascota> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post<Mascota>(`${this.apiUrl}/${id}/imagen`, formData, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}` })
    });
  }

  /** Elimina una mascota por su ID. */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  /** Genera las cabeceras HTTP con el token JWT para las peticiones autenticadas. */
  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }
}