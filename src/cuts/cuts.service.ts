// Importamos las herramientas necesarias
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { CreateCutDto } from './dto/create-cut.dto';
import { UpdateCutDto } from './dto/update-cut.dto';
import { Cut } from './entities/cut.entity';
import { BarbersService } from '../barbers/barbers.service';
import { ServicesService } from '../services/services.service';

// @Injectable() = Este servicio puede ser inyectado en otros lugares
@Injectable()
export class CutsService {
  
  // Constructor: Inyectamos los repositorios y servicios necesarios
  constructor(
    @InjectRepository(Cut)
    private cutsRepository: Repository<Cut>,
    // Inyectamos BarbersService para validar que el barbero existe
    private barbersService: BarbersService,
    // Inyectamos ServicesService para validar que el servicio existe y obtener su precio
    private servicesService: ServicesService,
  ) {}

  // Método: Registrar un nuevo corte
  async create(createCutDto: CreateCutDto): Promise<Cut> {
    // 1. Validamos que el barbero exista y esté activo
    const barber = await this.barbersService.findOne(createCutDto.barberId);
    if (!barber.isActive) {
      throw new BadRequestException('El barbero seleccionado no está activo');
    }

    // 2. Validamos que el servicio exista y esté activo
    const service = await this.servicesService.findOne(createCutDto.serviceId);
    if (!service.isActive) {
      throw new BadRequestException('El servicio seleccionado no está disponible');
    }

    // 3. Creamos el registro del corte
    // Si no se envía precio, usamos el precio del servicio
    const cut = this.cutsRepository.create({
      barberId: createCutDto.barberId,
      serviceId: createCutDto.serviceId,
      price: createCutDto.price || service.price, // Si no viene precio, usa el del servicio
      paymentMethod: createCutDto.paymentMethod,
    });

    // 4. Guardamos el corte en la base de datos
    return await this.cutsRepository.save(cut);
  }

  // Método: Obtener todos los cortes
  async findAll(): Promise<Cut[]> {
    // Devolvemos todos los cortes ordenados por fecha (más recientes primero)
    return await this.cutsRepository.find({
      order: { createdAt: 'DESC' }, // DESC = Descendente (más reciente primero)
      relations: ['barber', 'service'], // Incluye la info del barbero y servicio
    });
  }

  // Método: Obtener cortes de hoy
  async findToday(): Promise<Cut[]> {
    // Obtenemos la fecha de hoy (inicio y fin del día)
    const today = new Date();
    today.setHours(0, 0, 0, 0); // 00:00:00
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1); // 00:00:00 del día siguiente

    // Buscamos cortes entre hoy 00:00:00 y mañana 00:00:00
    return await this.cutsRepository.find({
      where: {
        createdAt: Between(today, tomorrow),
      },
      order: { createdAt: 'DESC' },
      relations: ['barber', 'service'],
    });
  }

  // Método: Obtener un corte específico
  async findOne(id: number): Promise<Cut> {
    const cut = await this.cutsRepository.findOne({
      where: { id },
      relations: ['barber', 'service'],
    });

    if (!cut) {
      throw new NotFoundException(`Corte con ID ${id} no encontrado`);
    }

    return cut;
  }

  // Método: Actualizar un corte
  async update(id: number, updateCutDto: UpdateCutDto): Promise<Cut> {
    const cut = await this.findOne(id);

    // Si se cambia el barbero, validamos que exista
    if (updateCutDto.barberId) {
      await this.barbersService.findOne(updateCutDto.barberId);
    }

    // Si se cambia el servicio, validamos que exista
    if (updateCutDto.serviceId) {
      await this.servicesService.findOne(updateCutDto.serviceId);
    }

    // Actualizamos los campos
    Object.assign(cut, updateCutDto);

    return await this.cutsRepository.save(cut);
  }

  // Método: Eliminar un corte
  async remove(id: number): Promise<void> {
    const cut = await this.findOne(id);
    await this.cutsRepository.remove(cut);
  }
}