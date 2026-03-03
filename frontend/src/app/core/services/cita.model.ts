import { Mascota } from "./mascota.model";
import { Veterinario } from "./veterinario.model";

export interface CitaVeterinaria {
    id: number;
    fechaHora: string; // ISO String
    motivo: string;
    estado: 'PENDIENTE' | 'CONFIRMADA' | 'COMPLETADA' | 'CANCELADA';
    diagnostico?: string;
    costeTotal?: number;
    mascota: Mascota;
    veterinario: Veterinario;
}