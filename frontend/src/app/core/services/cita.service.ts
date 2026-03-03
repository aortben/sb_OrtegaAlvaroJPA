import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../../environments/environment';
import { CitaVeterinaria } from '../models/cita.model';

@Injectable({ providedIn: 'root' })
export class CitaService {
  private apiUrl = `${environment.apiUrl}/citas`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  getAll(): Observable<CitaVeterinaria[]> {
    return this.http.get<CitaVeterinaria[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getById(id: number): Observable<CitaVeterinaria> {
    return this.http.get<CitaVeterinaria>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  create(cita: CitaVeterinaria): Observable<CitaVeterinaria> {
    return this.http.post<CitaVeterinaria>(this.apiUrl, cita, { headers: this.getHeaders() });
  }

  update(id: number, cita: CitaVeterinaria): Observable<CitaVeterinaria> {
    return this.http.put<CitaVeterinaria>(`${this.apiUrl}/${id}`, cita, { headers: this.getHeaders() });
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}` });
  }
}