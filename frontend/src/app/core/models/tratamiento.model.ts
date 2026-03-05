/** Interfaz que define la estructura de un tratamiento. Corresponde al TratamientoDTO del backend. */
export interface Tratamiento {
    id?: number;
    descripcion: string;
    medicamento: string;
    precio: number;
    observaciones?: string;
    citaId?: number;
}
