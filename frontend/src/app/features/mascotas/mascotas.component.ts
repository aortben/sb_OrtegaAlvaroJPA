import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MascotaService } from '../../core/services/mascota.service';
import { Mascota } from '../../core/models/mascota.model';
import { AuthService } from '../../core/services/auth';

@Component({
    selector: 'app-mascotas',
    standalone: true,
    imports: [CommonModule, MatTableModule, MatPaginatorModule, MatSortModule, MatButtonModule, MatSnackBarModule, MatIconModule, RouterLink, MatFormFieldModule, MatInputModule, FormsModule],
    templateUrl: './mascotas.component.html',
    styleUrls: ['./mascotas.component.css']
})
/**
 * Componente de listado de mascotas.
 * Muestra una tabla paginada con búsqueda y acciones de editar/eliminar.
 */
export class MascotasComponent implements OnInit {
    displayedColumns: string[] = ['imagenUrl', 'nombre', 'especie', 'raza', 'peso', 'clienteNombre', 'actions'];
    dataSource = new MatTableDataSource<Mascota>([]);
    totalElements = 0; pageSize = 10; currentPage = 0; searchTerm = '';

    @ViewChild(MatPaginator) paginator!: MatPaginator;

    private mascotaService = inject(MascotaService);
    private snackBar = inject(MatSnackBar);
    public authService = inject(AuthService);
    private router = inject(Router);

    /** 
     * Método del ciclo de vida de Angular que se ejecuta al iniciar el componente.
     * Carga la lista inicial de mascotas.
     */
    ngOnInit(): void { this.loadMascotas(); }

    /**
     * Llama al servicio para obtener las mascotas con la paginación y búsqueda actuales.
     * Actualiza la tabla y el total de elementos.
     */
    loadMascotas(): void {
        this.mascotaService.getAll(this.currentPage, this.pageSize, 'id', this.searchTerm).subscribe({
            next: (res) => { this.dataSource.data = res.content || []; this.totalElements = res.totalElements || 0; },
            error: () => this.snackBar.open('Error al cargar las mascotas', 'Cerrar', { duration: 3000 })
        });
    }

    /**
     * Maneja el evento de cambio de página del paginador (MatPaginator).
     * @param event Objeto con la información de la nueva página.
     */
    handlePageEvent(event: PageEvent) { this.currentPage = event.pageIndex; this.pageSize = event.pageSize; this.loadMascotas(); }
    /**
     * Reinicia a la primera página y recarga las mascotas cuando se realiza una búsqueda.
     */
    onSearch() { this.currentPage = 0; this.loadMascotas(); }

    /**
     * Pide confirmación y, si se acepta, elimina una mascota llamando al servicio.
     * @param id ID de la mascota a eliminar.
     */
    deleteMascota(id: number): void {
        if (confirm('¿Está seguro de que desea eliminar esta mascota?')) {
            this.mascotaService.delete(id).subscribe({
                next: () => { this.snackBar.open('Mascota eliminada', 'Cerrar', { duration: 3000 }); this.loadMascotas(); },
                error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
            });
        }
    }
}
