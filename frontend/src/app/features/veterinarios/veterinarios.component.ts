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
import { VeterinarioService } from '../../core/services/veterinario.service';
import { Veterinario } from '../../core/models/veterinario.model';
import { AuthService } from '../../core/services/auth';

@Component({
    selector: 'app-veterinarios',
    standalone: true,
    imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatSnackBarModule, MatIconModule, RouterLink, MatFormFieldModule, MatInputModule, FormsModule],
    templateUrl: './veterinarios.component.html',
    styleUrls: ['./veterinarios.component.css']
})
/**
 * Componente de listado de veterinarios.
 * Muestra una tabla paginada con búsqueda y acciones de editar/eliminar.
 */
export class VeterinariosComponent implements OnInit {
    displayedColumns: string[] = ['nombre', 'apellidos', 'numeroColegiado', 'especialidad', 'email', 'actions'];
    dataSource = new MatTableDataSource<Veterinario>([]);
    totalElements = 0; pageSize = 10; currentPage = 0; searchTerm = '';
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    private vetService = inject(VeterinarioService);
    private snackBar = inject(MatSnackBar);
    public authService = inject(AuthService);

    /**
     * Ciclo de vida inicial. Ejecuta la primera carga de la tabla de veterinarios.
     */
    ngOnInit(): void { this.load(); }

    /**
     * Interacciona con el backend para recuperar los veterinarios acordes a la página y el filtro de texto actual.
     */
    load(): void {
        this.vetService.getAll(this.currentPage, this.pageSize, 'id', this.searchTerm).subscribe({
            next: (res) => { this.dataSource.data = res.content || []; this.totalElements = res.totalElements || 0; },
            error: () => this.snackBar.open('Error al cargar veterinarios', 'Cerrar', { duration: 3000 })
        });
    }

    /**
     * Detecta interacciones con el paginador de Material Design y adapta los parámetros para la próxima solicitud.
     * @param e El evento notificado por el paginador (índice de página, tamaño, etc).
     */
    handlePageEvent(e: PageEvent) { this.currentPage = e.pageIndex; this.pageSize = e.pageSize; this.load(); }
    /**
     * Restaura la vista a la primera página de resultados y activa una recarga usando el input de búsqueda.
     */
    onSearch() { this.currentPage = 0; this.load(); }

    /**
     * Requiere el borrado de un veterinario al backend, pero antes exige el visto bueno del usuario.
     * @param id Entero correspondiente al ID del veterinario.
     */
    deleteVet(id: number): void {
        if (confirm('¿Eliminar este veterinario?')) {
            this.vetService.delete(id).subscribe({
                next: () => { this.snackBar.open('Veterinario eliminado', 'Cerrar', { duration: 3000 }); this.load(); },
                error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
            });
        }
    }
}
