import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CitaService } from '../../../core/services/cita.service';
import { MascotaService } from '../../../core/services/mascota.service';
import { VeterinarioService } from '../../../core/services/veterinario.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { CitaVeterinaria } from '../../../core/models/cita.model';
import { Mascota } from '../../../core/models/mascota.model';
import { Veterinario } from '../../../core/models/veterinario.model';

@Component({
    selector: 'app-cita-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, RouterLink, MatCardModule, MatSelectModule],
    templateUrl: './cita-form.component.html',
    styleUrls: ['./cita-form.component.css']
})
/**
 * Formulario para crear y editar citas veterinarias.
 * Permite seleccionar la mascota y el veterinario de la cita.
 */
export class CitaFormComponent implements OnInit {
    form: FormGroup;
    isEditMode = false;
    citaId?: number;
    mascotas: Mascota[] = [];
    veterinarios: Veterinario[] = [];
    estados = ['PENDIENTE', 'CONFIRMADA', 'COMPLETADA', 'CANCELADA'];

    private fb = inject(FormBuilder);
    private citaService = inject(CitaService);
    private mascotaService = inject(MascotaService);
    private vetService = inject(VeterinarioService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private snackBar = inject(MatSnackBar);

    /**
     * Crea el grupo de controles para el formulario reactivo con sus respectivas validaciones.
     */
    constructor() {
        this.form = this.fb.group({
            fechaHora: ['', Validators.required],
            motivo: ['', Validators.required],
            diagnostico: [''],
            estado: ['PENDIENTE', Validators.required],
            mascotaId: [null, Validators.required],
            veterinarioId: [null, Validators.required]
        });
    }

    /**
     * Obtiene las mascotas y veterinarios disponibles para poblar los selectores del formulario.
     * Verifica si se está editando una cita existente basándose en los parámetros de la ruta.
     */
    ngOnInit(): void {
        this.mascotaService.getAll(0, 100).subscribe({ next: (res) => this.mascotas = res.content || [], error: () => { } });
        this.vetService.getAll(0, 100).subscribe({ next: (res) => this.veterinarios = res.content || [], error: () => { } });
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.citaId = +params['id'];
                this.citaService.getById(this.citaId).subscribe({
                    next: (c) => {
                        this.form.patchValue({
                            fechaHora: c.fechaHora ? c.fechaHora.substring(0, 16) : '',
                            motivo: c.motivo, diagnostico: c.diagnostico, estado: c.estado,
                            mascotaId: c.mascotaId, veterinarioId: c.veterinarioId
                        });
                    },
                    error: () => this.snackBar.open('Error al cargar cita', 'Cerrar', { duration: 3000 })
                });
            }
        });
    }

    /**
     * Envía los datos del formulario al backend para crear una nueva cita o actualizar una existente,
     * determinando la acción a tomar según el modo de edición.
     */
    onSubmit() {
        if (this.form.invalid) return;
        const cita: CitaVeterinaria = this.form.value;
        const req = this.isEditMode && this.citaId ? this.citaService.update(this.citaId, cita) : this.citaService.create(cita);
        req.subscribe({
            next: () => { this.snackBar.open('Cita guardada', 'Cerrar', { duration: 3000 }); this.router.navigate(['/citas']); },
            error: (err) => this.snackBar.open('Error: ' + (err.error?.message || 'Error desconocido'), 'Cerrar', { duration: 3000 })
        });
    }
}
