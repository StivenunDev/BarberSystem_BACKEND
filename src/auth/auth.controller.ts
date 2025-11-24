// Importamos los decoradores de NestJS
import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

// @Controller('auth') = Todas las rutas empiezan con /auth
@Controller('auth')
export class AuthController {
  
  // Constructor: Inyectamos el servicio de auth
  constructor(private readonly authService: AuthService) {}

  // POST /auth/login - Endpoint para hacer login
  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    return await this.authService.login(loginDto);
  }
}
