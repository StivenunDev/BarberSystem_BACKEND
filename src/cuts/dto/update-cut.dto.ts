// Importamos PartialType para hacer todos los campos opcionales
import { PartialType } from '@nestjs/mapped-types';
import { CreateCutDto } from './create-cut.dto';

// PartialType(CreateCutDto) = Todos los campos de CreateCutDto son opcionales
// Útil para corregir un corte que se registró mal
export class UpdateCutDto extends PartialType(CreateCutDto) {}