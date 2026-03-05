/** Interfaz que define la estructura de un veterinario. Corresponde al VeterinarioDTO del backend. */
export interface Veterinario {
    id?: number;
    nombre: string;
    apellidos: string;
    numeroColegiado: string;
    especialidad: string;
    email: string;
}
