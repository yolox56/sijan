/**
 * Define la forma (shape) de un objeto Usuario en el frontend.
 * Debe coincidir con la entidad del backend.
 */
export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  edad: number;
}

/**
 * Lo que se envia al crear un usuario.
 * Incluye contrasena porque el backend la necesita para autenticar.
 */
export interface CreateUsuarioData {
  nombre: string;
  email: string;
  edad: number;
  contrasena: string;
}

/**
 * Credenciales para inicio de sesion.
 */
export interface LoginData {
  nombreUsuario: string;
  contrasena: string;
}

/**
 * Respuesta del backend al iniciar sesion.
 */
export interface LoginResponse {
  mensaje: string;
  usuario: Usuario;
}

/**
 * Lo que se envía al actualizar: todos los campos son opcionales.
 */
export type UpdateUsuarioData = Partial<CreateUsuarioData>;
