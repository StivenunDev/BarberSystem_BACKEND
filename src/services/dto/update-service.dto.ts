// Importamos PartialType para hacer todos los campos opcionales
import { PartialType } from '@nestjs/mapped-types';
import { CreateServiceDto } from './create-service.dto';
import { IsOptional, IsBoolean } from 'class-validator';

// PartialType(CreateServiceDto) = Todos los campos de CreateServiceDto son opcionales
// Útil para actualizar porque puedes cambiar solo lo que necesites
export class UpdateServiceDto extends PartialType(CreateServiceDto) {
  
  // Campo adicional para activar/desactivar servicios
  // @IsOptional() = Este campo es opcional
  // @IsBoolean() = Si viene, debe ser true o false
  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser true o false' })
  isActive?: boolean;
}