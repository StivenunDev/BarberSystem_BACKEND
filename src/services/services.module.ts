// Importamos las herramientas necesarias
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServicesService } from './services.service';
import { ServicesController } from './services.controller';
import { Service } from './entities/service.entity';

// @Module = Definimos el módulo de servicios
@Module({
  // imports: Le decimos a TypeORM que este módulo usará la entidad Service
  imports: [TypeOrmModule.forFeature([Service])],
  
  // controllers: El controlador que recibe las peticiones de servicios
  controllers: [ServicesController],
  
  // providers: El servicio que maneja la lógica de servicios (precios, etc.)
  providers: [ServicesService],
  
  // exports: Exportamos ServicesService para que otros módulos lo usen
  // (cuts lo necesitará para registrar qué servicio se hizo)
  exports: [ServicesService],
})
export class ServicesModule {}