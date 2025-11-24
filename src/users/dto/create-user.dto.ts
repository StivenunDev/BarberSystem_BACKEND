// Importamos los validadores
import { IsString, IsNotEmpty, IsEnum, MinLength } from 'class-validator';
import { UserRole } from '../entities/user.entity';

// DTO para crear un nuevo usuario
export class CreateUserDto {
  
  // Username: obligatorio, mínimo 3 caracteres
  @IsString({ message: 'El username debe ser texto' })
  @IsNotEmpty({ message: 'El username es obligatorio' })
  @MinLength(3, { message: 'El username debe tener al menos 3 caracteres' })
  username: string;

  // Contraseña: obligatorio, mínimo 6 caracteres
  @IsString({ message: 'La contraseña debe ser texto' })
  @IsNotEmpty({ message: 'La contraseña es obligatoria' })
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;

  // Nombre completo: obligatorio
  @IsString({ message: 'El nombre completo debe ser texto' })
  @IsNotEmpty({ message: 'El nombre completo es obligatorio' })
  fullName: string;

  // Rol: debe ser uno de los roles válidos (OWNER, RECEPTIONIST, BARBER)
  @IsEnum(UserRole, { message: 'El rol debe ser: dueño, recepcionista o barbero' })
  @IsNotEmpty({ message: 'El rol es obligatorio' })
  role: UserRole;
}