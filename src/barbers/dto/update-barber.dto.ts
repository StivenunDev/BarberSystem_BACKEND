// Importamos PartialType de mapped-types
import { PartialType } from '@nestjs/mapped-types';
import { CreateBarberDto } from './create-barber.dto';
import { IsOptional, IsBoolean } from 'class-validator';

// PartialType(CreateBarberDto) = Hace que TODOS los campos de CreateBarberDto sean opcionales
// Es útil para actualizar porque no siempre queremos cambiar todos los campos
export class UpdateBarberDto extends PartialType(CreateBarberDto) {
  
  // Agregamos un campo adicional para poder activar/desactivar barberos
  // @IsOptional() = Este campo es opcional
  // @IsBoolean() = Si viene, debe ser true o false
  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser true o false' })
  isActive?: boolean;
}