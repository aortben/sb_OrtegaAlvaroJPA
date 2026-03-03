import { Cliente } from "./cliente.model";

export interface Mascota {
    id: number;
    nombre: string;
    especie: string;
    raza: string;
    fechaNacimiento: string; // Formato YYYY-MM-DD
    numeroChip: string;
    urlFoto?: string;
    cliente?: Cliente;
    clienteId?: number; // Para facilitar el envío de formularios
}