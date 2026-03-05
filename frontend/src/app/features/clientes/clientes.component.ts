import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../core/services/cliente.service';
import { Router, RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule, Sort, SortDirection } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../core/models/cliente.model';
import { AuthService } from '../../core/services/auth';

@Component({
    selector: 'app-clientes',
    standalone: true,
    imports: [
        CommonModule, MatTableModule, MatPaginatorModule, MatSortModule,
        MatButtonModule, MatSnackBarModule, MatIconModule, RouterLink,
        MatFormFieldModule, MatInputModule, FormsModule
    ],
    templateUrl: './clientes.component.html',
    styleUrls: ['./clientes.component.css']
})
/**
 * Componente de listado de clientes.
 * Muestra una tabla paginada con búsqueda y acciones de editar/eliminar.
 */
export class ClientesComponent implements OnInit {
    displayedColumns: string[] = ['dni', 'nombre', 'apellidos', 'telefono', 'email', 'actions'];
    dataSource = new MatTableDataSource<Cliente>([]);
    totalElements = 0;
    pageSize = 10;
    currentPage = 0;
    sortColumn = 'apellidos';
    sortDirection: SortDirection = 'asc';
    searchTerm = '';

    @ViewChild(MatPaginator) paginator!: MatPaginator;
    @ViewChild(MatSort) sort!: MatSort;

    private snackBar = inject(MatSnackBar);
    public authService = inject(AuthService);

    /**
     * Inyecta los servicios necesarios para la gestión de clientes y la navegación.
     */
    constructor(private clienteService: ClienteService, private router: Router) { }

    /**
     * Inicializa el componente cargando la primera página de clientes.
     */
    ngOnInit() { this.loadClientes(); }

    /**
     * Se ejecuta después de inicializar las vistas.
     * Se suscribe a los eventos de ordenación de la tabla (MatSort) para recargar los datos cuando el usuario cambia el orden.
     */
    ngAfterViewInit() {
        if (this.sort) {
            this.sort.sortChange.subscribe((s: Sort) => {
                this.sortColumn = s.active;
                this.sortDirection = s.direction || 'asc';
                this.currentPage = 0;
                this.loadClientes();
            });
        }
    }

    /**
     * Llama al servicio para obtener los clientes aplicando la paginación, ordenación y búsqueda actuales.
     * Si el servidor devuelve un 403 (No autorizado), redirige al login.
     */
    loadClientes() {
        this.clienteService.fetchClientes(this.currentPage, this.pageSize, this.sortColumn, this.sortDirection, this.searchTerm)
            .subscribe({
                next: (res) => {
                    this.dataSource.data = res.content || [];
                    this.totalElements = res.totalElements || 0;
                },
                error: (err) => {
                    if (err.status === 403) this.router.navigate(['/login']);
                    else this.snackBar.open('Error al cargar clientes', 'Cerrar', { duration: 3000 });
                }
            });
    }

    /**
     * Maneja el cambio de página en el paginador de la tabla.
     * @param event Objeto con la información de la nueva página seleccionada.
     */
    handlePageEvent(event: PageEvent) {
        this.currentPage = event.pageIndex;
        this.pageSize = event.pageSize;
        this.loadClientes();
    }

    /**
     * Reinicia la paginación a la primera página y recarga la lista cuando el usuario realiza una búsqueda.
     */
    onSearch() { this.currentPage = 0; this.loadClientes(); }

    /**
     * Solicita confirmación y elimina el cliente especificado, recargando la tabla si tiene éxito.
     * @param id Identificador único del cliente a eliminar.
     */
    deleteCliente(id: number) {
        if (confirm('¿Eliminar cliente? Se borrarán también sus mascotas.')) {
            this.clienteService.deleteCliente(id).subscribe({
                next: () => { this.snackBar.open('Cliente eliminado', 'Cerrar', { duration: 3000 }); this.loadClientes(); },
                error: () => this.snackBar.open('Error al eliminar', 'Cerrar', { duration: 3000 })
            });
        }
    }
}
