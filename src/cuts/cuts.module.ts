// Importamos las herramientas necesarias
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CutsService } from './cuts.service';
import { CutsController } from './cuts.controller';
import { Cut } from './entities/cut.entity';
import { BarbersModule } from '../barbers/barbers.module';
import { ServicesModule } from '../services/services.module';

// @Module = Definimos el módulo de cortes
@Module({
  // imports: 
  // - TypeOrmModule.forFeature([Cut]) = Usará la entidad Cut
  // - BarbersModule = Importamos el módulo de barberos para validar que existen
  // - ServicesModule = Importamos el módulo de servicios para validar que existen
  imports: [
    TypeOrmModule.forFeature([Cut]),
    BarbersModule,
    ServicesModule,
  ],
  
  // controllers: El controlador que recibe las peticiones de cortes
  controllers: [CutsController],
  
  // providers: El servicio que maneja la lógica de registrar cortes
  providers: [CutsService],
  
  // exports: Exportamos CutsService para que reports lo pueda usar
  exports: [CutsService],
})
export class CutsModule {}