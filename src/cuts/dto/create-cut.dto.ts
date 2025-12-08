import { IsEnum, IsNotEmpty, IsNumber, IsOptional, Min } from 'class-validator';
import { PaymentMethod } from '../entities/cut.entity';

export class CreateCutDto {
  @IsNumber({}, { message: 'El ID del barbero debe ser un número' })
  @IsNotEmpty({ message: 'Debes seleccionar un barbero' })
  barberId: number;

  @IsNumber({}, { message: 'El ID del servicio debe ser un número' })
  @IsNotEmpty({ message: 'Debes seleccionar un servicio' })
  serviceId: number;

  @IsOptional()
  @IsNumber({}, { message: 'El precio debe ser un número' })
  @Min(0, { message: 'El precio no puede ser negativo' })
  price?: number;

  @IsEnum(PaymentMethod, { 
    message: 'Método de pago inválido. Usa: efectivo, yape, plin, tarjeta o transferencia' 
  })
  @IsNotEmpty({ message: 'Debes seleccionar un método de pago' })
  paymentMethod: PaymentMethod;
}