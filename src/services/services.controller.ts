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
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';

// @Controller('services') = Todas las rutas empiezan con /services
@Controller('services')
export class ServicesController {
  
  // Inyectamos el servicio de services
  constructor(private readonly servicesService: ServicesService) {}

  // POST /services - Crear un nuevo servicio
  // Ejemplo: Crear "Corte clásico - S/25"
  @Post()
  create(@Body() createServiceDto: CreateServiceDto) {
    return this.servicesService.create(createServiceDto);
  }

  // GET /services - Obtener todos los servicios
  // Muestra todos (activos e inactivos)
  @Get()
  findAll() {
    return this.servicesService.findAll();
  }

  // GET /services/active - Obtener solo servicios activos
  // Útil para mostrar en el formulario al registrar cortes
  @Get('active')
  findActive() {
    return this.servicesService.findActive();
  }

  // GET /services/:id - Obtener un servicio específico
  // Ejemplo: GET /services/1
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.findOne(id);
  }

  // PATCH /services/:id - Actualizar un servicio
  // Ejemplo: Cambiar el precio de "Corte clásico" a S/28
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateServiceDto: UpdateServiceDto,
  ) {
    return this.servicesService.update(id, updateServiceDto);
  }

  // DELETE /services/:id - "Eliminar" un servicio (desactivarlo)
  // No lo elimina realmente, solo lo marca como inactivo
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.servicesService.remove(id);
  }
}