import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../core/services/cita.service';
import { CitaVeterinaria } from '../../core/models/cita.model';
import { AuthService } from '../../core/services/auth';

@Component({
    selector: 'app-citas',
    standalone: true,
    imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatSnackBarModule, MatIconModule, RouterLink, MatFormFieldModule, MatInputModule, FormsModule],
    templateUrl: './citas.component.html',
    styleUrls: ['./citas.component.css']
})
/**
 * Componente de listado de citas veterinarias.
 * Muestra una tabla paginada con búsqueda y acciones de editar/eliminar.
 */
export class CitasComponent implements OnInit {
    displayedColumns: string[] = ['fechaHora', 'mascotaNombre', 'veterinarioNombre', 'motivo', 'estado', 'costeTotal', 'actions'];
    dataSource = new MatTableDataSource<CitaVeterinaria>([]);
    totalElements = 0; pageSize = 10; currentPage = 0; searchTerm = '';
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    private citaService = inject(CitaService);
    private snackBar = inject(MatSnackBar);
    public authService = inject(AuthService);

    /**
     * Inicializa el componente y carga la primera página de citas.
     */
    ngOnInit(): void { this.load(); }

    /**
     * Llama al servicio para obtener las citas utilizando los parámetros de paginación y búsqueda.
     * Actualiza la tabla de datos y el total de registros encontrados.
     */
    load(): void {
        this.citaService.getAll(this.currentPage, this.pageSize, 'id', this.searchTerm).subscribe({
            next: (res) => { this.dataSource.data = res.content || []; this.totalElements = res.totalElements || 0; },
            error: () => this.snackBar.open('Error al cargar citas', 'Cerrar', { duration: 3000 })
        });
    }

    /**
     * Controla la paginación cuando el usuario cambia de página o el tamaño de la misma.
     * @param e Evento emitido por el MatPaginator.
     */
    handlePageEvent(e: PageEvent) { this.currentPage = e.pageIndex; this.pageSize = e.pageSize; this.load(); }
    /**
     * Dispara una nueva búsqueda reiniciando la paginación a la primera página.
     */
    onSearch() { this.currentPage = 0; this.load(); }

    /**
     * Muestra un diálogo de confirmación y, de ser aceptado, elimina la cita seleccionada.
     * @param id Identificador de la cita a eliminar.
     */
    deleteCita(id: number): void {
        if (confirm('¿Eliminar esta cita?')) {
            this.citaService.delete(id).subscribe({
                next: () => { this.snackBar.open('Cita eliminada', 'Cerrar', { duration: 3000 }); this.load(); },
                error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
            });
        }
    }
}
