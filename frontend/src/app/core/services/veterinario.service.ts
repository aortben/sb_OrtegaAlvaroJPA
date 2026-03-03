import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../../environments/environment';
import { Veterinario } from '../models/veterinario.model';

@Injectable({ providedIn: 'root' })
export class VeterinarioService {
  private apiUrl = `${environment.apiUrl}/veterinarios`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  getAll(): Observable<Veterinario[]> {
    return this.http.get<Veterinario[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getById(id: number): Observable<Veterinario> {
    return this.http.get<Veterinario>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  create(veterinario: Veterinario): Observable<Veterinario> {
    return this.http.post<Veterinario>(this.apiUrl, veterinario, { headers: this.getHeaders() });
  }

  update(id: number, veterinario: Veterinario): Observable<Veterinario> {
    return this.http.put<Veterinario>(`${this.apiUrl}/${id}`, veterinario, { headers: this.getHeaders() });
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}` });
  }
}