import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../../environments/environment';
import { Mascota } from '../models/mascota.model';

@Injectable({ providedIn: 'root' })
export class MascotaService {
  private apiUrl = `${environment.apiUrl}/mascotas`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  // Obtener todas (paginadas si fuera necesario, aquí simplificado)
  getAll(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getById(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  // Usamos FormData para permitir subida de imagen
  create(mascotaData: FormData): Observable<Mascota> {
    return this.http.post<Mascota>(this.apiUrl, mascotaData, { headers: this.getAuthHeader() });
  }

  update(id: number, mascotaData: FormData): Observable<Mascota> {
    return this.http.put<Mascota>(`${this.apiUrl}/${id}`, mascotaData, { headers: this.getAuthHeader() });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }

  private getAuthHeader(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({ 'Authorization': `Bearer ${token}` });
  }
}