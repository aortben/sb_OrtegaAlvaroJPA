# Documentación de Implementación - Clínica Veterinaria (Frontend)

Este documento detalla la transformación del proyecto base (Ticket Logger) en el frontend para la gestión de la Clínica Veterinaria, conectando con el backend Spring Boot.

## 1. Arquitectura y Configuración

### Conexión Backend
- **Puerto:** Se ha configurado `environment.ts` para apuntar a `http://localhost:8081`, coincidiendo con el puerto del servidor Spring Boot.
- **CORS:** El frontend espera que el backend permita peticiones desde `http://localhost:4200`.

### Seguridad (JWT)
- **AuthService:** 
  - Gestiona el inicio de sesión contra `/auth/login`.
  - Almacena el Token JWT en memoria (BehaviorSubject).
  - Decodifica el token para extraer el usuario (`sub`) y los roles (`authorities`).
  - Provee métodos auxiliares: `isLoggedIn()`, `isAdmin()`, `getUsername()`.
- **AuthGuard:**
  - Protege las rutas `/clientes`, `/mascotas`, `/veterinarios` y `/citas`.
  - Redirige automáticamente a `/login` si no hay un token válido.

## 2. Estructura de la Interfaz (UX/UI)

### Layout Principal (`AppComponent`)
- Se ha implementado un diseño de **"Sticky Footer"** usando Flexbox.
- **Barra de Navegación (Toolbar):**
  - Visible solo cuando el usuario está autenticado.
  - Enlaces de navegación activos (`routerLinkActive`).
  - Muestra el nombre del usuario logueado.
  - Botón de "Cerrar Sesión".
  - **Renderizado Condicional:** El enlace a "Veterinarios" solo es visible si el usuario tiene rol `ROLE_ADMIN`.

### Estilos
- Se utiliza **Angular Material** como librería de componentes base (Inputs, Botones, Tablas).
- Se ha aplicado una capa de CSS personalizado para simular una estructura web clásica (Contenedor centrado, espaciados limpios), similar a Bootstrap pero manteniendo la potencia de Material.

## 3. Módulos Implementados

### A. Gestión de Clientes (`/clientes`)
- **Listado:** Tabla con DNI, Nombre, Apellidos, Teléfono y Email.
- **Acciones:** Editar y Eliminar (Borrado en cascada de mascotas).
- **Formulario:** Validación de DNI (formato 8 números + letra) y Teléfono (prefijo +34).

### B. Gestión de Mascotas (`/mascotas`)
- **Listado:** Muestra foto (o placeholder), nombre, especie, raza y dueño.
- **Formulario:** 
  - Selector de Cliente (Dueño) cargado dinámicamente.
  - Subida de ficheros (Imágenes) mediante `FormData`.
  - Selector de fecha para nacimiento.

### C. Gestión de Veterinarios (`/veterinarios`)
- **Acceso:** Restringido exclusivamente a administradores.
- **Listado:** Muestra nº colegiado, especialidad y estado (activo/inactivo).
- **Formulario:** Gestión completa de datos profesionales.

### D. Gestión de Citas (`/citas`)
- **Listado:** Tabla con fecha, mascota, veterinario, motivo y estado.
- **Formulario:**
  - Selectores dinámicos para Mascota y Veterinario.
  - Selección de fecha y hora (`datetime-local`).
  - Estado inicial por defecto: `PENDIENTE`.

## 4. Servicios (Capa Core)

Todos los servicios siguen el patrón Singleton (`providedIn: 'root'`) y extienden la lógica de autenticación:

| Servicio | Endpoint Base | Características |
|----------|---------------|-----------------|
| `AuthService` | `/auth/login` | Login, Logout, Decodificación JWT |
| `ClienteService` | `/clientes` | CRUD completo, Paginación |
| `MascotaService` | `/mascotas` | CRUD, Soporte `FormData` (Imágenes) |
| `VeterinarioService`| `/veterinarios` | CRUD completo |
| `CitaService` | `/citas` | CRUD completo |

## 5. Notas de Despliegue

Para ejecutar el proyecto:
1. Asegurar que el backend corre en el puerto 8081.
2. Instalar dependencias: `npm install`.
3. Ejecutar: `ng serve`.
4. Acceder a: `http://localhost:4200`.

---
*Generado por Asistente de Desarrollo - Proyecto Clínica Veterinaria*