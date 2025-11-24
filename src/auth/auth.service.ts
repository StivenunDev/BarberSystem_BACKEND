// Importamos las herramientas necesarias
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

// @Injectable() = Este servicio puede ser inyectado
@Injectable()
export class AuthService {
  
  // Constructor: Inyectamos UsersService y JwtService
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  // Método: Validar usuario y generar token (LOGIN)
  async login(loginDto: LoginDto) {
    // 1. Buscamos el usuario por username
    const user = await this.usersService.findByUsername(loginDto.username);

    // Si no existe el usuario
    if (!user) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }

    // 2. Comparamos la contraseña
    // bcrypt.compare() compara la contraseña que envió el usuario
    // con la contraseña encriptada guardada en la base de datos
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);

    // Si la contraseña no coincide
    if (!isPasswordValid) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }

    // 3. Si llegamos aquí, el usuario es válido
    // Creamos el "payload" (información que va dentro del token)
    const payload = {
      sub: user.id,           // ID del usuario
      username: user.username, // Nombre de usuario
      role: user.role,        // Rol (dueño, recepcionista, barbero)
    };

    // 4. Generamos el token JWT
    const token = await this.jwtService.signAsync(payload);

    // 5. Devolvemos la información del usuario + el token
    return {
      access_token: token,
      user: {
        id: user.id,
        username: user.username,
        fullName: user.fullName,
        role: user.role,
      },
    };
  }
}
