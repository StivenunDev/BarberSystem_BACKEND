// Importamos las herramientas necesarias
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { User } from './entities/user.entity';

// @Module = Definimos el módulo de usuarios
@Module({
  // imports: TypeOrmModule.forFeature([User])
  // Le decimos a TypeORM que este módulo usará la entidad User
  imports: [TypeOrmModule.forFeature([User])],
  
  // controllers: Los controladores que tiene este módulo
  controllers: [UsersController],
  
  // providers: Los servicios que tiene este módulo
  providers: [UsersService],
  
  // exports: Exportamos UsersService para que otros módulos lo puedan usar
  // (auth lo necesitará para validar usuarios)
  exports: [UsersService],
})
export class UsersModule {}