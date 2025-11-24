// Importamos las herramientas necesarias
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { Service } from './entities/service.entity';

// @Injectable() = Este servicio puede ser inyectado en otros lugares
@Injectable()
export class ServicesService {
  
  // Constructor: Inyectamos el repositorio de Service
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  // Método: Crear un nuevo servicio
  async create(createServiceDto: CreateServiceDto): Promise<Service> {
    // Creamos una nueva instancia de Service con los datos recibidos
    const service = this.servicesRepository.create(createServiceDto);
    
    // Guardamos el servicio en la base de datos
    return await this.servicesRepository.save(service);
  }

  // Método: Obtener todos los servicios
  async findAll(): Promise<Service[]> {
    // Devolvemos todos los servicios ordenados por nombre
    return await this.servicesRepository.find({
      order: { name: 'ASC' }, // Orden alfabético
    });
  }

  // Método: Obtener solo servicios ACTIVOS
  async findActive(): Promise<Service[]> {
    // Devolvemos solo los servicios disponibles (isActive = true)
    return await this.servicesRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  }

  // Método: Obtener un servicio por su ID
  async findOne(id: number): Promise<Service> {
    // Buscamos el servicio por ID
    const service = await this.servicesRepository.findOne({
      where: { id },
    });

    // Si no existe, lanzamos un error 404
    if (!service) {
      throw new NotFoundException(`Servicio con ID ${id} no encontrado`);
    }

    return service;
  }

  // Método: Actualizar un servicio
  async update(id: number, updateServiceDto: UpdateServiceDto): Promise<Service> {
    // Primero verificamos que el servicio exista
    const service = await this.findOne(id);

    // Actualizamos los campos que vengan en updateServiceDto
    Object.assign(service, updateServiceDto);

    // Guardamos los cambios
    return await this.servicesRepository.save(service);
  }

  // Método: "Eliminar" un servicio (desactivarlo)
  async remove(id: number): Promise<void> {
    // Buscamos el servicio
    const service = await this.findOne(id);

    // Lo marcamos como inactivo en lugar de eliminarlo
    service.isActive = false;

    // Guardamos el cambio
    await this.servicesRepository.save(service);
  }
}