import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { AuthService } from './auth';
import { environment } from '../../../environments/environment';
import { Cliente } from '../models/cliente.model';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private apiUrl = `${environment.apiUrl}/clientes`;

  constructor(private http: HttpClient, private authService: AuthService) { }

  fetchClientes(page: number, size: number, sortColumn: string, sortDirection: string, search: string = ''): Observable<any> {
    const token = this.authService.getToken();
    if (!token) return throwError(() => new Error('Unauthorized'));

    let params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString())
      .set('sort', `${sortColumn},${sortDirection}`);

    if (search) {
      params = params.set('search', search);
    }

    return this.http.get(this.apiUrl, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` }),
      params: params
    });
  }

  getClienteById(id: number): Observable<Cliente> {
    const token = this.authService.getToken();
    if (!token) return throwError(() => new Error('Unauthorized'));

    return this.http.get<Cliente>(`${this.apiUrl}/${id}`, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` })
    });
  }

  createCliente(cliente: Cliente): Observable<Cliente> {
    const token = this.authService.getToken();
    if (!token) return throwError(() => new Error('Unauthorized'));

    return this.http.post<Cliente>(this.apiUrl, cliente, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' })
    });
  }

  updateCliente(id: number, cliente: Cliente): Observable<Cliente> {
    const token = this.authService.getToken();
    if (!token) return throwError(() => new Error('Unauthorized'));

    return this.http.put<Cliente>(`${this.apiUrl}/${id}`, cliente, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' })
    });
  }

  deleteCliente(id: number): Observable<any> {
    const token = this.authService.getToken();
    if (!token) return throwError(() => new Error('Unauthorized'));

    return this.http.delete(`${this.apiUrl}/${id}`, {
      headers: new HttpHeaders({ Authorization: `Bearer ${token}` }),
      responseType: 'text'
    });
  }
}