// Importamos los decoradores de validación
import { IsEnum, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';
import { PaymentMethod } from '../entities/cut.entity';

// DTO para registrar un nuevo corte
export class CreateCutDto {
  
  // ID del barbero que hizo el corte
  // @IsNumber() = Debe ser un número
  // @IsNotEmpty() = No puede estar vacío
  @IsNumber({}, { message: 'El ID del barbero debe ser un número' })
  @IsNotEmpty({ message: 'Debes seleccionar un barbero' })
  barberId: number;

  // ID del servicio que se realizó
  // @IsNumber() = Debe ser un número
  // @IsNotEmpty() = No puede estar vacío
  @IsNumber({}, { message: 'El ID del servicio debe ser un número' })
  @IsNotEmpty({ message: 'Debes seleccionar un servicio' })
  serviceId: number;

  // Precio del corte (opcional)
  // Si no se envía, se usa el precio del servicio automáticamente
  // @IsOptional() = Este campo es opcional
  // @IsNumber() = Si viene, debe ser un número
  // @Min(0) = No puede ser negativo
  @IsOptional()
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  price?: number;

  // Método de pago usado
  // @IsEnum(PaymentMethod) = Debe ser uno de los valores permitidos
  // (efectivo, yape, plin, tarjeta, transferencia)
  @IsEnum(PaymentMethod, { 
    message: 'Método de pago inválido. Usa: efectivo, yape, plin, tarjeta o transferencia' 
  })
  @IsNotEmpty({ message: 'Debes seleccionar un método de pago' })
  paymentMethod: PaymentMethod;
}