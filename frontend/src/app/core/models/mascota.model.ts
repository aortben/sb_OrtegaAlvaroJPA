/** Interfaz que define la estructura de una mascota. Corresponde al MascotaDTO del backend. */
export interface Mascota {
    id?: number;
    nombre: string;
    especie: string;
    raza: string;
    fechaNacimiento: string;
    peso?: number;
    imagenUrl?: string;
    clienteId?: number;
    clienteNombre?: string;
}
