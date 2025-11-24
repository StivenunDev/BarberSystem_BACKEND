// Importamos los validadores
import { IsString, IsNotEmpty } from 'class-validator';

// DTO para hacer login
export class LoginDto {
  
  // Username: obligatorio, no puede estar vacío
  @IsString({ message: 'El usuario debe ser texto' })
  @IsNotEmpty({ message: 'El usuario es obligatorio' })
  username: string;

  // Contraseña: obligatorio, no puede estar vacía
  @IsString({ message: 'La contraseña debe ser texto' })
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  password: string;
}