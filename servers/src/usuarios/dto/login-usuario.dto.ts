import { IsString, MinLength } from 'class-validator';

/**
 * DTO para el inicio de sesion.
 * Define exactamente lo que el backend espera en POST /users/login.
 */
export class LoginUsuarioDto {
  @IsString()
  nombreUsuario!: string;

  @IsString()
  @MinLength(6)
  contrasena!: string;
}
