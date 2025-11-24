// Importamos el decorador Module de NestJS
import { Module } from '@nestjs/common';

// Importamos TypeOrmModule para conectarnos a la base de datos
import { TypeOrmModule } from '@nestjs/typeorm';

// Importamos todos los módulos que creamos
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { BarbersModule } from './barbers/barbers.module';
import { ServicesModule } from './services/services.module';
import { CutsModule } from './cuts/cuts.module';
import { ReportsModule } from './reports/reports.module';

// @Module es un decorador que define este archivo como el módulo principal
@Module({
  imports: [
    // Configuración de la base de datos
    TypeOrmModule.forRoot({
      type: 'sqlite', // Tipo de base de datos: SQLite
      database: 'barberia.db', // Nombre del archivo donde se guardará la base de datos
      entities: [__dirname + '/**/*.entity{.ts,.js}'], // Busca automáticamente todas las entidades (tablas)
      synchronize: true, // Crea/actualiza las tablas automáticamente (SOLO para desarrollo)
    }),
    
    // Aquí registramos todos los módulos de nuestra aplicación
    AuthModule,      // Módulo de autenticación (login)
    UsersModule,     // Módulo de usuarios (dueño, recepcionista, barbero)
    BarbersModule,   // Módulo de gestión de barberos
    ServicesModule,  // Módulo de servicios (corte clásico, degradado, barba)
    CutsModule,      // Módulo de registro de cortes
    ReportsModule,   // Módulo de reportes y ganancias
  ],
})
export class AppModule {} // Exportamos el módulo principal