// Importamos las herramientas necesarias
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { Cut } from '../cuts/entities/cut.entity';

// @Module = Definimos el módulo de reportes
@Module({
  // imports: 
  // - TypeOrmModule.forFeature([Cut]) = Le damos acceso directo a la entidad Cut
  // Para poder hacer consultas complejas y calcular reportes
  imports: [TypeOrmModule.forFeature([Cut])],
  
  // controllers: El controlador que recibe las peticiones de reportes
  controllers: [ReportsController],
  
  // providers: El servicio que genera los reportes y calcula ganancias
  providers: [ReportsService],
})
export class ReportsModule {}