import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClienteService } from '../../../core/services/cliente.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCardModule } from '@angular/material/card';
import { Cliente } from '../../../core/models/cliente.model';

@Component({
    selector: 'app-cliente-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule, RouterLink, MatCardModule],
    templateUrl: './cliente-form.component.html',
    styleUrls: ['./cliente-form.component.css']
})
/**
 * Formulario para crear y editar clientes.
 * Gestiona el formulario reactivo con validaciones de los campos del cliente.
 */
export class ClienteFormComponent implements OnInit {
    form: FormGroup;
    isEditMode = false;
    clienteId?: number;

    private fb = inject(FormBuilder);
    private clienteService = inject(ClienteService);
    private router = inject(Router);
    private route = inject(ActivatedRoute);
    private snackBar = inject(MatSnackBar);

    /**
     * Define la estructura del formulario de cliente y sus validaciones (requerido, longitud, email).
     */
    constructor() {
        this.form = this.fb.group({
            nombre: ['', [Validators.required, Validators.minLength(2)]],
            apellidos: ['', [Validators.required, Validators.minLength(2)]],
            dni: ['', [Validators.required]],
            telefono: ['', [Validators.required]],
            email: ['', [Validators.email]],
            direccion: ['']
        });
    }

    /**
     * Suscripción a los parámetros de la ruta.
     * Si recibe un 'id', activa el modo edición y carga los datos del cliente correspondiente.
     */
    ngOnInit(): void {
        this.route.params.subscribe(params => {
            if (params['id']) {
                this.isEditMode = true;
                this.clienteId = +params['id'];
                this.loadCliente(this.clienteId);
            }
        });
    }

    /**
     * Obtiene los datos de un cliente del servidor y rellena el formulario reactivo.
     * @param id ID del cliente a cargar.
     */
    loadCliente(id: number) {
        this.clienteService.getClienteById(id).subscribe({
            next: (cliente) => this.form.patchValue(cliente),
            error: () => this.snackBar.open('Error al cargar cliente', 'Cerrar', { duration: 3000 })
        });
    }

    /**
     * Valida el formulario y lo envía al servidor.
     * Realiza una petición PUT si es modo edición, o POST si es creación.
     */
    onSubmit() {
        if (this.form.invalid) return;
        const cliente: Cliente = this.form.value;
        const request = this.isEditMode && this.clienteId
            ? this.clienteService.updateCliente(this.clienteId, cliente)
            : this.clienteService.createCliente(cliente);

        request.subscribe({
            next: () => {
                this.snackBar.open('Cliente guardado correctamente', 'Cerrar', { duration: 3000 });
                this.router.navigate(['/clientes']);
            },
            error: (err) => this.snackBar.open('Error al guardar: ' + (err.error?.message || 'Error desconocido'), 'Cerrar', { duration: 3000 })
        });
    }
}
