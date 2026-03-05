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

    ngOnInit(): void {
        this.dashboardService.getDashboard().subscribe({
            next: (data: DashboardData) => {
                this.stats = data.stats || {};
                this.ultimasCitas = data.ultimasCitas || [];
            },
            error: () => { }
        });
    }

    getIcon(key: string): string {
        const icons: { [k: string]: string } = {
            totalClientes: 'people', totalMascotas: 'pets',
            totalVeterinarios: 'local_hospital', totalCitas: 'event',
            totalTratamientos: 'healing'
        };
        return icons[key] || 'info';
    }

    formatLabel(key: string): string {
        const labels: { [k: string]: string } = {
            totalClientes: 'Clientes', totalMascotas: 'Mascotas',
            totalVeterinarios: 'Veterinarios', totalCitas: 'Citas',
            totalTratamientos: 'Tratamientos'
        };
        return labels[key] || key;
    }
}
