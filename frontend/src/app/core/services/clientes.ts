import { Component, OnInit, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClienteService } from '../../core/services/cliente.service';
import { Router, RouterLink } from '@angular/router';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatSort, MatSortModule, Sort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { Cliente } from '../../core/models/cliente.model';

@Component({
  selector: 'app-clientes',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule, MatSortModule, 
    MatButtonModule, MatSnackBarModule, MatIconModule, RouterLink
  ],
  templateUrl: './clientes.html',
  styleUrls: ['./clientes.css']
})
export class ClientesComponent implements OnInit {
  displayedColumns: string[] = ['dni', 'nombre', 'apellidos', 'telefono', 'email', 'actions'];
  dataSource = new MatTableDataSource<Cliente>([]);
  
  totalElements: number = 0;
  pageSize: number = 10;
  currentPage: number = 0;
  sortColumn: string = 'apellidos';
  sortDirection: string = 'asc';

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private snackBar = inject(MatSnackBar);

  constructor(
    private clienteService: ClienteService,
    private router: Router
  ) { }

  ngOnInit() {
    this.loadClientes();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.sort.sortChange.subscribe((sort: Sort) => {
      this.sortColumn = sort.active;
      this.sortDirection = sort.direction || 'asc';
      this.loadClientes();
    });
  }

  loadClientes() {
    this.clienteService.fetchClientes(
      this.currentPage, this.pageSize, this.sortColumn, this.sortDirection
    ).subscribe({
      next: (res) => {
        this.dataSource.data = res.content;
        this.totalElements = res.totalElements;
        this.currentPage = res.number;
        this.pageSize = res.size;
        
        setTimeout(() => {
            if (this.paginator) {
                this.paginator.pageIndex = this.currentPage;
                this.paginator.length = this.totalElements;
            }
        });
      },
      error: (err) => {
        if (err.status === 403) this.router.navigate(['/forbidden']);
        else this.snackBar.open('Error al cargar clientes', 'Cerrar', { duration: 3000 });
      }
    });
  }

  handlePageEvent(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.loadClientes();
  }

  deleteCliente(id: number) {
    if (confirm('¿Eliminar cliente? Se borrarán también sus mascotas.')) {
      this.clienteService.deleteCliente(id).subscribe({
        next: () => {
          this.snackBar.open('Cliente eliminado', 'Cerrar', { duration: 3000 });
          this.loadClientes();
        },
        error: () => this.snackBar.open('Error al eliminar', 'Cerrar')
      });
    }
  }
}