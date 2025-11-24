// Importamos PartialType
import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// DTO para actualizar un usuario
// PartialType hace que TODOS los campos sean opcionales
export class UpdateUserDto extends PartialType(CreateUserDto) {}