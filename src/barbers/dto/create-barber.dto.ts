// Importamos los decoradores de validación
import { IsString, IsNotEmpty, IsOptional, IsPhoneNumber, MinLength } from 'class-validator';

// DTO = Data Transfer Object (Objeto de Transferencia de Datos)
// Define QUÉ datos debe enviar el cliente y cómo deben ser
export class CreateBarberDto {
  
  // @IsString() = Debe ser texto
  // @IsNotEmpty() = No puede estar vacío
  // @MinLength(3) = Mínimo 3 caracteres
  @IsString()
  @IsNotEmpty({ message: 'El nombre completo es obligatorio' })
  @MinLength(3, { message: 'El nombre debe tener al menos 3 caracteres' })
  fullName: string;

  // @IsOptional() = Este campo es opcional (puede venir o no)
  // @IsString() = Si viene, debe ser texto
  @IsOptional()
  @IsString()
  phone?: string; // El "?" significa que es opcional
}