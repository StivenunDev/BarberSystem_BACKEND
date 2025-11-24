// Importamos los decoradores y herramientas de NestJS
import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete,
  ParseIntPipe,
} from '@nestjs/common';
import { CutsService } from './cuts.service';
import { CreateCutDto } from './dto/create-cut.dto';
import { UpdateCutDto } from './dto/update-cut.dto';

// @Controller('cuts') = Todas las rutas empiezan con /cuts
@Controller('cuts')
export class CutsController {
  
  // Inyectamos el servicio de cuts
  constructor(private readonly cutsService: CutsService) {}

  // POST /cuts - Registrar un nuevo corte
  // La recepcionista usa esto cada vez que un cliente paga
  @Post()
  create(@Body() createCutDto: CreateCutDto) {
    return this.cutsService.create(createCutDto);
  }

  // GET /cuts - Obtener todos los cortes (historial completo)
  @Get()
  findAll() {
    return this.cutsService.findAll();
  }

  // GET /cuts/today - Obtener solo los cortes de hoy
  // Útil para ver cuántos cortes se hicieron hoy
  @Get('today')
  findToday() {
    return this.cutsService.findToday();
  }

  // GET /cuts/:id - Obtener un corte específico
  // Ejemplo: GET /cuts/1
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.cutsService.findOne(id);
  }

  // PATCH /cuts/:id - Actualizar/corregir un corte
  // Por si se registró algo mal (barbero equivocado, precio, etc.)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateCutDto: UpdateCutDto,
  ) {
    return this.cutsService.update(id, updateCutDto);
  }

  // DELETE /cuts/:id - Eliminar un corte
  // Por si se registró por error
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.cutsService.remove(id);
  }
}