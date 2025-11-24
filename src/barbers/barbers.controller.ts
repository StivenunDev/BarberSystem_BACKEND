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
import { BarbersService } from './barbers.service';
import { CreateBarberDto } from './dto/create-barber.dto';
import { UpdateBarberDto } from './dto/update-barber.dto';

// @Controller('barbers') = Todas las rutas empiezan con /barbers
@Controller('barbers')
export class BarbersController {
  
  // Inyectamos el servicio de barberos
  constructor(private readonly barbersService: BarbersService) {}

  // POST /barbers - Crear un nuevo barbero
  // @Post() = Método HTTP POST
  // @Body() = Los datos vienen en el cuerpo de la petición
  @Post()
  create(@Body() createBarberDto: CreateBarberDto) {
    return this.barbersService.create(createBarberDto);
  }

  // GET /barbers - Obtener todos los barberos
  @Get()
  findAll() {
    return this.barbersService.findAll();
  }

  // GET /barbers/active - Obtener solo barberos activos
  // Esta ruta debe ir ANTES de /barbers/:id para que no la confunda con un ID
  @Get('active')
  findActive() {
    return this.barbersService.findActive();
  }

  // GET /barbers/:id - Obtener un barbero específico
  // @Param('id', ParseIntPipe) = Toma el parámetro "id" de la URL y lo convierte a número
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.barbersService.findOne(id);
  }

  // PATCH /barbers/:id - Actualizar un barbero
  // @Patch() = Actualización parcial (no necesitas enviar todos los campos)
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updateBarberDto: UpdateBarberDto,
  ) {
    return this.barbersService.update(id, updateBarberDto);
  }

  // DELETE /barbers/:id - "Eliminar" un barbero (desactivarlo)
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.barbersService.remove(id);
  }
}