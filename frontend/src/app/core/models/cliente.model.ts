/** Interfaz que define la estructura de un cliente (propietario). Corresponde al ClienteDTO del backend. */
export interface Cliente {
    id?: number;
    nombre: string;
    apellidos: string;
    dni: string;
    telefono: string;
    telefonoFormateado?: string;
    direccion?: string;
    email?: string;
}
