import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TratamientoService } from '../../../core/services/tratamiento.service';
import { CitaService } from '../../../core/services/cita.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { Tratamiento } from '../../../core/models/tratamiento.model';
import { CitaVeterinaria } from '../../../core/models/cita.model';

@Component({
    selector: 'app-tratamiento-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, RouterLink, MatCardModule, MatSelectModule],
    templateUrl: './tratamiento-form.component.html',
    styleUrls: ['./tratamiento-form.component.css']
})
/**
 * Formulario para crear y editar tratamientos.
 * Se asocia a una cita existente para registrar los medicamentos y observaciones.
 */
export class TratamientoFormComponent implements OnInit {
    form: FormGroup;
    isEditMode = false;
    tratamientoId?: number;
    citas: CitaVeterinaria[] = [];

    private fb = inject(FormBuilder);
    private tratService = inject(TratamientoService);
    private citaService = inject(CitaService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private snackBar = inject(MatSnackBar);

    /**
     * Prepara el formulario reactivo estableciendo qué campos se precisan y sus requisitos (p. ej. precio no negativo).
     */
    constructor() {
        this.form = this.fb.group({
            descripcion: ['', Validators.required],
            medicamento: ['', Validators.required],
            precio: [null, [Validators.required, Validators.min(0)]],
            observaciones: [''],
            citaId: [null, Validators.required]
        });
    }

    /**
     * Se alimenta la select de citas para poder asignar el tratamiento a una visita.
     * Chequea la URL en busca de un 'id' para diferenciar entre vista de agregar o modificar.
     */
    ngOnInit(): void {
        this.citaService.getAll(0, 100).subscribe({ next: (res) => this.citas = res.content || [], error: () => { } });
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.tratamientoId = +params['id'];
                this.tratService.getById(this.tratamientoId).subscribe({
                    next: (t) => this.form.patchValue(t),
                    error: () => this.snackBar.open('Error al cargar tratamiento', 'Cerrar', { duration: 3000 })
                });
            }
        });
    }

    /**
     * Tramita el registro del formulario, determinando si debe crear un tratamiento nuevo o sobreescribir los datos alterados, y regresa al listado.
     */
    onSubmit() {
        if (this.form.invalid) return;
        const trat: Tratamiento = this.form.value;
        const req = this.isEditMode && this.tratamientoId ? this.tratService.update(this.tratamientoId, trat) : this.tratService.create(trat);
        req.subscribe({
            next: () => { this.snackBar.open('Tratamiento guardado', 'Cerrar', { duration: 3000 }); this.router.navigate(['/tratamientos']); },
            error: (err) => this.snackBar.open('Error: ' + (err.error?.message || 'Error desconocido'), 'Cerrar', { duration: 3000 })
        });
    }
}
