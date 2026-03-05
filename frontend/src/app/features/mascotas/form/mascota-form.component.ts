import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MascotaService } from '../../../core/services/mascota.service';
import { ClienteService } from '../../../core/services/cliente.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { Mascota } from '../../../core/models/mascota.model';
import { Cliente } from '../../../core/models/cliente.model';

@Component({
    selector: 'app-mascota-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, RouterLink, MatCardModule, MatSelectModule],
    templateUrl: './mascota-form.component.html',
    styleUrls: ['./mascota-form.component.css']
})
/**
 * Formulario para crear y editar mascotas.
 * Permite seleccionar propietario, subir imagen y gestionar los datos de la mascota.
 */
export class MascotaFormComponent implements OnInit {
    form: FormGroup;
    isEditMode = false;
    mascotaId?: number;
    clientes: Cliente[] = [];
    selectedFile: File | null = null;

    private fb = inject(FormBuilder);
    private mascotaService = inject(MascotaService);
    private clienteService = inject(ClienteService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private snackBar = inject(MatSnackBar);

    /**
     * Construye el formulario reactivo con controles y validaciones para los datos de la mascota.
     */
    constructor() {
        this.form = this.fb.group({
            nombre: ['', Validators.required],
            especie: ['', Validators.required],
            raza: [''],
            fechaNacimiento: [''],
            peso: [null],
            clienteId: [null, Validators.required]
        });
    }

    /**
     * Al iniciar, carga todos los clientes para el menú desplegable.
     * Si en la ruta viene un parámetro de ID, asume modo edición y carga los datos de esa mascota.
     */
    ngOnInit(): void {
        this.clienteService.fetchClientes(0, 100, 'apellidos', 'asc').subscribe({
            next: (res) => this.clientes = res.content || [],
            error: () => { }
        });
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.mascotaId = +params['id'];
                this.mascotaService.getById(this.mascotaId).subscribe({
                    next: (m) => this.form.patchValue(m),
                    error: () => this.snackBar.open('Error al cargar mascota', 'Cerrar', { duration: 3000 })
                });
            }
        });
    }

    /**
     * Maneja el cambio en el selector de archivo de imagen.
     * Toma el archivo seleccionado para posteriormente subirlo en la creación/edición.
     */
    onFileSelected(event: any) { this.selectedFile = event.target.files[0]; }

    /**
     * Valida y envía el formulario.
     * Ejecuta una petición PUT (actualizar) o POST (crear) según corresponda.
     * Si existe una imagen seleccionada, la sube en una segunda petición una vez guardada la mascota.
     */
    onSubmit() {
        if (this.form.invalid) return;
        const mascota: Mascota = this.form.value;
        const req = this.isEditMode && this.mascotaId
            ? this.mascotaService.update(this.mascotaId, mascota)
            : this.mascotaService.create(mascota);

        req.subscribe({
            next: (saved) => {
                if (this.selectedFile && saved.id) {
                    this.mascotaService.uploadImage(saved.id, this.selectedFile).subscribe({
                        next: () => { this.snackBar.open('Mascota guardada con imagen', 'Cerrar', { duration: 3000 }); this.router.navigate(['/mascotas']); },
                        error: () => { this.snackBar.open('Mascota guardada, pero error al subir imagen', 'Cerrar', { duration: 3000 }); this.router.navigate(['/mascotas']); }
                    });
                } else {
                    this.snackBar.open('Mascota guardada', 'Cerrar', { duration: 3000 });
                    this.router.navigate(['/mascotas']);
                }
            },
            error: (err) => this.snackBar.open('Error: ' + (err.error?.message || 'Error desconocido'), 'Cerrar', { duration: 3000 })
        });
    }
}
