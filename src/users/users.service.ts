// Importamos las herramientas necesarias
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

// @Injectable() = Este servicio puede ser inyectado
@Injectable()
export class UsersService {
  
  // Constructor: Inyectamos el repositorio de User
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // Método: Crear un nuevo usuario
  async create(createUserDto: CreateUserDto): Promise<User> {
    // Verificamos si el username ya existe
    const existingUser = await this.usersRepository.findOne({
      where: { username: createUserDto.username },
    });

    if (existingUser) {
      throw new ConflictException('El nombre de usuario ya existe');
    }

    // Encriptamos la contraseña con bcrypt (10 rondas de salt)
    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    // Creamos el usuario con la contraseña encriptada
    const user = this.usersRepository.create({
      ...createUserDto,
      password: hashedPassword,
    });

    // Guardamos en la base de datos
    const savedUser = await this.usersRepository.save(user);

    // Eliminamos la contraseña de la respuesta (seguridad)
    const { password, ...result } = savedUser;
    return result as User;
  }

  // Método: Obtener todos los usuarios
  async findAll(): Promise<User[]> {
    const users = await this.usersRepository.find({
      order: { createdAt: 'DESC' },
    });

    // Eliminamos las contraseñas de la respuesta
    return users.map(user => {
      const { password, ...result } = user;
      return result as User;
    });
  }

  // Método: Obtener un usuario por ID
  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    // Eliminamos la contraseña de la respuesta
    const { password, ...result } = user;
    return result as User;
  }

  // Método: Buscar usuario por username (para login)
  // Este método SÍ devuelve la contraseña (solo para validación interna)
  async findByUsername(username: string): Promise<User | null> {
    return await this.usersRepository.findOne({
      where: { username },
    });
  }

  // Método: Actualizar un usuario
  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    // Si se está actualizando la contraseña, la encriptamos
    if (updateUserDto.password) {
      updateUserDto.password = await bcrypt.hash(updateUserDto.password, 10);
    }

    // Actualizamos los campos
    Object.assign(user, updateUserDto);

    // Guardamos
    const updatedUser = await this.usersRepository.save(user);

    // Eliminamos la contraseña de la respuesta
    const { password, ...result } = updatedUser;
    return result as User;
  }

  // Método: Eliminar un usuario
  async remove(id: number): Promise<void> {
    const user = await this.usersRepository.findOne({ where: { id } });

    if (!user) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    await this.usersRepository.remove(user);
  }
}