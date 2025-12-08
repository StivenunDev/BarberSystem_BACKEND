
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from '../users/users.service';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByUsername(loginDto.username);


    if (!user) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }


    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);


    if (!isPasswordValid) {
      throw new UnauthorizedException('Usuario o contraseña incorrectos');
    }


    const payload = {
      sub: user.id,        
      username: user.username, 
      role: user.role,        
    };


    const token = await this.jwtService.signAsync(payload);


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
