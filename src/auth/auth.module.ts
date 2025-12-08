// Importamos las herramientas necesarias
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';

// @Module = Definimos el módulo de autenticación
@Module({
  imports: [
    // Importamos UsersModule porque Auth necesita buscar usuarios
    UsersModule,
    
    // Configuramos JwtModule (para generar tokens)
    JwtModule.register({
      global: true, // El JWT estará disponible en toda la app
      secret: 'MI_SECRETO_SUPER_SEGURO_2024', // Clave secreta para firmar tokens
      signOptions: { 
        expiresIn: '24h' // Los tokens expiran en 24 horas
      },
    }),
  ],
  
  // Controladores de este módulo
  controllers: [AuthController],
  
  // Servicios de este módulo
  providers: [AuthService],
  
  // Exportamos AuthService por si otros módulos lo necesitan
  exports: [AuthService],
})
export class AuthModule {}