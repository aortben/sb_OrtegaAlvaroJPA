import { Tratamiento } from './tratamiento.model';

/** Interfaz que define la estructura de una cita veterinaria. Corresponde al CitaVeterinariaDTO del backend. */
export interface CitaVeterinaria {
    id?: number;
    fechaHora: string;
    motivo: string;
    diagnostico?: string;
    estado: string;
    mascotaId?: number;
    mascotaNombre?: string;
    veterinarioId?: number;
    veterinarioNombre?: string;
    costeTotal?: number;
    tratamientos?: Tratamiento[];
}
