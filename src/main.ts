import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitamos CORS para que Angular pueda comunicarse con NestJS
  app.enableCors({
    origin: 'http://localhost:4200', // Permitimos peticiones desde Angular
    credentials: true, // Permitimos cookies y headers de autenticación
  });
  
  // Habilitamos validaciones automáticas con class-validator
  app.useGlobalPipes(new ValidationPipe());
  
  await app.listen(3000);
  console.log('🚀 Backend corriendo en http://localhost:3000');
}
bootstrap();