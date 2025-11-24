// Importamos los decoradores de validación
import { IsString, IsNotEmpty, IsNumber, IsOptional, Min, MinLength } from 'class-validator';

// DTO para crear un nuevo servicio
export class CreateServiceDto {
  
  // Nombre del servicio (Corte clásico, Barba, etc.)
  // @IsString() = Debe ser texto
  // @IsNotEmpty() = No puede estar vacío
  // @MinLength(3) = Mínimo 3 caracteres
  @IsString()
  @IsNotEmpty({ message: 'El nombre del servicio es obligatorio' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  name: string;

  // Precio del servicio
  // @IsNumber() = Debe ser un número
  // @IsNotEmpty() = No puede estar vacío
  // @Min(0) = Debe ser mayor o igual a 0 (no puede ser negativo)
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @IsNotEmpty({ message: 'El precio es obligatorio' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  price: number;

  // Descripción del servicio (opcional)
  // @IsOptional() = Este campo es opcional
  // @IsString() = Si viene, debe ser texto
  @IsOptional()
  @IsString()
  description?: string;
}