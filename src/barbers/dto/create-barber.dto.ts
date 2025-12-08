import { 
  IsString, 
  IsNotEmpty, 
  IsOptional, 
  MinLength } from 'class-validator';

export class CreateBarberDto {

  @IsString()
  @IsNotEmpty
  ({ message: 'El nombre completo es obligatorio' })
  @MinLength
  (3, { message: 'El nombre debe tener al menos 3 caracteres' })
  fullName: string;


  @IsOptional()
  @IsString()
  phone?: string; 
}