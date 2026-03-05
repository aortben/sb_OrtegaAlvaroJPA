import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        CommonModule, FormsModule,
        MatCardModule, MatFormFieldModule, MatInputModule,
        MatButtonModule, MatSnackBarModule, MatIconModule
    ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.css']
})
/**
 * Componente de inicio de sesión.
 * Muestra un formulario con email y contraseña, y al enviar llama al AuthService para autenticarse.
 */
export class LoginComponent {
    email = '';
    password = '';
    error: string | null = null;
    loading = false;

    private authService = inject(AuthService);
    private router = inject(Router);
    private snackBar = inject(MatSnackBar);

    /**
     * Maneja el proceso de conexión. Interrumpe si faltan datos.
     * Emite la petición al backend por medio del AuthService, gestionando el estado de carga y posibles errores de red/credenciales.
     */
    onSubmit() {
        if (!this.email || !this.password) return;
        this.loading = true;
        this.error = null;

        this.authService.login(this.email, this.password).subscribe({
            next: () => {
                this.loading = false;
                this.router.navigate(['/dashboard']);
            },
            error: (err: any) => {
                this.loading = false;
                this.error = 'Credenciales incorrectas';
                this.snackBar.open('Error al iniciar sesión', 'Cerrar', { duration: 3000 });
            }
        });
    }
}
