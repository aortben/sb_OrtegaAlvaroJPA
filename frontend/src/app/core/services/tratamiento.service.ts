import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { AuthService } from './auth';
import { environment } from './environment';
import { Tratamiento } from '../models/tratamiento.model';

/**
 * Servicio para gestionar los tratamientos.
 * Se comunica con la API REST del backend (endpoint /api/tratamientos).
 */
@Injectable({ providedIn: 'root' })
export class TratamientoService {
    private apiUrl = `${environment.apiUrl}/tratamientos`;

    constructor(private http: HttpClient, private authService: AuthService) { }

    /** Obtiene la lista de tratamientos paginada y con opción de búsqueda. */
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

    /** Obtiene los tratamientos asociados a una cita concreta. */
    getByCitaId(citaId: number): Observable<Tratamiento[]> {
        return this.http.get<Tratamiento[]>(`${this.apiUrl}/cita/${citaId}`, { headers: this.getHeaders() });
    }

    /** Obtiene un tratamiento por su ID. */
    getById(id: number): Observable<Tratamiento> {
        return this.http.get<Tratamiento>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
    }

    /** Crea un nuevo tratamiento enviando un POST. */
    create(tratamiento: Tratamiento): Observable<Tratamiento> {
        return this.http.post<Tratamiento>(this.apiUrl, tratamiento, {
            headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
        });
    }

    /** Actualiza un tratamiento existente enviando un PUT. */
    update(id: number, tratamiento: Tratamiento): Observable<Tratamiento> {
        return this.http.put<Tratamiento>(`${this.apiUrl}/${id}`, tratamiento, {
            headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}`, 'Content-Type': 'application/json' })
        });
    }

    /** Elimina un tratamiento por su ID. */
    delete(id: number): Observable<void> {
        return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
    }

    /** Genera las cabeceras HTTP con el token JWT. */
    private getHeaders(): HttpHeaders {
        return new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}` });
    }
}
