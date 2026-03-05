import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { DashboardService, DashboardData } from '../../core/services/dashboard.service';
import { AuthService } from '../../core/services/auth';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, MatCardModule, MatIconModule, MatTableModule, MatButtonModule],
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.css']
})
/**
 * Panel de control.
 * Muestra las estadísticas generales (total clientes, mascotas, etc.) y las últimas citas.
 */
export class DashboardComponent implements OnInit {
    stats: { [key: string]: number } = {};
    ultimasCitas: any[] = [];

    private dashboardService = inject(DashboardService);
    public authService = inject(AuthService);

    /**
     * Solicita al backend los datos estadísticos y el reporte de últimas citas, guardándolos en variables locales.
     */
    ngOnInit(): void {
        this.dashboardService.getDashboard().subscribe({
            next: (data: DashboardData) => {
                this.stats = data.stats || {};
                this.ultimasCitas = data.ultimasCitas || [];
            },
            error: () => { }
        });
    }

    /**
     * Retorna el identificador de un icono de Material Icons que se corresponda con la clave de estadística.
     * @param key La clave del diccionario (ej. 'totalClientes').
     * @returns Una cadena con el código del icono (p. ej. 'people').
     */
    getIcon(key: string): string {
        const icons: { [k: string]: string } = {
            totalClientes: 'people', totalMascotas: 'pets',
            totalVeterinarios: 'local_hospital', totalCitas: 'event',
            totalTratamientos: 'healing'
        };
        return icons[key] || 'info';
    }

    /**
     * Transforma la clave interna de la estadística en un rótulo legible para la vista.
     * @param key Identificador subyacente de la estadística.
     * @returns El string a enseñar en pantalla.
     */
    formatLabel(key: string): string {
        const labels: { [k: string]: string } = {
            totalClientes: 'Clientes', totalMascotas: 'Mascotas',
            totalVeterinarios: 'Veterinarios', totalCitas: 'Citas',
            totalTratamientos: 'Tratamientos'
        };
        return labels[key] || key;
    }
}
