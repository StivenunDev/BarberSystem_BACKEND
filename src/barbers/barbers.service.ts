// Importamos las herramientas necesarias
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateBarberDto } from './dto/create-barber.dto';
import { UpdateBarberDto } from './dto/update-barber.dto';
import { Barber } from './entities/barber.entity';

// @Injectable() = Este servicio puede ser inyectado en otros lugares
@Injectable()
export class BarbersService {
  
  // Constructor: Inyectamos el repositorio de Barber
  // Repository = Nos permite hacer operaciones en la base de datos (crear, leer, actualizar, eliminar)
  constructor(
    @InjectRepository(Barber)
    private barbersRepository: Repository<Barber>,
  ) {}

  // Método: Crear un nuevo barbero
  async create(createBarberDto: CreateBarberDto): Promise<Barber> {
    // Creamos una nueva instancia de Barber con los datos recibidos
    const barber = this.barbersRepository.create(createBarberDto);
    
    // Guardamos el barbero en la base de datos y lo retornamos
    return await this.barbersRepository.save(barber);
  }

  // Método: Obtener todos los barberos
  async findAll(): Promise<Barber[]> {
    // Devolvemos todos los barberos ordenados por nombre
    return await this.barbersRepository.find({
      order: { fullName: 'ASC' }, // ASC = Ascendente (A-Z)
    });
  }

  // Método: Obtener solo barberos ACTIVOS
  async findActive(): Promise<Barber[]> {
    // Devolvemos solo los barberos que tienen isActive = true
    return await this.barbersRepository.find({
      where: { isActive: true },
      order: { fullName: 'ASC' },
    });
  }

  // Método: Obtener un barbero por su ID
  async findOne(id: number): Promise<Barber> {
    // Buscamos el barbero por ID
    const barber = await this.barbersRepository.findOne({
      where: { id },
    });

    // Si no existe, lanzamos un error 404
    if (!barber) {
      throw new NotFoundException(`Barbero con ID ${id} no encontrado`);
    }

    return barber;
  }

  // Método: Actualizar un barbero
  async update(id: number, updateBarberDto: UpdateBarberDto): Promise<Barber> {
    // Primero verificamos que el barbero exista
    const barber = await this.findOne(id);

    // Actualizamos los campos que vengan en updateBarberDto
    Object.assign(barber, updateBarberDto);

    // Guardamos los cambios en la base de datos
    return await this.barbersRepository.save(barber);
  }

  // Método: "Eliminar" un barbero (en realidad lo desactivamos)
  async remove(id: number): Promise<void> {
    // Buscamos el barbero
    const barber = await this.findOne(id);

    // En lugar de eliminarlo, lo marcamos como inactivo
    barber.isActive = false;

    // Guardamos el cambio
    await this.barbersRepository.save(barber);
  }
}