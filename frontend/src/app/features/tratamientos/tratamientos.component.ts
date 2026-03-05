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
import { TratamientoService } from '../../core/services/tratamiento.service';
import { Tratamiento } from '../../core/models/tratamiento.model';
import { AuthService } from '../../core/services/auth';

@Component({
    selector: 'app-tratamientos',
    standalone: true,
    imports: [CommonModule, MatTableModule, MatPaginatorModule, MatButtonModule, MatSnackBarModule, MatIconModule, RouterLink, MatFormFieldModule, MatInputModule, FormsModule],
    templateUrl: './tratamientos.component.html',
    styleUrls: ['./tratamientos.component.css']
})
/**
 * Componente de listado de tratamientos.
 * Muestra una tabla paginada con búsqueda y acciones de editar/eliminar.
 */
export class TratamientosComponent implements OnInit {
    displayedColumns: string[] = ['descripcion', 'medicamento', 'precio', 'observaciones', 'citaId', 'actions'];
    dataSource = new MatTableDataSource<Tratamiento>([]);
    totalElements = 0; pageSize = 10; currentPage = 0; searchTerm = '';
    @ViewChild(MatPaginator) paginator!: MatPaginator;
    private tratService = inject(TratamientoService);
    private snackBar = inject(MatSnackBar);
    public authService = inject(AuthService);

    ngOnInit(): void { this.load(); }

    load(): void {
        this.tratService.getAll(this.currentPage, this.pageSize, 'id', this.searchTerm).subscribe({
            next: (res) => { this.dataSource.data = res.content || []; this.totalElements = res.totalElements || 0; },
            error: () => this.snackBar.open('Error al cargar tratamientos', 'Cerrar', { duration: 3000 })
        });
    }

    handlePageEvent(e: PageEvent) { this.currentPage = e.pageIndex; this.pageSize = e.pageSize; this.load(); }
    onSearch() { this.currentPage = 0; this.load(); }

    deleteTratamiento(id: number): void {
        if (confirm('¿Eliminar este tratamiento?')) {
            this.tratService.delete(id).subscribe({
                next: () => { this.snackBar.open('Tratamiento eliminado', 'Cerrar', { duration: 3000 }); this.load(); },
                error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
            });
        }
    }
}
