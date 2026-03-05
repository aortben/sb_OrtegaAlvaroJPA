import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { VeterinarioService } from '../../../core/services/veterinario.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { Veterinario } from '../../../core/models/veterinario.model';

@Component({
    selector: 'app-veterinario-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, RouterLink, MatCardModule, MatSelectModule],
    templateUrl: './veterinario-form.component.html',
    styleUrls: ['./veterinario-form.component.css']
})
/**
 * Formulario para crear y editar veterinarios.
 * Incluye campos de datos personales, especialidad y estado activo/inactivo.
 */
export class VeterinarioFormComponent implements OnInit {
    form: FormGroup;
    isEditMode = false;
    vetId?: number;
    especialidades: string[] = [];

    private fb = inject(FormBuilder);
    private vetService = inject(VeterinarioService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private snackBar = inject(MatSnackBar);

    /**
     * Inicia la instancia del formulario, estipulando la obligatoriedad de los datos y el formato del correo.
     */
    constructor() {
        this.form = this.fb.group({
            nombre: ['', Validators.required],
            apellidos: ['', Validators.required],
            numeroColegiado: ['', Validators.required],
            especialidad: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]]
        });
    }

    /**
     * Busca en el backend la colección de especialidades para llenar el menú desplegable.
     * En caso de llevar un ID en los parámetros de la dirección web, entra en modo edición rescatando los detalles.
     */
    ngOnInit(): void {
        this.vetService.getEspecialidades().subscribe({ next: (e) => this.especialidades = e, error: () => { } });
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.vetId = +params['id'];
                this.vetService.getById(this.vetId).subscribe({
                    next: (v) => this.form.patchValue(v),
                    error: () => this.snackBar.open('Error al cargar veterinario', 'Cerrar', { duration: 3000 })
                });
            }
        });
    }

    /**
     * Maneja el guardado del formulario; comprueba su validez y canaliza la solicitud como un alta o una modificación.
     */
    onSubmit() {
        if (this.form.invalid) return;
        const vet: Veterinario = this.form.value;
        const req = this.isEditMode && this.vetId ? this.vetService.update(this.vetId, vet) : this.vetService.create(vet);
        req.subscribe({
            next: () => { this.snackBar.open('Veterinario guardado', 'Cerrar', { duration: 3000 }); this.router.navigate(['/veterinarios']); },
            error: (err) => this.snackBar.open('Error: ' + (err.error?.message || 'Error desconocido'), 'Cerrar', { duration: 3000 })
        });
    }
}
