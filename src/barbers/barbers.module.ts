// Importamos las herramientas necesarias
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BarbersService } from './barbers.service';
import { BarbersController } from './barbers.controller';
import { Barber } from './entities/barber.entity';

// @Module = Definimos el módulo de barberos
@Module({
  // imports: Le decimos a TypeORM que este módulo usará la entidad Barber
  imports: [TypeOrmModule.forFeature([Barber])],
  
  // controllers: El controlador que recibe las peticiones de barberos
  controllers: [BarbersController],
  
  // providers: El servicio que maneja la lógica de barberos
  providers: [BarbersService],
  
  // exports: Exportamos BarbersService para que otros módulos lo usen
  // (cuts lo necesitará para registrar cortes)
  exports: [BarbersService],
})
export class BarbersModule {}