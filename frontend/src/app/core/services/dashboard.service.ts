import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { AuthService } from './auth';
import { environment } from './environment';

/** Interfaz que define la estructura de los datos del Dashboard. */
export interface DashboardData {
    stats: { [key: string]: number };
    ultimasCitas: any[];
}

/**
 * Servicio para obtener los datos del panel de control.
 * Consume el endpoint /api/dashboard del backend.
 */
@Injectable({ providedIn: 'root' })
export class DashboardService {
    private apiUrl = `${environment.apiUrl}/dashboard`;

    constructor(private http: HttpClient, private authService: AuthService) { }

    /** Obtiene las estadísticas generales y las últimas citas del backend. */
    getDashboard(): Observable<DashboardData> {
        return this.http.get<DashboardData>(this.apiUrl, {
            headers: new HttpHeaders({ 'Authorization': `Bearer ${this.authService.getToken()}` })
        });
    }
}
