import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { RouterLink } from '@angular/router';
import { MascotaService } from '../../core/services/mascota.service';
import { Mascota } from '../../core/models/mascota.model';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-mascotas',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatButtonModule, 
    MatIconModule, MatSnackBarModule, RouterLink
  ],
  templateUrl: './mascotas.component.html',
  styleUrls: ['./mascotas.component.css']
})
export class MascotasComponent implements OnInit {
  displayedColumns: string[] = ['foto', 'nombre', 'especie', 'raza', 'cliente', 'actions'];
  dataSource: Mascota[] = [];
  
  private mascotaService = inject(MascotaService);
  private snackBar = inject(MatSnackBar);
  public authService = inject(AuthService);

  ngOnInit(): void {
    this.loadMascotas();
  }

  loadMascotas(): void {
    this.mascotaService.getAll().subscribe({
      next: (data) => {
        this.dataSource = data;
      },
      error: () => {
        this.snackBar.open('Error al cargar las mascotas', 'Cerrar', { duration: 3000 });
      }
    });
  }

  deleteMascota(id: number): void {
    if (confirm('¿Está seguro de que desea eliminar esta mascota?')) {
      this.mascotaService.delete(id).subscribe({
        next: () => {
          this.snackBar.open('Mascota eliminada correctamente', 'Cerrar', { duration: 3000 });
          this.loadMascotas();
        },
        error: () => {
          this.snackBar.open('Error al eliminar la mascota', 'Cerrar', { duration: 3000 });
        }
      });
    }
  }

  getClienteNombre(mascota: Mascota): string {
    if (mascota.cliente) {
      return `${mascota.cliente.nombre} ${mascota.cliente.apellidos}`;
    }
    return 'No asignado';
  }
}