import { PartialType } from '@nestjs/mapped-types';
import { CreateBarberDto } from './create-barber.dto';
import { IsOptional, IsBoolean } from 'class-validator';

export class UpdateBarberDto extends PartialType(CreateBarberDto) {
  

  @IsOptional()
  @IsBoolean({ message: 'isActive debe ser true o false' })
  isActive?: boolean;
}